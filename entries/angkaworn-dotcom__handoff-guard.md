---
url: "https://github.com/angkaworn-dotcom/handoff-guard"
displayName: "handoff-guard"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "claude-code"
  - "agent-skills"
  - "hooks"
  - "context-engineering"
  - "session-management"
summary: "skill และ hooks สำหรับ Claude Code ที่วัดจำนวน token จริงทุก turn และสั่งให้เขียนเอกสาร handoff ก่อน context เต็ม เพื่อให้ session ใหม่ทำงานต่อได้โดยไม่เสียบริบทจาก auto-compact"
addedDate: "2026-12-30"
---

**handoff-guard** คือ skill ที่ทำงานร่วมกับ hooks ของ Claude Code เพื่อป้องกันการสูญเสียบริบทเมื่อ session ยาวจน context ใกล้เต็ม โดยวัดจำนวน token จริงทุก turn เมื่อใกล้ถึงเพดานจะหยุด Claude และบังคับให้เขียน**เอกสาร handoff** ก่อน จากนั้น session ใหม่จะอ่านเอกสารดังกล่าวและทำงานต่อจากจุดเดิม แนวทางนี้ใช้แทนการปล่อยให้ Claude Code ทำ **auto-compact** ซึ่งบีบอัดบทสนทนาโดยทิ้งส่วนเก่า และแทนการเขียนกฎไว้ใน CLAUDE.md ซึ่ง model มักลืมปฏิบัติตาม

## ผู้พัฒนา

โปรเจกต์เผยแพร่โดยบัญชี GitHub **angkaworn-dotcom** ภายใต้ MIT License ส่วนการเขียนเอกสาร handoff อาศัย skill ชื่อ `handoff` ของ **Matt Pocock** ซึ่งแนบสำเนาแบบตรึงเวอร์ชันไว้ใน `vendor/handoff/` ภายใต้ MIT License ของต้นฉบับ เพื่อให้เนื้อหาที่เข้าสู่ context ของ Claude เป็นเวอร์ชันที่ผ่านการตรวจทานแล้ว

## หลักการทำงาน

ทุกครั้งที่ Claude ตอบเสร็จ hook จะทำงานตามลำดับ **Observe → Predict → Decide → Recover**

- **Observe:** อ่านจำนวน token จริงจาก transcript
- **Predict:** ประมาณจำนวน turn ที่เหลือก่อน context เต็มจากอัตราการเติบโต โดยใช้ค่าเฉลี่ยแบบ **EWMA**
- **Decide:** หยุด Claude และสั่งให้ทำ handoff เมื่อใกล้เต็มหรือคาดว่าจะเต็มในไม่ช้า
- **Recover:** hook ตัวที่สองชี้ให้ Claude อ่านเอกสาร handoff เมื่อเริ่ม session ใหม่

การเตือนมีสามระดับ ได้แก่ การเตือนล่วงหน้าเมื่อคาดว่าจะเต็มภายในไม่กี่ turn การเตือนเมื่อถึง 72% ของเพดาน และการเตือนเร่งด่วนเมื่อถึง 85% เพดานกำหนดตามรุ่นของ model โดยอัตโนมัติ และใช้ 200k token เป็นค่าสำรองเมื่อไม่รู้จัก model นั้น หาก session ถูก compact แล้วเติบโตจนใกล้เต็มอีกครั้ง ระบบจะเตือนซ้ำ

การทำงานต่อใน session ใหม่มีสองวิธี วิธีแรกคือปุ่ม **chip** ใน client ที่มี `spawn_task` ซึ่งสร้าง git worktree ใหม่ ย้าย `node_modules` จาก worktree เดิม ตรวจว่า HEAD มี commit ล่าสุดของ branch เดิม และเก็บ worktree เก่าล่าสุดไว้ห้าชุดโดยไม่ลบ branch วิธีที่สองคือคำสั่ง `/clear` ซึ่งใช้ได้ทุก client รวมถึง terminal โดยมี **pointer** นำ session ใหม่ไปยังเอกสาร handoff แล้วตรวจสถานะ git, branch และ validation gate ก่อนเริ่มงาน

pointer แยกเป็นหนึ่งไฟล์ต่อ worktree จึงเปิดหลายโปรเจกต์พร้อมกันได้โดยเอกสารไม่ปะปนกัน และหมดอายุภายใน 7 วัน

## ใช้เมื่อใด

handoff-guard เหมาะกับงานใน Claude Code ที่ยาวเกินหนึ่ง session และต้องรักษารายละเอียดของงานที่ค้างอยู่ คำสั่ง `/handoff-guard-max` ใช้ปรับเพดานได้ทันทีโดยไม่ต้อง restart เช่น ลดค่าเพื่อให้เตือนเร็วขึ้น กำหนดเป็น `0` เพื่อปิดการเตือน หรือใช้ `reset` เพื่อกลับไปตรวจตาม model ส่วน environment variable ใช้ปรับระดับการเตือนและความไวของการคาดการณ์ได้ และมีลำดับความสำคัญสูงสุด

README ระบุข้อจำกัดสำคัญไว้ดังนี้

- หาก Claude Code ทำ auto-compact ก่อนถึงจุดเตือน ระบบจะไม่เตือน ซึ่งแก้ได้ด้วยการลดเพดาน
- การทำงานผูกกับรูปแบบ transcript ภายในของ Claude Code จึงอาจต้องปรับปรุงเมื่อรูปแบบเปลี่ยน
- การเตือนล่วงหน้าต้องใช้ข้อมูลอย่างน้อยสอง turn เพื่อเรียนรู้อัตราการเติบโต
- worktree ที่ยังถูกใช้งานอยู่จะลบไฟล์ไม่ได้ และต้องลบเองหลังปิด session

## การติดตั้ง

ระบบต้องมี **Node.js** บน PATH ตัวติดตั้งจะคัดลอกไฟล์ เพิ่ม hooks ใน `settings.json` และติดตั้ง skill `handoff` ให้หากยังไม่มี การรันซ้ำไม่เขียนทับ hooks อื่นที่มีอยู่ และเก็บไฟล์สำรอง `.bak` ไว้

```bash
# Windows (PowerShell)
pwsh -File install.ps1
# macOS / Linux
sh install.sh
```

หลังติดตั้งต้อง restart Claude Code จากนั้นตรวจสอบ hook ได้ด้วย `selftest.mjs` การอัปเดตทำผ่านคำสั่ง `/handoff-guard-update` เท่านั้น โดยไม่มีการดึงเวอร์ชันใหม่อัตโนมัติ

## บริบทในระบบนิเวศ

handoff-guard อยู่ในกลุ่มเครื่องมือที่รักษาความต่อเนื่องของงานระหว่าง session โดยเน้นการส่งต่องานก่อน context เต็มภายใน Claude Code

[Claude-Mem](https://github.com/thedotmack/claude-mem) แก้ปัญหาใกล้เคียงกันด้วย **persistent memory** ซึ่งบันทึกกิจกรรมระหว่าง session สรุปด้วย AI แล้วนำบริบทที่เกี่ยวข้องกลับเข้าสู่ session ใหม่ ขณะที่ handoff-guard ใช้เอกสาร handoff ที่เขียนขึ้น ณ จุดส่งต่องาน ส่วน [continues](https://github.com/yigitkonur/cli-continues) เน้นการถ่ายโอน session ข้าม coding agent ต่างยี่ห้อ เช่น จาก Claude Code ไปยัง Codex หรือ Gemini CLI