อ่าน spec.md และ test case (ถ้ามีจาก `/testcase`) แล้วเขียน unit test สำหรับ: $ARGUMENTS

ทำตามลำดับ:
1. อ่านโค้ด/spec เข้าใจ input, output, dependency ก่อน
2. เขียน test ครอบคลุมทุก test case ที่ระบุไว้ (happy path, edge case, error case, boundary) ตาม convention ของโปรเจค (xUnit + NSubstitute, ดู CLAUDE.md)
3. Mock dependency ภายนอกตาม pattern ที่มีอยู่แล้วในโปรเจค
4. เขียนเทสให้ fail ก่อน (ยังไม่มี implementation) ห้ามเขียน implementation ในขั้นนี้

Checklist ก่อนถือว่าเสร็จ:
- ครอบคลุม edge case ไม่ใช่แค่ happy path
- ใช้ framework + รูปแบบเดียวกับ test เดิมในโปรเจค
- ชื่อ test สื่อความหมาย อ่านแล้วรู้ว่าเทสอะไร
- รันแล้ว fail จริง (แดง) ไม่ใช่ผ่านเพราะไม่ได้เช็คอะไรเลย

Output: ไฟล์ test ที่ก็อปไปวางได้ → สรุป case ที่ครอบคลุม → ผลการรัน (แดง)
