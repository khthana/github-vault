---
url: "https://github.com/DataTalksClub/llm-zoomcamp"
displayName: "LLM Zoomcamp"
category: "RAG :: Learning & Resources"
tags:
  - "course"
  - "notebooks"
  - "vector-search"
  - "evaluation"
summary: "หลักสูตรออนไลน์แบบเปิด เกี่ยวกับ RAG"
addedDate: "2026-04-30"
---

**LLM Zoomcamp** คือหลักสูตรออนไลน์แบบเปิด (open online course) ที่ไม่มีค่าใช้จ่าย จัดทำโดย **DataTalks.Club** ซึ่งเป็นชุมชนนักวิชาการและผู้ปฏิบัติงานด้านข้อมูลระดับนานาชาติ จุดมุ่งหมายหลักของหลักสูตรนี้คือการพัฒนาทักษะเชิงปฏิบัติในการสร้างระบบ AI ที่สามารถตอบคำถามจาก knowledge base โดยใช้เทคโนโลยี **Large Language Model (LLM)** ร่วมกับสถาปัตยกรรม **Retrieval-Augmented Generation (RAG)** เป็นแกนกลาง ระยะเวลาของหลักสูตรคือ 10 สัปดาห์ ครอบคลุมตั้งแต่พื้นฐานทางทฤษฎีจนถึงการนำไปใช้งานจริงในระดับ production
Repository นี้มี star สะสมกว่า 4,700 และ fork มากกว่า 850 ครั้ง สะท้อนให้เห็นถึงการยอมรับของชุมชนนักพัฒนาในวงกว้าง โดย codebase ประกอบด้วย Jupyter Notebook เป็นส่วนใหญ่ (95.1%) ควบคู่กับ Python script (4.9%) ซึ่งสอดคล้องกับรูปแบบการสอนที่เน้นการทดลองเชิงโต้ตอบ

---

### ผู้พัฒนาและทีมงาน

หลักสูตรนี้ริเริ่มและดูแลโดย **Alexey Grigorev** ซึ่งเป็นผู้ก่อตั้งหลักของ DataTalks.Club และเป็น instructor หลักในหลักสูตร Zoomcamp หลายรายการ ร่วมกับ **Srilakshmi Chavali** และ **Timur Kamaliev** ทีม contributor ทั้งหมดมีมากกว่า 59 คน ซึ่งเป็นการมีส่วนร่วมจากชุมชนในวงกว้าง ผู้สนับสนุนหลักของหลักสูตร ได้แก่ **Arize AI** (แพลตฟอร์ม observability สำหรับ AI), **Qdrant** (vector database), และ **dltHub** (เครื่องมือสำหรับ data ingestion pipeline)

---

### สถาปัตยกรรมและเทคโนโลยีที่ครอบคลุม

แกนกลางของหลักสูตรคือการเรียนรู้สถาปัตยกรรม **RAG pipeline** ซึ่งประกอบด้วยสามส่วนหลัก ได้แก่ การ **retrieve** เอกสารที่เกี่ยวข้องจาก knowledge base, การ **augment** คำถามของผู้ใช้ด้วยบริบทที่ดึงมาได้, และการ **generate** คำตอบผ่าน LLM โดยกระบวนการนี้ช่วยแก้ปัญหาสำคัญของ LLM ทั่วไปที่ไม่มีความรู้เฉพาะทาง (domain-specific knowledge)
เทคโนโลยีที่ใช้ในแต่ละส่วนมีความหลากหลาย ในฝั่ง **text search** หลักสูตรเริ่มต้นด้วย `minsearch` ซึ่งเป็น lightweight search engine ที่สร้างขึ้นโดย Alexey Grigorev เอง ก่อนยกระดับไปใช้ **Elasticsearch** ซึ่งรองรับการ index และ query แบบ full-text search ผ่าน Docker ในฝั่ง **vector search** หลักสูตรใช้ **Qdrant** เป็น vector database หลัก พร้อมกับแนวคิดเรื่อง **embeddings** และการ index ข้อมูลในรูปแบบ high-dimensional vector เพื่อการค้นหาเชิงความหมาย (semantic search) สำหรับ **LLM backend** หลักสูตรรองรับทั้ง **OpenAI API** และ open-source alternatives รวมถึงการรัน LLM แบบ local ผ่าน **Ollama** ซึ่งสามารถทำงานบน CPU ได้โดยไม่ต้องใช้ GPU

---

### โครงสร้างหลักสูตรและเนื้อหาแต่ละโมดูล

