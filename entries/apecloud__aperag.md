---
url: "https://github.com/apecloud/ApeRAG"
displayName: "ApeRAG"
category: "RAG :: Frameworks & Tools"
tags:
  - "graphrag"
  - "hybrid-search"
  - "knowledge-graphs"
  - "agentic-rag"
  - "multimodal"
  - "mcp-servers"
summary: "แพลตฟอร์ม RAG สำหรับสร้าง knowledge base ที่ค้นหาแบบ hybrid ด้วย Graph RAG, vector และ full-text search พร้อม AI agents, MCP และการ deploy บน Kubernetes"
addedDate: "2026-12-29"
---

**ApeRAG** คือแพลตฟอร์ม **Retrieval-Augmented Generation (RAG)** ที่รวม **Graph RAG**, vector search และ full-text search เข้ากับ AI agents ไว้ในระบบเดียว ใช้สำหรับสร้าง knowledge base และ knowledge graph จากเอกสาร แล้วให้ agent หรือ AI assistant ภายนอกค้นหาและตอบคำถามจากเนื้อหาเหล่านั้น โปรเจกต์วางตำแหน่งตนเองเป็นระบบระดับ production จึงมีทั้ง web interface, API, เครื่องมือจัดการสำหรับองค์กร และ Helm chart สำหรับติดตั้งบน Kubernetes

## ผู้พัฒนา

ApeRAG เผยแพร่ภายใต้บัญชี GitHub `apecloud` และใช้สัญญาอนุญาต **Apache License 2.0** ส่วนการค้นคืนข้อมูลด้วยกราฟพัฒนาต่อจาก **LightRAG** ซึ่งเป็นงานของ Zirui Guo และคณะ ภายใต้สัญญาอนุญาต MIT

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

ฝั่ง backend พัฒนาด้วย **FastAPI** ฝั่ง frontend ใช้ **React** และประมวลผลงานแบบ asynchronous ด้วย **Celery** ระบบต้องใช้ฐานข้อมูล **PostgreSQL**, **Redis**, **Qdrant** และ **Elasticsearch**

แกนของ Graph RAG คือ LightRAG ฉบับที่ดัดแปลงอย่างมาก เพื่อให้รองรับการประมวลผลพร้อมกันในระดับ production, distributed task queue และการทำงานแบบ stateless พร้อมเพิ่ม **entity normalization** หรือการรวม entity ที่ซ้ำซ้อนกัน เพื่อให้ knowledge graph สะอาดขึ้นและสะท้อนความสัมพันธ์ได้ดีขึ้น

การแยกวิเคราะห์เอกสารขั้นสูงทำงานเป็นบริการแยกชื่อ **doc-ray** ซึ่งขับเคลื่อนด้วย **MinerU** สำหรับเอกสารที่ซับซ้อน ตาราง สูตร และเนื้อหาทางวิทยาศาสตร์ โดยเลือกใช้ GPU ช่วยเร่งความเร็วได้

## ฟีเจอร์หลัก

- **Index 5 ประเภท:** Vector, Full-text, Graph, Summary และ Vision ซึ่ง hybrid retrieval engine นำมาใช้ค้นหาร่วมกัน
- **AI agents ในตัว:** ระบุ collection ที่เกี่ยวข้อง ค้นหาเนื้อหา และค้นเว็บเพิ่มเติมเพื่อตอบคำถามได้โดยอัตโนมัติ ผ่านเครื่องมือแบบ MCP
- **Multimodal processing:** ประมวลผลรูปภาพ แผนภูมิ และเนื้อหาเชิงภาพควบคู่กับข้อความ
- **MCP server:** เปิดให้ AI assistant ภายนอกเรียกดู collection ค้นหาแบบ vector, full-text และ graph รวมถึงถามคำถามเกี่ยวกับเอกสารด้วยภาษาธรรมชาติ โดยยืนยันตัวตนด้วย API key
- **การจัดการระดับองค์กร:** มี audit logging, การจัดการโมเดล LLM, การแสดงผลกราฟ, หน้าจัดการเอกสาร และการจัดการ workflow ของ agent

## การติดตั้งและการใช้งาน

วิธีเริ่มต้นที่ง่ายที่สุดคือ **Docker Compose** โดยเครื่องต้องมี CPU อย่างน้อย 2 core และ RAM อย่างน้อย 4 GiB

```bash
git clone https://github.com/apecloud/ApeRAG.git
cd ApeRAG
cp envs/env.template .env
docker-compose up -d --pull always
```

เมื่อระบบทำงานแล้ว web interface จะอยู่ที่ `http://localhost:3000/web/` เอกสาร API อยู่ที่ `http://localhost:8000/docs` และ MCP endpoint อยู่ที่ `http://localhost:8000/mcp/` ส่วนบริการ doc-ray เปิดใช้เพิ่มได้ด้วย `make compose-up WITH_DOCRAY=1` และเติม `WITH_GPU=1` เมื่อต้องการใช้ GPU

สำหรับ production โปรเจกต์แนะนำให้ติดตั้งบน **Kubernetes** (v1.20 ขึ้นไป) ด้วย **Helm** (v3 ขึ้นไป) โดยเชื่อมต่อกับฐานข้อมูลที่มีอยู่แล้ว หรือใช้สคริปต์ในโฟลเดอร์ `deploy/databases/` ติดตั้งฐานข้อมูลผ่าน **KubeBlocks** จากนั้นจึงติดตั้งตัวแอปพลิเคชันด้วย chart ใน `deploy/aperag` ค่าเริ่มต้นของ chart รวม doc-ray ไว้ด้วย ซึ่งต้องใช้ CPU อย่างน้อย 4 core และ RAM อย่างน้อย 8 GB แต่ปิดได้ด้วยการตั้งค่า `docray.enabled: false` ใน `values.yaml`

## บริบทในระบบนิเวศ

ApeRAG เกี่ยวข้องโดยตรงกับ [LightRAG](https://github.com/hkuds/lightrag) ซึ่งเป็นต้นทางของส่วน Graph RAG โดย LightRAG เป็นระบบ RAG ที่เน้นการสร้างและค้นหา knowledge graph และเลือก storage backend ได้หลายแบบ ส่วน ApeRAG นำแกนนี้มารวมกับ index ประเภทอื่น, AI agents และเครื่องมือจัดการระดับองค์กร

[RAG-Anything](https://github.com/HKUDS/RAG-Anything) ต่อยอดจาก LightRAG และใช้ MinerU เป็น parser หลักเช่นเดียวกัน แต่เป็น framework ที่ติดตั้งเป็น Python package และเรียกใช้จากโค้ด ขณะที่ ApeRAG เป็นแพลตฟอร์มที่ติดตั้งเป็นชุดบริการพร้อม web interface

[RAGFlow](https://github.com/infiniflow/ragflow) เป็นทางเลือกในกลุ่มระบบ RAG ที่ติดตั้งผ่าน Docker Compose พร้อม web UI และรองรับ AI agents เช่นกัน โดยให้ความสำคัญกับการทำความเข้าใจโครงสร้างเอกสารด้วยโมเดล DeepDoc และเทมเพลต chunking ตามประเภทเนื้อหา ส่วน ApeRAG เน้นการผสาน Graph RAG กับการค้นหาหลายรูปแบบ