---
tags: [workshop, session, claude, ultra-smooth, lecture]
duration: 30
type: lecture
materials: [Repo สาธิตซ่อน Bug, สไลด์ 4 เสา, Timer, recording สำรองของ demo]
---

# บรรยาย: ใช้ Claude Code แบบ Ultra Smooth

> [!note] นี่คือบรรยายเปิดงาน — ตั้งธีมของทั้งวัน
> เป้าหมายไม่ใช่สอนวิธีใช้ Claude (เขารู้แล้ว) แต่คือเปลี่ยนจาก "ใช้แบบสะดุด" → "ใช้แบบลื่น" และวาง 4 เสาที่จะใช้อ้างถึงตลอดทั้งวัน

## Overview

บรรยาย 30 นาที เปิดด้วย Wow demo แล้วตั้งคำถามว่า "ทำไมบางคนใช้ Claude แล้วลื่น บางคนสะดุด?" เฉลยด้วย **4 เสาของ Ultra Smooth** ซึ่งเป็น mental model ของทั้ง workshop. ปิดด้วยการเก็บ "งานที่เสียเวลาที่สุด" จากห้องไปใช้เป็นโจทย์จริงใน Lab.

## Learning Objectives

- เข้าใจความต่าง: Claude vs Search Engine vs GitHub Copilot
- รู้ว่า Context Window และ System Prompt คืออะไร ทำไมสำคัญต่อความ "ลื่น"
- จับ mindset: Claude เป็น **Pair Programmer ไร้สะดุด** ไม่ใช่ Chatbot และไม่ใช่ Oracle
- รับ 4 เสาของ Ultra Smooth เป็นกรอบคิดของทั้งวัน

## Step-by-Step Guide

> [!example] 1. เปิดด้วย Wow demo (5 นาที) — ห้ามเริ่มด้วยสไลด์
> เปิด Claude Code กับ [[04 Demo End-to-End|repo ที่ซ่อน bug ไว้]] แล้วพิมพ์สดๆ:
> ```
> อ่าน error log นี้แล้วหา root cause ของ bug ให้หน่อย พร้อมเสนอวิธีแก้
> ```
> ให้ห้อง **เดาก่อน**ว่า Claude จะหาเจอไหม แล้วค่อยปล่อยให้มันทำงาน

> [!tip] 2. ตั้งคำถามนำ
> "ทุกคนในห้องเคยใช้ Claude แล้ว — แต่ทำไมบางคนทำงานลื่น บางคนสะดุด prompt ซ้ำ 5 รอบ?" คำตอบไม่ใช่ "เก่งกว่า" แต่คือ **กำจัด friction เป็น**

> [!example] 3. เฉลย 4 เสาของ Ultra Smooth
> | เสา | จุดสะดุดที่มันแก้ |
> |---|---|
> | 🚀 เริ่มง่าย | "ไม่รู้จะเริ่มยังไง" |
> | ⚡ ไร้สะดุด | "prompt ซ้ำ / context หลุด / ลืม shortcut" |
> | 🤝 ไร้รอยต่อ Trust | "ไม่รู้จะเชื่อ Claude ดีไหม เลยเช็คเองหมด" |
> | 👥 Skills/SOP ของทีม | "พิมพ์ prompt ยาวเดิมๆ ทุกวัน ทั้งทีมไม่เหมือนกัน" |

> [!warning] 4. กรอบ Mindset ที่ต้องย้ำ
> Claude ≠ Search (มันแก้โค้ดให้ ไม่ใช่หาลิงก์) · Claude ≠ Copilot (มันเห็นทั้ง codebase ไม่ใช่บรรทัดถัดไป) · Claude ≠ Oracle (มันผิดได้ — เสา 🤝 คือการรู้ว่าเมื่อไหร่ต้อง verify)

## Hands-on Activity

> [!example] เปรียบเทียบ Prompt แย่ vs ดี (สด)
> รัน 2 prompt กับโค้ดเดียวกันให้ห้องเห็นความต่าง:
> ```
> # แย่
> แก้โค้ดนี้ให้หน่อย
>
> # ดี (มี context + เป้าหมาย + ขอบเขต)
> ฟังก์ชันนี้ทำงานช้าเมื่อ input เกิน 10,000 rows
> ช่วยหา bottleneck แล้ว refactor โดยคงพฤติกรรมเดิม
> อธิบายก่อนแก้ ห้ามเปลี่ยน API signature
> ```

**กิจกรรมเก็บโจทย์ (สำคัญ):** ถามทั้งห้อง — "งานอะไรที่รู้สึกเสียเวลามากที่สุด?" เขียนทุกคำตอบขึ้นไวท์บอร์ด → จะถูกหยิบไปเป็นโจทย์จริงใน [[03 Lab1 Refactor|Lab 1]] และ Lab อื่น

## Common Issues

> [!warning] ปัญหาที่มักเจอ
> - **Demo พัง / Network ล่ม** → เล่น recording สำรอง แล้วอธิบาย ("นี่คือเหตุผลที่เราซ้อม" = เสา ⚡ ในชีวิตจริง)
> - **คนคิดว่า "รู้แล้ว"** → ชี้ที่ตัววัด "จำนวนรอบ prompt ต่อ task" — รู้ ≠ ลื่น
> - **บรรยายยาวเกิน** → ตัดทฤษฎี Context Window ให้สั้น เดี๋ยว [[06 Prompt Engineering]] ลงลึกเอง

## Facilitator Notes

> [!note] เฉพาะ Facilitator
> - เลือก bug ที่ **ซับซ้อนพอจะ Wow** แต่ Claude แก้ได้จริง — ซ้อมก่อน
> - อย่าเฉลย 4 เสาเป็น list แห้งๆ ผูกกับ pain จริงของห้องที่เพิ่งเก็บมา
> - จบให้ตรงเวลา 30 นาที — Lab 1 รออยู่ พลังงานต้องส่งต่อทันที

## Links

- [[Workshop Overview]] — 4 เสาฉบับเต็ม + KPI
- [[02 Claude Code Skills Intro]] — Session ถัดไป
- [[03 Lab1 Refactor]] — โจทย์จากห้องจะไปลงที่นี่
- [[Prompt Cheatsheet]] — prompt แย่ vs ดี เพิ่มเติม
