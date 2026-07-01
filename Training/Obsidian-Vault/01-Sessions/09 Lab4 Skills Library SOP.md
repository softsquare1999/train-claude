---
tags: [workshop, session, claude, ultra-smooth, lab]
duration: 45
type: lab
materials: [Repo ทีม + สิทธิ์ push, Skills จาก Lab 1-3, Claude Code, [[Lab4 Instruction Sheet]]]
---

# 09 Lab 4: Team Skills Library & Claude SOP

> [!note] เสาหลัก: 👥 Skills/SOP ของทีม (กิจกรรมปิด)
> รวม Skills จากทุก Lab เป็น `.claude/` library ของทีม + เขียน CLAUDE.md + วาง SOP ประจำวัน แล้ว **commit ขึ้น git จริงก่อนออกจากห้อง** — Output ที่นำกลับไปใช้ได้ทันที

## Overview

กิจกรรมปิด workshop. แต่ละทีมรวม `/refactor`, `/review`, `/doc`, `/feature`, `/test` ที่สร้างจาก Lab 1-3 เข้า branch เดียว, เพิ่ม `CLAUDE.md` ที่ root, กำหนด naming convention, และวาง SOP "3 งานที่จะให้ Claude ช่วยทุกวัน". Output คือ `.claude/` folder ที่พร้อม merge เข้า main.

> รายละเอียดผู้เข้าร่วม → [[Lab4 Instruction Sheet]]

## Learning Objectives

- รวม Skills ทั้งหมดเป็น Skills Library ของทีม
- เขียน [[CLAUDE]] (Project Instructions) สำหรับโปรเจคจริง
- กำหนด skill naming convention และ folder structure
- วาง metric ที่จะวัดหลังใช้ 2 สัปดาห์
- ออกแบบ onboarding guide: "Dev ใหม่ต้องรู้ Skill อะไรบ้าง?"

## Step-by-Step Guide

> [!example] 1. Merge Skills
> รวม `/refactor`, `/review`, `/doc`, `/feature`, `/test` ที่แต่ละคนสร้างเข้า branch เดียว ใน `.claude/commands/`

> [!example] 2. เขียน CLAUDE.md ที่ root
> บรรจุ stack, convention, do/don't ของโปรเจค (ดูโครงจาก [[CLAUDE]]) — context ถาวรที่ทำให้ทุก prompt ของทุกคนในทีมแม่นขึ้นทันที

> [!example] 3. กำหนด SOP — 3 งานประจำวัน
> เลือก **3 งานที่จะให้ Claude ช่วยทุกวัน** แล้วเขียนเป็น SOP สั้นๆ: งานไหน, ใช้ Skill ไหน, verify ยังไง

> [!warning] 4. Definition of Success
> กำหนดเป้าวัดได้: "ภายใน 2 สัปดาห์ เราจะลด X ลง Y%" → ลงใน [[Measurement Template]]

> [!example] 5. ทดสอบ + Commit จริง (ห้ามข้าม)
> - ทดสอบ Skills Library ทั้งชุดกับ 1 scenario จริง
> - `git add .claude/ && git commit && git push` — **ขึ้น repo จริงก่อนออกจากห้อง**
> - Document ใน internal wiki

## Hands-on Activity

- Merge Skills → เขียน CLAUDE.md → วาง SOP 3 ข้อ
- ทดสอบ library 1 scenario
- Commit `.claude/` ขึ้น git จริง + เขียน onboarding guide สั้น

## Common Issues

> [!warning]
> - **ทีมทำไม่เสร็จ** → ให้ commit เท่าที่มีก่อนออก ดีกว่าไม่ commit เลย
> - **Skill ชนกัน/ตั้งชื่อมั่ว** → ตกลง naming convention ก่อน merge
> - **CLAUDE.md ยาวเกิน** → เก็บเฉพาะสิ่งที่เปลี่ยนพฤติกรรม Claude จริง อย่าใส่ทุกอย่าง

## Facilitator Notes

> [!note]
> - **Output ต้องเป็น `.claude/` ที่ push ขึ้น git จริง** ไม่ใช่แค่ idea — บังคับให้ push ก่อนจบ
> - เดินเช็คทุกทีมว่า commit สำเร็จ
> - เชื่อมไป Showcase: "เดี๋ยวแต่ละทีมจะ present SOP นี้"

## Links

- [[Lab4 Instruction Sheet]] — คู่มือผู้เข้าร่วม
- [[CLAUDE]] — Project Instructions template
- [[refactor]] · [[review]] · [[doc]] · [[feature]] · [[test]] — Skills ที่รวม
- [[10 Showcase Wrapup]] — Session ถัดไป
- [[Measurement Template]] — Definition of Success
