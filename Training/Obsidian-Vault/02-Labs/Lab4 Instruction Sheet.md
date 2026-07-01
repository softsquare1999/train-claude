---
tags: [workshop, lab, ultra-smooth]
lab-number: 4
duration: 45
tools-required: [Claude Code, Repo ทีม + สิทธิ์ push, Skills จาก Lab 1-3, Git]
---

# Lab 4 — Team Skills Library & Claude SOP

> [!note] เสา 👥 Skills/SOP ของทีม (กิจกรรมปิด)
> คู่มือผู้เข้าร่วม — Session: [[09 Lab4 Skills Library SOP]]

## เป้าหมาย Lab นี้

รวม Skills ทั้งหมดจาก Lab 1-3 เป็น `.claude/` library ของทีม + เขียน CLAUDE.md + วาง SOP "3 งานประจำวัน" แล้ว **push ขึ้น git จริงก่อนออกจากห้อง**. จบ workshop คุณมีของที่ใช้ได้พรุ่งนี้ทันที.

## สิ่งที่ต้องเตรียม

> [!tip] Checklist
> - [ ] มี `/refactor`, `/review`, `/doc`, `/feature`, `/test` จาก Lab 1-3
> - [ ] มีสิทธิ์ push เข้า repo ทีม
> - [ ] ตกลงกันในทีมว่าใครเป็น owner ดูแล `.claude/` ต่อ

## ขั้นตอน

> [!example] Step 1 — Merge Skills
> รวมทุก `/command` เข้า branch เดียวใน `.claude/commands/` ตั้งชื่อให้สม่ำเสมอ

> [!example] Step 2 — เขียน CLAUDE.md
> สร้าง `CLAUDE.md` ที่ root (โครงจาก [[CLAUDE]]): stack, convention, do/don't ของโปรเจค

> [!example] Step 3 — วาง SOP 3 งานประจำวัน
> เลือก 3 งานที่จะให้ Claude ช่วยทุกวัน เขียน: งานไหน → ใช้ Skill ไหน → verify ยังไง

> [!example] Step 4 — Definition of Success
> เขียนเป้า: "ภายใน 2 สัปดาห์ ลด ___ ลง ___%"

> [!example] Step 5 — ทดสอบ + Push จริง
> ```
> ทดสอบ Skills Library ทั้งชุดกับ 1 scenario จริง
> ```
> แล้ว `git add .claude/ CLAUDE.md && git commit && git push` + เขียน onboarding สั้นใน wiki

## Output ที่คาดหวัง

> [!tip] ของที่ต้องเดินออกจากห้องพร้อมมี
> - `.claude/` folder ที่ **push ขึ้น repo จริงแล้ว**
> - `CLAUDE.md` ที่ root
> - SOP 3 ข้อ + Definition of Success
> - onboarding guide สั้นสำหรับ dev ใหม่

## ถ้าติดปัญหา

> [!warning] Troubleshooting
> - **ทำไม่ทัน** → commit เท่าที่มี ดีกว่าไม่ commit
> - **Skill ชื่อชนกัน** → ตกลง naming convention ก่อน merge
> - **CLAUDE.md ยาวเกิน** → เก็บเฉพาะที่เปลี่ยนพฤติกรรม Claude จริง

## บันทึกผล

> [!note] กรอกลง [[Measurement Template]]
> - จำนวน Skill ใน library: ___
> - SOP 3 ข้อ: 1) ______ 2) ______ 3) ______
> - Definition of Success: ลด ___ ลง ___% ใน 2 สัปดาห์
> - วัน/เวลา retro ที่นัดไว้: __________
> - commit hash / branch ที่ push: __________

## Links
[[09 Lab4 Skills Library SOP]] · [[CLAUDE]] · [[refactor]] · [[review]] · [[doc]] · [[feature]] · [[test]] · [[Measurement Template]]
