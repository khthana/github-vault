---
url: "https://github.com/LeDat98/NexusRAG"
displayName: "NexusRAG"
category: "RAG :: Frameworks & Tools"
tags:
  - "agentic-rag"
  - "hybrid-search"
  - "knowledge-graphs"
  - "deep-research"
  - "document-chat"
  - "document-understanding"
  - "ollama"
summary: "แพลตฟอร์มถามตอบและทำ Deep Research จากเอกสาร ด้วย hybrid retrieval, knowledge graph และ AI agent พร้อม citation ที่ตรวจสอบย้อนกลับถึงต้นฉบับได้ รองรับ Claude, Gemini และ Ollama"
addedDate: "2026-12-29"
---

**NexusRAG** คือแพลตฟอร์ม **Retrieval-Augmented Generation (RAG)** แบบ web application สำหรับถามตอบและจัดทำรายงานวิจัยจากเอกสารที่อัปโหลด โดยรวม **hybrid retrieval**, **knowledge graph** และการค้นหาไฟล์แบบ `grep` เข้ากับ AI agent ที่อ่าน คำนวณ และเรียบเรียงคำตอบ จุดเน้นคือคำตอบที่ตรวจสอบได้ ข้ออ้างอิงแต่ละจุดเปิดกลับไปยังตำแหน่งในเอกสารต้นทาง และสร้างแผนภูมิจากข้อมูลในเอกสารได้

## ผู้พัฒนา

NexusRAG เผยแพร่ภายใต้บัญชี GitHub `LeDat98` และใช้สัญญาอนุญาต **MIT**

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

ฝั่ง backend พัฒนาด้วย **FastAPI** ฝั่ง frontend ใช้ **React** และจัดเก็บข้อมูลด้วย **PostgreSQL** กับ **ChromaDB** ส่วน knowledge graph ใช้ **LightRAG** ซึ่งเก็บข้อมูลเป็นไฟล์ จึงไม่ต้องติดตั้งบริการเพิ่ม

การค้นคืนข้อมูลรวมผลจาก vector search ด้วยโมเดล **bge-m3** และ BM25 บน PostgreSQL ด้วยวิธี RRF เสริมด้วย entity จาก knowledge graph แล้วจัดลำดับใหม่ด้วย cross-encoder **bge-reranker-v2-m3**

การแยกวิเคราะห์เอกสารเลือกได้ระหว่าง **Docling** ซึ่งเป็นค่าเริ่มต้น กับ **Marker** ซึ่งจัดการสูตรคณิตศาสตร์ได้ดีกว่าและใช้ VRAM น้อยกว่า รูปภาพและตารางจะได้รับคำบรรยายจาก LLM แล้วฝังรวมกับข้อความในหน้าเดียวกัน จึงค้นหาได้ด้วยข้อความ

โมเดลสำหรับสร้างคำตอบใช้ได้ทั้ง **Claude**, **Gemini** และโมเดล local ผ่าน **Ollama** แต่ความสามารถไม่เท่ากัน agent ที่ใช้เครื่องมือได้หลายชนิดรองรับ Claude และ Gemini ส่วน Ollama ใช้เครื่องมือค้นหาเพียงชนิดเดียวตามค่าเริ่มต้น

## ฟีเจอร์หลัก

- **Agentic chat:** agent ค้นหาเชิงความหมาย อ่านเอกสารเป็นส่วน และคำนวณตัวเลข โดยเรียกเครื่องมือหลายตัวพร้อมกันได้และแสดงขั้นตอนการทำงาน
- **File search:** ค้นหาข้อความในเอกสารด้วย `grep`, `glob` และ `read_file` เลือกใช้แบบ semantic, files หรือ hybrid ได้
- **Deep Research:** แตกคำถามเป็นแผนวิจัย ให้ worker หลายตัวค้นเอกสาร ค้นเว็บ และรัน Python กับไฟล์ข้อมูลแบบขนาน แล้วสรุปเป็นรายงานพร้อมแหล่งอ้างอิงและค่าใช้จ่าย
- **Citation และ evidence charts:** อ้างอิงถึงระดับหน้าและหัวข้อ แยกตัวเลขที่โมเดลคำนวณเองออกจากตัวเลขในเอกสาร และระบุที่มาของข้อมูลในแผนภูมิ
- **รูปแบบไฟล์และ connector:** รองรับ PDF, Office, CSV, HTML, EPUB, อีเมล, รูปภาพ, เสียง และวิดีโอ รวมถึงซิงก์จากโฟลเดอร์บน server หรือหน้าเว็บเฉพาะส่วนที่เปลี่ยน
- **Skills และ MCP:** เพิ่มคำสั่งเฉพาะงานในรูปแบบ `SKILL.md` และเชื่อมต่อ MCP server ภายนอก โดยกำหนดสิทธิ์รายเครื่องมือได้
- **การจัดการระดับองค์กร:** มี SSO ผ่าน OpenID Connect, บทบาทใน workspace, สิทธิ์รายเอกสาร, audit log, งบประมาณรายเดือน และการปิดบังข้อมูลส่วนบุคคล
- **ความปลอดภัย:** มีมาตรการรับมือ prompt injection, การลักลอบส่งข้อมูลออกผ่านคำตอบ และการรั่วไหลของ credential

