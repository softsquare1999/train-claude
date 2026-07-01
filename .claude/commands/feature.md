อ่าน spec.md (หรือ spec ที่ระบุใน $ARGUMENTS ถ้ามี) — ถ้ายังไม่มี spec.md ให้บอกให้รัน `/spec` ก่อน อย่าเดา requirement เอง

ทำตามลำดับ (plan ก่อนเสมอ ห้ามข้าม):
1. Plan — เสนอ architecture ตาม Clean Architecture ของโปรเจค (Domain → Application → Persistense → Web), รายการไฟล์ที่จะสร้าง/แก้, data flow ยังไม่เขียนโค้ด รออนุมัติก่อน
2. Test first — บอกให้รัน `/test` ต่อ (หรือเขียน test เองถ้ายังไม่มี)
3. Implement — เขียนโค้ดให้ test ผ่าน ตาม pattern เดิมของโปรเจค (ดู CLAUDE.md)
4. Verify — รัน test ทั้งหมด + ตรวจ error handling/logging

Checklist ก่อนถือว่าเสร็จ:
- เสนอแผนและรออนุมัติก่อนเขียนโค้ดจริง
- โค้ดเข้ากับ folder structure + naming ของโปรเจค ไม่เดา convention เอง
- มี error handling + logging + validation
- test ผ่านครบ

Output: แผน (architecture + ไฟล์) → implementation → ผลรัน test
