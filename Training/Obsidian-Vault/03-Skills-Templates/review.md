ทำ code review สำหรับ $ARGUMENTS แบบ senior developer ตาม standard ของทีม

# /review — Code Review แบบ Senior Dev

> [!note] วิธีใช้
> วางที่ `.claude/commands/review.md` แล้วพิมพ์ `/review src/api/users.ts` หรือ `/review` (ทั้ง PR/diff ปัจจุบัน)

## Context ที่ Claude ต้องรู้ (แก้ให้ตรงทีม)
- **Tech stack:** <ระบุ>
- **Standard ของทีม:** <เช่น ต้องมี error handling, ห้าม log ข้อมูล PII, ใช้ prepared statement>
- **สิ่งที่ทีมแคร์เป็นพิเศษ:** <เช่น security > performance > readability>

## สิ่งที่ต้องตรวจ
1. **Security** — injection, secret หลุด, auth/authz, PII
2. **Performance** — N+1 query, loop ซ้อน, memory leak
3. **Correctness** — edge case, null/undefined, error handling
4. **Convention** — naming, structure, ตาม style ทีม

## Checklist
- [ ] จัดลำดับ issue: 🔴 critical → 🟡 major → 🟢 minor
- [ ] แต่ละ issue บอก ไฟล์:บรรทัด + เหตุผล + วิธีแก้
- [ ] แยกชัดว่าอันไหน "ต้องแก้" vs "ข้อเสนอแนะ"
- [ ] ไม่ comment เรื่อง style ที่ linter จับได้อยู่แล้ว

## Output format
สรุปภาพรวม 1-2 บรรทัด → รายการ issue เรียงตามความสำคัญ (พร้อม location + fix) → verdict: approve / request changes

## Links
[[05 Lab2 Documentation Review]] · [[Lab2 Instruction Sheet]] · [[doc]]
