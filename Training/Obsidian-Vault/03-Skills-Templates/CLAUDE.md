# CLAUDE.md — Project Instructions Template

> [!note] วิธีใช้
> ก็อปไฟล์นี้ไปไว้ที่ **root ของโปรเจค** (ชื่อ `CLAUDE.md`). Claude Code จะอ่านอัตโนมัติทุก session → ทุก prompt ของทุกคนในทีมแม่นขึ้นโดยไม่ต้องบอกซ้ำ. แก้ทุก `<...>` ให้ตรงโปรเจคจริง แล้วลบส่วนที่ไม่ใช้.

> [!tip] หลักการ
> ใส่เฉพาะสิ่งที่ **เปลี่ยนพฤติกรรม Claude จริง** อย่าใส่ทุกอย่าง — CLAUDE.md ที่ยาวเกินจะถูกมองข้าม

---

## Project Overview
<โปรเจคนี้คืออะไร ทำหน้าที่อะไร 2-3 บรรทัด>

## Tech Stack
- **ภาษา/Framework:** <เช่น TypeScript, React 18, Node 20, Express>
- **Database:** <เช่น PostgreSQL + Prisma>
- **Test:** <เช่น Vitest>
- **Build/Run:** <คำสั่งหลัก เช่น `npm run dev`, `npm test`, `npm run build`>

## Coding Conventions
- **Naming:** <ไฟล์ kebab-case, component PascalCase, ฟังก์ชัน camelCase>
- **Folder structure:** <controller → service → repository, test อยู่ข้างไฟล์>
- **Import:** <absolute import จาก @/, ห้าม relative ลึกเกิน 2 ชั้น>

## Do
- เขียน test ทุก feature ใหม่ (TDD)
- ใส่ error handling + logging เสมอ
- ทำตาม pattern ของไฟล์ที่มีอยู่แล้ว
- อธิบายการเปลี่ยนแปลงก่อนแก้โค้ดชิ้นใหญ่ (plan-first)

## Don't
- ห้ามเปลี่ยน public API โดยไม่บอก
- ห้าม log ข้อมูล PII / secret
- ห้ามเพิ่ม dependency ใหม่โดยไม่ถาม
- ห้ามแก้ไฟล์ config/migration โดยไม่ยืนยัน

## Team Skills (`.claude/commands/`)
| Skill | ใช้ทำอะไร |
|---|---|
| `/refactor` | refactor ตาม convention → [[refactor]] |
| `/review` | code review แบบ senior → [[review]] |
| `/doc` | เขียน doc จากโค้ดจริง → [[doc]] |
| `/feature` | สร้าง feature ใหม่ plan-first → [[feature]] |
| `/test` | generate test ครอบคลุม edge case → [[test]] |

## Verify เสมอ (เสา 🤝 Trust)
สิ่งที่ Claude ทำแล้วคนต้องตรวจก่อน merge: <เช่น migration, security logic, ตัวเลข performance, payment flow>

## Links
[[09 Lab4 Skills Library SOP]] · [[Lab4 Instruction Sheet]] · [[06 Prompt Engineering]]
