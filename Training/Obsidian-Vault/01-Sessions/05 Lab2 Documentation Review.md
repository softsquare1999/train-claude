---
tags: [workshop, session, claude, ultra-smooth, lab]
duration: 60
type: lab
materials: [Codebase จริง, PR จริงจาก repo บริษัท, Claude Code, [[Lab2 Instruction Sheet]]]
---

# 05 Lab 2: Documentation & Code Review

> [!note] เสาหลัก: 👥 Skills/SOP + 🤝 ไร้รอยต่อ Trust
> ใช้ Claude สร้าง doc คุณภาพสูงและ review PR ในเวลาสั้น แล้วบันทึกเป็น `/review` + `/doc` ที่ฝัง standard ของบริษัทไว้ — ครั้งหน้าไม่ต้องพิมพ์ prompt ยาวอีก

## Overview

แต่ละทีมให้ Claude เขียน README/API doc จาก codebase จริง และ review PR จริงแบบ senior dev (หา security + performance issue). หัวใจคือ **เปลี่ยน prompt ที่ดีให้เป็น `/review` + `/doc`** พร้อม `$ARGUMENTS` เพื่อให้ทั้งทีม review ด้วยมาตรฐานเดียวกัน.

> รายละเอียดผู้เข้าร่วม → [[Lab2 Instruction Sheet]]

## Learning Objectives

- ให้ Claude เขียน README ครอบคลุมจาก codebase จริง
- Generate API documentation (OpenAPI spec) จาก source code
- วิเคราะห์ PR แล้วเสนอ comment แบบ senior dev (security + performance)
- บันทึก `/review.md` และ `/doc.md` พร้อม `$ARGUMENTS`

## Step-by-Step Guide

> [!example] 1. เขียน README จากโค้ดจริง
> ```
> อ่านทั้ง module นี้แล้วเขียน README ให้ครบ: ภาพรวม, วิธีติดตั้ง,
> วิธีใช้, ตัวอย่างโค้ด, และข้อควรระวัง
> ```

> [!example] 2. Review PR แบบ senior
> ```
> ทำ code review PR นี้แบบ senior dev:
> หา security issue, performance problem, และจุดที่ผิด convention
> จัดลำดับความสำคัญ critical → minor
> ```

> [!example] 3. API Doc
> ```
> เขียน API documentation แบบ OpenAPI spec จาก controller นี้
> ```

> [!warning] 4. Trust — เปรียบเทียบกับงานคน (เสา 🤝)
> ให้ทีมเทียบ output ของ Claude กับ doc/review ที่เขียนเอง: ตรงไหนเชื่อได้เลย ตรงไหนต้อง verify? บันทึกไว้ — นี่คือบทเรียน trust

> [!example] 5. บันทึกเป็น Skill พร้อม $ARGUMENTS
> สร้าง `.claude/commands/review.md` (ดู [[review]]) ที่รับ path:
> ```
> /review src/api/users.ts
> ```
> ได้ผลทันทีโดยไม่ต้อง prompt ซ้ำ — ฝัง standard บริษัทไว้ในไฟล์แล้ว

## Hands-on Activity

- เขียน README + API doc จาก module จริง
- Review PR จริง 1 ตัว
- สร้าง `/review` + `/doc` พร้อม `$ARGUMENTS` → ทดสอบกับ path จริง

## Common Issues

> [!warning]
> - **README ยาวเกิน/generic** → เพิ่ม "เขียนเฉพาะสิ่งที่อ่านจากโค้ดจริง ห้ามเดา" ใน prompt
> - **Review พลาด security จริง** → เสา 🤝: Claude เป็นด่านแรก ไม่ใช่ด่านสุดท้าย — คนยัง verify ส่วน critical
> - **$ARGUMENTS ไม่ทำงาน** → ตรวจตัวพิมพ์ใหญ่ และไฟล์อยู่ `.claude/commands/`

## Facilitator Notes

> [!note]
> - เตรียม **PR จริงจาก repo บริษัท** ให้ Claude review — เห็นผลจริงน่าเชื่อกว่าตัวอย่าง
> - ดันให้ทุกทีม "ปิดด้วย `/review` + `/doc`" — Lab นี้เพิ่ม Skill เข้า library ของทีม
> - ย้ำ: หลัง Lab ทีมมี `/review` ที่ตั้ง standard บริษัทแล้ว ไม่ต้องพิมพ์ prompt ยาวทุกครั้ง

## Links

- [[Lab2 Instruction Sheet]] — คู่มือผู้เข้าร่วม
- [[review]] · [[doc]] — templates
- [[04 Demo End-to-End]] — Session ก่อนหน้า
- [[06 Prompt Engineering]] — Session ถัดไป (หลังพักเที่ยง)
- [[Measurement Template]] — บันทึกผล
