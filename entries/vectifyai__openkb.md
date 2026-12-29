---
url: "https://github.com/VectifyAI/OpenKB"
displayName: "OpenKB (Open Knowledge Base)"
category: "Knowledge & Memory"
tags:
  - "llm-wiki"
  - "knowledge-management"
  - "cli"
  - "obsidian"
summary: "open-source สำหรับแปลงเอกสารดิบในหลากหลายรูปแบบให้กลายเป็น wiki-style knowledge base"
addedDate: "2026-05-07"
---

**OpenKB** (Open Knowledge Base) คือระบบ open-source สำหรับแปลงเอกสารดิบในหลากหลายรูปแบบให้กลายเป็น **wiki-style knowledge base** ที่มีโครงสร้าง มีการเชื่อมโยงข้ามหัวข้อ และบำรุงรักษาตัวเองโดยอัตโนมัติผ่าน LLM (Large Language Model) โปรเจกต์นี้ถูกออกแบบให้ทำงานในรูปแบบ CLI (Command-Line Interface) และแก้ปัญหาพื้นฐานของสถาปัตยกรรม RAG แบบดั้งเดิมที่ต้องสืบค้นและสังเคราะห์ความรู้ใหม่ในทุกครั้งที่มีคำถามเข้ามา แทนที่จะสะสมความรู้ให้เติบโตขึ้นเรื่อย ๆ
แนวคิดหลักของโปรเจกต์นี้มาจาก concept ที่ **Andrej Karpathy** (อดีตนักวิจัยของ OpenAI และ Tesla) เสนอไว้ว่า LLM ควรทำหน้าที่สร้าง summary, concept pages และ cross-references โดยอัตโนมัติ แล้วดูแลรักษาสิ่งเหล่านั้นให้ทันสมัยตลอดเวลา แทนที่จะปล่อยให้ความรู้กระจัดกระจายอยู่ใน document ดิบที่ไม่มีความสัมพันธ์กัน
### ผู้พัฒนา
โปรเจกต์นี้พัฒนาโดย **VectifyAI** บริษัทที่มุ่งเน้นด้านการสืบค้นเอกสารยาวและ intelligent document processing ผลงานสำคัญอีกชิ้นของทีมคือ **PageIndex** ซึ่งเป็นระบบ vectorless document indexing และ retrieval ที่ OpenKB ใช้เป็น backbone สำหรับการจัดการเอกสารขนาดใหญ่โดยเฉพาะ Repository นี้ได้รับความสนใจอยู่ในระดับหนึ่ง โดยมีจำนวน star ราว 625 และ fork 61 ราย ณ เวลาที่บันทึกข้อมูลนี้
### ปัญหาที่ OpenKB แก้ไข: จุดอ่อนของ Traditional RAG
ใน traditional RAG pipeline ทุกครั้งที่มีคำถามเข้ามา ระบบจะ embed คำถาม ค้นหา chunk ที่ใกล้เคียงใน vector database แล้วส่งเข้า LLM เพื่อสังเคราะห์คำตอบ กระบวนการนี้ไม่มีการสะสมความรู้ใด ๆ — ทุกอย่างต้องถูก re-derive ใหม่ทุกครั้ง นอกจากนี้ยังมีจุดอ่อนด้านการจัดการเอกสารยาว เนื่องจาก context window ของ LLM มีขีดจำกัด และการ chunk เอกสารออกเป็นส่วนเล็ก ๆ มักทำให้สูญเสีย **global context** ของเอกสาร
OpenKB แก้ปัญหาเหล่านี้ด้วยแนวทาง **compile-once, query-many** กล่าวคือ ระบบจะสั่งให้ LLM "อ่านและเข้าใจ" เอกสารเพียงครั้งเดียวเมื่อเพิ่มเอกสารเข้ามา แล้วเขียนผลลัพธ์เป็น wiki pages ที่มี cross-reference ระหว่างกัน เมื่อมีคำถามใหม่ ระบบจะสืบค้นจาก wiki ที่ compile แล้ว แทนที่จะย้อนกลับไปอ่านเอกสารต้นฉบับทุกครั้ง
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โครงสร้างภายในของ OpenKB แบ่งออกเป็น pipeline ที่ชัดเจน ระบบรับไฟล์เข้าจาก directory ชื่อ `raw/` จากนั้นแยกเส้นทางตามความยาวของเอกสาร
**สำหรับเอกสารสั้น** ระบบใช้ **markitdown** (ไลบรารีของ Microsoft) แปลงไฟล์ต้นฉบับทุกรูปแบบให้เป็น Markdown แล้วส่งข้อความทั้งหมดให้ LLM อ่านโดยตรง รองรับรูปแบบ PDF, Word (.docx), Markdown, PowerPoint, HTML, Excel, CSV และ plain text
**สำหรับเอกสารยาว** (PDF ที่มีจำนวนหน้าตั้งแต่ 20 หน้าขึ้นไปตามค่า default) ระบบส่งผ่าน **PageIndex** ซึ่งสร้าง hierarchical tree index แทนที่จะพึ่ง vector embedding LLM จะอ่าน "ต้นไม้" ของโครงสร้างเอกสารแทนการอ่านข้อความทั้งหมด วิธีนี้ช่วยให้ระบบจัดการเอกสารยาวมากได้โดยไม่สูญเสีย context สำคัญ และไม่ต้องพึ่ง Vector DB แม้แต่น้อย
หลังจากผ่านการอ่านเอกสารแล้ว LLM จะทำ **Knowledge Compilation** โดยสร้างหรืออัปเดตหน้า wiki จำนวน 10–15 หน้าต่อเอกสารหนึ่งไฟล์ ได้แก่ summary ของเอกสาร, concept pages ที่สังเคราะห์ความรู้ข้ามเอกสาร, และการอัปเดต index กับ log กลาง
**Technology stack** ที่ OpenKB ใช้ประกอบด้วย:
**PageIndex** เป็น engine หลักสำหรับ vectorless retrieval จาก long documents, **markitdown** โดย Microsoft สำหรับ document-to-Markdown conversion, **OpenAI Agents SDK** เป็น agent framework (รองรับ non-OpenAI models ผ่าน LiteLLM), **LiteLLM** เป็น multi-provider LLM gateway ที่รองรับ OpenAI, Anthropic, Gemini และ provider อื่น ๆ, **Click** เป็น CLI framework, และ **watchdog** สำหรับ filesystem monitoring
### โครงสร้าง Wiki และ File System
Wiki ที่ถูก compile แล้วถูกจัดเก็บใน directory ชื่อ `wiki/` ประกอบด้วยโฟลเดอร์ย่อยดังนี้ `index.md` เป็น overview ภาพรวมของ knowledge base, `log.md` บันทึก operation timeline, `AGENTS.md` คือไฟล์ที่กำหนด schema และ convention ของ wiki (ซึ่ง LLM จะอ่านทุกครั้งก่อนทำงาน), `sources/` เก็บ full-text conversion ของเอกสารต้นฉบับ, `summaries/` เก็บ per-document summary, `concepts/` เก็บ cross-document synthesis ซึ่งเป็นส่วนที่มีคุณค่าสูงสุด, `explorations/` เก็บผลลัพธ์จากการ query ที่บันทึกไว้, และ `reports/` เก็บผลของ lint health check
Wiki ทั้งหมดนี้เป็นไฟล์ `.md` ธรรมดาที่ใช้ **`[[wikilinks]]`** ซึ่ง compatible กับ **Obsidian** ทำให้สามารถเปิด `wiki/` เป็น Obsidian vault ได้ทันที รวมถึงใช้ graph view เพื่อดูความสัมพันธ์ระหว่าง concept ต่าง ๆ
### ฟีเจอร์หลัก
**Watch Mode** ให้ผู้ใช้วางไฟล์ลงใน `raw/` แล้วระบบจะตรวจจับการเปลี่ยนแปลงและ compile wiki ให้โดยอัตโนมัติโดยไม่ต้องรันคำสั่งด้วยตนเอง
**Interactive Chat** เปิดให้สนทนาแบบ multi-turn กับ knowledge base โดยรักษา session history ไว้ระหว่าง run สามารถ resume, list, และ delete session ได้ รองรับ slash commands ภายใน chat เช่น `/add`, `/save`, `/lint`, `/status`
**Lint** เป็นชุด health check ที่ตรวจสอบความสมบูรณ์ของ knowledge base ค้นหา contradiction, gap, orphan pages (หน้าที่ไม่มีลิงก์จากที่ใดเลย) และ stale content ที่ล้าสมัย
**Native Multi-modality** ระบบสามารถดึงและทำความเข้าใจ figure, table และ image ที่ฝังอยู่ในเอกสารได้ ไม่จำกัดเฉพาะ text เท่านั้น
**PageIndex Cloud** (optional) รองรับ OCR สำหรับ scanned PDF ผ่าน hosted VLM models, faster structure generation และ scalable indexing สำหรับเอกสารขนาดใหญ่มาก โดยตั้งค่าผ่าน `PAGEINDEX_API_KEY`
### การติดตั้งและการใช้งานเบื้องต้น
การติดตั้งทำได้ผ่าน pip โดยตรง:
bash
`pip install openkb`
หลังติดตั้ง ให้สร้างโฟลเดอร์สำหรับ knowledge base แล้วรัน `openkb init` ซึ่งจะถามชื่อ model ที่ต้องการใช้ในรูปแบบ `provider/model` ของ LiteLLM เช่น `anthropic/claude-sonnet-4-6` หรือ `gemini/gemini-3.1-pro-preview` จากนั้นสร้างไฟล์ `.env` พร้อม API key ของ LLM provider ที่เลือก
คำสั่งหลักที่ใช้งานประจำได้แก่ `openkb add <file_or_dir>` สำหรับเพิ่มเอกสาร, `openkb query "คำถาม"` สำหรับถามคำถามแบบ one-shot, `openkb chat` สำหรับสนทนาแบบ multi-turn, `openkb watch` สำหรับเปิด auto-compile mode, `openkb lint` สำหรับตรวจสอบ health ของ knowledge base, `openkb list` และ `openkb status` สำหรับดูสถานะ
### บริบทใน Ecosystem และจุดยืนของโปรเจกต์
OpenKB อยู่ในกลุ่ม **"post-RAG"** หรือ alternative-to-RAG ที่กำลังเกิดขึ้นในช่วงปี 2024–2025 โดยตั้งคำถามต่อ assumption พื้นฐานของ RAG ว่า "ทำไมต้องสืบค้นจากเอกสารดิบทุกครั้ง?" แทนที่จะปรับปรุง retrieval algorithm OpenKB เปลี่ยนวิธีการจัดเก็บความรู้ก่อนการสืบค้นเลย
ความโดดเด่นสำคัญคือการไม่พึ่ง **Vector Database** ซึ่งแตกต่างจากสถาปัตยกรรม RAG ส่วนใหญ่ที่ต้องพึ่ง Pinecone, Chroma, Weaviate หรือ FAISS โดยแทนที่ด้วย PageIndex tree index และ plain Markdown files ทำให้ไม่มี infrastructure dependency ที่ซับซ้อน สามารถรันได้บนเครื่อง local ได้ทันที
ในด้านความสัมพันธ์กับ tool อื่นใน ecosystem ด้าน document intelligence OpenKB ทำงานร่วมกับ markitdown (Microsoft) ในฐานะ conversion layer, ใช้ LiteLLM เป็น gateway เพื่อให้ไม่ผูกติดกับ LLM provider ใดเป็นพิเศษ, และรองรับ Obsidian ในฐานะ frontend สำหรับ browse และ navigate wiki ที่ compile แล้ว
**Roadmap** ของโปรเจกต์ระบุทิศทางที่วางแผนไว้ ได้แก่ การขยาย long document handling ไปยังรูปแบบอื่นนอกเหนือจาก PDF, nested folder support สำหรับคลัง document ขนาดใหญ่, hierarchical concept indexing, database-backed storage engine และ Web UI สำหรับ browse wiki — ซึ่งบ่งชี้ว่าโปรเจกต์กำลังพัฒนาจาก CLI tool ไปสู่ระบบ knowledge management ที่สมบูรณ์มากขึ้น
สำหรับกลุ่มผู้ใช้ที่เหมาะสม OpenKB เหมาะกับนักวิจัยที่ต้องการสร้าง knowledge base จากบทความวิชาการจำนวนมาก, ทีมงานที่ต้องการรวม internal documentation ให้มีความสัมพันธ์เชิงแนวคิด, หรือนักพัฒนาที่ต้องการทดลองแนวทาง compiled knowledge approach แทน RAG แบบดั้งเดิม โดยไม่ต้องตั้งค่า infrastructure ซับซ้อน