**Module 1** วางรากฐานเรื่อง LLM และ RAG ผ่านการสร้าง Q&A system จากเอกสาร FAQ ของ Zoomcamp courses ต่าง ๆ ผู้เรียนจะฝึกใช้ OpenAI API, minsearch และ Elasticsearch ในการ index และ query เอกสาร พร้อมกับการ build prompt อย่างเป็นระบบ
**Module 2** เจาะลึกเรื่อง **vector search** และ **embeddings** ผู้เรียนจะทำความเข้าใจหลักการแปลงข้อความให้เป็น vector representation และการใช้ Qdrant ในการ index และ retrieve ข้อมูลอย่างมีประสิทธิภาพ
**Module A (Agents — bonus module)** ครอบคลุมการเพิ่ม **agentic functionality** เข้าไปใน RAG pipeline โดยเฉพาะเรื่อง **function calling** ซึ่งทำให้ LLM สามารถเรียกใช้เครื่องมือภายนอกได้โดยอัตโนมัติ
**Module 3** ว่าด้วยการ **evaluation** ทั้งในรูปแบบ offline (เช่น การวัด retrieval quality ด้วย metrics อย่าง Precision และ Recall) และ online evaluation รวมถึงแนวคิด **LLM-as-a-Judge** ซึ่งใช้ LLM อีกตัวหนึ่งในการประเมินคุณภาพของผลลัพธ์
**Module 4** เน้นการ **monitoring** ระบบที่ deploy ไปแล้ว ครอบคลุมการเก็บ user feedback และการแสดงผลผ่าน dashboard เพื่อติดตาม performance ของระบบในระยะยาว
**Module 5** นำเสนอ **best practices** ในระดับสูง เช่น **hybrid search** (การผสมผสาน keyword search กับ vector search) และ **document reranking** เพื่อปรับปรุงคุณภาพของ retrieval
**Module 6** เป็น end-to-end project ตัวอย่าง ซึ่งนำทุกองค์ประกอบมาประกอบกันเป็น fitness assistant application ที่ใช้งานได้จริง

---

### การติดตั้งและการเข้าถึงหลักสูตร

หลักสูตรนี้ไม่มีการติดตั้งในลักษณะ software package แต่ผู้เรียนจะ clone repository จาก GitHub แล้วทำงานผ่าน **Jupyter Notebook** เป็นหลัก สภาพแวดล้อมที่ต้องการในเบื้องต้นสามารถตั้งค่าได้ด้วยคำสั่ง pip เพียงครั้งเดียว ได้แก่ `tqdm`, `notebook`, `openai`, `elasticsearch`, `pandas`, `scikit-learn`, และ `ipywidgets` สำหรับโมดูลที่ใช้ Elasticsearch จำเป็นต้องมี **Docker** เพื่อรัน Elasticsearch container ซึ่งหลักสูตรได้จัดเตรียม Docker command สำเร็จรูปไว้ให้แล้ว ผู้ที่ไม่ต้องการใช้ OpenAI API สามารถแทนที่ด้วย Ollama ซึ่งเป็น open-source alternative ที่รองรับ OpenAI-compatible API interface
ผู้เรียนสามารถเข้าร่วมใน **cohort** ประจำปี (ปี 2025 เริ่มเดือนมิถุนายน) หรือเรียนแบบ self-paced ผ่านวิดีโอที่เผยแพร่บน YouTube ทั้งหมดโดยไม่มีค่าใช้จ่าย ชุมชนผู้เรียนดำเนินการผ่าน **Slack** ใน channel `#course-llm-zoomcamp`

---

### บริบทใน Ecosystem ที่เกี่ยวข้อง

LLM Zoomcamp วางตัวอยู่ในจุดตัดระหว่าง **MLOps**, **Information Retrieval**, และ **Generative AI Engineering** โดยไม่ใช่หลักสูตรที่เน้น theory ของ deep learning แต่เน้น **engineering practice** ในการนำ LLM ไปใช้งานจริงใน production environment
ในระบบนิเวศที่กว้างขึ้น หลักสูตรนี้ครอบคลุมเครื่องมือที่ถูกนำมาใช้ในวงการอุตสาหกรรมอย่างแพร่หลาย ได้แก่ Elasticsearch ซึ่งเป็นมาตรฐานของ enterprise search, Qdrant ในฐานะ vector database ที่กำลังเติบโตอย่างรวดเร็ว, `dlt` (data load tool) สำหรับ data ingestion pipeline, และ Arize AI สำหรับ LLM observability หลักสูตรนี้ยังเชื่อมโยงกับหลักสูตรอื่น ๆ ใน Zoomcamp series ของ DataTalks.Club เช่น Data Engineering Zoomcamp และ MLOps Zoomcamp ทำให้ผู้ที่ผ่านหลักสูตรเหล่านั้นมาแล้วสามารถต่อยอดได้อย่างมีทิศทาง ในแง่ของ **capstone project** ผู้เรียนจะต้องนำความรู้ทั้งหมดมาสร้างระบบ RAG ของตนเองและนำเสนอในชุมชน ซึ่งเป็นแนวทางการเรียนรู้แบบ **project-based learning** ที่สอดคล้องกับความต้องการของตลาดแรงงาน AI engineering ในปัจจุบัน