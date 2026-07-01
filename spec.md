# Spec: แก้ไขจุดเสี่ยงใน Application/Features/Demo/DEMO01/Save.cs

## Background
Code review พบจุดเสี่ยง 4 ข้อใน `Save.cs` (create/update handler ของ `DemoTmp`) งานนี้แก้ทั้ง 4 ข้อ

## ขอบเขต (Scope)
- แก้ไขเฉพาะ `Application/Features/Demo/DEMO01/Save.cs`
- เพิ่ม `Application/Features/Demo/DEMO01/SaveValidator.cs` (FluentValidation, auto-registered ผ่าน `AddValidatorsFromAssembly`)
- ไม่แตะ `DemoTmpConfiguration.cs` — unique index บน `RequestNo` มีอยู่แล้ว (`Persistense/Configurations/DemoTmpConfiguration.cs:23`) เพียงพอสำหรับ requirement นี้

## Requirement 1: Race condition ใน RequestNo generation
- **ปัจจุบัน**: `GenerateRequestNo` query `MAX` แบบ read-then-write ไม่มี lock → concurrent request อาจได้เลขซ้ำ, DB unique index จะ throw exception ตอน `SaveChangesAsync`
- **Business rule**: เมื่อเกิด duplicate key ให้ **fail ทันที** โยน exception กลับออกไป ไม่ retry อัตโนมัติ (เหมาะกับ demo module ที่ concurrency ต่ำ)
- **การแก้ไข**: ไม่ต้องเพิ่ม retry logic — ปล่อยให้ `DbUpdateException` จาก unique constraint violation โยนออกไปตามปกติ (ไม่ catch ในชั้นนี้ ดู Requirement 2), ให้ `ApiExceptionFilterAttribute` จัดการเป็น 500 ตาม convention เดิม
- **หมายเหตุ**: ปัญหา string-sort ผิดลำดับเมื่อ seq เกิน 3 หลัก (`SR-2026-999` < `SR-2026-1000`) **ไม่ต้องแก้** ในงานนี้ (out of scope — ถือว่า RequestNo ไม่เกิน 999 รายการ/ปี สำหรับ demo module)

## Requirement 2: ลบ try/catch ที่ซ้ำซ้อน
- **ปัจจุบัน**: `Handle` มี `try/catch (NotFoundException) { throw; } catch (ValidationException) { throw; } catch (Exception ex) { log; throw; }` ครอบทั้ง method
- **การแก้ไข**: ลบ try/catch block ทั้งหมดออก ให้ exception (รวมถึง `DbUpdateException` จาก duplicate `RequestNo`) โยนขึ้นไปตรงๆ ให้ `ApiExceptionFilterAttribute` จัดการ (ตาม convention ที่ระบุใน CLAUDE.md)
- Logging บรรทัด "Start"/"parameters" (ก่อน try) และ "saved successfully"/"End" ยังคงอยู่ แต่ปรับ level ตาม Requirement 4

## Requirement 3: Validation ของ RequestStatus / ServiceType
- **RequestStatus**: จำกัดเฉพาะค่า `PENDING`, `APPROVED`, `REJECTED` (case-sensitive, ตรงกับ default value ปัจจุบัน `"PENDING"`)
- **ServiceType**: ไม่จำกัดค่า (free text) — validate เฉพาะ required + max length ตาม column (`HasMaxLength(50)`)
- **การแก้ไข**: เพิ่ม `SaveValidator : AbstractValidator<Save.Command>`:
  - `TitleTh`: required, max length 255
  - `TitleEn`: max length 255 (ถ้ามีค่า)
  - `ServiceType`: required, max length 50
  - `RequestStatus`: required, ต้องอยู่ใน `["PENDING", "APPROVED", "REJECTED"]`
  - `RefRequestNo`: max length 50 (ถ้ามีค่า)
  - `Detail`: max length 2000 (ถ้ามีค่า)
  - `Mode == "update"` ต้องมี `Uuid`
- Validator ทำงานผ่าน `ValidationBehaviour` ที่มีอยู่แล้วในไปป์ไลน์ — ไม่ต้อง validate manual ใน handler

## Requirement 4: ลด log level ของ request object
- **ปัจจุบัน**: `logger.LogInformation("[Save] DEMO01 parameters => {@parameters}", request)` เป็น Information level — log เต็ม object ทุกครั้งรวมถึง production
- **การแก้ไข**: เปลี่ยนบรรทัดนี้จาก `LogInformation` เป็น `LogDebug` เท่านั้น (ยัง log object เต็มรูปแบบเหมือนเดิม เพียงแค่ไม่ขึ้นใน production ที่ตั้ง log level เป็น Information ขึ้นไป) บรรทัด log อื่นๆ (Start, saved successfully, End, Error) คง level เดิมไว้

## Test Cases (ต้องผ่านครบก่อนเริ่ม implement)

### Validation
1. `TitleTh` ว่าง/null → validation fail
2. `ServiceType` ว่าง/null → validation fail
3. `ServiceType` ยาวเกิน 50 ตัวอักษร → validation fail
4. `RequestStatus` เป็นค่านอกเหนือ PENDING/APPROVED/REJECTED (เช่น `"FOO"`) → validation fail
5. `RequestStatus` เป็น `PENDING`/`APPROVED`/`REJECTED` → validation pass
6. `Mode = "update"` แต่ `Uuid = null` → validation fail
7. Input ครบถ้วนถูกต้อง (create mode) → validation pass

### Save behavior
8. Create mode (`Mode != "update"`): บันทึกสำเร็จ, ได้ `RequestNo` รูปแบบ `SR-{year}-{seq:D3}`, คืนค่า `Id > 0`
9. Create mode: มี record เดิมของปีเดียวกันอยู่แล้ว → seq ต่อจากตัวล่าสุด (`+1`)
10. Update mode (`Mode = "update"`, `Uuid` ตรงกับ record ที่มีอยู่): field ถูกอัปเดตตามที่ส่งมา, `RequestNo` เดิมไม่เปลี่ยน
11. Update mode: `Uuid` ไม่พบ record → throw `NotFoundException`
12. Duplicate `RequestNo` (จำลอง race condition โดย insert 2 record ที่ได้ seq ชนกัน) → throw exception (DbUpdateException) โดยไม่ retry, ไม่ถูก catch ใน handler

### Logging
13. เรียก `Save` สำเร็จ → ไม่มีการ throw จาก logging code (smoke check ว่า `LogDebug` ใช้งานได้ปกติ)
