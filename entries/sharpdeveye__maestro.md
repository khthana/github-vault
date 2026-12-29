---
url: "https://github.com/sharpdeveye/maestro"
displayName: "Maestro"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "slash-commands"
  - "workflows"
  - "prompt-engineering"
  - "mcp-servers"
  - "agent-memory"
summary: "ชุด skill และ slash commands สำหรับ AI coding agent ใช้ตรวจสอบ ปรับปรุง และเสริมความทนทานของ AI workflow ตั้งแต่ prompt, context, tool ไปจนถึง multi-agent พร้อมบันทึกความจำข้าม session และใช้งานผ่าน MCP server ได้"
addedDate: "2026-12-29"
---

**Maestro** คือชุด skill และ slash commands สำหรับ AI coding agent ที่มุ่งยกระดับคุณภาพของ **workflow** ที่ agent ทำงานอยู่ โครงการตั้งต้นจากแนวคิดว่า AI agent ทำงานได้ดีเพียงเท่าที่ workflow รอบตัวเอื้อให้ทำได้ จึงรวบรวมแนวทางและคำสั่งสำหรับแก้ข้อผิดพลาดที่พบซ้ำ ได้แก่ prompt ที่ไม่มีโครงสร้าง, context window ล้น, tool ที่มีมากเกินจำเป็น, การขาด error handling และการใช้ระบบ multi-agent กับปัญหาที่ agent ตัวเดียวแก้ได้

## ผู้พัฒนา

โครงการสร้างโดยบัญชี GitHub **sharpdeveye** และเผยแพร่ภายใต้ **MIT License**

## หลักการทำงาน

แกนกลางคือ skill ชื่อ **agent-workflow** ซึ่งมีเอกสารอ้างอิงแยกตามโดเมน 7 เรื่อง ดังนี้

- **prompt-engineering**: โครงสร้าง prompt, few-shot, CoT และ output schema
- **context-management**: การใช้ context window, memory และการจัดการ state
- **tool-orchestration**: การออกแบบ tool, การเชื่อมต่อเป็นลำดับ, error handling และ sandboxing
- **agent-architecture**: topology, handoff และรูปแบบ multi-agent
- **feedback-loops**: evaluation, self-correction และการตรวจจับ regression
- **knowledge-systems**: RAG, chunking, embeddings และการอ้างอิงแหล่งที่มา
- **guardrails-safety**: validation, prompt injection และเพดานค่าใช้จ่าย

นอกจากแนวทางที่ควรทำ skill ยังระบุ **anti-patterns** ที่ agent ต้องหลีกเลี่ยงอย่างชัดเจน เช่น การใส่ codebase ทั้งหมดลงใน context, การส่ง prompt เดิมซ้ำโดยหวังผลลัพธ์ที่ต่างออกไป และการนำระบบขึ้นใช้งานโดยไม่มี evaluation หรือการควบคุมค่าใช้จ่าย

คำสั่งทำงานโดยอาศัยบริบทของโปรเจกต์จากไฟล์ `.maestro.md` หรือ `.maestro/context.md` ซึ่งรวบรวมครั้งเดียวผ่าน `/teach-maestro` และทุกคำสั่งจะแนะนำขั้นตอนถัดไปเมื่อทำงานเสร็จ

**Memory layer** เก็บข้อมูลข้าม session ไว้ในโฟลเดอร์ `.maestro/` ประกอบด้วยบริบทของโปรเจกต์, บันทึกการตัดสินใจแบบ append-only, สรุปของแต่ละ session และ **audit trail** ที่บันทึกระยะเวลา, token usage และค่าใช้จ่ายโดยประมาณของแต่ละคำสั่ง โฟลเดอร์นี้สร้างขึ้นเฉพาะเมื่อเรียก `/capture` หรือใช้ extension โดยข้อมูล session ถูก gitignore ไว้เป็นค่าเริ่มต้น ส่วนไฟล์บริบทอยู่ใน version control ค่าใช้จ่ายที่ประเมินมีความคลาดเคลื่อนประมาณ ±20% จึงเหมาะสำหรับดูแนวโน้ม ไม่ใช่สำหรับการเรียกเก็บเงิน

## ใช้เมื่อใด

คำสั่งแบ่งตามลักษณะงานเป็น 4 กลุ่ม

