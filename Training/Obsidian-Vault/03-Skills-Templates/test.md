เขียน test สำหรับ $ARGUMENTS ตาม convention การเทสของโปรเจคนี้ ครอบคลุม edge case

# /test — Generate Test ตาม Convention ของโปรเจค

> [!note] วิธีใช้
> วางที่ `.claude/commands/test.md` แล้วพิมพ์ `/test src/services/payment.ts`

## Context ที่ Claude ต้องรู้ (แก้ให้ตรงโปรเจค)
- **Test framework:** <เช่น Jest, Vitest, pytest, xUnit, JUnit>
- **รูปแบบที่ใช้:** <เช่น AAA (Arrange-Act-Assert), describe/it, given-when-then>
- **Mock strategy:** <เช่น mock external API/DB, ใช้ test double อะไร>
- **ที่เก็บ test:** <เช่น *.test.ts ข้างไฟล์, /tests แยก>

## สิ่งที่ต้องทำ
1. อ่าน $ARGUMENTS เข้าใจ input/output และ dependency
2. เขียน test ครอบคลุม: happy path, edge case, error case, boundary
3. Mock dependency ภายนอกตาม strategy ของทีม
4. รัน test ให้ผ่าน (หรือชี้ชัดว่าโค้ดมี bug ถ้า test ควรผ่านแต่ไม่ผ่าน)

## Checklist
- [ ] ครอบคลุม edge case ไม่ใช่แค่ happy path
- [ ] ใช้ framework + รูปแบบเดียวกับ test เดิมในโปรเจค
- [ ] test ชื่อสื่อความหมาย (อ่านแล้วรู้ว่าเทสอะไร)
- [ ] รันแล้วผ่าน / หรือรายงาน bug ที่เจอ

## Output format
ไฟล์ test ที่ก็อปไปวางได้ → สรุป case ที่ครอบคลุม → ผลการรัน

## Links
[[07 Lab3 Feature Development]] · [[Lab3 Instruction Sheet]] · [[feature]]
