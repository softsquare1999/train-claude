---
tags: [workshop, overview, claude, ultra-smooth]
duration: 360
type: lecture
materials: [โปรเจคเตอร์, Claude Code License ทุกเครื่อง, Repo สาธิตที่ซ่อน Bug, Wi-Fi สำรอง]
---

# Workshop Overview — ใช้ Claude Code แบบ Ultra Smooth

> [!note] One-liner
> เดิมชื่อ "มาใช้ Claude ช่วยลดงานแบบจริงจังกันเถอะ" — workshop นี้ถูกร้อยใหม่ด้วยธีมเดียว: **ทำให้การทำงานกับ Claude Code ลื่นไหลไร้สะดุด** ตั้งแต่ junior เปิดเครื่องครั้งแรก จนทั้งทีมใช้ SOP เดียวกัน

## Overview

Workshop 1 วัน (6 ชม.) สำหรับ Developer 30 คน ที่ **รู้จัก Claude อยู่แล้ว แต่ยังไม่ได้ใช้จริงในงานประจำวัน**. เป้าหมายไม่ใช่แค่ "ใช้เป็น" แต่คือ "ใช้แล้ว**ลื่น**" — ไม่สะดุดเพราะไม่รู้ shortcut, ไม่เสียเวลา prompt ซ้ำ, ไม่ลังเลว่าจะเชื่อ Claude ดีไหม. ทุก Lab ใช้ **Codebase จริงของทีม** ไม่ใช่ตัวอย่างสมมติ.

## 4 เสาของ Ultra Smooth

ธีมหลักที่จะย้ำซ้ำในทุก Session และ Lab:

| เสา | แปลว่า | เก็บที่ |
|---|---|---|
| 🚀 **เริ่มง่าย** | ลด friction มือใหม่ — junior ก็ขึ้นได้วันเดียว | [[01 Kickoff Mindset]], [[02 Claude Code Skills Intro]], [[Lab1 Instruction Sheet]] |
| ⚡ **ไร้สะดุด** | frictionless workflow — plan mode, /compact, shortcuts, ไม่ context switch | [[04 Demo End-to-End]], [[06 Prompt Engineering]], [[Lab3 Instruction Sheet]] |
| 🤝 **ไร้รอยต่อ Trust** | รู้เมื่อไหร่เชื่อ/เมื่อไหร่ verify — smooth คือถูกในรอบเดียว | [[06 Prompt Engineering]], [[08 Advanced Architecture]] |
| 👥 **Skills/SOP ของทีม** | /command เดียวกันทั้งทีม commit ขึ้น git | [[05 Lab2 Documentation Review]], [[09 Lab4 Skills Library SOP]] |

> [!tip] วิธีใช้ 4 เสาในห้อง
> ทุกครั้งที่ผู้เข้าร่วมเจอ "จุดสะดุด" ให้ถามว่ามันคือเสาไหน แล้วเขียนวิธีแก้ลง [[Prompt Cheatsheet]] หรือ Skill ของทีมทันที — นั่นคือการเปลี่ยน friction เป็น SOP

## เป้าหมาย (Goals)

- ทุกคนเห็น **ROI จับต้องได้ภายในวันเดียว** — ลดเวลางาน เพิ่มคุณภาพโค้ด
- แต่ละทีมเดินออกจากห้องพร้อม **`.claude/` folder ที่ commit ขึ้น git จริง** (Skills + CLAUDE.md)
- เปลี่ยน mindset: Claude = **Pair Programmer ไร้สะดุด** ไม่ใช่ Chatbot และไม่ใช่ Oracle

## KPI วัดความ "Smooth"

> [!note] วัดทั้งระหว่างและหลัง 2 สัปดาห์ — รายละเอียดใน [[Measurement Template]]

**ระหว่าง Workshop**
- เวลาต่อ Task: ปกติ vs ใช้ Claude (บันทึกเป็น %)
- จำนวน Bug ที่ Claude หาเจอใน [[Lab1 Instruction Sheet|Lab 1]]
- จำนวน Skill (`/command`) ที่แต่ละทีมสร้างได้
- **จำนวนรอบ prompt ต่อ 1 task สำเร็จ** ← ตัววัดความ smooth โดยตรง (ยิ่งน้อย = ยิ่ง smooth)

**หลัง 2 สัปดาห์ (Retrospective)**
- SOP ที่วางไว้ใช้ได้จริงกี่ข้อ (จาก 3)?
- เวลาที่ประหยัดได้ต่อวันโดยเฉลี่ย (นาที)?
- งานประเภทไหนที่ Claude ช่วยได้ smooth ที่สุด?

## Agenda 1 วัน

| เวลา | Session | ประเภท | เสาหลัก |
|---|---|---|---|
| 09:00 | [[01 Kickoff Mindset\|บรรยาย: ใช้ Claude Code แบบ Ultra Smooth]] | Lecture + Demo | 🚀 |
| 09:30 | [[03 Lab1 Refactor\|Lab 1: Refactor โค้ดจริง]] | Hands-on | 🚀👥 |
| 10:30 | [[04 Demo End-to-End\|Demo: End-to-End Workflow]] | Live Demo | ⚡ |
| 11:00 | [[05 Lab2 Documentation Review\|Lab 2: Documentation & Code Review]] | Hands-on | 👥🤝 |
| 12:00 | พักกลางวัน — แลก Quick Win ช่วงเช้า | Break | — |
| 13:00 | [[06 Prompt Engineering\|Prompt Engineering สำหรับ Developer]] | Workshop | ⚡🤝 |
| 13:45 | [[07 Lab3 Feature Development\|Lab 3: สร้าง Feature ใหม่]] | Hands-on | ⚡👥 |
| 15:00 | [[08 Advanced Architecture\|Advanced: Architecture & System Design]] | Demo + Discussion | 🤝 |
| 15:45 | [[09 Lab4 Skills Library SOP\|Lab 4: Team Skills Library & SOP]] | Hands-on | 👥 |
| 16:30 | [[10 Showcase Wrapup\|Showcase & Next Steps]] | Showcase | ทั้ง 4 |

> [!tip] เส้นเรื่องของวัน (เพื่อให้บรรยายต่อเนื่องไม่สะดุด)
> เช้า = **เริ่มง่าย → เห็นผล** (Lab 1-2) · บ่าย = **ไร้สะดุด → ไว้ใจได้** (Prompt + Lab 3 + Architecture) · ปิด = **ของทีม** (Lab 4 SOP)

## Links

- [[Facilitator Guide]] — คู่มือ Facilitator ฉบับเต็ม
- [[Pre-workshop Checklist]] — เตรียมก่อนวันงาน
- [[Prompt Cheatsheet]] — แจกผู้เข้าร่วม
- [[Measurement Template]] — วัดผลหลัง 2 สัปดาห์
