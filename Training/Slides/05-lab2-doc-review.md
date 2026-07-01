# Session 05 · Lab 2: Documentation & Code Review

60 นาที · เสาหลัก 👥 Skills/SOP + 🤝 ไร้รอยต่อ Trust

---

## หน้า 1 — เขียน README จากโค้ดจริง แล้วเซฟเป็น `/doc`

```text
อ่านทั้ง module Application/Features/Demo/DEMO01/ แล้วเขียน README ให้ครบ:
ภาพรวม, วิธีติดตั้ง, วิธีใช้, ตัวอย่างโค้ด, ข้อควรระวัง
เขียนเฉพาะสิ่งที่อ่านจากโค้ดจริง ห้ามเดา
```

พอได้ผลที่พอใจ ต่อทันที:

```text
เก็บ prompt นี้เป็น .claude/commands/doc.md รับ path เป็น $ARGUMENTS
```

**บรรทัดปิดหน้า:** *"ได้ README ครั้งเดียว แต่ได้ /doc ไว้ใช้ทุกโมดูลที่เหลือ"*

---

## หน้า 2 — Review PR แบบ Senior Dev แล้วเซฟเป็น `/review`

```text
ทำ code review commit de1f8bb (DEMO01 Save handler) แบบ senior dev:
หา security issue, performance problem, และจุดที่ผิด convention
จัดลำดับความสำคัญ critical → minor
```

ใช้ commit จริงที่แก้ risky pattern ใน Save handler (Session ก่อนหน้า) เป็นเคส — เห็นได้ว่า Claude จับประเด็นเดียวกับที่ทีมแก้จริงได้ไหม พอเห็นผลถูกใจ เก็บ prompt นี้เป็น `.claude/commands/review.md` รับ target เป็น `$ARGUMENTS` แล้วครั้งต่อไปพิมพ์แค่:

```text
/review commit de1f8bb
```

**บรรทัดปิดหน้า:** *"PR จริงในโปรเจคตัวเอง ดีกว่าตัวอย่างจากเน็ตเสมอ"*

---

## หน้า 3 — Generate Test Case จาก Spec แล้วเซฟเป็น `/testcase`

```text
อ่าน spec.md แล้วระบุ test case ที่ต้องผ่านให้ครบ ก่อนเริ่มเขียน unit test:
แยกเป็น happy path, edge case, validation ที่ spec ระบุไว้
บอก input และ expected output/behavior สั้นๆ เป็นข้อๆ ห้ามเดาเคสที่ spec ไม่ได้พูดถึง
```

รันหลังมี spec.md แล้ว (ต่อจาก `/spec` ใน Lab 1) — ได้ list test case แยก happy path / edge case / validation พร้อมก่อนเขียน unit test จริงตาม TDD (CLAUDE.md ขั้นตอน 3) เก็บ prompt นี้เป็น `.claude/commands/testcase.md` แล้วครั้งต่อไปพิมพ์แค่:

```text
/testcase
```

**บรรทัดปิดหน้า:** *"มี spec ก่อน มี testcase ก่อนเขียนโค้ด ไม่ใช่เขียนโค้ดแล้วค่อยนึกเคสทีหลัง"*

---

## หน้า 4 — API Doc แบบ OpenAPI Spec

```text
เขียน API documentation แบบ OpenAPI spec จาก Web/Controllers/Demo/Demo01Controller.cs
```

โชว์ endpoint จริงของ DEMO01 (List/Detail/Save/Delete) ถูกแปลงเป็น OpenAPI path/schema ตรงจาก route + DTO จริง ไม่ใช่ boilerplate ทั่วไป

**บรรทัดปิดหน้า:** *"controller เดียว ได้ทั้ง endpoint และ doc ที่ตรงกันเป๊ะ เพราะอ่านจากซอร์สโค้ดจริง"*

---

## หน้า 5 — Trust: เปรียบเทียบกับงานคน

```text
เทียบ README/review ที่ Claude เขียนกับของที่ทีมเคยเขียนเอง (หรือ mental model เดิม):
ตรงไหนเชื่อได้เลย ตรงไหนต้อง verify ก่อนใช้จริง
```

ให้แต่ละทีมชี้จุดที่ Claude พลาดหรือมองข้าม (เช่น security issue เฉพาะ business context ที่ไม่มีในโค้ด) แล้วบันทึกไว้เป็นบทเรียน — Claude เป็นด่านแรก ไม่ใช่ด่านสุดท้าย คนยัง verify ส่วน critical

**บรรทัดปิดหน้า:** *"เชื่อ Claude ได้เยอะ แต่ การตัดสินใจสุดท้ายยังเป็นของคน"*
