---
tags: [workshop, session, claude, ultra-smooth, demo, discussion]
duration: 45
type: demo
materials: [Business requirement ตัวอย่าง, โปรแกรมดู Mermaid/PlantUML, สไลด์ trade-off]
---

# 08 Advanced: Architecture & System Design

> [!note] เสาหลัก: 🤝 ไร้รอยต่อ Trust
> Session ที่สอนเรื่องสำคัญที่สุดของ Ultra Smooth — **เมื่อไหร่ควรเชื่อ Claude เมื่อไหร่ต้อง verify**. ความลื่นที่แท้คือไว้ใจถูกที่ ไม่ใช่เชื่อหมดหรือไม่เชื่อเลย

## Overview

ใช้ Claude เป็น **architecture consultant** ช่วยตัดสินใจ design ที่ซับซ้อน: ออกแบบ DB schema, เขียน ADR พร้อม trade-off, generate diagram-as-code, วิเคราะห์ bottleneck. ปิดด้วย discussion เรื่อง trust — แก่นของเสา 🤝.

## Learning Objectives

- ให้ Claude ช่วย design database schema จาก business requirement
- เขียน Architecture Decision Record (ADR) พร้อม trade-off analysis
- Generate diagram-as-code (Mermaid, PlantUML) จากคำอธิบาย
- วิเคราะห์ performance bottleneck และเสนอ solution
- **ตัดสินใจได้ว่าเมื่อไหร่ต้อง verify คำตอบของ Claude**

## Step-by-Step Guide

> [!example] 1. Design DB Schema จาก requirement
> ```
> business requirement: <อธิบายระบบ>
> ออกแบบ database schema ให้: ตาราง, ความสัมพันธ์, index ที่ควรมี
> และอธิบายเหตุผลของแต่ละ design decision
> ```

> [!example] 2. ADR + Trade-off
> ```
> ช่วยเลือกระหว่าง REST vs GraphQL สำหรับ use case นี้
> เขียนเป็น ADR: context, options, trade-off, decision พร้อมเหตุผล
> ```

> [!example] 3. Diagram-as-Code
> ```
> สร้าง sequence diagram แบบ Mermaid จาก flow นี้: <อธิบาย flow>
> ```

> [!warning] 4. Discussion: เมื่อไหร่เชื่อ เมื่อไหร่ verify (หัวใจ)
> นำ discussion: Claude เก่งเรื่อง pattern ทั่วไป แต่ไม่รู้ constraint ลับของระบบเรา (load จริง, ข้อจำกัด legacy, requirement ที่ไม่ได้บอก). **เชื่อได้: โครงสร้างทั่วไป, ตัวเลือกมาตรฐาน. ต้อง verify: ตัวเลขเฉพาะ, security, อะไรที่กระทบ production**

## Hands-on Activity

> [!example] Demo สด + ถกกลุ่ม
> - Demo: ให้ requirement จริง → Claude ออกแบบ schema → ห้องช่วยกันหาจุดที่ต้อง verify
> - Discussion: "ครั้งล่าสุดที่ Claude ตอบผิดเรื่อง architecture คืออะไร แล้วจับได้ยังไง?"

## Common Issues

> [!warning]
> - **เชื่อ Claude เกินไป** → ย้ำ: Claude เป็นตัวช่วยคิด ไม่ใช่ผู้ตัดสินใจ
> - **Diagram syntax พัง** → ให้ Claude แก้เอง: "render ไม่ได้ ช่วยแก้ syntax Mermaid ให้ถูก"
> - **Schema ดูดีแต่ผิด business** → เพราะ Claude ไม่รู้ context ลับ — ป้อน constraint ให้ครบ

## Facilitator Notes

> [!note]
> - **เน้นให้เห็นว่า Claude ไม่ได้ตอบถูกเสมอ** — critical thinking ยังจำเป็น
> - เตรียมตัวอย่างที่ Claude ตอบดูดีแต่มีจุดผิด เพื่อฝึกห้องจับ
> - นี่คือ session ที่ทำให้ trust "ไร้รอยต่อ" — ไม่ใช่ปิดตาเชื่อ แต่รู้ว่าตรวจตรงไหน

## Links

- [[07 Lab3 Feature Development]] — Session ก่อนหน้า
- [[09 Lab4 Skills Library SOP]] — Session ถัดไป
- [[Prompt Cheatsheet]] — prompt สำหรับ architecture
- [[Workshop Overview]] — เสา 🤝 ในภาพรวม
