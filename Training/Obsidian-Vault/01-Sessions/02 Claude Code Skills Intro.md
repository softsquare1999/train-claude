---
tags: [workshop, session, claude, ultra-smooth, demo]
duration: 15
type: demo
materials: [โปรเจคที่เปิด Claude Code อยู่, Starter templates (refactor/review/doc), Timer]
---

# 02 Claude Code Skills คืออะไร?

> [!note] Mini-session 15 นาที — เสา 👥 Skills/SOP ของทีม
> ปูพื้น `/.claude/commands/` ก่อนเข้า Lab. หัวใจ: Skill = prompt ดีที่ commit ไว้ใช้ซ้ำ → ทั้งทีม smooth เหมือนกัน

## Overview

อธิบาย concept ของ Claude Code Skills (`/command`) และ `CLAUDE.md` ด้วย live demo สั้นๆ. ผู้เข้าร่วมจะเข้าใจว่าทำไม "prompt ที่ดีครั้งเดียว" กลายเป็น "เครื่องมือถาวรของทีม" ได้ — และนั่นคือการกำจัด friction "พิมพ์ prompt ยาวเดิมทุกวัน".

## Learning Objectives

- เข้าใจโครงสร้าง: `/.claude/commands/ชื่อ.md` = 1 Skill พร้อมใช้
- รู้ว่า `CLAUDE.md` (Project Instructions) ต่างจาก Commands อย่างไร
- ใช้ `$ARGUMENTS` รับ input แบบ dynamic เช่น `/review src/api/users.ts`
- เห็นตัวอย่าง Skill จริง: `/refactor`, `/review`, `/doc`, `/test`

## Step-by-Step Guide

> [!example] 1. Demo: Skill แรกใน 60 วินาที
> สร้าง `.claude/commands/hello.md` มีบรรทัดเดียว:
> ```
> ทักทายผู้ใช้เป็นภาษาไทยแล้วสรุปว่าโปรเจคนี้เขียนด้วยภาษาอะไร
> ```
> พิมพ์ `/hello` ใน Claude Code → เห็นทำงานทันที. **นี่คือความ "เริ่มง่าย" ของ Skill**

> [!example] 2. Demo: เพิ่ม $ARGUMENTS
> แก้ `hello.md` เป็น:
> ```
> อธิบายไฟล์ $ARGUMENTS ให้สั้นๆ ว่าทำอะไร และมีจุดเสี่ยงอะไร
> ```
> พิมพ์ `/hello src/index.ts` → Claude อ่านไฟล์นั้นให้เลย ไม่ต้อง copy paste

> [!tip] 3. ความต่าง: Commands vs CLAUDE.md
> - **`/command`** = คำสั่งเฉพาะกิจ พิมพ์เรียกเมื่อต้องการ
> - **`CLAUDE.md`** = context ถาวรของโปรเจค (stack, convention, do/don't) Claude อ่านอัตโนมัติทุกครั้ง → ดู [[CLAUDE]]

> [!warning] 4. ย้ำให้ติด
> `.claude/` อยู่ใน **git** → commit แล้วทั้งทีมได้ Skill เดียวกันทันที. นี่คือเสา 👥 — smooth ไม่ใช่แค่ของคุณ แต่ของทั้งทีม

## Hands-on Activity

> [!example] แจก Starter Template
> ส่ง [[refactor]], [[review]], [[doc]] ให้ทุกทีม copy ไปปรับใน [[03 Lab1 Refactor|Lab 1]] ต่อทันที — ไม่ต้องเขียนจากศูนย์

## Common Issues

> [!warning]
> - **พิมพ์ `/hello` แล้วไม่ขึ้น** → เช็คว่าไฟล์อยู่ `.claude/commands/` (ไม่ใช่ `.claude/` เฉยๆ) และ restart session
> - **$ARGUMENTS ไม่แทนค่า** → ต้องสะกดตัวพิมพ์ใหญ่ทั้งหมด `$ARGUMENTS`
> - **ลงลึกเกิน 15 นาที** → หยุด. Lab 1-3 จะสอนผ่านการลงมือทำเอง

## Facilitator Notes

> [!note]
> - เน้น live demo ล้วน อย่าเปิดสไลด์ทฤษฎี
> - demo ให้เห็น "ก่อน" (พิมพ์ prompt ยาว) vs "หลัง" (พิมพ์ `/refactor`) — ความต่างคือทั้ง session นี้
> - คุมเวลา 15 นาทีเป๊ะ

## Links

- [[01 Kickoff Mindset]] — Session ก่อนหน้า
- [[03 Lab1 Refactor]] — เอา Skill ไปใช้จริงต่อ
- [[refactor]] · [[review]] · [[doc]] — Starter templates
- [[CLAUDE]] — Project Instructions template
