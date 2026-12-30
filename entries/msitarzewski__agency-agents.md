---
url: "https://github.com/msitarzewski/agency-agents"
displayName: "The Agency"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "subagents"
  - "system-prompts"
  - "claude-code"
  - "coding-agents"
  - "business-skills"
summary: "คลัง AI agent เฉพาะทางในรูปไฟล์ Markdown จัดเป็นฝ่ายแบบ agency ตั้งแต่ engineering, design, security ไปจนถึง marketing และ sales สำหรับติดตั้งใน Claude Code, Cursor, Codex และ coding tool อื่น"
addedDate: "2026-04-29"
---

**The Agency** คือคลัง **AI agent เฉพาะทาง** แบบ open source ที่จำลองโครงสร้างของ agency ซึ่งมีผู้เชี่ยวชาญหลายฝ่าย agent แต่ละตัวเป็นไฟล์ Markdown ที่กำหนดบทบาท บุคลิก ขั้นตอนการทำงาน และผลงานที่ต้องส่งมอบ เพื่อนำไปติดตั้งใน AI coding tool เช่น Claude Code, Cursor และ Codex แล้วเรียกใช้ผู้เชี่ยวชาญที่ตรงกับงาน ขอบเขตครอบคลุมทั้งการพัฒนาซอฟต์แวร์และงานธุรกิจ เช่น การตลาด การขาย และการบริหารโครงการ

## ผู้พัฒนา

โครงการดูแลโดย **Michael Sitarzewski** (บัญชี GitHub `msitarzewski`) ร่วมกับชุมชนผู้ร่วมพัฒนา มีจุดเริ่มต้นจากกระทู้บน Reddit และผ่านการปรับปรุงต่อเนื่องหลายเดือน เผยแพร่ภายใต้ **MIT License** และเปิดรับการสนับสนุนผ่าน GitHub Sponsors

## หลักการทำงาน

หน่วยพื้นฐานของโครงการคือ **ไฟล์ agent** หนึ่งไฟล์ต่อผู้เชี่ยวชาญหนึ่งบทบาท จัดเก็บในโฟลเดอร์ตามฝ่ายที่เรียกว่า **division** แต่ละไฟล์ประกอบด้วยเนื้อหาสี่กลุ่ม

- **Identity และ personality traits** กำหนดตัวตน น้ำเสียง และแนวทางการทำงาน
- **Core mission และ workflows** กำหนดภารกิจหลักและลำดับขั้นตอน
- **Technical deliverables** ระบุผลงานที่ต้องส่งมอบ พร้อมตัวอย่างโค้ด
- **Success metrics และ communication style** กำหนดเกณฑ์วัดผลและรูปแบบการสื่อสาร

โครงการวางตำแหน่งให้ agent ต่างจาก prompt template ทั่วไป โดยเน้นความเชี่ยวชาญเฉพาะด้าน บุคลิกที่ชัดเจน และผลลัพธ์ที่จับต้องได้

การรองรับหลายเครื่องมืออาศัย script สองตัว ได้แก่ `convert.sh` ซึ่งสร้างไฟล์ integration สำหรับเครื่องมือที่รองรับ และ `install.sh` ซึ่งตรวจหาเครื่องมือที่มีอยู่ในเครื่องแล้วติดตั้ง agent ให้ นอกจากนี้ยังมี **runbook** ในไฟล์ `strategy/runbooks.json` ที่กำหนดรายชื่อ agent สำหรับสถานการณ์หนึ่ง เช่น `startup-mvp` จึงติดตั้ง agent ทั้งทีมตามรายชื่อนั้นได้

## ใช้เมื่อใด

README ระบุความเชี่ยวชาญและสถานการณ์ที่ควรใช้ของ agent แต่ละตัวไว้ในตารางแยกตาม division ดังนี้

