เขียน documentation สำหรับ $ARGUMENTS จากโค้ดจริง ห้ามเดาสิ่งที่อ่านไม่ได้จากโค้ด

# /doc — Generate Documentation

> [!note] วิธีใช้
> วางที่ `.claude/commands/doc.md` แล้วพิมพ์ `/doc src/services/payment.ts` หรือ `/doc src/api/` (ทั้ง module)

## Context ที่ Claude ต้องรู้ (แก้ให้ตรงทีม)
- **รูปแบบ doc ที่ทีมใช้:** <เช่น README markdown, JSDoc/TSDoc, OpenAPI spec>
- **ภาษา:** <ไทย / อังกฤษ / ผสม>
- **ที่เก็บ doc:** <เช่น /docs, inline comment, wiki>

## สิ่งที่ต้องทำ
1. อ่านโค้ดใน $ARGUMENTS ให้เข้าใจจริง
2. เขียน doc ครอบคลุม: ภาพรวม, วิธีใช้, parameter/return, ตัวอย่าง, ข้อควรระวัง
3. ถ้าเป็น API → เขียน OpenAPI spec จาก controller/route
4. เขียนเฉพาะสิ่งที่ยืนยันได้จากโค้ด — สิ่งไหนไม่แน่ใจให้ทำเครื่องหมาย TODO ไว้

## Checklist
- [ ] ไม่เดา behavior ที่อ่านจากโค้ดไม่ได้
- [ ] มีตัวอย่างการใช้งานจริงอย่างน้อย 1
- [ ] ระบุ edge case / error ที่ผู้ใช้ควรรู้
- [ ] ตรงรูปแบบ doc ที่ทีมใช้

## Output format
ตามรูปแบบที่ระบุด้านบน (README / TSDoc / OpenAPI) — พร้อมก็อปไปวางได้เลย

## Links
[[05 Lab2 Documentation Review]] · [[Lab2 Instruction Sheet]] · [[review]]
