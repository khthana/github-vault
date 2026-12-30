---
url: "https://github.com/jmiao24/Paper2Agent"
displayName: "Paper2Agent"
category: "Research & Writing"
tags:
  - "research-papers"
  - "mcp-servers"
  - "agent-skills"
  - "multi-agent"
  - "claude-code"
  - "bioinformatics"
summary: "ระบบ multi-agent ที่แปลงบทความวิจัยพร้อม code repository ให้เป็น MCP server และ skill เพื่อให้ coding agent เรียกใช้วิธีการจากงานวิจัยนั้นผ่านการสนทนาได้"
addedDate: "2026-12-30"
---

**Paper2Agent** คือระบบ AI แบบ **multi-agent** ที่แปลงบทความวิจัยให้เป็น AI agent ที่โต้ตอบได้โดยอัตโนมัติ และใช้แรงคนน้อยที่สุด ระบบรับบทความพร้อมไฟล์ประกอบและ code repository (ถ้ามี) แล้วสร้างเป็น **MCP server** และ skill เมื่อเชื่อมต่อกับ coding agent เช่น Claude Code หรือ Codex จะเรียกใช้เครื่องมือทางวิทยาศาสตร์จากงานวิจัยนั้นผ่านการสนทนาได้

## ผู้พัฒนา

โปรเจกต์เผยแพร่ภายใต้บัญชี GitHub **jmiao24** และมีบทความประกอบชื่อ "Reimagining research papers as interactive and reliable AI agents" ตีพิมพ์ในวารสาร **Nature** ปี 2026 โดย Jiacheng Miao, Joe R. Davis, Yaohui Zhang, Jonathan K. Pritchard และ James Zou

## หลักการทำงาน

Paper2Agent ทำงานในรูปของ **skill** ที่ติดตั้งลงใน coding agent โดยมี **coordinator** เรียก specialist agent หลายตัวให้ทำงานแบบขนาน และเรียก **verifier agent** ที่เริ่มทำงานใหม่แยกต่างหากผ่าน coding agent ที่เป็น host

ระหว่างการแปลง skill จะเตรียม environment แยกสำหรับแต่ละโปรเจกต์ ติดตั้ง dependency ของ server ที่สร้างขึ้น และบันทึกเวอร์ชันที่ผ่านการทดสอบ ผลลัพธ์ส่งมอบเป็นไฟล์ ZIP พร้อม `USAGE.md` ซึ่งระบุ interpreter ที่ทดสอบแล้ว entry point ของ server, environment variable ที่ต้องใช้ และ platform ที่รองรับ

หาก repository ต้นทางต้องใช้ API key ให้ส่งผ่าน environment variable หรือกลไกจัดการ secret ของ host แล้วแจ้งเฉพาะชื่อตัวแปรแก่ agent โดยค่า credential จะไม่ถูกเขียนลงในโค้ด notebook รายงาน หรือไฟล์ ZIP

## ใช้เมื่อใด

Paper2Agent เหมาะกับกรณีที่ต้องการนำวิธีการจากบทความวิจัยที่มีโค้ดประกอบมาใช้กับข้อมูลอื่นผ่านภาษาธรรมชาติ การแปลงทำได้ทั้ง repository หรือจำกัดเฉพาะงาน tutorial หรือ URL ที่ระบุ ตัวอย่าง agent ที่โปรเจกต์นำเสนออยู่ในสาขา genomics และการวิเคราะห์ข้อมูลระดับเซลล์ ได้แก่

- **AlphaGenome** สำหรับตีความข้อมูล genomics เช่น การระบุ causal gene ของ variant
- **TISSUE** สำหรับวิเคราะห์ spatial transcriptomics พร้อมประเมินความไม่แน่นอน เช่น การคำนวณ prediction interval ของการแสดงออกของยีน
- **Scanpy** สำหรับ preprocessing และ clustering ข้อมูล single-cell

ทั้งสามรายการมี MCP server ที่ host ไว้บน Hugging Face ให้เชื่อมต่อได้โดยไม่ต้องแปลงเอง

## การติดตั้ง

ข้อกำหนดเบื้องต้นคือ coding agent ที่รองรับ skill เข้าถึง shell ได้ และเปิดให้เรียก subagent แบบขนาน พร้อมด้วย Python และ Git รวมถึง R, native CLI, ข้อมูล, API หรือ GPU ตามที่ repository ต้นทางต้องใช้

การติดตั้งทำได้โดยสั่งให้ coding agent อ่าน repository แล้วติดตั้ง skill จาก `skills/paper2agent` หรือคัดลอกทั้งโฟลเดอร์ด้วยตนเอง สำหรับ Claude Code ใช้คำสั่งดังนี้

```bash
git clone https://github.com/jmiao24/Paper2Agent.git
cd Paper2Agent
mkdir -p "$HOME/.claude/skills/paper2agent"
cp -R skills/paper2agent/. "$HOME/.claude/skills/paper2agent/"
```

สำหรับ Codex ให้เปลี่ยนปลายทางเป็น `$HOME/.agents/skills/paper2agent` หาก skill ไม่ปรากฏหลังติดตั้ง ให้เปิด coding agent ใหม่ จากนั้นเรียกใช้ใน Claude Code ได้ดังตัวอย่าง ส่วนใน Codex ใช้ `$paper2agent` แทน `/paper2agent`

```text
/paper2agent Convert https://github.com/scverse/scanpy into tested MCP tools in Scanpy_Agent.
Focus on the "Preprocessing and clustering" tutorial.
```

เมื่อแปลงเสร็จ ให้แตกไฟล์ ZIP แล้วตั้งค่า MCP client ตาม `USAGE.md` หรือสั่งให้ coding agent เชื่อมต่อให้ ใน Claude Code ตรวจสอบสถานะได้ด้วย `claude mcp list` และควรทดลองเรียก tool เพื่อยืนยันว่า workflow ทำงานกับข้อมูลที่ใช้จริง นอกจากการติดตั้งเองแล้ว ยังทดลองใช้ผ่านเว็บไซต์ paper2agent.ai ได้

## บริบทในระบบนิเวศ

Paper2Agent อยู่ระหว่างงานวิจัยที่เผยแพร่พร้อมโค้ดกับ coding agent ที่รองรับ **MCP** โดย server ที่สร้างขึ้นเชื่อมต่อได้กับ Claude Code, Codex และ Gemini CLI

เครื่องมือที่เริ่มต้นจากบทความวิจัยเช่นเดียวกันคือ [DeepCode](https://github.com/HKUDS/DeepCode) ซึ่งใช้สถาปัตยกรรม multi-agent เหมือนกัน แต่มีเป้าหมายต่างกัน DeepCode วิเคราะห์อัลกอริทึมจากบทความแล้วเขียนเป็นซอร์สโค้ดขึ้นใหม่ ส่วน Paper2Agent เน้นนำบทความและโค้ดที่มีอยู่แล้วมาทำเป็นเครื่องมือให้ agent เรียกใช้