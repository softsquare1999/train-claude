# Prompt: สร้างเนื้อหา Workshop ใน Obsidian

> คัดลอก Prompt ด้านล่างไปใช้กับ Claude โดยตรง
> แนะนำให้ใส่เนื้อหาจาก Workshop Agenda ที่มีอยู่แล้วแนบไปด้วย

---

## Prompt หลัก

```
คุณเป็น Instructional Designer ที่เชี่ยวชาญการสร้างเนื้อหาอบรม Developer

ฉันกำลังเตรียมเนื้อหา Workshop หัวข้อ "มาใช้ Claude ช่วยลดงานแบบจริงจังกันเถอะ"
สำหรับ Developer 30 คน ที่บริษัท Softsquare International

ช่วยสร้างเนื้อหาสำหรับ Obsidian Vault ในรูปแบบ Markdown โดยมีโครงสร้างดังนี้:

---

**โครงสร้าง Vault ที่ต้องการ:**

00-Overview/
  - Workshop Overview.md      - ภาพรวม เป้าหมาย และ KPI
  - Facilitator Guide.md      - คู่มือ Facilitator ฉบับเต็ม

01-Sessions/
  - 01 Kickoff Mindset.md
  - 02 Claude Code Skills Intro.md
  - 03 Lab1 Refactor.md
  - 04 Demo End-to-End.md
  - 05 Lab2 Documentation Review.md
  - 06 Prompt Engineering.md
  - 07 Lab3 Feature Development.md
  - 08 Advanced Architecture.md
  - 09 Lab4 Skills Library SOP.md
  - 10 Showcase Wrapup.md

02-Labs/
  - Lab1 Instruction Sheet.md  - คู่มือสำหรับผู้เข้าร่วม Lab 1
  - Lab2 Instruction Sheet.md
  - Lab3 Instruction Sheet.md
  - Lab4 Instruction Sheet.md

03-Skills-Templates/
  - refactor.md               - Claude Code Skill template
  - review.md
  - doc.md
  - feature.md
  - test.md
  - CLAUDE.md                 - Project-level Instructions template

04-Resources/
  - Prompt Cheatsheet.md      - Prompt สำเร็จรูปแจกผู้เข้าร่วม
  - Pre-workshop Checklist.md
  - Measurement Template.md   - Template วัดผลหลัง 2 สัปดาห์

---

**รูปแบบของแต่ละไฟล์ Session ให้มี:**

1. YAML Frontmatter:
   - tags: [workshop, session, claude]
   - duration: (นาที)
   - type: demo / lab / discussion / lecture
   - materials: (อุปกรณ์ที่ต้องเตรียม)

2. หัวข้อย่อย:
   - ## Overview - สรุปสั้น 2-3 บรรทัด
   - ## Learning Objectives - bullet list
   - ## Step-by-Step Guide - ขั้นตอนละเอียด พร้อม Callout blocks
   - ## Hands-on Activity - คำสั่งและ Exercise
   - ## Common Issues - ปัญหาที่มักเจอและวิธีแก้
   - ## Facilitator Notes - เฉพาะ Facilitator
   - ## Links - Wikilinks เชื่อมไปไฟล์อื่นใน Vault

3. ใช้ Obsidian Callout blocks:
   > [!tip] สำหรับ Tips
   > [!warning] สำหรับข้อควรระวัง
   > [!example] สำหรับตัวอย่าง Prompt
   > [!note] สำหรับ Facilitator Notes

4. ใช้ Wikilinks เชื่อม Note ที่เกี่ยวข้อง เช่น [[Lab1 Instruction Sheet]]

---

**เริ่มสร้างทีละไฟล์ตามลำดับ ถามฉันก่อนดำเนินการต่อไปหลังจากสร้างแต่ละกลุ่ม**

เริ่มจาก: 00-Overview/ ทั้ง 2 ไฟล์
```

---

## Prompt เสริม: สร้าง Lab Instruction Sheet

