# Session 02 · Claude Code Skills คืออะไร?

09:30 · 15 นาที · เสาหลัก 👥 Skills/SOP ของทีม

---

## หน้า 1 — Skill คืออะไร

```
`.claude/commands/ชื่อ.md` = 1 ไฟล์ = 1 Skill

prompt ที่ดี เขียนครั้งเดียว → เรียกซ้ำได้ตลอดด้วย /ชื่อ
```

**ตัวอย่าง: `.claude/commands/hello.md`**

```
ทักทายผู้ใช้เป็นภาษาไทยแล้วสรุปว่าโปรเจคนี้เขียนด้วยภาษาอะไร
```

พิมพ์ `/hello` ใน Claude Code → ทำงานทันที

| ก่อนมี Skill | หลังมี Skill |
|---|---|
| พิมพ์ prompt ยาวเดิมทุกวัน | พิมพ์ `/hello` |

| ปัญหา | แก้ |
| --- | --- |
| พิมพ์ `/hello` แล้วไม่ขึ้น | เช็คไฟล์อยู่ `.claude/commands/` (ไม่ใช่ `.claude/` เฉยๆ) แล้ว restart session |
| `$ARGUMENTS` ไม่แทนค่า | สะกดตัวพิมพ์ใหญ่ทั้งหมด `$ARGUMENTS` |

**บรรทัดปิดหน้า:** *"prompt ดีครั้งเดียว กลายเป็นเครื่องมือถาวรของทีม"*

---

## หน้า 2 — เพิ่ม `$ARGUMENTS`

```
แก้ hello.md เป็น:

อธิบายไฟล์ $ARGUMENTS ให้สั้นๆ ว่าทำอะไร และมีจุดเสี่ยงอะไร
```

```text
/hello Application/Features/Demo/DEMO01/Save.cs
```

→ Claude อ่านไฟล์นั้นให้เลย ไม่ต้อง copy paste เข้ามาเอง

**บรรทัดปิดหน้า:** *"$ARGUMENTS แปลง Skill ให้ใช้ซ้ำได้กับไฟล์ไหนก็ได้"*

---

## หน้า 3 — Commands vs CLAUDE.md

| เปรียบเทียบ | `/command` | `CLAUDE.md` |
| --- | --- | --- |
| ใช้เมื่อ | เรียกเฉพาะกิจ ตอนต้องการ | ถาวร Claude อ่านอัตโนมัติทุกครั้ง |
| ตัวอย่าง | `/hello`, `/refactor`, `/review` | stack, convention, do/don't |

`.claude/` อยู่ใน **git** → commit แล้วทั้งทีมได้ Skill เดียวกันทันที

**บรรทัดปิดหน้า:** *"ultra smooth สามารถใช้ได้ทั้งทีม"*

---

## หน้า 4 — ตัวอย่าง Skill ที่จะได้สร้างเองวันนี้

```text
/spec       เคลียร์ requirement ก่อนเขียน spec.md
/testcase   list test case จาก spec.md ก่อนเขียนโค้ด
/test       เขียน unit test จาก spec.md ก่อน implement
/review     หา security/performance issue ก่อน commit
/doc        เขียน README จากโค้ดจริง
/feature    วาง architecture จาก spec.md
/refactor   จัดโครงโค้ดเดิมให้อ่านง่ายขึ้น คงพฤติกรรมเดิม
```

6 อันแรกจะถูกสร้างเองสดๆ ทีละตัวตลอดวัน (Lab 1 ถึง Lab 4) ไม่มีของสำเร็จรูปให้ copy `/refactor` มีให้ใช้แล้วเป็น reference เพราะไม่มี Lab ไหนสอนสร้างมันสดๆ วันนี้ ทุกทีมเขียน prompt เอง เห็นผลดีค่อยเซฟเป็น skill

**บรรทัดปิดหน้า:** *"skill ที่ดีที่สุด คือ skill ที่ทีมเห็นมันทำงานจริงมาก่อนแล้ว"*
