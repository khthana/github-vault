---
url: "https://github.com/VectifyAI/OpenKB"
displayName: "OpenKB"
category: "Knowledge & Memory"
tags:
  - "llm-wiki"
  - "vectorless-rag"
  - "document-understanding"
  - "obsidian"
  - "agent-skills"
  - "cli"
summary: "ระบบ CLI ที่ใช้ LLM แปลงเอกสารดิบหลายรูปแบบให้เป็น wiki แบบ Markdown ที่เชื่อมโยงกันและสะสมความรู้ต่อเนื่อง รองรับเอกสารยาวโดยไม่ใช้ vector database พร้อมถามตอบและสร้าง agent skill จาก wiki ได้"
addedDate: "2026-05-07"
---

**OpenKB** (Open Knowledge Base) เป็นระบบ open-source แบบ CLI ที่ใช้ LLM แปลงเอกสารดิบให้เป็นคลังความรู้แบบ wiki ที่มีโครงสร้างและเชื่อมโยงกัน โปรเจกต์แก้ข้อจำกัดของ RAG แบบดั้งเดิมที่ต้องค้นหาความรู้ใหม่ทุกครั้งที่มีคำถามและไม่มีการสะสม โดยเรียบเรียงความรู้เป็น wiki ถาวรเพียงครั้งเดียวแล้วปรับปรุงให้ทันสมัยอยู่เสมอ แนวคิดนี้มาจากข้อเสนอของ Andrej Karpathy ที่ให้ LLM สร้างและดูแลบทสรุป หน้าแนวคิด และการอ้างอิงข้ามหน้าโดยอัตโนมัติ

## ผู้พัฒนา

โปรเจกต์เผยแพร่โดยบัญชี GitHub **VectifyAI** ภายใต้ Apache License 2.0 และอยู่ในกลุ่มโปรเจกต์ open-source เดียวกับ **PageIndex** ซึ่ง OpenKB ใช้จัดการเอกสารยาว

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

ระบบแบ่งเป็นสองชั้น คือ **wiki foundation** ที่เรียบเรียงและดูแลความรู้ และ **generator** ที่นำ wiki ไปสร้างผลลัพธ์ เช่น คำตอบ บทสนทนา หรือ agent skill

เอกสารถูกประมวลผลตามความยาว เอกสารสั้นจะถูกแปลงเป็น Markdown ด้วย **markitdown** แล้วให้ LLM อ่านทั้งฉบับ ส่วน PDF ตั้งแต่ 20 หน้าขึ้นไป ซึ่งเป็นค่าเริ่มต้นที่ปรับได้ จะถูก PageIndex แปลงเป็น **tree index** แบบลำดับชั้น เพื่อให้ LLM อ่านโครงสร้างแทนข้อความทั้งหมด การสืบค้นจึงอาศัยการใช้เหตุผลและไม่ต้องใช้ vector database

เมื่อเพิ่มเอกสาร LLM จะสร้างหน้า **summary** อ่านหน้า **concept** และ **entity** ที่มีอยู่ แล้วสร้างหรือปรับปรุงหน้าเหล่านั้นโดยสังเคราะห์ความรู้ข้ามเอกสาร ก่อนปรับปรุง index และ log เอกสารหนึ่งฉบับจึงอาจส่งผลต่อหน้า wiki 10–15 หน้า โครงสร้างและข้อตกลงของ wiki กำหนดไว้ใน `wiki/AGENTS.md` ซึ่งแก้ไขได้และมีผลทันที

เทคโนโลยีหลักอื่นประกอบด้วย OpenAI Agents SDK สำหรับ agent, **LiteLLM** สำหรับเชื่อมต่อ LLM หลายผู้ให้บริการ, Click สำหรับ CLI, watchdog สำหรับติดตามการเปลี่ยนแปลงของไฟล์ และ FastAPI สำหรับ REST API

## ฟีเจอร์หลัก

