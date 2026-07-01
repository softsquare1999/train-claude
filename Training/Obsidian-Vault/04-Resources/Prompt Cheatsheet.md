---
tags: [workshop, resource, cheatsheet, ultra-smooth]
type: reference
---

# Prompt Cheatsheet — ใช้ Claude Code แบบ Ultra Smooth

> [!tip] กฎทอง: Context → Goal → Constraints → Format
> ขาดข้อไหน prompt สะดุดข้อนั้น. แทนค่า `{placeholder}` ก่อนใช้

## 1. Understand Codebase 🚀

> [!example] เข้าใจโปรเจคที่ไม่เคยเห็น
> ```
> สรุปโครงสร้างโปรเจคนี้: tech stack, entry point, โฟลเดอร์หลักทำอะไร
> และ data flow โดยรวม
> ```
> *คาดหวัง:* แผนผังโครงสร้าง + จุดเริ่มอ่านโค้ด

> [!example] เข้าใจไฟล์/ฟังก์ชันเฉพาะ
> ```
> อธิบายไฟล์ {path} ว่าทำอะไร, รับ-คืนค่าอะไร, และพึ่งพาอะไรบ้าง
> ```

## 2. Debug and Fix 🤝

> [!example] หา root cause จาก error
> ```
> error นี้: {วาง error/stack trace}
> หา root cause ใน codebase แล้วเสนอวิธีแก้ — คิดทีละขั้นก่อนตอบ
> ```
> *คาดหวัง:* สาเหตุที่แท้ + จุดในโค้ด + วิธีแก้

## 3. Refactor ⚡

> [!example]
> ```
> refactor {path} ให้อ่านง่ายขึ้น โดยห้ามเปลี่ยน public API/behavior
> อธิบายก่อนแก้ แล้วรัน test ให้ผ่าน
> ```
> *คาดหวัง:* คำอธิบาย + diff + test เขียว · หรือใช้ `/refactor {path}`

## 4. Write Tests ✅

> [!example]
> ```
> เขียน test ให้ {path} ครอบคลุม happy path + edge case + error case
> ใช้ framework เดียวกับโปรเจค แล้วรันให้ผ่าน
> ```
> *คาดหวัง:* ไฟล์ test + ผลรัน · หรือใช้ `/test {path}`

## 5. Documentation 📄

> [!example]
> ```
> เขียน README/API doc สำหรับ {module} จากโค้ดจริง ห้ามเดา
> ```
> *คาดหวัง:* doc พร้อมใช้ · หรือใช้ `/doc {path}`

## 6. Code Review 👀

> [!example]
> ```
> review {PR/path} แบบ senior: หา security + performance + bug
> จัดลำดับ critical → minor พร้อม location และวิธีแก้
> ```
> *คาดหวัง:* รายการ issue เรียงสำคัญ · หรือใช้ `/review {path}`

## 7. Architecture 🏗️

> [!example] ออกแบบ + ตัดสินใจ
> ```
> business requirement: {อธิบาย}
> ออกแบบ DB schema + index พร้อมเหตุผล และบอกจุดที่ฉันควร verify เอง
> ```
> *คาดหวัง:* schema + ADR + จุดที่ต้องตรวจ

> [!example] Diagram-as-code
> ```
> สร้าง sequence diagram แบบ Mermaid จาก flow นี้: {อธิบาย flow}
> ```

## Smooth Tricks ⚡

> [!tip] ทำให้ลื่นขึ้นทันที
> - **วางแผนก่อน:** "วางแผนก่อน อย่าเพิ่งเขียนโค้ด" → กัน prompt ซ้ำ
> - **Context ยาว:** พิมพ์ `/compact` สรุปทิ้งของเก่า
> - **XML tags:** ห่อโค้ดด้วย `<code>...</code>` แยกจากคำสั่ง
> - **เจอ prompt ดี:** เก็บเป็น `.claude/commands/{ชื่อ}.md` ทันที

## Links
[[06 Prompt Engineering]] · [[01 Kickoff Mindset]] · [[refactor]] · [[review]] · [[doc]] · [[feature]] · [[test]]
