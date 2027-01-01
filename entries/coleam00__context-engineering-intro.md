---
url: "https://github.com/coleam00/context-engineering-intro"
displayName: "Context Engineering Template"
category: "AI-Coding :: Workflows & Orchestration"
tags:
  - "context-engineering"
  - "claude-code"
  - "templates"
  - "slash-commands"
  - "workflows"
  - "coding-agents"
summary: "template สำหรับเริ่มต้นทำ context engineering กับ AI coding assistant โดยใช้ Claude Code เป็นหลัก มี slash commands สำหรับแปลงคำขอฟีเจอร์เป็น PRP (Product Requirements Prompt) แล้ว implement พร้อมตรวจสอบผล"
addedDate: "2026-12-29"
---

**Context Engineering Template** คือ template ของโปรเจกต์สำหรับเริ่มต้นทำ **context engineering** ซึ่งหมายถึงการจัดเตรียม context ให้ AI coding assistant มีข้อมูลเพียงพอที่จะทำงานได้ครบตั้งแต่ต้นจนจบ ตัว template รวมไฟล์กฎของโปรเจกต์ แบบฟอร์มคำขอฟีเจอร์ โฟลเดอร์ตัวอย่างโค้ด และ slash commands ที่แปลงคำขอให้เป็นแผนการ implement แล้วลงมือทำตามแผนนั้น เนื้อหายึด **Claude Code** เป็นศูนย์กลาง แต่ผู้จัดทำระบุว่าแนวทางเดียวกันใช้กับ AI coding assistant ตัวอื่นได้

## ผู้พัฒนา

โปรเจกต์เผยแพร่โดยบัญชี GitHub ชื่อ **coleam00**

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

แนวคิดพื้นฐานของโปรเจกต์คือความล้มเหลวส่วนใหญ่ของ agent เกิดจาก context ที่ไม่เพียงพอ ไม่ใช่จากตัว model README แยก **prompt engineering** ซึ่งเน้นการเลือกถ้อยคำในคำสั่ง ออกจาก context engineering ซึ่งเป็นระบบที่รวมเอกสาร ตัวอย่าง กฎ pattern และการตรวจสอบผลเข้าด้วยกัน

ส่วนประกอบของ template เป็นไฟล์ Markdown เกือบทั้งหมด และทำงานผ่าน custom commands ของ Claude Code

- **`CLAUDE.md`**: กฎระดับโปรเจกต์ที่ AI ปฏิบัติตามในทุกบทสนทนา ครอบคลุมการอ่านเอกสารวางแผน โครงสร้างโค้ด ข้อกำหนดการทดสอบ style และมาตรฐานเอกสาร
- **`INITIAL.md`**: แบบฟอร์มคำขอฟีเจอร์ โดยมี `INITIAL_EXAMPLE.md` เป็นตัวอย่างที่กรอกแล้ว
- **`examples/`**: ที่เก็บตัวอย่างโค้ดให้ AI ยึดเป็น pattern ซึ่ง README ถือว่าเป็นส่วนสำคัญต่อผลลัพธ์
- **`PRPs/`**: ที่เก็บ PRP ที่สร้างขึ้น พร้อม template พื้นฐาน `prp_base.md` และตัวอย่าง PRP ของระบบ multi-agent
- **`.claude/`**: ที่เก็บคำสั่ง `generate-prp.md` และ `execute-prp.md` รวมถึงการตั้งค่า permission ของ Claude Code

README ระบุว่า template นี้ไม่ได้เน้นเรื่อง RAG และ tools ในงาน context engineering

## ฟีเจอร์หลัก

แกนกลางของ workflow คือ **PRP (Product Requirements Prompt)** ซึ่งเป็นพิมพ์เขียวสำหรับการ implement ที่รวม context เอกสาร ขั้นตอนพร้อมการตรวจสอบ แนวทางจัดการ error และข้อกำหนดการทดสอบ PRP คล้ายกับ PRD (Product Requirements Document) แต่เขียนขึ้นเพื่อสั่งงาน AI coding assistant โดยเฉพาะ