- **Analysis**: อ่านและออกรายงานโดยไม่แก้ไข เช่น `/diagnose` ตรวจคุณภาพ workflow พร้อมให้คะแนนรายมิติ และ `/reflect` วิเคราะห์ประวัติว่าคำสั่งใดได้ผลหรือล้มเหลว
- **Fix & Improve**: แก้ไขเฉพาะจุด เช่น `/streamline` ลดความซับซ้อนที่ไม่จำเป็น, `/fortify` เพิ่ม error handling, retry และ fallback และ `/refine` เก็บรายละเอียดขั้นสุดท้าย
- **Enhancement**: เพิ่มความสามารถ เช่น `/compose` ออกแบบ multi-agent orchestration, `/enrich` เพิ่มแหล่งความรู้และ RAG, `/guard` เพิ่มข้อกำหนดด้านความปลอดภัย และ `/iterate` วางรอบ evaluation
- **Utility**: งานสนับสนุน เช่น `/onboard-agent` ตั้งค่า agent ใหม่, `/specialize` ปรับ workflow ให้เข้ากับโดเมนเฉพาะ, `/capture` บันทึกสรุป session และ `/recap` เรียกดูสรุปของ session ล่าสุด

คำสั่งส่วนใหญ่รับ argument เพื่อจำกัดขอบเขตได้ เช่น `/fortify payment-workflow` และนำมาเรียงต่อกันได้ เช่น `/diagnose /calibrate /refine` สำหรับการตรวจสอบ ปรับให้เป็นมาตรฐาน และเก็บรายละเอียดตามลำดับ

## การติดตั้ง

วิธีหลักคือการติดตั้งเป็น skill ด้วยคำสั่งเดียว

```bash
npx skills add sharpdeveye/maestro
```

หากวิธีนี้ใช้ไม่ได้ สามารถคัดลอกโฟลเดอร์ของเครื่องมือที่ใช้ เช่น `.claude/skills/` หรือ `.cursor/skills/` ไปไว้ที่ root ของโปรเจกต์ เครื่องมือที่รองรับ ได้แก่ Cursor, Claude Code, Gemini CLI, Codex CLI, VS Code Copilot, Antigravity, Kiro, Trae, OpenCode และ Pi

อีกแนวทางหนึ่งคือการใช้เป็น **MCP server** ซึ่งไม่ต้องคัดลอกไฟล์ และเชื่อมต่อได้จาก client ที่รองรับ MCP โดยเปิดให้เรียกใช้คำสั่งในรูปแบบ prompts, อ่าน skill และเอกสารอ้างอิงในรูปแบบ resources และใช้ tools สำหรับอ่านบริบท, บันทึกการตัดสินใจ และอ่าน audit trail การใช้งานแบบ local ผ่าน stdio กำหนดค่าดังนี้

```json
{
  "mcpServers": {
    "maestro": {
      "command": "npx",
      "args": ["-y", "maestro-workflow-mcp"]
    }
  }
}
```

สำหรับการให้บริการแบบ remote ผ่าน HTTP ใช้คำสั่ง `npx maestro-workflow-mcp --http --port 3001` นอกจากนี้ repository ยังมี VS Code extension รวมอยู่ด้วย

## บริบทในระบบนิเวศ

Maestro อยู่ในกลุ่มชุด skill ที่กำกับวิธีทำงานของ AI coding agent โดยเน้นคุณภาพของ AI workflow เอง เช่น prompt, context, tool และโครงสร้างของ agent ขณะที่โครงการใกล้เคียงเน้นกระบวนการพัฒนาซอฟต์แวร์เป็นหลัก

- [Superpowers](https://github.com/obra/superpowers) เป็น methodology ที่ยึด TDD และเรียกใช้ skill โดยอัตโนมัติตามบริบทของงาน ตั้งแต่การวางแผนจนถึงการ review ส่วน Maestro จัดความสามารถเป็นคำสั่งที่เลือกเรียกตามปัญหาของ workflow
- [Agent Skills](https://github.com/addyosmani/agent-skills) จัด skill ตาม software development lifecycle ตั้งแต่ Define ถึง Ship ส่วน Maestro จัดคำสั่งตามลักษณะการปรับปรุง workflow
- [Claude Command Suite](https://github.com/qdhenry/Claude-Command-Suite) รวม slash commands, agents และ skills สำหรับ Claude Code ครอบคลุมงานพัฒนา, testing, security และ deployment ส่วน Maestro รองรับ AI coding agent หลายตัวและมีขอบเขตที่การออกแบบ workflow