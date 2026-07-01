---
tags: [workshop, lab, ultra-smooth]
lab-number: 2
duration: 60
tools-required: [Claude Code, Codebase จริง, PR จริง, Git]
---

# Lab 2 — Documentation & Code Review + /review /doc

> [!note] เสา 👥 Skills + 🤝 Trust
> คู่มือผู้เข้าร่วม — Session: [[05 Lab2 Documentation Review]]

## เป้าหมาย Lab นี้

ให้ Claude เขียน doc คุณภาพสูงและ review PR จริงในเวลาสั้น แล้วเก็บเป็น `/review` + `/doc` ที่ฝัง standard ของบริษัท — ครั้งหน้า review/เขียน doc ด้วยมาตรฐานเดียวกันทั้งทีมโดยไม่ต้องพิมพ์ prompt ยาว.

## สิ่งที่ต้องเตรียม

> [!tip] Checklist
> - [ ] เลือก 1 module สำหรับเขียน README/API doc
> - [ ] เลือก PR จริง 1 ตัว (ของบริษัทยิ่งดี) สำหรับ review
> - [ ] มี `/refactor` จาก [[Lab1 Instruction Sheet|Lab 1]] อยู่ใน `.claude/commands/` แล้ว

## ขั้นตอน

> [!example] Step 1 — เขียน README
> ```
> อ่านทั้ง module นี้แล้วเขียน README ให้ครบ: ภาพรวม, ติดตั้ง, วิธีใช้,
> ตัวอย่างโค้ด, ข้อควรระวัง — เขียนเฉพาะที่อ่านจากโค้ดจริง ห้ามเดา
> ```

> [!example] Step 2 — API Doc
> ```
> เขียน API documentation แบบ OpenAPI spec จาก controller นี้
> ```

> [!example] Step 3 — Review PR
> ```
> ทำ code review PR นี้แบบ senior dev: หา security issue, performance
> problem, จุดผิด convention — จัดลำดับ critical → minor
> ```

> [!example] Step 4 — บันทึก /review + /doc (มี $ARGUMENTS)
> สร้าง `.claude/commands/review.md` (โครงจาก [[review]]) และ `doc.md` (จาก [[doc]]) ที่รับ path ผ่าน `$ARGUMENTS`

> [!example] Step 5 — ทดสอบ
> ```
> /review src/api/users.ts
> ```
> ได้ผลทันทีไหมโดยไม่ต้อง prompt ซ้ำ?

## Output ที่คาดหวัง

> [!tip]
> - README + API doc ของ 1 module
> - รายการ comment review ที่จัดลำดับแล้ว
> - `/review` + `/doc` ที่ใช้ `$ARGUMENTS` ได้จริง

## ถ้าติดปัญหา

> [!warning] Troubleshooting
> - **doc generic/ยาวเกิน** → เพิ่ม "เฉพาะที่อ่านจากโค้ด ห้ามเดา"
> - **review พลาด** → เสา 🤝: Claude คือด่านแรก คน verify ส่วน critical
> - **`$ARGUMENTS` ไม่แทนค่า** → สะกดตัวพิมพ์ใหญ่ทั้งหมด

## บันทึกผล

> [!note] กรอกลง [[Measurement Template]]
> - บรรทัด doc ที่ Claude สร้าง: ___
> - issue ที่ review เจอ: ___ (critical ___ / minor ___)
> - เวลาปกติ vs Claude: ___ / ___ นาที
> - จำนวนรอบ prompt: ___
> - จุดที่ต้อง verify เอง: __________

## Links
[[05 Lab2 Documentation Review]] · [[review]] · [[doc]] · [[Measurement Template]]