**`/generate-prp`** รับไฟล์คำขอฟีเจอร์แล้วค้นหา pattern และแบบแผนใน codebase รวบรวมเอกสารของ API และ library ที่เกี่ยวข้อง จากนั้นสร้างแผนทีละขั้นที่มี **validation gates** และให้คะแนนความมั่นใจของแผนในระดับ 1 ถึง 10 ผลลัพธ์ถูกบันทึกไว้ในโฟลเดอร์ `PRPs/`

**`/execute-prp`** อ่าน PRP ทั้งฉบับ สร้างรายการงาน ลงมือ implement ทีละส่วน แล้วรัน test และ linting หากพบข้อผิดพลาด AI จะแก้ไขและตรวจซ้ำจนกว่าจะผ่านเงื่อนไขที่กำหนด

แบบฟอร์ม `INITIAL.md` แบ่งข้อมูลออกเป็นสี่ส่วน

- **FEATURE**: สิ่งที่ต้องการสร้าง โดยระบุความสามารถและข้อกำหนดให้เจาะจง
- **EXAMPLES**: ไฟล์ตัวอย่างที่ให้ยึดตาม และส่วนที่ควรนำมาเป็นแบบ
- **DOCUMENTATION**: เอกสารของ API, library, MCP server หรือ database schema ที่เกี่ยวข้อง
- **OTHER CONSIDERATIONS**: ข้อกำหนดอื่น เช่น authentication, rate limit, performance และจุดที่ AI มักพลาด

## การติดตั้งและการใช้งาน

การเริ่มต้นทำโดย clone repository แล้วปรับไฟล์ให้ตรงกับโปรเจกต์

```bash
git clone https://github.com/coleam00/Context-Engineering-Intro.git
cd Context-Engineering-Intro
```

`CLAUDE.md` ที่ให้มาใช้ได้ทันทีหรือปรับเพิ่มกฎเฉพาะของโปรเจกต์ก็ได้ ขั้นต่อไปคือการวางตัวอย่างโค้ดใน `examples/` ซึ่ง README แนะนำอย่างยิ่ง และเขียนคำขอฟีเจอร์ลงใน `INITIAL.md` จากนั้นจึงรันสองคำสั่งต่อไปนี้ภายใน Claude Code ตามลำดับ

```bash
/generate-prp INITIAL.md
/execute-prp PRPs/your-feature-name.md
```

ตัวอย่างที่ README แนะนำให้เก็บไว้ใน `examples/` ได้แก่ โครงสร้างโค้ด รูปแบบการทดสอบ การเชื่อมต่อกับ API และฐานข้อมูล และรูปแบบของ CLI โดยควรแสดงทั้งสิ่งที่ควรทำและไม่ควรทำ

## บริบทในระบบนิเวศ

โปรเจกต์นี้อยู่ในกลุ่มเครื่องมือที่ให้ AI coding assistant ทำงานจากเอกสารและแผนที่เขียนไว้ก่อน แทนการสั่งงานผ่านบทสนทนาเพียงอย่างเดียว

[OpenSpec](https://github.com/Fission-AI/OpenSpec) มีเป้าหมายใกล้เคียงกัน แต่เป็น CLI tool ที่ติดตั้งผ่าน npm และเก็บ specification ของระบบไว้เป็น source of truth โดยบันทึกการเปลี่ยนแปลงแต่ละครั้งเป็น delta spec ส่วน template นี้ใช้ไฟล์ที่คัดลอกมาปรับแก้ได้โดยตรง และสร้าง PRP หนึ่งฉบับต่อหนึ่งฟีเจอร์

[GET SHIT DONE](https://github.com/gsd-build/get-shit-done) ใช้ context engineering เช่นกัน แต่มุ่งแก้ปัญหา context rot ด้วยการกระจายงานให้ subagents ที่มี context window ของตัวเอง และแบ่ง workflow เป็นหลายช่วงตั้งแต่เริ่มโปรเจกต์จนถึงการตรวจรับงาน ขณะที่ template นี้มีคำสั่งหลักเพียงสองคำสั่ง