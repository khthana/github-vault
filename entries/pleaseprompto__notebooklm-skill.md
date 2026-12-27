---
url: "https://github.com/PleasePrompto/notebooklm-skill"
displayName: "NotebookLM Claude Code Skill"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "claude-code"
  - "agent-skills"
  - "notebooklm"
  - "browser-automation"
summary: "สร้าง bridge ระหว่าง Claude Code กับ Google NotebookLM"
addedDate: "2026-05-19"
---

**NotebookLM Claude Code Skill** เป็น open-source project ที่พัฒนาขึ้นภายใต้ชื่อผู้ใช้ PleasePrompto บน GitHub โดยมีจุดประสงค์หลักคือสร้าง **bridge** ระหว่าง Claude Code (command-line AI coding assistant ของ Anthropic) กับ **Google NotebookLM** ซึ่งเป็น knowledge base platform ที่ขับเคลื่อนด้วย Gemini ของ Google โปรเจกต์นี้ได้รับความสนใจจากชุมชนอย่างกว้างขวาง สังเกตได้จาก star count ที่สูงถึง 4.8k และ fork จำนวน 505 ครั้ง นับเป็นโปรเจกต์ที่ประสบความสำเร็จอย่างมีนัยสำคัญในระบบนิเวศของ agentic AI tooling
ปัญหาที่โปรเจกต์นี้พยายามแก้ไขเกิดจากข้อจำกัดพื้นฐานของการทำงานกับเอกสารขนาดใหญ่ภายใน Claude Code โดยตรง ได้แก่ **token consumption** ที่สูงมากเมื่อต้องอ่านไฟล์หลายชิ้นซ้ำ ๆ การค้นหาที่อาศัยเพียง keyword matching ทำให้พลาด context ที่สำคัญ และที่ร้ายแรงที่สุดคือปัญหา **hallucination** ที่เกิดขึ้นเมื่อ model ไม่พบข้อมูลและสร้างคำตอบที่ฟังดูสมเหตุสมผลแต่ไม่ถูกต้องขึ้นมาเอง
### ผู้พัฒนาและบริบทการเกิดขึ้น
โปรเจกต์นี้พัฒนาโดย **PleasePrompto** ซึ่งระบุว่าสร้างขึ้นจากความต้องการใช้งานจริงของตนเอง เพื่อขจัด "copy-paste dance" ที่ต้องสลับไปมาระหว่าง NotebookLM ในเบราว์เซอร์กับ code editor อย่างต่อเนื่อง โปรเจกต์นี้มีความสัมพันธ์โดยตรงกับ **NotebookLM MCP Server** ซึ่งเป็นอีกโปรเจกต์หนึ่งของผู้พัฒนาคนเดียวกัน โดย Skill version นี้ถูกออกแบบให้เป็น alternative implementation ที่เรียบง่ายกว่า ไม่ต้องพึ่ง MCP protocol และทำงานได้ภายใน Claude Code โดยตรง เผยแพร่ภายใต้ **MIT License** และปัจจุบันอยู่ในเวอร์ชัน v1.3.0
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์นี้นำเสนอตัวเองในฐานะ **Claude Code Skill** ซึ่งเป็น pattern การขยายความสามารถของ Claude Code ด้วย local folder ที่มี instruction file และ scripts ทำงานได้เมื่อ Claude Code เรียกใช้เป็นครั้งคราวตามบริบท โครงสร้างไดเรกทอรีหลักประกอบด้วย `SKILL.md` ซึ่งทำหน้าที่เป็น instruction file บอก Claude ว่า skill นี้ทำอะไรได้บ้าง, โฟลเดอร์ `scripts/` ที่เก็บ Python scripts สำหรับงานแต่ละประเภท, โฟลเดอร์ `data/` สำหรับเก็บข้อมูล local รวมถึง library.json และ browser session และโฟลเดอร์ `.venv/` ที่สร้างขึ้นอัตโนมัติสำหรับ isolated Python environment
เทคโนโลยีหลักที่ใช้คือ **Patchright** ซึ่งเป็น Playwright-based browser automation library ที่มีความสามารถด้าน stealth เพิ่มเติม กล่าวคือสามารถจำลองพฤติกรรมของผู้ใช้มนุษย์ผ่านการพิมพ์ด้วยความเร็วที่สมจริง การเคลื่อนไหว mouse แบบ natural และ timing patterns ที่หลีกเลี่ยงการตรวจจับ bot เหตุผลที่เลือกใช้ **Google Chrome** จริงแทน Chromium เนื่องจากมี browser fingerprinting ที่สอดคล้องกับ Google services มากกว่า ลดความเสี่ยงจากการถูกบล็อก
สถาปัตยกรรมการทำงานเป็นแบบ **stateless model** กล่าวคือทุกคำถามจะเปิด browser session ใหม่ ส่งคำถามไปยัง NotebookLM รับคำตอบ แล้วปิด browser ทันที ซึ่งต่างจาก MCP Server version ที่รักษา persistent chat session ไว้ตลอด flow การทำงานมีลักษณะดังนี้
`User Task → Claude Code → loads SKILL.md → runs Python script<br>→ Patchright opens Chrome → navigates to NotebookLM<br>→ submits question → receives answer from Gemini<br>→ returns answer to Claude → Claude uses knowledge for task`
### ฟีเจอร์หลัก
**Source-Grounded Responses** คือคุณสมบัติที่สำคัญที่สุดของระบบ NotebookLM ตอบคำถามเฉพาะจากเอกสารที่ผู้ใช้อัปโหลดไว้เท่านั้น หากไม่พบข้อมูลจะระบุความไม่แน่ใจแทนการสร้างคำตอบขึ้นมาเอง ทำให้ลด hallucination ได้อย่างมีนัยสำคัญ พร้อมทั้งมี citation-backed answers ระบุแหล่งที่มาของข้อมูลในทุกคำตอบ
**Smart Library Management** ช่วยให้ผู้ใช้บันทึก NotebookLM links พร้อม metadata เช่น tags และ description ลงใน `library.json` ในเครื่อง Claude Code จะเลือก notebook ที่เหมาะสมโดยอัตโนมัติตามบริบทของคำถาม นอกจากนี้ยังมี **Smart Add** feature ที่ให้ Claude query notebook ก่อนเพื่อวิเคราะห์เนื้อหา แล้วจึงเพิ่ม metadata ที่เหมาะสมโดยอัตโนมัติ
**Persistent Authentication** ระบบจัดการ Google authentication แบบ one-time setup โดย browser cookies และ session data จะถูกเก็บไว้ใน `data/browser_state/` ทำให้ login เพียงครั้งเดียวและใช้งานได้ต่อเนื่อง ข้อมูลทั้งหมดเก็บในเครื่อง local ไม่มีการส่งออกไปยัง server ภายนอก
**Follow-up Mechanism** เป็น design pattern ที่น่าสนใจ ทุกคำตอบที่ได้จาก NotebookLM จะแนบ prompt ว่า "Is that ALL you need to know?" เพื่อกระตุ้นให้ Claude Code ถามคำถาม follow-up เพิ่มเติมโดยอัตโนมัติ ช่วยให้ได้ข้อมูลครบถ้วนมากขึ้นในการทำงาน
### การติดตั้งและข้อจำกัดสำคัญ
การติดตั้งโปรเจกต์นี้ออกแบบให้ง่ายอย่างตั้งใจ เพียง clone repository ไปยัง `~/.claude/skills/notebooklm/` จากนั้น Claude Code จะตรวจพบ skill อัตโนมัติเมื่อผู้ใช้สอบถาม เมื่อใช้งานครั้งแรก ระบบจะสร้าง `.venv` ติดตั้ง dependencies ที่จำเป็น รวมถึง Chrome browser โดยอัตโนมัติ dependencies หลักมีเพียงสองรายการคือ `patchright==1.55.2` และ `python-dotenv==1.0.0`
ข้อจำกัดที่สำคัญที่สุดคือโปรเจกต์นี้ทำงานได้เฉพาะกับ **local Claude Code installation** เท่านั้น ไม่สามารถใช้งานผ่าน Claude web UI หรือ Claude.ai ได้ เนื่องจาก web UI รัน skills ในสภาพแวดล้อม sandbox ที่ไม่มี network access ซึ่งจำเป็นสำหรับ browser automation ข้อจำกัดอื่น ๆ ได้แก่ NotebookLM มี rate limit สำหรับ free tier, notebook ต้องถูก share ในรูปแบบ "Anyone with link" จึงจะ access ได้ และผู้ใช้ต้องอัปโหลดเอกสารไปยัง NotebookLM ด้วยตนเองก่อนการใช้งาน
### บริบทในระบบนิเวศที่เกี่ยวข้อง
โปรเจกต์นี้อยู่ในจุดตัดระหว่างสามระบบนิเวศ ได้แก่ Claude Code ecosystem, Google NotebookLM platform และ agentic AI automation tooling เมื่อเปรียบเทียบกับแนวทางอื่นในการจัดการ knowledge retrieval สำหรับ AI coding assistants จะเห็นว่า NotebookLM Skill มีข้อได้เปรียบเรื่อง **minimal token cost** และ **zero infrastructure setup** เทียบกับการทำ local RAG ที่ต้องลงทุนสร้าง embeddings, vector database และออกแบบ chunking strategy เอง
ในบริบทของ **Claude Code Skills ecosystem** โปรเจกต์นี้สอดคล้องกับแนวคิดของ skill-based extensibility ที่ Anthropic กำลังผลักดัน โดยใช้ `SKILL.md` เป็น convention หลักในการสื่อสารความสามารถของ skill ให้ Claude ทราบ pattern นี้พบเห็นได้ใน repositories ที่เกี่ยวข้องหลายโปรเจกต์ เช่น `VoltAgent/awesome-agent-skills` และ `davila7/claude-code-templates` ซึ่งแสดงให้เห็นถึงการเติบโตของ community-driven skill ecosystem รอบ Claude Code
ในส่วนของ **MCP ecosystem** ผู้พัฒนาได้สร้าง NotebookLM MCP Server คู่ขนานกัน โดยเวอร์ชัน MCP นั้นเขียนด้วย TypeScript ผ่าน npm และรองรับ AI tools หลายตัวทั้ง Claude Code, Codex และ Cursor แต่มีความซับซ้อนในการติดตั้งกว่า เปรียบเทียบง่าย ๆ ว่า Skill version เน้น **simplicity และ portability** สำหรับผู้ใช้ Claude Code เป็นหลัก ขณะที่ MCP version เน้น **feature completeness และ multi-tool compatibility** สำหรับผู้ต้องการ persistent session และความยืดหยุ่นมากกว่า
โดยรวม notebooklm-skill นำเสนอแนวทางที่น่าสนใจในการแก้ปัญหา **grounded knowledge retrieval** สำหรับ agentic coding workflows ด้วยการนำ cloud-hosted knowledge base มาเชื่อมต่อกับ local AI agent แทนที่จะสร้าง RAG infrastructure ใหม่ตั้งแต่ต้น ซึ่งลดทั้ง complexity และ maintenance overhead ลงได้อย่างมีนัยสำคัญ
