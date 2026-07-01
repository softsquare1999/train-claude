วิเคราะห์และ refactor โค้ดใน $ARGUMENTS ตาม convention ของทีม

# /refactor — Refactor โค้ดตาม Convention ของทีม

> [!note] วิธีใช้
> ก็อปไฟล์นี้ไปไว้ที่ `.claude/commands/refactor.md` ในโปรเจค แล้วพิมพ์ `/refactor src/path/file.ts`
> แก้ส่วน "Context ของทีม" ให้ตรง stack จริงก่อนใช้

## Context ที่ Claude ต้องรู้ (แก้ให้ตรงทีม)
- **Tech stack:** <เช่น TypeScript + React + Node, .NET, Java Spring>
- **Coding style:** <เช่น ESLint config X, naming = camelCase, max function length>
- **ห้ามเปลี่ยน:** public API, พฤติกรรมเดิม (behavior), database schema, test ที่ผ่านอยู่แล้ว

## สิ่งที่ต้องทำ
1. อ่านและอธิบายโค้ดใน $ARGUMENTS ว่าทำอะไร
2. หา code smell และ potential bug
3. เสนอวิธี refactor พร้อมเหตุผล
4. ทำ refactor โดยคง behavior เดิม
5. รัน test ที่มีอยู่ให้ผ่านครบ ถ้าไม่มี ให้เขียนเพิ่มก่อน

## Checklist ก่อนถือว่าเสร็จ
- [ ] อธิบายปัญหาก่อน ค่อยแก้ (ไม่แก้เงียบๆ)
- [ ] ไม่เปลี่ยน public API / behavior
- [ ] test ผ่านครบหลัง refactor
- [ ] โค้ดเข้ากับ convention ที่ระบุไว้ด้านบน

## Output format
อธิบายปัญหาที่เจอ → รายการการเปลี่ยนแปลง → โค้ดที่แก้แล้ว → ผลการรัน test

## Links
[[03 Lab1 Refactor]] · [[Lab1 Instruction Sheet]] · [[CLAUDE]]