## การติดตั้งและการใช้งาน

วิธีติดตั้งทั้งระบบคือ **Docker Compose** โดยกำหนด API key ของผู้ให้บริการโมเดลหรือเลือกใช้ Ollama ในไฟล์ `.env` ก่อนเริ่มระบบ

```bash
git clone https://github.com/LeDat98/NexusRAG.git
cd NexusRAG
cp .env.example .env
docker compose up -d
```

การ build ครั้งแรกจะดาวน์โหลดโมเดล ML ประมาณ 2.5 GB จากนั้นเปิดใช้งานได้ที่ `http://localhost:5174` ความต้องการขั้นต่ำคือ RAM 4 GB และพื้นที่ดิสก์ 5 GB ส่วนการพัฒนาบนเครื่องใช้สคริปต์ `./setup.sh` ซึ่งต้องมี Python 3.10 และ Node.js 18 ขึ้นไป

หน้าจอรุ่นใหม่ซึ่งรวม skills, MCP และ marketplace ยังอยู่หลัง flag เปิดได้ด้วย `?ui=v2` ใน URL หรือ build ด้วย `VITE_UI_V2=1`

**Deep Research** ต้องใช้โมเดล Claude ระดับสูงเป็นตัวควบคุม โดยตั้งค่า `LLM_PROVIDER=anthropic` และ `ANTHROPIC_API_KEY` ส่วนการค้นเว็บและการรัน Python ปิดไว้ตามค่าเริ่มต้น ต้องเปิดทั้งที่ server และใน workspace การรัน Python เกิดขึ้นใน sandbox ของ Anthropic ไฟล์ข้อมูลจึงถูกส่งออกนอก server

ค่าเริ่มต้นของระบบเป็นแบบผู้ใช้คนเดียวและไม่มีการ login หากเข้าถึง API ได้จากเครือข่าย README ระบุให้ตั้งค่า `NEXUSRAG_API_KEYS` หรือเปิดโหมดผู้ใช้หลายคน

## บริบทในระบบนิเวศ

NexusRAG ใช้ [LightRAG](https://github.com/hkuds/lightrag) เป็นส่วน knowledge graph โดย LightRAG เป็นระบบ RAG ที่เน้นการสกัด entity และความสัมพันธ์เพื่อสร้างและค้นหากราฟ ส่วน NexusRAG นำกราฟนั้นมาเสริม vector search และ BM25 แล้วเพิ่ม agent, citation และหน้าจอใช้งาน

[OpenRAG](https://github.com/langflow-ai/openrag) เป็นทางเลือกสำหรับการสนทนากับเอกสารแบบ agentic และใช้ Docling กับ FastAPI เช่นเดียวกัน แต่ใช้ OpenSearch เป็นระบบค้นหา และเน้นการปรับแต่ง workflow ผ่าน visual editor ของ Langflow ขณะที่ NexusRAG เน้นการตรวจสอบที่มาของคำตอบและรายงานจาก Deep Research

[ApeRAG](https://github.com/apecloud/ApeRAG) เป็นทางเลือกที่รวม Graph RAG, vector search และ full-text search เช่นกัน โดยใช้ LightRAG ฉบับดัดแปลงและแนะนำให้ติดตั้งบน Kubernetes สำหรับ production ส่วน NexusRAG ใช้ LightRAG กับ storage แบบไฟล์และติดตั้งด้วย Docker Compose