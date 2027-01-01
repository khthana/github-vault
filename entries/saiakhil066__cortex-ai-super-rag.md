---
url: "https://github.com/SaiAkhil066/CORTEX-AI-SUPER-RAG"
displayName: "Cortex RAG"
category: "RAG :: Frameworks & Tools"
tags:
  - "document-chat"
  - "local-llm"
  - "hybrid-search"
  - "ollama"
  - "evaluation"
  - "pdf"
summary: "แอป RAG สำหรับถามตอบกับเอกสาร PDF, Word และข้อความ โดยทำงานในเครื่องทั้งหมดผ่าน Ollama คำตอบอ้างอิงถึงไฟล์และเลขหน้า เปิดหรือปิดเทคนิค retrieval แต่ละอย่างได้ และมีชุดเครื่องมือวัดผลกับเอกสารของตนเอง"
addedDate: "2026-12-29"
---

**Cortex RAG** คือแอปพลิเคชัน **Retrieval-Augmented Generation (RAG)** สำหรับถามตอบกับเอกสารด้วยภาษาทั่วไป โดยประมวลผลในเครื่องทั้งหมดผ่าน **Ollama** จึงไม่ต้องใช้ API key และไม่ต้องอัปโหลดเอกสารขึ้น cloud คำตอบแต่ละข้อระบุไฟล์และเลขหน้าที่ใช้อ้างอิง เทคนิค retrieval ส่วนใหญ่เปิดหรือปิดได้จากหน้าจอ และมี **evaluation harness** สำหรับวัดว่าเทคนิคใดให้ผลดีกับเอกสารชุดที่ใช้งานจริง

## ผู้พัฒนา

Cortex RAG เผยแพร่ภายใต้บัญชี GitHub `SaiAkhil066` และใช้สัญญาอนุญาต **MIT** โดย repository นี้เป็นแกนหลักแบบ open source ผู้พัฒนามีบริการแยกต่างหากสำหรับติดตั้งในองค์กร ซึ่งเพิ่มการเชื่อมต่อกับ SharePoint, Confluence หรือฐานข้อมูล การ login และสิทธิ์รายเอกสาร

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

ระบบพัฒนาด้วย **Python** ใช้ **Streamlit** เป็นหน้าจอ และใช้ **LangChain**, **FAISS**, **rank-bm25**, **NetworkX** กับ **sentence-transformers** ในส่วนการค้นคืน โมเดลเริ่มต้นคือ `llama3.1:8b` สำหรับสร้างคำตอบ และ `nomic-embed-text` สำหรับ embedding

คำถามแต่ละข้อผ่าน pipeline ตามลำดับดังนี้

1. **Follow-up rewriting:** เขียนคำถามต่อเนื่องให้เป็นคำถามที่สมบูรณ์ในตัวเองเมื่อมีประวัติการสนทนา
2. **Source routing:** จำกัดการค้นหาไว้ที่ไฟล์ซึ่งคำถามเอ่ยชื่อถึง
3. **Query expansion:** ขยายคำถามด้วย **HyDE** หรือ **RAG-Fusion** (ปิดไว้ตามค่าเริ่มต้น)
4. **Hybrid search:** รวมผลจาก BM25 และ vector search ด้วยวิธี **Reciprocal Rank Fusion (RRF)**
5. **Entity graph:** เพิ่มข้อความที่กล่าวถึงชื่อเดียวกัน
6. **Neural reranking:** จัดลำดับข้อความใหม่ด้วย cross-encoder `ms-marco-MiniLM-L-6-v2`
7. **Corrective RAG (CRAG):** ให้ LLM คัดข้อความที่ไม่เกี่ยวข้องออก (ปิดไว้ตามค่าเริ่มต้น)

ส่วนที่เรียกว่า GraphRAG เป็นกราฟแบบ heuristic ที่เชื่อม entity ซึ่งปรากฏร่วมกันใน chunk ไม่ใช่ GraphRAG ของ Microsoft ที่ใช้ LLM สกัดความสัมพันธ์และสรุปเป็น community

## ฟีเจอร์หลัก

- **Citation:** แสดงชื่อไฟล์ เลขหน้า และข้อความต้นทางที่ใช้ตอบ
- **Knowledge base:** บันทึก index ลงดิสก์แยกตามชื่อ เปิดกลับมาใช้ต่อและเพิ่มไฟล์ภายหลังได้ โดยข้ามไฟล์ที่ซ้ำ
- **Pipeline ที่ตรวจสอบได้:** แสดงเวลาที่ใช้ในแต่ละขั้น และแสดง reasoning เมื่อใช้โมเดลที่รองรับ เช่น `qwen3` หรือ `deepseek-r1`
- **การเลือกโมเดล:** สลับใช้โมเดลใดก็ได้ที่ติดตั้งใน Ollama จากหน้าจอ
- **ตัวเลือกเสริม:** มี **Contextual Retrieval** ซึ่งเพิ่มประโยคบอกบริบทให้แต่ละ chunk ก่อนทำ index และ **semantic cache** ซึ่งนำคำตอบเดิมมาใช้กับคำถามที่ใกล้เคียงกัน
- **Evaluation harness:** เปรียบเทียบการตั้งค่า pipeline หลายแบบด้วย hit rate, MRR, correctness และ faithfulness จากชุดคำถามในรูปแบบ JSONL

