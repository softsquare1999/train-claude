---
tags: [workshop, session, claude, ultra-smooth, lecture]
duration: 45
type: lecture
materials: [สไลด์ตัวอย่าง prompt แย่/ดี, โปรเจคของแต่ละทีม, Prompt ที่ให้ output แย่เตรียมไว้]
---

# 06 Prompt Engineering สำหรับ Developer

> [!note] เสาหลัก: ⚡ ไร้สะดุด + 🤝 ไร้รอยต่อ Trust
> เทคนิคที่ทำให้ได้ของถูก "ในรอบเดียว" — smooth ที่แท้จริงคือไม่ต้อง prompt ซ้ำ และเชื่อ output ได้เพราะสั่งชัด

## Overview

Workshop หลังพักเที่ยง (45 นาที) เน้น **เทคนิคขั้นสูงสำหรับงาน software**: System Prompt, Chain of Thought, XML Tags, และการจัดการ token. รูปแบบ "ทฤษฎีสั้น + ลงมือทันที" — หัวใจคือกิจกรรม "แก้ prompt แย่ให้เป็นดี" สดๆ.

## Learning Objectives

- ใช้ System Prompt / `CLAUDE.md` กำหนด context ของทีม
- ใช้ Chain of Thought ให้ Claude คิดก่อนตอบในปัญหาซับซ้อน
- ใช้ XML Tags จัด structure input ให้แม่นยำ
- เข้าใจ token limit และวิธี summarize context (`/compact`) ที่ถูกต้อง

## Step-by-Step Guide

> [!tip] 1. หลัก 4 อย่างที่ทำให้ prompt ลื่น
> **Context** (มันต้องรู้อะไร) → **Goal** (อยากได้อะไร) → **Constraints** (ห้ามทำอะไร) → **Format** (อยากได้รูปแบบไหน). ขาดข้อไหน = สะดุดข้อนั้น

> [!example] 2. XML Tags จัดระเบียบ input
> ```
> <code>
> ...วางโค้ดที่นี่...
> </code>
> <task>refactor ให้อ่านง่ายขึ้น คงพฤติกรรมเดิม</task>
> <constraints>ห้ามเปลี่ยน public API</constraints>
> ```
> โครงสร้างชัด → Claude ไม่สับสนว่าอะไรคือโค้ด อะไรคือคำสั่ง

> [!example] 3. Chain of Thought สำหรับปัญหาซับซ้อน
> ```
> คิดทีละขั้นก่อนตอบ: วิเคราะห์สาเหตุที่เป็นไปได้ทั้งหมด
> จัดอันดับความน่าจะเป็น แล้วค่อยเสนอวิธีแก้ที่ดีที่สุด
> ```

> [!tip] 4. System Prompt / CLAUDE.md = context ถาวร
> สิ่งที่ต้องบอกซ้ำทุก prompt (stack, convention) ย้ายไป [[CLAUDE]] ครั้งเดียว → ทุก prompt หลังจากนั้นสั้นลงและแม่นขึ้น

## Hands-on Activity

> [!example] Exercise A: เขียน System Prompt ของทีมตัวเอง
> แต่ละทีมร่าง `CLAUDE.md` สำหรับโปรเจคจริง: stack, naming convention, do/don't — ใช้ต่อใน [[09 Lab4 Skills Library SOP|Lab 4]]

> [!example] Exercise B: แก้ Prompt แย่ → ดี (กิจกรรมหลัก)
> facilitator โชว์ prompt ที่ให้ output แย่ชัดๆ แล้วให้ทั้งห้องช่วยกัน debug ทีละขั้น:
> ```
> # แย่:  "ทำให้โค้ดดีขึ้น"
> # ห้องช่วยกันเติม context/goal/constraints/format จนได้ output ที่ใช้ได้
> ```

## Common Issues

> [!warning]
> - **ใส่ทุกอย่างใน prompt เดียวจนยาว** → ย้าย context ถาวรไป CLAUDE.md
> - **Output ยังไม่ตรงหลังแก้** → ขาด constraints หรือ format ลองเติมทีละข้อ
> - **Context เต็ม** → `/compact` แล้วทำต่อ อย่าเปิด session ใหม่ทิ้งบริบท

## Facilitator Notes

> [!note]
> - **อย่าบรรยายทฤษฎียาว** — Learning by Fixing สนุกกว่า Learning by Reading
> - เตรียม prompt แย่ที่ output พังชัดเจน เพื่อให้การ debug เห็นผลทันที
> - เชื่อมไป Lab 3: "เทคนิคพวกนี้จะใช้จริงตอนสร้าง feature เดี๋ยวนี้"

## Links

- [[05 Lab2 Documentation Review]] — Session ก่อนหน้า
- [[07 Lab3 Feature Development]] — เอาเทคนิคไปใช้ทันที
- [[CLAUDE]] — System Prompt / Project Instructions
- [[Prompt Cheatsheet]] — template พร้อมใช้