ใช้ Prompt นี้แยกต่างหากสำหรับแต่ละ Lab

```
สร้าง Lab Instruction Sheet สำหรับ [[Lab {N} - ชื่อ Lab]] ใน Obsidian Markdown

รูปแบบที่ต้องการ:
- YAML Frontmatter: tags, lab-number, duration, tools-required
- ## เป้าหมาย Lab นี้ - อธิบายสั้นๆ ว่าทำแล้วได้อะไร
- ## สิ่งที่ต้องเตรียม - Checklist ก่อนเริ่ม
- ## ขั้นตอน - Step-by-step พร้อม Code block ตัวอย่าง Prompt
- ## Output ที่คาดหวัง - ผลลัพธ์ที่ถูกต้องมีลักษณะอย่างไร
- ## ถ้าติดปัญหา - Troubleshooting guide
- ## บันทึกผล - Template ให้ผู้เข้าร่วมกรอก (เวลาที่ใช้, สิ่งที่เรียนรู้)

ใส่ Code block สำหรับ Prompt ตัวอย่างที่แนะนำในแต่ละ Step ด้วย
```

---

## Prompt เสริม: สร้าง Claude Code Skill Template

```
สร้างไฟล์ .claude/commands/{ชื่อ}.md สำหรับ Claude Code Skill ต่อไปนี้:

Skill: /refactor
วัตถุประสงค์: วิเคราะห์และ Refactor โค้ดตาม Convention ของทีม

รูปแบบไฟล์:
- บรรทัดแรก: คำสั่งที่ Claude จะได้รับเมื่อ User พิมพ์ /refactor $ARGUMENTS
- ระบุ Context ที่ Claude ต้องรู้: Tech Stack, Coding Style, สิ่งที่ห้ามเปลี่ยน
- ระบุ Output format ที่ต้องการ: อธิบายก่อน แล้วค่อยแก้โค้ด
- ใส่ Checklist ที่ Claude ต้องทำครบก่อน Refactor

สร้างเป็น Markdown ที่ Copy ไปวางใน .claude/commands/refactor.md ได้เลย
```

---

## Prompt เสริม: สร้าง Prompt Cheatsheet

```
สร้าง Prompt Cheatsheet สำหรับ Developer ที่เพิ่งเริ่มใช้ Claude Code
ในรูปแบบ Obsidian Markdown พร้อม Frontmatter

แบ่งเป็นหมวด:
1. Understand Codebase - Prompt สำหรับทำความเข้าใจโค้ดที่ไม่รู้จัก
2. Debug and Fix - Prompt สำหรับหา Bug และแก้ Error
3. Refactor - Prompt สำหรับปรับปรุงโค้ด
4. Write Tests - Prompt สำหรับเขียน Unit / Integration Test
5. Documentation - Prompt สำหรับเขียน Doc และ README
6. Code Review - Prompt สำหรับ Review PR
7. Architecture - Prompt สำหรับออกแบบ System และ Database

แต่ละ Prompt ให้มี:
- ชื่อ Use case
- Prompt template พร้อม {placeholder} ที่ต้องแทนค่า
- ตัวอย่าง Output ที่คาดหวัง 1-2 บรรทัด

ใช้ Obsidian Callout [!example] สำหรับแต่ละ Prompt
```

---

## Tips การใช้งานใน Obsidian

- ใช้ **Canvas** วางโครงสร้าง Vault ก่อนสร้างไฟล์จริง
- เปิด **Graph View** เพื่อดู Wikilinks ระหว่าง Session และ Lab
- ใช้ **Dataview Plugin** Query ไฟล์ตาม Tag เช่น `tag: lab` เพื่อดูรวม
- ใช้ **Templater Plugin** สร้าง Template ไฟล์ Session ใหม่ได้เร็วขึ้น
- แนะนำ Folder Structure ตาม `00-` `01-` เพื่อ Sort ลำดับอัตโนมัติ