- **รองรับเอกสารหลายรูปแบบ** ได้แก่ PDF, Word, Markdown, PowerPoint, HTML, Excel, CSV, ไฟล์ข้อความ และ URL รวมถึงทำความเข้าใจภาพและตารางในเอกสาร
- **การดูแล wiki** `openkb watch` ประมวลผลไฟล์ใหม่ใน `raw/` โดยอัตโนมัติ `openkb lint` ตรวจโครงสร้างและความสมบูรณ์ของความรู้ และ `openkb remove` ลบเอกสารพร้อมหน้า wiki ที่เกี่ยวข้อง
- **Query และ chat** ตอบคำถามพร้อมการอ้างอิง หรือสนทนาหลายรอบโดยกลับมาใช้ session เดิมได้
- **Skill Factory** กลั่นความรู้จาก wiki เป็น **agent skill** ที่ติดตั้งใน Claude Code, Codex และ Gemini ได้ พร้อมคำสั่งตรวจสอบ ประเมินผล และย้อนเวอร์ชัน
- **Visualize และ deck** สร้าง knowledge graph แบบ interactive และสไลด์ HTML แบบไฟล์เดียว
- **Knowledge Workbench** เป็น web UI สำหรับอ่าน wiki อัปโหลดเอกสาร และถามตอบผ่าน browser
- **รูปแบบไฟล์เปิด** wiki เป็นไฟล์ Markdown ที่ใช้ `[[wikilinks]]` จึงเปิดใน Obsidian และดู graph view ได้ อีกทั้งเป็นไปตามข้อกำหนด **Open Knowledge Format (OKF)** ของ Google

## การติดตั้งและการใช้งาน

การติดตั้งและเริ่มใช้งานเบื้องต้นใช้คำสั่งต่อไปนี้

```bash
pip install openkb
mkdir my-kb && cd my-kb
openkb init
openkb add paper.pdf
openkb query "What are the main findings?"
```

การเลือก model กำหนดระหว่าง `openkb init` หรือใน `.openkb/config.yaml` ด้วยรูปแบบ `provider/model` ของ LiteLLM ส่วน API key เก็บเป็น `LLM_API_KEY` ในไฟล์ `.env` ผู้ให้บริการที่ยืนยันตัวตนผ่าน OAuth เช่น `chatgpt/*` และ `github_copilot/*` ไม่ต้องใช้ API key

PageIndex ทำงานในเครื่องเป็นค่าเริ่มต้น หากต้องการ OCR สำหรับ PDF ที่สแกนมา หรือการทำ index เอกสารขนาดใหญ่ สามารถเชื่อมต่อ **PageIndex Cloud** ด้วย `PAGEINDEX_API_KEY`

Web UI ติดตั้งด้วย `pip install "openkb[web]"` และเริ่มด้วย `openkb-web` ระบบยืนยันตัวตนปิดไว้เป็นค่าเริ่มต้น จึงควรกำหนด `OPENKB_API_TOKEN` ก่อนเปิดให้เข้าถึงจากภายนอก นอกจากนี้ คำสั่ง `openkb recompile` จะเขียนทับการแก้ไขหน้า wiki ที่ทำด้วยตนเอง โดยใช้ `--dry-run` ดูผลล่วงหน้าได้

สำหรับ coding agent โปรเจกต์มี skill แบบอ่านอย่างเดียวที่ให้ Claude Code, Codex และ Gemini CLI อ่าน wiki ได้โดยไม่ต้องตั้งค่า MCP

## บริบทในระบบนิเวศ

OpenKB อยู่ในกลุ่มเครื่องมือที่นำแนวคิด LLM Wiki มาใช้จริง และเกี่ยวข้องกับโปรเจกต์ต่อไปนี้

- [PageIndex](https://github.com/VectifyAI/PageIndex) เป็น framework สำหรับสืบค้นเอกสารด้วยการใช้เหตุผลบน tree index ซึ่ง OpenKB ใช้กับเอกสารยาว
- [MarkItDown](https://github.com/microsoft/markitdown) เป็นเครื่องมือแปลงไฟล์เป็น Markdown ซึ่ง OpenKB ใช้กับเอกสารสั้น
- [obsidian-wiki](https://github.com/Ar9av/obsidian-wiki) เป็นทางเลือกที่ใช้แนวคิดเดียวกันและไม่ใช้ vector store แต่ทำงานผ่านชุด skill ของ agent เป็นหลัก และเน้นเป็น memory ข้าม session ขณะที่ OpenKB เป็น CLI ที่เรียก LLM เอง และเน้นการประมวลผลเอกสาร