---
tags: [workshop, lab, ultra-smooth]
lab-number: 3
duration: 75
tools-required: [Claude Code, Codebase จริง, Feature จาก Sprint ถัดไป, Git]
---

# Lab 3 — สร้าง Feature ใหม่ + /feature /test

> [!note] เสา ⚡ ไร้สะดุด + 👥 Skills
> คู่มือผู้เข้าร่วม — Session: [[07 Lab3 Feature Development]]

## เป้าหมาย Lab นี้

สร้าง feature จริงที่จะทำใน Sprint ถัดไป ตั้งแต่วาง architecture → test → implement ด้วย Claude Code แบบ plan-first (ไม่สะดุดกลางทาง) แล้วเก็บ workflow เป็น `/feature` + `/test` ของทีม.

## สิ่งที่ต้องเตรียม

> [!tip] Checklist
> - [ ] เลือก feature ขนาดกลาง (ปกติ 2-3 ชม. ไม่ใหญ่กว่านี้)
> - [ ] เขียน requirement สั้นๆ เป็นภาษาไทยได้
> - [ ] มี CLAUDE.md ร่างจาก [[06 Prompt Engineering]] (ถ้ามี)

## ขั้นตอน

> [!example] Step 1 — Plan ก่อน (อย่าข้าม)
> ```
> ฉันจะเพิ่ม feature: <requirement ภาษาไทย>
> วางแผน architecture และ file structure ก่อน อย่าเพิ่งเขียนโค้ด
> บอกว่าจะสร้าง/แก้ไฟล์ไหน และ data flow เป็นยังไง
> ```
> **รีวิวแผนก่อนอนุมัติให้เขียน**

> [!example] Step 2 — Test ก่อน (TDD)
> ```
> เขียน test สำหรับ feature นี้ก่อน ตาม convention โปรเจค
> ครอบคลุม happy path + edge case หลัก
> ```

> [!example] Step 3 — Implement
> ```
> implement ให้ test ผ่านทั้งหมด พร้อม error handling และ logging
> ทำตาม pattern เดิมของโปรเจค
> ```

> [!example] Step 4 — เก็บ /feature + /test
> สร้าง `.claude/commands/feature.md` (จาก [[feature]]) ระบุ stack/naming/folder + `test.md` (จาก [[test]])

> [!example] Step 5 — ทดสอบ Skill
> ลองสร้าง feature สั้นอีกอันด้วย `/feature` → output เข้ากับ pattern โปรเจคไหม?

## Output ที่คาดหวัง

> [!tip]
> - feature ที่ทำได้ X% พร้อม test ผ่าน
> - `/feature` + `/test` ที่ระบุ convention ของทีม
> - แผน architecture ที่ Claude วางให้ก่อน implement

## ถ้าติดปัญหา

> [!warning] Troubleshooting
> - **feature ใหญ่เกิน** → แตกย่อย เลือกแค่ส่วน core
> - **หลุด pattern โปรเจค** → ใส่ตัวอย่างไฟล์เดิมใน prompt หรือใช้ [[CLAUDE]]
> - **context เต็มกลางทาง** → `/compact` แล้วทำต่อ

## บันทึกผล

> [!note] กรอกลง [[Measurement Template]]
> - Feature: __________
> - ประมาณการปกติ: ___ ชม. | เวลาจริงกับ Claude: ___ ชม.
> - ทำได้: ___% ของ feature
> - จำนวนรอบ prompt: ___
> - plan-first ช่วยลดการสะดุดไหม: __________

## Links
[[07 Lab3 Feature Development]] · [[feature]] · [[test]] · [[CLAUDE]] · [[Measurement Template]]
