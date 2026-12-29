---
url: "https://github.com/MarsZ42/OrbitOS"
displayName: "OrbitOS"
category: "Knowledge & Memory"
tags:
  - "obsidian"
  - "claude-code"
  - "knowledge-management"
  - "task-management"
  - "slash-commands"
  - "templates"
summary: "ระบบ productivity ส่วนบุคคลบน Obsidian ที่ให้ Claude Code หรือ Gemini CLI ช่วยจัดการความรู้ วางแผนงานประจำวัน และดูแลโปรเจกต์ผ่าน slash commands"
addedDate: "2026-12-29"
---

**OrbitOS** คือ framework ด้าน productivity ส่วนบุคคลที่สร้างบน **Obsidian** โดยให้ AI assistant อย่าง **Claude Code** หรือ **Gemini CLI** ทำหน้าที่จัดการความรู้และวางแผนงานประจำวันผ่านการสนทนาด้วยภาษาธรรมชาติ จุดประสงค์คือเชื่อมโปรเจกต์ ความรู้ และงานในแต่ละวันไว้ใน vault เดียวกัน และลดภาระการจัดระเบียบด้วยตนเองแบบระบบจดบันทึกทั่วไป

## ผู้พัฒนา

โปรเจกต์เผยแพร่โดยบัญชี GitHub ชื่อ **MarsZ42** ซึ่งเดิมใช้ชื่อ MarsWang42 ภายใต้ MIT License

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

OrbitOS มีรูปแบบเป็น **Obsidian vault** ที่จัดโครงสร้างไว้ล่วงหน้า โดย AI assistant ทำงานจากโฟลเดอร์เดียวกับ vault โครงสร้างโฟลเดอร์แบ่งตามหน้าที่ดังนี้

- `00_Inbox/` เก็บบันทึกอย่างรวดเร็วที่รอการจัดระเบียบ
- `10_Daily/` เก็บ daily note ของแต่ละวัน
- `20_Project/` เก็บโปรเจกต์ที่กำลังดำเนินการ
- `30_Research/` เก็บบันทึกการค้นคว้าเชิงลึก
- `40_Wiki/` เก็บแนวคิดย่อยแบบ atomic ที่อ้างอิงซ้ำได้
- `50_Resources/` เก็บเนื้อหาที่คัดสรร เช่น newsletter และข่าวเปิดตัวผลิตภัณฑ์
- `90_Plans/` เก็บแผนปฏิบัติการที่ AI ร่างและผู้ใช้อนุมัติ
- `99_System/` เก็บ archive, prompt สำหรับบทบาทของ AI ในแต่ละด้าน และ template

บันทึกทั้งหมดเชื่อมกันด้วย **wikilinks** จนเกิดเป็น knowledge graph โดยโปรเจกต์เชื่อมกับบันทึกการค้นคว้า ส่วน daily note เชื่อมกับโปรเจกต์ที่ทำในวันนั้นและเป็นจุดยึดของทั้งระบบ AI สร้างการเชื่อมโยงเหล่านี้ให้ระหว่างการทำงาน

แต่ละโปรเจกต์ใช้โครงสร้าง **C.A.P.** ซึ่งประกอบด้วย Context สำหรับเป้าหมายและเกณฑ์ความสำเร็จ, Actions สำหรับ checklist ที่แบ่งเป็นระยะ และ Progress สำหรับความคืบหน้าที่ระบุเวลาและเชื่อมกับ daily note

## ฟีเจอร์หลัก

Workflow หลักเริ่มต้นด้วย **slash commands** ดังนี้

- `/start-my-day` ทบทวนความคืบหน้าของวันก่อน ตรวจ inbox และโปรเจกต์ที่กำลังดำเนินการ แล้วสร้าง daily note พร้อมข้อเสนอแนะว่าควรมุ่งเน้นเรื่องใด
- `/kickoff` เปลี่ยนแนวคิดใน inbox เป็นโปรเจกต์ที่มีวัตถุประสงค์ ระยะการทำงาน และตัวชี้วัดความสำเร็จ โดย AI ร่างแผนและถามคำถามเพื่อความชัดเจน
- `/research` ค้นคว้าหัวข้อเชิงลึก สร้างบันทึกที่มีโครงสร้าง และแยกแนวคิดย่อยไปไว้ใน wiki
- `/ask` ตอบคำถามสั้น ๆ โดยไม่ต้องสร้างเอกสารจำนวนมาก
- `/brainstorm` สำรวจและพัฒนาแนวคิดแบบโต้ตอบ
- `/parse-knowledge` จัดข้อความที่ไม่มีโครงสร้าง เช่น บทความหรือ transcript การประชุม ให้เข้ากับ vault
- `/archive` ย้ายงานที่เสร็จแล้วไปยัง archive โดยรักษาบริบทเดิมไว้