- **Engineering:** frontend, backend, mobile, DevOps, ฐานข้อมูล, embedded firmware, RAG pipeline และการตรวจทานโค้ด
- **Design:** UI, UX research, brand และ prompt สำหรับสร้างภาพ
- **Testing:** การทดสอบ API, ประสิทธิภาพ, accessibility และการตรวจความพร้อมก่อนใช้งานจริงด้วยหลักฐาน
- **Security:** threat modeling, application security, penetration testing, incident response และ compliance
- **Product และ Project Management:** การจัดลำดับความสำคัญ วิจัยตลาด วางแผน sprint และประสานงานโครงการ
- **Marketing, Paid Media และ Sales:** SEO, social media, โฆษณา และกระบวนการขาย รวมถึงแพลตฟอร์มในตลาดจีน เช่น WeChat, Xiaohongshu และ Douyin
- **Support:** บริการลูกค้า รายงานข้อมูล การเงิน และการดูแลโครงสร้างพื้นฐาน
- **Spatial Computing:** WebXR, visionOS และ Metal
- **Specialized:** บทบาทที่ไม่เข้ากับฝ่ายอื่น เช่น **Agents Orchestrator** สำหรับประสานงานหลาย agent, **MCP Builder** สำหรับสร้าง MCP server รวมถึงงานกฎหมาย สาธารณสุข และทรัพยากรบุคคล

นอกจากการติดตั้ง ไฟล์ agent ยังใช้เป็นเอกสารอ้างอิงเพื่อคัดลอกและดัดแปลงได้

## การติดตั้ง

วิธีที่โครงการแนะนำคือ **Agency Agents** ซึ่งเป็น native desktop app สำหรับ macOS, Linux และ Windows ใช้เลือกดู agent ทั้งหมด ติดตั้งลงใน Claude Code, Cursor, Codex, Gemini CLI, OpenCode, Qwen และ Osaurus และอัปเดตให้เป็นปัจจุบัน โดยไม่ต้อง clone repository บน macOS ติดตั้งผ่าน Homebrew ได้

```bash
brew install --cask msitarzewski/agency-agents/agency-agents
```

สำหรับ **Claude Code** สามารถติดตั้งจาก repository ด้วย script หรือคัดลอกไฟล์ของ division ที่ต้องการไปยัง `~/.claude/agents/` โดยตรง จากนั้นเรียกใช้ด้วยการระบุชื่อ agent ใน session

```bash
./scripts/install.sh --tool claude-code
```

สำหรับเครื่องมืออื่น เช่น GitHub Copilot, Cursor, Aider, Windsurf, Gemini CLI, OpenCode, OpenClaw และ Codex ให้สร้างไฟล์ integration ก่อน แล้วจึงติดตั้ง

```bash
./scripts/convert.sh
./scripts/install.sh
```

การติดตั้งเลือกเฉพาะส่วนได้ด้วย `--division` และ `--agent` และใช้ `--list teams` เพื่อดูรายชื่อทีม

ข้อจำกัดที่ README ระบุคือ **OpenCode** ลงทะเบียน agent ได้จำนวนจำกัดและตัดส่วนที่เกินออกโดยไม่แจ้งเตือน ซึ่งเป็น bug ของ OpenCode เอง จึงควรติดตั้งเฉพาะบาง division โดย installer จะเตือนเมื่อเลือกเกินขีดจำกัด

## บริบทในระบบนิเวศ

โครงการนี้อยู่ในกลุ่มคลัง agent สำเร็จรูปสำหรับ coding tool โดยมีทางเลือกใกล้เคียงสองรายการ

- [Awesome Claude Code Subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) รวบรวม subagent สำหรับ Claude Code โดยเน้นงานพัฒนาซอฟต์แวร์ กำหนด model และสิทธิ์การใช้ tool เป็นราย subagent และติดตั้งแยกหมวดเป็น Claude Code Plugin ได้ ส่วน The Agency ครอบคลุมงานธุรกิจกว้างกว่าและรองรับเครื่องมือหลายราย
- [Awesome Claude Agents](https://github.com/vijaythecoder/awesome-claude-agents) เป็นชุด sub-agent ขนาดเล็กกว่าที่ทำงานร่วมกันเป็นทีมพัฒนา มี orchestrator วิเคราะห์งานและตรวจหา technology stack เพื่อเลือกผู้เชี่ยวชาญ ส่วน The Agency เป็นคลังที่เลือกติดตั้งเป็นรายตัวหรือรายฝ่ายได้