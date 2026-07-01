---
tags: [workshop, facilitator, guide, ultra-smooth]
duration: 360
type: lecture
materials: [Repo สาธิตซ่อน Bug, Backup slides, Timer/นาฬิกาจับเวลา, ไวท์บอร์ด/Flipchart, สติ๊กเกอร์โน้ต]
---

# Facilitator Guide — ใช้ Claude Code แบบ Ultra Smooth

> [!note] หน้าที่ของคุณวันนี้
> ไม่ใช่ "สอน Claude" แต่คือ **กำจัดจุดสะดุด** ของผู้เข้าร่วม. ทุกครั้งที่มีคนติด — นั่นคือ live material สำหรับสอนเสาใดเสาหนึ่งของ Ultra Smooth

## ปรัชญาการดำเนิน Workshop

ผู้เข้าร่วมรู้จัก Claude อยู่แล้ว สิ่งที่ทำให้เขา "ไม่ใช้" คือ **friction** เล็กๆ: ไม่รู้ shortcut, prompt แล้วได้ของไม่ตรง, ไม่รู้จะเชื่อดีไหม. งานของ facilitator คือทำให้เขาเห็นว่า friction พวกนี้แก้ได้ และพอแก้แล้วมัน **smooth จริง**.

> [!tip] กฎเหล็ก 3 ข้อ
> 1. **Show > Tell** — ทุก concept เปิดด้วย live demo ก่อนอธิบาย
> 2. **โค้ดจริงเท่านั้น** — ห้ามใช้ตัวอย่าง 10 บรรทัด ผู้เข้าร่วมจะไม่เชื่อ
> 3. **friction = material** — คนติด อย่ารีบช่วย ถามห้องก่อนว่า "นี่คือเสาไหน แก้ยังไง"

## 4 เสา — วิธีย้ำให้ติดหัว

| เสา | ประโยคติดปาก facilitator | ช่วงที่ดันหนัก |
|---|---|---|
| 🚀 เริ่มง่าย | "ถ้า junior ทำไม่ได้ใน 5 นาที แปลว่ายังไม่ smooth" | เช้า (Session 1-2, Lab 1) |
| ⚡ ไร้สะดุด | "อย่า prompt ซ้ำ — วาง plan ก่อน แล้วปล่อยให้มันวิ่ง" | Demo 4, Session 6, Lab 3 |
| 🤝 ไร้รอยต่อ Trust | "smooth ไม่ใช่เชื่อทุกอย่าง คือรู้ว่าเมื่อไหร่ต้อง verify" | Session 6, 8 |
| 👥 Skills/SOP | "เจอ prompt ดี = commit เป็น `/command` เดี๋ยวนั้น" | Session 5, 9, Lab 2/4 |

## Timeline ละเอียด + บทบาท

> [!warning] เวลาคือศัตรู
> Workshop นี้แน่นมาก. ตั้ง timer ทุก session. ถ้า Lab เกินเวลา ให้ตัดที่ "บันทึก Skill" ได้ แต่**ห้ามตัด** "วัดเวลา ก่อน/หลัง" เพราะนั่นคือ KPI

| เวลา | Session | สิ่งที่ facilitator ต้องทำ | จุดเสี่ยง |
|---|---|---|---|
| 09:00 | [[01 Kickoff Mindset]] | เปิดด้วย Wow demo, ตั้ง 4 เสา, เก็บคำตอบ "งานอะไรเสียเวลาสุด" | demo พัง → มี backup recording |
| 09:30 | [[03 Lab1 Refactor]] | เดินช่วยทีละทีม, ดันให้สร้าง `/refactor` | ทีมเลือกไฟล์ใหญ่ไป |
| 10:30 | [[04 Demo End-to-End]] | สาธิต plan mode + /compact ให้เห็นความไร้สะดุด | อย่า ad-lib ใช้ repo ที่ซ้อม |
| 11:00 | [[05 Lab2 Documentation Review]] | ดันให้บันทึก `/review` + `/doc` พร้อม $ARGUMENTS | — |
| 12:00 | พักกลางวัน | เก็บ Quick Win ขึ้นไวท์บอร์ด | — |
| 13:00 | [[06 Prompt Engineering]] | Workshop "แก้ prompt แย่ → ดี" สด | อย่าบรรยายทฤษฎียาว |
| 13:45 | [[07 Lab3 Feature Development]] | ดัน plan-first + TDD, จับเวลา | feature ใหญ่ไป — เตือน 2-3 ชม.ปกติ |
| 15:00 | [[08 Advanced Architecture]] | เน้นจุด "เมื่อไหร่ต้อง verify" | คนเชื่อ Claude เกินไป |
| 15:45 | [[09 Lab4 Skills Library SOP]] | บังคับ commit `.claude/` ขึ้น git จริง | ทีมทำไม่เสร็จ — ให้ commit ก่อนออก |
| 16:30 | [[10 Showcase Wrapup]] | ทุกทีม present SOP + นัด retro 2 สัปดาห์ | — |

## Demo สำคัญ — ต้องซ้อม

> [!warning] ซ้อมทุก demo อย่างน้อย 1 รอบเต็มก่อนวันงาน และเตรียม recording สำรอง
> - **Kickoff Wow demo**: แก้ bug ซับซ้อนใน 2 นาที (ดู [[01 Kickoff Mindset]])
> - **End-to-End**: clone repo → สรุปโครงสร้าง → หา bug จาก log → เพิ่ม feature (ดู [[04 Demo End-to-End]])
> - **Architecture**: ออกแบบ DB schema + Mermaid diagram สด (ดู [[08 Advanced Architecture]])

## การจัดกลุ่ม

- 5-6 คน/กลุ่ม, **ผสม Senior + Junior** (junior คือตัววัดเสา "เริ่มง่าย")
- แต่ละกลุ่มมีคนที่เอา **codebase จริง** มา อย่างน้อย 1 คน
- มอบ "Skill Keeper" 1 คน/กลุ่ม ดูแล `.claude/` folder ตลอดวัน

## เมื่อเกิดปัญหา (Facilitator Troubleshooting)

> [!warning] แผนสำรอง
> - **Network ล่ม** → ใช้ Wi-Fi สำรอง / hotspot, มี repo demo แบบ offline
> - **Login Claude ไม่ได้** → เช็คล่วงหน้าใน [[Pre-workshop Checklist]], มี license สำรอง
> - **ทีมไม่มี codebase จริง** → เตรียม repo กลางให้ยืม
> - **Demo พัง** → เล่น recording แล้วอธิบาย ไม่เสียหน้า (บอกว่า "นี่คือเหตุผลที่เราซ้อม")

## Facilitator Notes

> [!note] สิ่งที่มักลืม
> - เก็บคำตอบ "งานอะไรเสียเวลาสุด" จาก Session 1 → เอามาใช้เป็นโจทย์จริงใน Lab
> - ย้ำซ้ำๆ ว่า `.claude/` อยู่ใน git → ทั้งทีมได้ Skill เดียวกันทันที
> - ปิดวันด้วยการ **นัด retro 2 สัปดาห์เป็นวันเวลาแน่นอน** ไม่ใช่ "ไว้ค่อยนัด"

## Links

- [[Workshop Overview]] — ภาพรวม เป้าหมาย KPI
- [[Pre-workshop Checklist]] — เตรียมก่อนวันงาน
- [[Measurement Template]] — วัดผลหลัง 2 สัปดาห์
- [[Prompt Cheatsheet]] — แจกผู้เข้าร่วม
