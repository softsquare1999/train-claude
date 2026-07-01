---
tags: [workshop, session, claude, ultra-smooth, demo]
duration: 30
type: demo
materials: [Repo จริงขนาดใหญ่ที่ซ้อม + ซ่อน Bug, Production log ตัวอย่าง, recording สำรอง, Screen share]
---

# 04 Demo: Claude Code End-to-End Workflow

> [!note] เสาหลัก: ⚡ ไร้สะดุด
> นี่คือ demo ที่โชว์ว่า "ไร้สะดุด" หน้าตาเป็นยังไง — เปิด repo ที่ไม่เคยเห็น → เข้าใจ → แก้ bug → เพิ่ม feature โดยไม่ context switch ออกจาก Claude Code เลย

## Overview

Facilitator สาธิต workflow จริงตั้งแต่ต้นจนจบกับ **codebase ขนาดจริง** (ไม่ใช่ 10 บรรทัด). เน้นเครื่องมือที่ทำให้ลื่น: **plan mode** (วางแผนก่อนลงมือ), `/compact` (จัดการ context ไม่ให้หลุด), และการอ่านไฟล์โดยไม่ copy paste.

## Learning Objectives

- เห็น Claude Code ทำงานกับ codebase ขนาดจริง
- เข้าใจ plan mode — ให้ Claude วางแผนก่อนเขียนโค้ด (กันสะดุดกลางทาง)
- ใช้ `/compact` จัดการ context window อย่างถูกต้อง
- เห็น commit message + PR description ที่ Claude เขียนให้

## Step-by-Step Guide

> [!example] 1. เปิด repo ที่ไม่เคยเห็น → ขอภาพรวม
> ```
> นี่คือ repo ที่ผมเพิ่งได้มา ช่วยสรุปโครงสร้างโปรเจค,
> tech stack, และจุดเริ่มต้น (entry point) ให้หน่อย
> ```

> [!tip] 2. โชว์ Plan Mode — หัวใจของความไร้สะดุด
> ก่อนแก้อะไรใหญ่ ให้ Claude วางแผนก่อน:
> ```
> วางแผนการแก้ก่อน อย่าเพิ่งเขียนโค้ด — บอกว่าจะแตะไฟล์ไหนบ้างและทำไม
> ```
> ย้ำห้อง: "นี่คือเหตุผลที่ไม่ต้อง prompt ซ้ำ 5 รอบ — วางแผนทีเดียว แล้วปล่อยให้วิ่ง"

> [!example] 3. หา bug จาก production log
> ```
> นี่คือ error จาก production log: <วาง log>
> หา root cause ใน codebase แล้วเสนอวิธีแก้
> ```

> [!example] 4. เพิ่ม feature ตาม requirement ภาษาไทย
> ```
> เพิ่ม endpoint ใหม่สำหรับ export รายงานเป็น CSV
> ทำตาม pattern เดิมของโปรเจค พร้อม error handling
> ```

> [!tip] 5. ปิดด้วย commit + PR
> ```
> เขียน commit message และ PR description ให้ตาม convention ของ repo นี้
> ```

> [!warning] เมื่อ context เริ่มยาว
> ใช้ `/compact` เพื่อสรุป context เก่าทิ้ง ก่อนทำงานชิ้นถัดไป — กัน Claude "ลืม" กลางทาง

## Hands-on Activity

> [!example] Q&A: ผู้เข้าร่วมลอง prompt เอง
> เปิดให้ห้องบอก prompt มา แล้ว facilitator พิมพ์สดผ่าน screen share — โชว์ว่า prompt ดี vs แย่ ให้ output ต่างกันแค่ไหนกับ codebase จริง

## Common Issues

> [!warning]
> - **Demo สะดุดเอง** → ใช้ repo ที่ซ้อมมาแล้วเท่านั้น มี recording สำรอง
> - **Plan mode คนงง** → อธิบายว่ามันคือ "ให้คนรีวิวแผนก่อนจ่ายงาน" เหมือน review design ก่อน implement
> - **Context หลุด** → ชี้ให้เห็นว่าทำไม `/compact` สำคัญในงานจริงที่ยาว

## Facilitator Notes

> [!note]
> - **เตรียม repo ที่ซ้อน bug ไว้ล่วงหน้า** ให้ demo ลื่นและน่าประทับใจ
> - อย่า ad-lib — ทุกขั้นตอนต้องซ้อมแล้ว
> - เชื่อมกลับ Lab 1: "เมื่อกี้ทำกับไฟล์เดียว ตอนนี้ดูทั้ง repo — เครื่องมือเดียวกัน"

## Links

- [[03 Lab1 Refactor]] — Session ก่อนหน้า
- [[05 Lab2 Documentation Review]] — Session ถัดไป
- [[06 Prompt Engineering]] — เจาะลึก prompt ที่ใช้ใน demo
- [[Prompt Cheatsheet]] — prompt สำหรับเข้าใจ codebase
