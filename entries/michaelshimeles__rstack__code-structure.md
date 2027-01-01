---
url: "https://github.com/michaelshimeles/rstack/tree/main/code-structure"
displayName: "code-structure"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "claude-code"
  - "codex"
summary: "Agent skills and an AGENTS.md workflow template — isolate in worktrees, build to a service layer, prove with evidence, ship with before/after proof and Greptile review loops. For Claude Code, Cursor, and Codex."
addedDate: "2026-05-15"
---

**code-structure** เป็น Agent Skill ที่ช่วยให้ coding agent ตัดสินใจว่าโค้ดส่วนใดควรอยู่ในชั้น action และส่วนใดควรแยกเป็น service ที่ใช้ร่วมกัน เป้าหมายคือลดโค้ดซ้ำ พฤติกรรมที่ไม่ตรงกัน และ bug ที่ถูกแก้ในเส้นทางหนึ่งแต่ยังค้างอยู่ในเส้นทางอื่น skill นี้เป็นโฟลเดอร์หนึ่งใน **rstack** ซึ่งเป็นชุด skill และ workflow สำหรับพาการแก้โค้ดตั้งแต่ branch ใหม่ไปจนถึง pull request ที่ผ่านการ review

## ผู้พัฒนา

rstack เผยแพร่ภายใต้บัญชี GitHub **michaelshimeles** และเขียนสำหรับ Claude Code, Cursor, Codex และ agent อื่นที่อ่านโฟลเดอร์ `SKILL.md` ได้

## หลักการทำงาน

แกนของ skill คือ **Service Layer Architecture** ซึ่งแบ่งความรับผิดชอบเป็นสองชั้น

- **Orchestration Layer (Actions)**: ดูแลกฎทางธุรกิจ การเปลี่ยนสถานะ การตรวจสิทธิ์ การ retry และข้อผิดพลาดที่แสดงต่อผู้ใช้
- **Service Layer (Shared Mechanics)**: ดูแลการทำงานที่ใช้ซ้ำได้ การเรียก provider หรือ SDK และการตรวจความพร้อม แล้วคืนผลลัพธ์ที่มีโครงสร้าง

สถาปัตยกรรมเดิมของโปรเจกต์มาก่อนเสมอ รูปแบบสองชั้นนี้เป็นค่าเริ่มต้นเฉพาะเมื่อโปรเจกต์ยังไม่มีแนวทางของตัวเอง

ฟังก์ชันใน service ควรเป็น **capability block** ขนาดเล็กที่นำมาประกอบกันได้ รับข้อมูลผ่าน parameter อย่างชัดเจน และระบุความล้มเหลวผ่าน typed result หรือ exception ที่มีเอกสารกำกับ การย้ายโค้ดให้แยกทีละส่วน เปลี่ยนผู้เรียกหนึ่งจุด ตรวจสอบ แล้วจึงเปลี่ยนจุดที่เหลือ

skill ยังระบุรูปแบบที่ควรเลี่ยง ได้แก่ **God service** ที่รวมทุกอย่างไว้ในฟังก์ชันเดียว, **Leaky service** ที่เปลี่ยนสถานะโดยไม่เปิดเผย, API ที่ไม่สม่ำเสมอ และ **Over-abstraction** ที่เพิ่มชั้นโดยไม่มีประโยชน์ชัดเจน

## ใช้เมื่อใด

ใช้เมื่อหลาย workflow มีโค้ดการทำงานซ้ำกัน, เมื่อการแก้ bug ในที่หนึ่งไม่ส่งผลถึงที่อื่น หรือเมื่อเพิ่มฟีเจอร์ที่ใช้กลไกร่วมกับของเดิม

ใน workflow ของ rstack skill นี้อยู่ในขั้น **Build** ต่อจาก `new-feature` ที่แยกงานไว้ใน Git worktree และก่อน `evidence-driven-testing` ที่เก็บหลักฐานว่าการแก้ไขได้ผล

## การติดตั้ง

ติดตั้งเฉพาะ skill นี้ด้วย `npx skills add michaelshimeles/rstack -s code-structure` หรือ clone repository แล้วคัดลอกโฟลเดอร์ `code-structure` ไปไว้ใน `~/.claude/skills/` สำหรับ Claude Code