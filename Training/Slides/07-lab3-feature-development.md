# Session 07 · Lab 3: สร้าง Feature ใหม่ในโปรเจคจริง

75 นาที · เสาหลัก ⚡ ไร้สะดุด + 👥 Skills/SOP

---

## หน้า 1 — Spec ก่อน แล้วค่อย Plan Architecture ด้วย `/feature`

```text
/spec เพิ่ม endpoint export รายงานเป็น CSV
→ ตอบคำถามที่ Claude ถาม จนได้ spec.md ของ feature นี้
```

ทุก feature ต้องมี spec.md ก่อนเสมอ (ตาม CLAUDE.md workflow ขั้นตอน 1-2) ถ้ายังไม่มี spec.md ให้รัน `/spec` ก่อน `/feature` จะปฏิเสธไม่ทำงานถ้าหา spec.md ไม่เจอ

```text
ฉันจะเพิ่ม feature: [อธิบาย requirement ของทีมเป็นภาษาไทย]
วางแผน architecture และ file structure ก่อน อย่าเพิ่งเขียนโค้ด
บอกว่าจะสร้าง/แก้ไฟล์ไหนบ้าง และ data flow เป็นยังไง
```

ใช้ Plan Mode จริง (`Shift+Tab`) รีวิวแผนก่อนอนุมัติเสมอ แก้แผนถูกกว่าแก้โค้ดที่เขียนไปแล้ว เลือก feature ขนาดกลาง (2-3 ชม.ปกติ) ไม่ใหญ่เกินไป พอเห็นผลถูกใจ เก็บ prompt นี้เป็น `.claude/commands/feature.md` (อ่านจาก spec.md) แล้วครั้งต่อไปพิมพ์แค่:

```text
/feature
```

**บรรทัดปิดหน้า:** *"spec ก่อน แผนก่อน โค้ดทีหลังสุด แก้ผิดต้นน้ำถูกกว่าแก้ปลายน้ำเสมอ"*

---

## หน้า 2 — TDD: Test ก่อน Code แล้วเซฟเป็น `/test`

```text
เขียน test สำหรับ feature นี้ก่อน ตาม convention ของโปรเจค (xUnit + NSubstitute)
ครอบคลุมทุก test case จาก /testcase (happy path, edge case, validation)
ยังไม่ต้องเขียน implementation รันแล้วต้อง fail (แดง) ก่อน
```

ต่อจาก `/testcase` ใน Lab 2 ตอนนี้มี spec.md, list test case, และเทสจริงที่แดงรอ implementation พอเห็นผลถูกใจ เก็บ prompt นี้เป็น `.claude/commands/test.md` แล้วครั้งต่อไปพิมพ์แค่:

```text
/test SaveHandler ของ feature export CSV
```

**บรรทัดปิดหน้า:** *"เทสแดงก่อนเขียนโค้ด คือหลักฐานว่าเทสทำงานจริง ไม่ใช่ผ่านเพราะไม่ได้เช็คอะไรเลย"*

---

## หน้า 3 — Implement ให้ Test เขียว + วัดเวลา

```text
Implement feature ให้ test ผ่านทั้งหมด พร้อม error handling และ logging
ทำตาม pattern เดิมของโปรเจค เขียนโค้ดให้น้อยที่สุดเท่าที่จำเป็นให้เทสผ่าน
```

รัน `dotnet test` ซ้ำจนเขียวทุกเคส (CLAUDE.md workflow ขั้นตอน 5-6) จดเวลาจริงที่ใช้ทั้ง Lab เทียบกับเวลาประมาณการปกติของทีม (2-3 ชม.) ใช้รายงานตาม Measurement Template ของทีม

**บรรทัดปิดหน้า:** *"โค้ดน้อยที่สุดที่ทำให้เทสเขียว ไม่ใช่โค้ดเยอะที่สุดที่ครอบคลุมทุกอย่าง"*

---

## หน้า 4 — ปิดด้วย `/review` ก่อน Commit

```text
/review DEMO01 SaveHandler ของ feature export CSV ที่เพิ่งทำ
```

`/review` (สร้างไว้ตั้งแต่ Session 05) ตรวจทั้ง security/performance/convention และเช็คตรงกับ spec.md ทุกข้อไหม รัน test จริงว่าผ่านหรือไม่ ก่อนส่งงาน/commit (CLAUDE.md workflow ขั้นตอน 7) ปิด loop spec → test → implement → review ครบวงจรใน 1 Lab

**บรรทัดปิดหน้า:** *"skill เดียวใช้ซ้ำได้ทุก feature ที่เหลือของ Sprint นี้"*
