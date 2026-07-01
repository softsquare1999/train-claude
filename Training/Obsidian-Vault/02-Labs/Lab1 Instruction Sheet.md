---
tags: [workshop, lab, ultra-smooth]
lab-number: 1
duration: 60
tools-required: [Claude Code, Codebase จริงของทีม, Git]
---

# Lab 1 — Refactor โค้ดจริง + สร้าง /refactor

> [!note] เสา 🚀 เริ่มง่าย + 👥 Skills ของทีม
> คู่มือสำหรับผู้เข้าร่วม — Session: [[03 Lab1 Refactor]]

## เป้าหมาย Lab นี้

เอาโค้ดจริงที่ "ยุ่งเหยิงที่สุด" ของทีมมาให้ Claude วิเคราะห์ หา bug, refactor, เขียน test — แล้วเก็บ prompt ที่ดีที่สุดเป็น `/refactor` ที่ใช้ซ้ำได้ทั้งทีม. จบ Lab คุณจะมีโค้ดที่สะอาดขึ้น 1 ไฟล์ + Skill 1 ตัว.

## สิ่งที่ต้องเตรียม

> [!tip] Checklist ก่อนเริ่ม
> - [ ] Claude Code login ได้ (ดู [[Pre-workshop Checklist]])
> - [ ] เปิดโปรเจคจริงใน Claude Code แล้ว
> - [ ] เลือกไฟล์ 1 ไฟล์ที่รก/ซับซ้อน (ไม่ใหญ่เกิน ~300 บรรทัด)
> - [ ] รู้ว่าโปรเจคใช้ test framework อะไร

## ขั้นตอน

> [!example] Step 1 — ให้ Claude วินิจฉัย
> ```
> อธิบายโค้ดในไฟล์นี้ว่าทำอะไร, หา code smell และ potential bug,
> เสนอวิธี refactor พร้อมเหตุผล — อธิบายก่อน ยังไม่ต้องแก้
> ```

> [!example] Step 2 — เขียน Test
> ```
> เขียน unit test ครอบคลุม edge case ของฟังก์ชันนี้
> ใช้ framework เดียวกับที่โปรเจคใช้อยู่ แล้วรัน test ให้ผ่าน
> ```

> [!example] Step 3 — Refactor
> ```
> refactor ตามที่เสนอ โดยห้ามเปลี่ยน public API หรือพฤติกรรมเดิม
> ให้ test ที่เขียนไว้ยังเขียวทั้งหมด
> ```

> [!example] Step 4 — บันทึกเป็น /refactor
> สร้างไฟล์ `.claude/commands/refactor.md` (ก็อปโครงจาก [[refactor]]) เก็บ prompt ที่เวิร์กที่สุด

> [!example] Step 5 — ทดสอบ Skill
> เปิดไฟล์ที่ 2 แล้วพิมพ์ `/refactor` → ดูว่าได้ผล consistent ไหมโดยไม่ต้อง prompt ยาว

## Output ที่คาดหวัง

> [!tip] ทำถูกแล้วจะได้
> - ไฟล์ที่ refactor แล้ว test ผ่านครบ
> - `.claude/commands/refactor.md` ที่ใช้ได้จริง
> - `/refactor` ให้ผลใกล้เคียงกันกับไฟล์ที่ 2

## ถ้าติดปัญหา

> [!warning] Troubleshooting
> - **Claude เปลี่ยนพฤติกรรมโค้ด** → เพิ่ม "ห้ามเปลี่ยน behavior/API" แล้วให้รัน test ยืนยัน
> - **ไฟล์ใหญ่เกิน context** → ชี้เฉพาะฟังก์ชัน หรือพิมพ์ `/compact`
> - **`/refactor` ไม่ขึ้น** → ไฟล์ต้องอยู่ `.claude/commands/`, restart session

## บันทึกผล

> [!note] กรอกลง [[Measurement Template]]
> - ไฟล์ที่เลือก: __________
> - เวลาปกติถ้าทำเอง: ___ นาที | เวลาที่ใช้ Claude: ___ นาที
> - จำนวนรอบ prompt กว่าจะได้ของที่ใช้ได้: ___
> - Bug ที่ Claude หาเจอ: ___ จุด
> - สิ่งที่เรียนรู้ / จุดสะดุดที่แก้ได้: __________

## Links
[[03 Lab1 Refactor]] · [[refactor]] · [[02 Claude Code Skills Intro]] · [[Measurement Template]]