ผู้พัฒนาทดสอบกับ **FinanceBench** ซึ่งมี 150 คำถามจากเอกสาร SEC filing 84 ฉบับ โดยใช้ Llama 3.1 8B การตั้งค่าที่ใช้ source routing ร่วมกับ reranker พบหน้าที่มีหลักฐานใน 5 อันดับแรก 39% เทียบกับ 25% ของ vector search อย่างเดียว และตอบถูก 45% เทียบกับ 36% ส่วนเทคนิคที่เรียก LLM เพิ่มให้ผลดีขึ้นเพียงเล็กน้อยเมื่อใช้ร่วมกับสองส่วนนี้ และ CRAG ที่ใช้โมเดลขนาด 8B กลับตัดข้อความที่มีประโยชน์ออก การให้คะแนนใช้โมเดล 8B ร่วมกับกฎที่เข้มงวด ไม่ได้ตรวจโดยมนุษย์

## การติดตั้งและการใช้งาน

ต้องมี **Ollama** ที่ทำงานอยู่ และ Python 3.10 ขึ้นไป

```bash
git clone https://github.com/SaiAkhil066/CORTEX-AI-SUPER-RAG.git
cd CORTEX-AI-SUPER-RAG
pip install -r requirements.txt

ollama pull llama3.1:8b
ollama pull nomic-embed-text

python -m streamlit run app.py
```

จากนั้นเปิดใช้งานได้ที่ `http://localhost:8501` และอัปโหลดไฟล์ PDF, DOCX, TXT หรือ MD ส่วนการติดตั้งแบบอื่นมีสคริปต์ `./install.sh` สำหรับ Linux และ **Docker Compose** ซึ่งเชื่อมต่อกับ Ollama บนเครื่อง host การเปลี่ยนโมเดล, URL ของ Ollama และตำแหน่งเก็บ index กำหนดได้ในไฟล์ `.env`

บน laptop โมเดลขนาด 8B ใช้เวลาประมาณ 30–90 วินาทีต่อคำตอบ การทำ index และการถามต้องใช้ Ollama ชุดเดียวกันและ embedding model เดียวกัน มิฉะนั้นต้องทำ index ใหม่

README ระบุข้อจำกัดสำคัญไว้ดังนี้

- รองรับผู้ใช้คนเดียว ไม่มีการ login และสิทธิ์รายเอกสาร จึงไม่ควรเปิดให้เข้าถึงจากอินเทอร์เน็ตโดยตรง
- ไม่มี OCR เอกสารสแกนที่ไม่มีชั้นข้อความจึงอ่านไม่ได้
- ตารางถูกแปลงเป็นข้อความธรรมดา ทำให้เสียโครงสร้างบางส่วน
- โมเดลขนาด 8B ยังตอบคำถามที่ต้องคำนวณได้ไม่ดี แม้ค้นพบหน้าที่ถูกต้อง
- Source routing ได้ผลเมื่อชื่อไฟล์สื่อถึงเนื้อหา
- ยังไม่มี REST API

## บริบทในระบบนิเวศ

[LocalGPT](https://github.com/PromtEngineer/localGPT) เป็นทางเลือกสำหรับถามตอบกับเอกสารในเครื่องทั้งหมดเช่นกัน โดยใช้ ChromaDB และรันโมเดลผ่าน LlamaCpp, AutoGPTQ หรือ HuggingFace Transformers อีกทั้งรองรับ CSV และ Excel ส่วน Cortex RAG รันโมเดลผ่าน Ollama และเน้น hybrid search, reranking และการวัดผล

[Docify](https://github.com/keshavashiya/docify) ใช้ Ollama, hybrid search และ re-ranking เช่นเดียวกัน แต่แบ่งระบบเป็น microservices บน Docker Compose ใช้ PostgreSQL กับ pgvector และนำเข้า URL, รูปภาพ และซอร์สโค้ดได้ ขณะที่ Cortex RAG เป็นแอป Streamlit ที่เก็บ index เป็นไฟล์

[NexusRAG](https://github.com/LeDat98/NexusRAG) เป็นทางเลือกที่มีขอบเขตกว้างกว่า โดยเพิ่ม AI agent, Deep Research, SSO และสิทธิ์รายเอกสาร และใช้ได้ทั้ง Claude, Gemini และ Ollama ส่วน Cortex RAG จำกัดอยู่ที่การถามตอบในเครื่องสำหรับผู้ใช้คนเดียว