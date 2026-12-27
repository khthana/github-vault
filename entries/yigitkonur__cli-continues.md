---
url: "https://github.com/yigitkonur/cli-continues"
displayName: "continues"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "session-management"
  - "coding-agents"
  - "cli"
summary: "command-line tool ที่ออกแบบมาเพื่อแก้ การสูญเสีย session context"
addedDate: "2026-05-19"
---

**`cli-continues`** (เผยแพร่ใน npm ภายใต้ชื่อแพ็กเกจ `continues`) คือ command-line tool ที่ออกแบบมาเพื่อแก้ปัญหาเฉพาะของ AI-assisted software development นั่นคือการสูญเสีย session context เมื่อนักพัฒนาจำเป็นต้องสลับระหว่าง AI coding agent ต่างยี่ห้อกลางคันระหว่างการทำงาน เครื่องมือนี้ทำหน้าที่เป็น **session broker** ที่อ่านข้อมูลจาก AI coding agent หนึ่ง แล้วถ่ายโอน context ทั้งหมดไปยังอีก agent หนึ่งด้วยคำสั่งเดียว
### ผู้พัฒนาและที่มา
โปรเจกต์นี้พัฒนาโดย **Yigit Konur** นักพัฒนาซอฟต์แวร์ที่เผยแพร่งานภายใต้ MIT License โปรเจกต์มีจำนวน contributor ทั้งสิ้น 4 ราย และได้รับการเผยแพร่บน npm registry อย่างเป็นทางการ สาเหตุที่โปรเจกต์นี้ถือกำเนิดขึ้นมาจาก pain point ที่พบได้บ่อยในยุค agentic AI คือการที่ผู้ใช้สร้าง context สนทนาสะสมไว้ยาวนาน (เช่น 30 ข้อความ ครอบคลุมการตัดสินใจด้าน architecture และประวัติการ debug) แล้วกระทันหันถึง rate limit ของ tool นั้น จนต้องเริ่มต้นใหม่ในอีก tool หนึ่งโดยไม่มีบริบทใดเลย
### สถาปัตยกรรมและเทคโนโลยี
โปรเจกต์เขียนด้วย **TypeScript** เป็นหลัก (90.7% ของ codebase) โดยใช้ **Node.js 22+** เป็น runtime requirement สำคัญ เนื่องจากต้องพึ่งพา built-in module `node:sqlite` ที่เพิ่งเสถียรในเวอร์ชันดังกล่าว เพื่อรองรับการอ่านข้อมูล session ของ OpenCode ที่จัดเก็บในรูปแบบ SQLite database
pipeline การทำงานภายในแบ่งออกเป็น 6 ขั้นตอนตามลำดับ ได้แก่ **Discovery** (สแกนหา session จาก tool ทั้ง 5 ตัว), **Parsing** (อ่าน native format ของแต่ละ tool ซึ่งแตกต่างกันโดยสิ้นเชิง), **Extraction** (ดึง message, file changes, tool activity และ AI reasoning ออกมา), **Summarizing** (จัดกลุ่ม tool calls ให้กระชับ), **Handoff** (สร้าง structured context document), และ **Injection** (เปิด target tool พร้อม context ที่ inject ไว้ล่วงหน้า)
สำหรับ **session index** นั้น tool จะ cache ข้อมูล session ทั้งหมดไว้ที่ `~/.continues/sessions.jsonl` โดยมี TTL 5 นาที ก่อนจะ auto-refresh ใหม่อัตโนมัติ ซึ่งช่วยลดเวลา discovery ในการเรียกใช้ครั้งต่อ ๆ ไป
### รูปแบบ Session Storage ที่รองรับ
ความซับซ้อนของโปรเจกต์นี้อยู่ที่การที่ AI coding agent แต่ละตัวจัดเก็บ session ในรูปแบบที่แตกต่างกันโดยสิ้นเชิง **Claude Code** จัดเก็บที่ `~/.claude/projects/` ในรูปแบบ JSONL, **GitHub Copilot** ใช้ `~/.copilot/session-state/` ผสม YAML กับ JSONL, **Google Gemini CLI** ใช้ `~/.gemini/tmp/*/chats/` เป็น JSON, **OpenAI Codex** ใช้ `~/.codex/sessions/` เป็น JSONL, และ **OpenCode** ใช้ `~/.local/share/opencode/` ในรูปแบบ SQLite database
ข้อสังเกตสำคัญคือ tool นี้ทำงานในโหมด **read-only** เท่านั้น ไม่มีการแก้ไขหรือคัดลอก session ต้นฉบับของ tool ใด ๆ ทั้งสิ้น
### ฟีเจอร์หลัก
ฟีเจอร์ที่เป็นแกนกลางของโปรเจกต์คือ **Cross-tool Handoff** ซึ่งรองรับ conversion path ทั้งหมด 20 เส้นทาง (5 tools × 4 target) ทุกคู่ถูกทดสอบและรับรองว่าใช้งานได้ ซึ่งหมายความว่า session จาก Claude Code สามารถโอนไปยัง Gemini, Copilot, Codex หรือ OpenCode ได้ และในทางกลับกันทุกคู่
**Tool Activity Extraction** เป็นอีกฟีเจอร์ที่น่าสนใจ โดยระบบไม่ได้เพียงแค่ถ่ายโอน message history เท่านั้น แต่ยังวิเคราะห์และสรุป tool calls ของแต่ละ agent ด้วย เช่น bash commands พร้อม exit code, file paths ที่ถูก read/write/edit, grep/glob patterns, MCP tool calls, และที่สำคัญคือ **AI reasoning blocks** (thinking blocks) ซึ่งเป็น internal reasoning ของ model ที่จะถูกแปลงเป็น reasoning notes ใน handoff document เพื่อให้ target tool รับรู้ถึงกระบวนการคิดที่ผ่านมา
**Interactive TUI** (Terminal User Interface) ถูก implement ขึ้นด้วย library ที่ให้ประสบการณ์การ browse และ filter session อย่างเป็นระเบียบ รองรับการกรองตาม directory ปัจจุบัน, tool ที่ใช้, หรือแสดงทั้งหมด tool ยังมี **Auto-discovery** ที่สแกนทุก session directory พร้อมกันโดยอัตโนมัติ ทำให้ผู้ใช้ที่ใช้ agent หลายตัวพร้อมกันสามารถเห็น session ทั้งหมดในที่เดียว
นอกจากนี้ tool ยังรองรับ **Scriptable mode** ด้วย flag `--json` หรือ `--jsonl` พร้อม TTY detection ซึ่งเหมาะสำหรับการนำไปใช้ใน automation pipeline หรือ shell script
### การติดตั้งและการใช้งาน
การใช้งานแบบทันทีโดยไม่ต้องติดตั้งทำได้ผ่าน `npx continues` ซึ่งเป็นวิธีที่ผู้พัฒนาแนะนำเป็นอันดับแรก สำหรับผู้ที่ต้องการใช้งานบ่อยครั้งสามารถติดตั้ง globally ด้วย `npm install -g continues` หลังจากนั้นทั้ง command `continues` และ shorthand `cont` จะพร้อมใช้งาน
รูปแบบคำสั่งที่ใช้บ่อยที่สุด ได้แก่ `continues` เพื่อเปิด interactive picker, `continues list` เพื่อแสดง session ทั้งหมด, `continues resume <id> --in <tool>` เพื่อ cross-tool handoff, และ `continues claude` หรือ `continues codex 3` สำหรับ quick-resume แบบ native (สลับไปใช้ session ล่าสุดหรือ session ที่ N ของ tool นั้น ๆ โดยตรง)
### บริบทใน Ecosystem
โปรเจกต์นี้เกิดขึ้นในบริบทของ **agentic AI coding era** ที่ทั้ง Claude Code, GitHub Copilot, Google Gemini CLI, OpenAI Codex และ OpenCode กำลังแข่งขันกันในตลาด AI coding assistant เดียวกัน แต่ละ tool มี rate limit, quota และ pricing model ที่ต่างกัน ทำให้นักพัฒนาหลายคนใช้งานหลาย tool พร้อมกันตามความเหมาะสมของงาน
`cli-continues` จึงวางตำแหน่งตัวเองเป็น **interoperability layer** ที่ช่วยให้ workflow ไม่ถูกผูกติดกับ vendor ใด vendor หนึ่ง ซึ่งสอดคล้องกับแนวคิด **tool-agnostic development** ที่กำลังเป็นที่สนใจในวงการ DevOps และ AI-augmented development ความน่าสนใจอีกประการคือ tool นี้ยัง parse **MCP (Model Context Protocol) tool calls** ซึ่งเป็น protocol มาตรฐานกลางที่กำลังได้รับการยอมรับจากหลาย AI provider ทำให้โปรเจกต์นี้มีความสอดคล้องกับทิศทางของ ecosystem ที่กำลังพัฒนาอยู่
