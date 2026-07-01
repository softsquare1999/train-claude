---
tags: [workshop, session, claude, ultra-smooth, lab]
duration: 60
type: lab
materials: [Codebase จริงของแต่ละทีม, Claude Code, Timer จับเวลา, [[Lab1 Instruction Sheet]]]
---

# 03 Lab 1: Refactor โค้ดจริงด้วย Claude

> [!note] เสาหลัก: 🚀 เริ่มง่าย + 👥 Skills/SOP
> Lab แรกของวัน — เป้าหมายคือให้ทุกคน (รวม junior) ได้ผลจับต้องได้ใน 1 ชม. และเดินออกมาพร้อม `/refactor` ของทีม

## Overview

แต่ละทีมเอา **module/function จริง** จากโปรเจคที่กำลังทำมาให้ Claude วิเคราะห์ หา code smell, potential bug, เสนอวิธี refactor พร้อมคำอธิบาย และ generate unit test. จบด้วยการบันทึก prompt ที่ดีที่สุดเป็น `/refactor` Skill แล้วทดสอบกับไฟล์ที่ 2.

> รายละเอียดขั้นตอนสำหรับผู้เข้าร่วม → [[Lab1 Instruction Sheet]]

## Learning Objectives

- ใช้ Claude Code เปิด codebase และเดินทางใน project ได้
- ให้ Claude วิเคราะห์ code quality, หา code smell และ potential bug
- Generate unit test ครอบคลุม edge case อัตโนมัติ
- สร้าง `/refactor` Skill ของทีมเพื่อใช้ซ้ำทุก module

## Step-by-Step Guide

> [!tip] 0. เลือกไฟล์ให้ smooth
> ให้แต่ละทีมเลือก **1 ไฟล์ที่ "ยุ่งเหยิงที่สุด"** แต่ไม่ใหญ่เกิน — ถ้าใหญ่ไป Claude จะวิเคราะห์ภาพรวมได้ แต่ Lab จะไม่ทันเวลา

> [!example] 1. ให้ Claude อ่าน + วินิจฉัย
> ```
> อธิบายโค้ดในไฟล์นี้ว่าทำอะไร, หา code smell และ potential bug,
> แล้วเสนอวิธี refactor พร้อมเหตุผล — อธิบายก่อน ยังไม่ต้องแก้
> ```

> [!example] 2. Generate Test
> ```
> เขียน unit test ให้ครอบคลุม edge case ทั้งหมดของฟังก์ชันนี้
> ใช้ framework เดียวกับที่โปรเจคใช้อยู่
> ```

> [!warning] 3. วัดเวลา — ห้ามข้าม (KPI)
> จดว่า "งานนี้ปกติใช้กี่นาที vs ใช้ Claude กี่นาที" และ "กี่รอบ prompt ถึงได้ของที่ใช้ได้" → ลงใน [[Measurement Template]]

> [!example] 4. บันทึกเป็น Skill
> สร้าง `.claude/commands/refactor.md` เก็บ prompt ที่เวิร์กที่สุด (ดูโครงจาก [[refactor]]) แล้ว**ทดสอบ `/refactor` กับไฟล์ที่ 2 ทันที** — ผล consistent ไหม?

## Hands-on Activity

- เลือก 1 ไฟล์ที่ยุ่งที่สุด → วินิจฉัย → test → refactor
- สร้าง `/refactor` ของทีม → ทดสอบไฟล์ที่ 2
- บันทึกเวลา ก่อน/หลัง + จำนวนรอบ prompt

## Common Issues

> [!warning]
> - **Claude เสนอ refactor ที่เปลี่ยนพฤติกรรม** → เพิ่ม "ห้ามเปลี่ยน public API / พฤติกรรมเดิม" ใน prompt (นี่คือเสา 🤝 — verify ก่อนรับ)
> - **ไฟล์ใหญ่เกิน context** → ชี้ Claude ไปเฉพาะฟังก์ชัน หรือใช้ `/compact`
> - **Test ที่ generate รันไม่ผ่าน** → ให้ Claude รัน test แล้วแก้เอง: "รัน test แล้วแก้จนเขียว"

## Facilitator Notes

> [!note]
> - เดินช่วยทีละทีม เน้นทีมที่มี junior — ถ้า junior ทำได้ = เสา 🚀 สำเร็จ
> - ดันทุกทีมให้ "ปิดด้วย Skill" อย่าให้จบแค่ refactor ไฟล์เดียว
> - หยิบโจทย์ "งานเสียเวลาสุด" จาก [[01 Kickoff Mindset]] มาจับคู่กับไฟล์ที่ทีมเลือก

## Links

- [[Lab1 Instruction Sheet]] — คู่มือผู้เข้าร่วมฉบับเต็ม
- [[02 Claude Code Skills Intro]] — concept Skill
- [[refactor]] — template `/refactor`
- [[Measurement Template]] — บันทึกเวลา
- [[04 Demo End-to-End]] — Session ถัดไป
