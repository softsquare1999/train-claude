# Agenda — Claude Code Ultra Smooth Workshop (as delivered)

อ้างอิงจาก [Workshop Overview](Obsidian-Vault/00-Overview/Workshop%20Overview.md) แต่ปรับให้ตรงกับสิ่งที่สร้างจริงใน `Training/Slides/` วันนี้ — บาง session ถูกข้ามหรือรวมเข้ากับ session อื่นตามการตัดสินใจระหว่างทำ (ดูคอลัมน์หมายเหตุ)

| เวลา (ประมาณ) | Session | ไฟล์สไลด์ | สถานะ |
|---|---|---|---|
| 09:00 (30 นาที) | 01 · Kickoff Mindset | [01-kickoff-mindset.md](Slides/01-kickoff-mindset.md) | พร้อมใช้ |
| 09:30 (15 นาที) | 02 · Claude Code Skills คืออะไร | [02-claude-code-skills.md](Slides/02-claude-code-skills.md) | พร้อมใช้ |
| 09:45 (60 นาที) | 03 · Lab 1: เพิ่ม Validation ให้ DEMO01 | [03-lab1.md](Slides/03-lab1.md) | พร้อมใช้ |
| 10:45 (30 นาที) | 04 · Demo: End-to-End Workflow | [04-demo-end-to-end.md](Slides/04-demo-end-to-end.md) | พร้อมใช้ |
| 11:15 (60 นาที) | 05 · Lab 2: Documentation & Code Review | [05-lab2-doc-review.md](Slides/05-lab2-doc-review.md) | พร้อมใช้ |
| 12:15 | พักกลางวัน | — | — |
| 13:15 | ~~06 · Prompt Engineering~~ | ไม่มีไฟล์ | **ข้าม** — เนื้อหาถูกรวมเข้า Session 01 แล้ว (สูตร 4 คำ, Chain of Thought, CLAUDE.md, Live Fix exercise) |
| 13:15 (75 นาที) | 07 · Lab 3: สร้าง Feature ใหม่ | [07-lab3-feature-development.md](Slides/07-lab3-feature-development.md) | พร้อมใช้ |
| 14:30 | ~~08 · Advanced Architecture~~ | ไม่มีไฟล์ | **ข้าม** ตามการตัดสินใจของทีม |
| 14:30 (45 นาที) | 09 · Lab 4: Team Skills Library & SOP | [09-lab4-skills-library-sop.md](Slides/09-lab4-skills-library-sop.md) | พร้อมใช้ |
| 15:15 (30 นาที) | 10 · Showcase & Next Steps | ไม่มีไฟล์ | **ยังไม่สร้าง** — ใช้เนื้อหาจาก [10 Showcase Wrapup](Obsidian-Vault/01-Sessions/10%20Showcase%20Wrapup.md) ของ vault ไปพลางก่อน |

จบวันประมาณ 15:45 (สั้นกว่าแผนเดิม 6 ชม. เพราะข้าม Session 06 และ 08)

## Skill ที่สร้างสะสมตลอดวัน (`.claude/commands/`)

ลำดับการเกิดจริงตาม session ที่สร้าง ใช้เป็น reference เวลาสอนว่า ณ session ไหน ผู้เข้าร่วมควรมี skill อะไรอยู่แล้วบ้าง:

| Skill | สร้างใน | ใช้ทำอะไร |
|---|---|---|
| `/hello` | Session 02 | อธิบายไฟล์ / แนะนำโปรเจค |
| `/refactor` | Session 02 | จัดโครงโค้ดเดิมให้อ่านง่ายขึ้น คงพฤติกรรมเดิม (แจกเป็น reference พร้อมใช้ ไม่มี Lab ไหนสอนสร้างสดๆ) |
| `/spec` | Session 03 (Lab 1) | เคลียร์ requirement ก่อนเขียน spec.md |
| `/doc` | Session 05 (Lab 2) | เขียน README จากโค้ดจริง |
| `/review` | Session 05 (Lab 2) | code review แบบ senior dev (รวม logic ของ `/scrutinize` เดิมไว้ในตัวแล้ว) |
| `/testcase` | Session 05 (Lab 2) | list test case จาก spec.md ก่อนเขียน unit test |
| `/feature` | Session 07 (Lab 3) | วาง architecture จาก spec.md (ปฏิเสธถ้ายังไม่มี spec.md) |
| `/test` | Session 07 (Lab 3) | เขียน failing test จาก spec.md + test case ก่อน implement |

**สำคัญ:** Session 03 (Lab 1) ใช้ได้แค่ `/hello` กับ `/spec` เท่านั้น (`/refactor` มีอยู่แล้วแต่ไม่เกี่ยวกับโจทย์ validation ของ Lab 1) — `/testcase`, `/review`, `/feature`, `/test` ยังไม่มีอยู่ตอนนั้น ห้ามสั่งใน Lab 1 ก่อนเกิดจริงใน Lab 2/3

## หมายเหตุการตัดสินใจระหว่างทาง

- **`/refactor`** สร้างไว้ตาม vault template (`03-Skills-Templates/refactor.md`) แล้วเป็น reference พร้อมใช้ ไม่มี Lab ไหนในวันนี้สอนสร้างมันสดๆ (Session 03 เปลี่ยนเป็นโจทย์ validation ไม่ใช่ refactor แล้ว)
- **`/scrutinize`** (project-local skill เดิม) ถูก**ลบและรวม logic เข้า `/review`** แล้ว — ที่ใดใน CLAUDE.md หรือสไลด์เก่าที่เคยพูดถึง `/scrutinize` ได้แก้เป็น `/review` ทั้งหมด
- ทั้ง 5 skill ที่ชื่อซ้ำกับ vault (`refactor`, `doc`, `review`, `feature`, `test`) ถูกเทียบกับ `03-Skills-Templates/*` แล้วปรับ `.claude/commands/*.md` ให้มี numbered steps, checklist, และ output format ชัดเจนแบบ vault แต่ยังอ้างอิง `CLAUDE.md`/`spec.md` แบบไดนามิกของโปรเจคจริงไว้ (ไม่ใช้ placeholder `<ระบุ...>` แบบ vault เพราะโปรเจคนี้มี context จริงอยู่แล้ว)
- Bug 2 จุดที่ปลูกไว้ใน `DEMO01` สำหรับ demo หา bug จาก production log (`List.cs` service_type filter, `Detail.cs` uuid lookup) **ยังอยู่ในโค้ดจริงบน branch `feature/training`** — ห้าม merge เข้า `develop` ก่อน revert