นอกจากนี้ยังมี **skill** สำหรับรูปแบบไฟล์ของ Obsidian ได้แก่ `obsidian-markdown` สำหรับ syntax เฉพาะของ Obsidian, `obsidian-bases` สำหรับมุมมองแบบฐานข้อมูลในไฟล์ `.base` และ `json-canvas` สำหรับ mind map และ flowchart ในไฟล์ `.canvas`

คำสั่งเสริมสำหรับการคัดสรรเนื้อหามีสองคำสั่ง คือ `/ai-newsletters` ซึ่งสรุป newsletter ด้าน AI และ `/ai-products` ซึ่งรวบรวมการเปิดตัวผลิตภัณฑ์ AI จาก Product Hunt, HN, GitHub และ Reddit

## การติดตั้งและการใช้งาน

การใช้งานต้องมี Obsidian และ AI assistant อย่างน้อยหนึ่งตัวระหว่าง Claude Code กับ Gemini CLI การติดตั้ง vault ฉบับภาษาอังกฤษทำได้สองวิธี วิธีแรกใช้ Git sparse checkout

```bash
git clone --filter=blob:none --sparse https://github.com/MarsZ42/OrbitOS.git my-vault
cd my-vault
git sparse-checkout set EN
mv EN/* EN/.* . 2>/dev/null; rmdir EN
```

วิธีที่สองใช้ degit ซึ่งง่ายกว่าและไม่เก็บ git history

```bash
npx degit MarsZ42/OrbitOS/EN my-vault
```

หลังติดตั้งให้เปิดโฟลเดอร์ vault ใน Obsidian และเรียก AI assistant จากโฟลเดอร์เดียวกัน README แนะนำให้ติดตั้ง Terminal plugin เพื่อใช้ Claude Code ภายใน Obsidian โดยไม่ต้องสลับโปรแกรม

การใช้งานเริ่มจากบันทึกแนวคิดลงใน `00_Inbox/` โดยไม่ต้องจัดรูปแบบ จากนั้นใช้ `/start-my-day` เพื่อวางแผนวัน และใช้ `/kickoff` เพื่อเปลี่ยนแนวคิดที่เลือกเป็นโปรเจกต์

## บริบทในระบบนิเวศ

OrbitOS อยู่ในกลุ่มเครื่องมือ **Personal Knowledge Management** ที่ให้ AI agent ทำงานกับ Obsidian vault โดยรวมการจัดการความรู้เข้ากับการวางแผนรายวันและการบริหารโปรเจกต์

- [obsidian-second-brain](https://github.com/eugeniughelbur/obsidian-second-brain) เป็น Claude Code skill ที่เชื่อมกับ Obsidian vault และมี agent ทำงานตามกำหนดเวลา ส่วน workflow หลักของ OrbitOS เริ่มจาก slash commands และรองรับ Gemini CLI ด้วย
- [Obsidian-OpenCode-Knowledge](https://github.com/zxfccmm4/Obsidian-OpenCode-Knowledge) เป็น template ที่ใช้ Obsidian ร่วมกับ OpenCode โดยเน้นการนำเข้า ค้นหา และตรวจสอบคุณภาพของ knowledge base ส่วน OrbitOS ครอบคลุมการวางแผนรายวันและโปรเจกต์ด้วย
- [obsidian-skills](https://github.com/obsidianmd/obsidian-skills) เป็นชุด Agent Skills สำหรับ Obsidian ซึ่งมี `obsidian-markdown`, `obsidian-bases` และ `json-canvas` ชื่อเดียวกับ skill ใน OrbitOS