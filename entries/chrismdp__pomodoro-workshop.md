---
url: "https://github.com/chrismdp/pomodoro-workshop"
displayName: "pomodoro"
category: "AI-Coding :: Learning & Resources"
tags:
  - "cli"
  - "ralph-loops"
  - "course"
summary: "ใช้ทำ Workshop"
addedDate: "2026-05-27"
---

**pomodoro** คือโปรแกรมจับเวลาแบบ pomodoro บน command line ที่ทำไว้เรียบง่ายที่สุด โดยตั้งใจให้เป็นโครงเริ่มต้น (stub) สำหรับฝึกสร้าง **Ralph loop** ต่อยอดขึ้นไป ไม่ใช่เครื่องมือจับเวลาที่เสร็จสมบูรณ์

## แนวคิดของ repository

ตัวโปรแกรมมีเพียงคำสั่งเดียวคือ `pomodoro start` และ test ที่ผ่านแล้วหนึ่งตัว ส่วนที่เหลือเขียนไว้เป็น ticket สถานะ `status: todo` ในโฟลเดอร์ `doc/tickets/` ให้นำไปพัฒนาต่อ

## การทำงาน

- **สถานะ:** เก็บในไฟล์เดียวคือ `~/.pomodoro` ซึ่งมีเวลาในรูปแบบ ISO 8601 ไม่มี daemon หรือ process เบื้องหลัง
- **การทดสอบ:** ให้ผลเหมือนเดิมทุกครั้ง โดยกำหนดไฟล์และเวลาผ่านตัวแปร `POMODORO_FILE` และ `POMODORO_NOW` จึงไม่ต้องใช้ library จำลองเวลา

## การใช้งาน

ต้องใช้ **Python 3.11** ขึ้นไป และใช้เฉพาะ standard library:

```bash
python3 pomodoro.py start
python3 -m unittest test_pomodoro
```

เผยแพร่ภายใต้ **MIT License**