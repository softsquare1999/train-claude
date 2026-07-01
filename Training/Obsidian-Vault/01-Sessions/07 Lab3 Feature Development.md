---
tags: [workshop, session, claude, ultra-smooth, lab]
duration: 75
type: lab
materials: [Codebase จริง, Feature ที่จะทำใน Sprint ถัดไป, Claude Code, [[Lab3 Instruction Sheet]]]
---

# 07 Lab 3: สร้าง Feature ใหม่ในโปรเจคจริง

> [!note] เสาหลัก: ⚡ ไร้สะดุด + 👥 Skills/SOP
> Lab ที่ให้ผลจับต้องได้ที่สุด — สร้าง feature จริงจาก Sprint ถัดไป ตั้งแต่วางสถาปัตยกรรม → implement → test โดยใช้ plan-first เพื่อไม่สะดุด

## Overview

แต่ละทีมเลือก feature ขนาดกลาง (ปกติ 2-3 ชม.) ที่จะทำใน Sprint ถัดไป แล้วใช้ Claude Code ช่วยทำตั้งแต่ต้นจนจบ ด้วยแนวทาง **plan ก่อน → TDD → implement**. จบด้วยการ capture workflow เป็น `/feature` + `/test` ของทีม.

> รายละเอียดผู้เข้าร่วม → [[Lab3 Instruction Sheet]]

## Learning Objectives

- ใช้ Claude วาง architecture และ file structure ก่อน implement
- Generate boilerplate จาก requirement ภาษาธรรมดา
- Implement feature พร้อม error handling และ logging
- สร้าง `/feature.md` และ `/test.md` ตาม convention ของโปรเจค

## Step-by-Step Guide

> [!example] 1. Plan ก่อน (เสา ⚡)
> ```
> ฉันจะเพิ่ม feature: <อธิบาย requirement ภาษาไทย>
> วางแผน architecture และ file structure ก่อน อย่าเพิ่งเขียนโค้ด
> บอกว่าจะสร้าง/แก้ไฟล์ไหนบ้าง และ data flow เป็นยังไง
> ```
> รีวิวแผนก่อนอนุมัติ — แก้แผนถูกกว่าแก้โค้ด

> [!example] 2. TDD — Test ก่อน Code
> ```
> เขียน test สำหรับ feature นี้ก่อน ตาม convention ของโปรเจค
> ครอบคลุม happy path และ edge case หลัก
> ```

> [!example] 3. Implement ให้ test เขียว
> ```
> Implement feature ให้ test ผ่านทั้งหมด พร้อม error handling และ logging
> ทำตาม pattern เดิมของโปรเจค
> ```

> [!warning] 4. วัดเวลา (KPI) + รายงาน %
> จดเวลาจริงเทียบประมาณการปกติ. หลัง Lab ทุกทีมรายงานว่าทำได้กี่ % ของ feature → [[Measurement Template]]

> [!example] 5. Capture เป็น Skill
> สร้าง `.claude/commands/feature.md` (ดู [[feature]]) ระบุ stack, naming convention, folder structure ของโปรเจค + `.claude/commands/test.md` (ดู [[test]]). ทดสอบกับ feature สั้นอีกอัน — output consistent ไหม?

## Hands-on Activity

- เลือก feature ขนาดกลาง → plan → test → implement
- สร้าง `/feature` + `/test` ของทีม → ทดสอบซ้ำ
- รายงาน % ความสำเร็จ + เวลาจริง vs ประมาณการ

## Common Issues

> [!warning]
> - **feature ใหญ่เกิน** → เตือนตั้งแต่เลือก: ไม่เกิน 2-3 ชม.ปกติ แตกย่อยถ้าจำเป็น
> - **Claude หลุด pattern โปรเจค** → ใส่ตัวอย่างไฟล์ที่มีอยู่ใน prompt หรือพึ่ง CLAUDE.md
> - **โค้ดเยอะจน context เต็มกลางทาง** → `/compact` ระหว่าง step

## Facilitator Notes

> [!note]
> - Lab นี้ "ให้ผลดีที่สุด เพราะเห็นผลจับต้องได้ชัด" — ปล่อยให้ทีมลุยแต่คุมเวลา
> - `/feature` ของแต่ละทีม **ต่างกันได้ ซึ่งถูกต้อง** — มันคือภาษาของทีมนั้น
> - ดัน plan-first ทุกทีม — ทีมที่ข้ามแผนมักสะดุดกลางทาง (ใช้เป็นบทเรียนสด)

## Links

- [[Lab3 Instruction Sheet]] — คู่มือผู้เข้าร่วม
- [[06 Prompt Engineering]] — เทคนิคที่ใช้ใน Lab นี้
- [[feature]] · [[test]] — templates
- [[08 Advanced Architecture]] — Session ถัดไป
- [[Measurement Template]] — บันทึกผล
