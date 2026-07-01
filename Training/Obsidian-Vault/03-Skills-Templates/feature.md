สร้าง feature ใหม่ตาม requirement: $ARGUMENTS — วางแผนก่อน แล้วทำตาม pattern ของโปรเจคนี้

# /feature — สร้าง Feature ใหม่ตาม Pattern ของทีม

> [!note] วิธีใช้
> วางที่ `.claude/commands/feature.md` แล้วพิมพ์ `/feature เพิ่ม endpoint export รายงานเป็น CSV`

## Context ที่ Claude ต้องรู้ (แก้ให้ตรงโปรเจค)
- **Tech stack:** <ระบุ framework, ภาษา, ORM, test framework>
- **Folder structure:** <เช่น controller → service → repository; ไฟล์ test อยู่ที่ไหน>
- **Naming convention:** <เช่น ไฟล์ kebab-case, class PascalCase>
- **ต้องมีเสมอ:** error handling, logging, input validation, test

## Workflow ที่ต้องทำ (ตามลำดับ — plan ก่อนเสมอ)
1. **Plan** — เสนอ architecture + รายการไฟล์ที่จะสร้าง/แก้ + data flow (ยังไม่เขียนโค้ด รออนุมัติ)
2. **Test first** — เขียน test ครอบคลุม happy path + edge case
3. **Implement** — เขียนโค้ดให้ test ผ่าน ตาม pattern เดิม
4. **Verify** — รัน test ทั้งหมด + ตรวจ error handling/logging

## Checklist
- [ ] เสนอแผนและรออนุมัติก่อนเขียนโค้ด
- [ ] โค้ดเข้ากับ folder structure + naming ของโปรเจค
- [ ] มี error handling + logging + validation
- [ ] test ผ่านครบ

## Output format
แผน (architecture + ไฟล์) → test → implementation → ผลรัน test

## Links
[[07 Lab3 Feature Development]] · [[Lab3 Instruction Sheet]] · [[test]] · [[CLAUDE]]
