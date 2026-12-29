---
url: "https://github.com/hkuds/lightrag"
displayName: "LightRAG: Simple and Fast Retrieval-Augmented Generation"
category: "RAG :: Frameworks & Tools"
tags:
  - "graphrag"
  - "knowledge-graphs"
  - "hybrid-search"
summary: "ผสานกลไกการค้นหาข้อมูลเข้ากับ knowledge graph"
addedDate: "2026-04-30"
---

### LightRAG: Simple and Fast Retrieval-Augmented Generation
**LightRAG** คือระบบ Retrieval-Augmented Generation (RAG) แบบ open-source ที่ออกแบบมาเพื่อผสานกลไกการค้นหาข้อมูลเข้ากับ knowledge graph อย่างมีประสิทธิภาพ โดยมีเป้าหมายหลักคือการเพิ่มความแม่นยำและความลึกของคำตอบที่ระบบ AI สร้างขึ้น ผ่านการเชื่อมโยงความสัมพันธ์ระหว่าง entity ในเชิงโครงสร้างกราฟ แทนที่จะอาศัยเพียงการค้นหาแบบ vector similarity ตามแนวทาง RAG ดั้งเดิม โปรเจกต์นี้ได้รับการตีพิมพ์ในงานประชุมวิชาการ **EMNLP 2025** ภายใต้ชื่อ "LightRAG: Simple and Fast Retrieval-Augmented Generation" และมี paper reference บน arXiv (2410.05779)
### ผู้พัฒนาและบริบทเชิงสถาบัน
LightRAG พัฒนาโดยกลุ่มวิจัย **HKUDS (HKU Data Science Lab)** ซึ่งสังกัดมหาวิทยาลัยฮ่องกง (The University of Hong Kong) repository อยู่ที่ organization `HKUDS` บน GitHub และมียอด star สะสมกว่า **29,300 ดาว** พร้อม fork กว่า 4,200 ครั้ง นับเป็นหนึ่งในโปรเจกต์ RAG ที่ได้รับความสนใจสูงสุดในชุมชนนักพัฒนา AI โดยกลุ่มวิจัยเดียวกันยังได้ผลิตโปรเจกต์ที่เกี่ยวข้อง เช่น **VideoRAG**, **MiniRAG** และ **RAG-Anything** อีกด้วย
### แนวคิดหลักและความแตกต่างจาก RAG ทั่วไป
RAG แบบดั้งเดิมใช้วิธีแบ่งเอกสารเป็น chunk แล้วค้นหาด้วย vector similarity ก่อนนำผลลัพธ์ส่งให้ LLM สร้างคำตอบ ข้อจำกัดของแนวทางนี้คือไม่สามารถจับความสัมพันธ์เชิงโครงสร้างระหว่างแนวคิดหรือ entity ต่างๆ ในเอกสารได้ดีนัก
LightRAG แก้ปัญหาดังกล่าวด้วยการสร้าง **knowledge graph** จากเอกสารในขั้นตอน indexing โดยใช้ LLM สกัด entity และ relationship ออกมาก่อน จากนั้นจัดเก็บทั้งในรูป graph และ vector embedding พร้อมกัน เมื่อมีคำถามเข้ามา ระบบจึงสามารถค้นหาได้ทั้งในระดับ local (บริบทเฉพาะจุด) และ global (ภาพรวมของความสัมพันธ์) ซึ่งทำให้ตอบคำถามที่ต้องอาศัยการเชื่อมโยงข้ามบริบทได้แม่นยำยิ่งขึ้น
### สถาปัตยกรรมและ Query Mode
กระบวนการทำงานของ LightRAG แบ่งออกเป็นสองระยะหลัก ได้แก่ **Indexing Pipeline** และ **Retrieval & Query Pipeline**
ในระยะ Indexing ระบบจะรับเอกสารเข้ามา แบ่งเป็น chunk ตามพารามิเตอร์ `chunk_token_size` (ค่าเริ่มต้น 1,200 token) จากนั้น LLM จะทำการสกัด entity และ relationship ออกมา แล้วบันทึกลงใน storage สี่ประเภทพร้อมกัน ได้แก่ **KV Storage** (สำหรับ cache และ text chunk), **Vector Storage** (สำหรับ embedding ของ entity, relation, และ chunk), **Graph Storage** (สำหรับโครงสร้าง knowledge graph), และ **Document Status Storage** (สำหรับติดตามสถานะการ index)
ในระยะ Query ผู้ใช้สามารถเลือก mode การค้นหาได้ห้าแบบหลัก ประกอบด้วย **local** (ค้นหาบริบทเฉพาะเจาะจง), **global** (ใช้ความรู้ระดับภาพรวมจาก knowledge graph), **hybrid** (รวม local และ global เข้าด้วยกัน), **naive** (RAG แบบดั้งเดิมไม่ใช้ graph), และ **mix** (ผสาน knowledge graph กับ vector retrieval) นอกจากนี้ยังมี **Reranker** ที่สามารถเสริมเข้ามาเพื่อจัดลำดับผลลัพธ์ใหม่ก่อนส่งให้ LLM สร้างคำตอบ
### Storage Backend ที่รองรับ
หนึ่งในจุดแข็งของ LightRAG คือความยืดหยุ่นของ storage layer ซึ่งผู้ใช้สามารถเลือกได้อย่างอิสระสำหรับแต่ละประเภท สำหรับ **Graph Storage** รองรับ NetworkX (default สำหรับ development), Neo4J, PostgreSQL with Apache AGE plugin, และ Memgraph สำหรับ **Vector Storage** รองรับ NanoVectorDB, Milvus, Faiss, Qdrant, PGVector (PostgreSQL), และ MongoDB สำหรับ **KV Storage** รองรับ JSON file, PostgreSQL, Redis, และ MongoDB โดยในสภาพแวดล้อม production ผู้พัฒนาแนะนำ **Neo4J** สำหรับ graph เนื่องจากให้ประสิทธิภาพสูงกว่า Apache AGE อย่างเห็นได้ชัด ส่วน **PostgreSQL** สามารถทำหน้าที่เป็น all-in-one storage solution ได้ในคราวเดียว
### ฟีเจอร์หลัก
LightRAG มีฟีเจอร์ครอบคลุมทั้งวงจรการจัดการ knowledge graph ตั้งแต่การ insert เอกสาร, การ **insert แบบ batch** พร้อม concurrency control ผ่านพารามิเตอร์ `max_parallel_insert`, การแก้ไขและลบ entity กับ relation โดยตรง, รวมถึงการ **merge entity** ที่มีชื่อต่างกันแต่หมายถึงสิ่งเดียวกัน ฟีเจอร์ **Citation** ช่วยให้ระบบสามารถ trace กลับไปยังเอกสารต้นทางได้ ฟีเจอร์ **Document Deletion** จะ regenerate knowledge graph โดยอัตโนมัติหลังลบเอกสาร และ **Token Tracker** ช่วยติดตามการใช้ token เพื่อควบคุมต้นทุน API
ในด้าน observability ระบบรองรับการ integrate กับ **Langfuse** สำหรับ tracing LLM call และ **RAGAS** สำหรับ evaluation คุณภาพของ RAG pipeline รวมถึงมี **Web UI** สำหรับ visualize knowledge graph และจัดการเอกสารผ่าน browser
### LLM และ Embedding ที่รองรับ
LightRAG ออกแบบให้รองรับ LLM หลากหลายผ่านรูปแบบ dependency injection โดยใช้ interface แบบ OpenAI-compatible สำหรับ API call ทำให้สามารถเชื่อมต่อกับ **OpenAI**, **Azure OpenAI**, **Google Gemini**, **Ollama** (สำหรับ local model), **Hugging Face Transformers**, และ **LlamaIndex** ได้ทันที ในส่วนของ Embedding แนะนำให้ใช้ `BAAI/bge-m3` หรือ `text-embedding-3-large` และ Reranker แนะนำ `BAAI/bge-reranker-v2-m3`
ข้อกำหนดด้าน LLM ที่สำคัญคือควรใช้โมเดลที่มีขนาดอย่างน้อย **32 billion parameter** และรองรับ context length อย่างน้อย **32K token** (แนะนำ 64K) ในขั้นตอน indexing ไม่ควรใช้ reasoning model เพราะจะทำให้กระบวนการสกัด entity ช้าและสิ้นเปลืองทรัพยากรโดยไม่จำเป็น
### การติดตั้ง
LightRAG จัดจำหน่ายผ่าน **PyPI** ในชื่อแพ็กเกจ `lightrag-hku` และแนะนำให้ใช้ **uv** เป็น package manager เนื่องจากให้ความเร็วและความน่าเชื่อถือของ dependency resolution ที่ดีกว่า pip วิธีการติดตั้งมีสามแนวทางหลัก ได้แก่ การติดตั้งผ่าน PyPI โดยตรง, การ build จาก source ซึ่งต้อง build frontend ด้วย **Bun** สำหรับ Web UI, และการรันผ่าน **Docker Compose** ซึ่งเหมาะสำหรับการ deploy ในสภาพแวดล้อม production
สำหรับการตั้งค่า LightRAG มี interactive setup wizard ผ่าน `make env-base` ซึ่งจะสร้างไฟล์ `.env` ที่กำหนด LLM, embedding model, reranker, storage backend, port, authentication, และ SSL ได้ทันที นอกจากนี้ยังมี Kubernetes deployment configuration (`k8s-deploy/`) สำหรับ large-scale deployment และรองรับ **offline/air-gapped deployment** สำหรับสภาพแวดล้อมที่ไม่มีการเชื่อมต่ออินเทอร์เน็ต
### บริบทใน Ecosystem
LightRAG อยู่ในกลุ่ม Graph-enhanced RAG ซึ่งเป็นแนวทางที่กำลังได้รับความสนใจสูงในชุมชนวิจัย AI โดยแนวทางนี้เป็นทางเลือกแทน **GraphRAG** ของ Microsoft ที่ใช้แนวคิดคล้ายกันแต่มีความซับซ้อนในการติดตั้งมากกว่า LightRAG จึงวางตำแหน่งตัวเองให้ใช้งานง่ายและรวดเร็วกว่า สามารถ integrate ได้กับ ecosystem ขนาดใหญ่อย่าง **LlamaIndex** และ **Open WebUI** (ผ่าน Ollama-compatible interface) รวมถึงสามารถต่อยอดไปสู่ multimodal RAG ได้ผ่านโปรเจกต์ **RAG-Anything** ของทีมเดียวกัน ซึ่งรองรับการประมวลผลเอกสารที่มีทั้งข้อความ, รูปภาพ, ตาราง, และสมการคณิตศาสตร์ในคราวเดียวกัน
