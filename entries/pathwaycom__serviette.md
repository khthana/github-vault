---
url: "https://github.com/pathwaycom/serviette"
displayName: "Pathway AI Pipelines"
category: "RAG :: Frameworks & Tools"
tags:
  - "data-pipelines"
  - "real-time-data"
  - "enterprise-search"
  - "templates"
summary: "ข้อมูลที่ใช้ในการตอบคำถามนั้นถูก synchronize กับแหล่งข้อมูลต้นทางแบบ real-time ตลอดเวลา"
addedDate: "2026-04-30"
---

**Pathway AI Pipelines** หรือที่รู้จักในชื่อ repository ว่า `llm-app` คือชุดของ **ready-to-run application templates** สำหรับสร้างระบบ RAG (Retrieval-Augmented Generation), AI pipelines, และ enterprise search ที่ทำงานบนฐานข้อมูลแบบ **live data** กล่าวคือข้อมูลที่ใช้ในการตอบคำถามนั้นถูก synchronize กับแหล่งข้อมูลต้นทางแบบ real-time ตลอดเวลา โปรเจกต์นี้ได้รับความนิยมอย่างมากในชุมชน open-source โดยมีดาวบน GitHub มากกว่า **59,700 ดาว** และถูก fork ไปแล้วกว่า **1,400 ครั้ง**
### ผู้พัฒนาและบริษัทเจ้าของ
โปรเจกต์นี้พัฒนาและดูแลรักษาโดย **Pathway** บริษัทด้าน AI infrastructure ที่มีสำนักงานใหญ่ตั้งอยู่ที่เมือง Palo Alto รัฐแคลิฟอร์เนีย สหรัฐอเมริกา Pathway เป็นผู้สร้าง **Pathway Live Data Framework** ซึ่งเป็น Python library ที่มี Rust engine ฝังอยู่ภายใน และเป็นรากฐานสำคัญที่ขับเคลื่อน llm-app ทั้งหมด ลูกค้าที่อยู่ในรายชื่อผู้ใช้งานของ Pathway ครอบคลุมองค์กรระดับโลก อาทิ DB Schenker, Intel, NATO, Formula 1 team, La Poste, Transdev และ CMA-CGM ซึ่งสะท้อนให้เห็นถึงความน่าเชื่อถือและความสามารถในระดับ enterprise
### สถาปัตยกรรมและเทคโนโลยีหลัก
สิ่งที่ทำให้ llm-app แตกต่างจากกรอบงาน RAG ทั่วไปคือแนวคิดด้าน **data synchronization** ระบบสามารถเชื่อมต่อกับแหล่งข้อมูลหลายประเภทพร้อมกันและรับรู้ถึงการเปลี่ยนแปลงทุกรูปแบบไม่ว่าจะเป็นการเพิ่ม ลบ หรืออัปเดตข้อมูล โดยไม่ต้องรอการ re-indexing แบบ manual แหล่งข้อมูลที่รองรับได้แก่ local file system, **Google Drive**, **SharePoint**, **Amazon S3**, **Apache Kafka**, **PostgreSQL**, และ real-time data APIs ต่าง ๆ
ในส่วนของ indexing engine โปรเจกต์นี้เลือกใช้ **usearch** ซึ่งเป็นไลบรารีที่มีประสิทธิภาพสูงสำหรับ vector search และใช้ **Tantivy** ซึ่งเป็น full-text search engine ที่เขียนด้วย Rust เป็นรากฐานของ hybrid full-text index ทั้งสองส่วนนี้ทำงานใน memory พร้อม cache โดยไม่ต้องพึ่งพาบริการภายนอก ซึ่งหมายความว่านักพัฒนาไม่จำเป็นต้องติดตั้งหรือบำรุงรักษาส่วนประกอบเพิ่มเติมอย่าง **Vector Database** (เช่น Pinecone, Weaviate, Qdrant), **Cache layer** (เช่น Redis), หรือ **API Framework** (เช่น FastAPI) แยกต่างหากเลย
แอปพลิเคชันทั้งหมดถูกออกแบบให้รันเป็น **Docker containers** และเปิด **HTTP API** ให้ frontend เชื่อมต่อ บางเทมเพลตยังมาพร้อมกับ UI ที่สร้างด้วย **Streamlit** เพื่อความสะดวกในการทดสอบและสาธิต ภาษาหลักที่ใช้ในการเขียนคือ **Python** (13.6%) ส่วนที่เหลือส่วนใหญ่เป็น **Jupyter Notebook** (85.6%) และ **Dockerfile** (0.8%)
### Application Templates ที่ให้มา
repository นี้ประกอบด้วยเทมเพลตแอปพลิเคชันหลายรูปแบบซึ่งแต่ละรูปแบบออกแบบมาเพื่อ use case ที่แตกต่างกัน
**Question-Answering RAG App** เป็นเทมเพลต RAG พื้นฐานแบบ end-to-end ที่ใช้ GPT model ในการตอบคำถามจากเอกสาร PDF, DOCX และเชื่อมต่อกับแหล่งข้อมูลแบบ live เช่น Google Drive หรือ SharePoint ส่วน **Live Document Indexing** เป็น pipeline สำหรับ indexing เอกสารแบบ real-time ที่ทำหน้าที่เป็น vector store service และสามารถผสานรวมกับ **LangChain** หรือ **LlamaIndex** ได้โดยตรง
**Multimodal RAG pipeline with GPT-4o** เป็นเทมเพลตที่ใช้ความสามารถ multimodal ของ GPT-4o ในขั้นตอน parsing เพื่อดึงข้อมูลจากเอกสารที่มีทั้งตาราง กราฟ และเนื้อหาที่ไม่มีโครงสร้าง เช่น financial reports **Unstructured-to-SQL pipeline** เป็นอีกแนวทางหนึ่งที่แปลงเอกสาร PDF แบบ unstructured ให้เป็น SQL แล้วโหลดเข้า PostgreSQL จากนั้นรับคำถามภาษาธรรมชาติและแปลงเป็น SQL query เพื่อค้นหาคำตอบ
**Adaptive RAG App** นำเสนอเทคนิคที่ Pathway พัฒนาขึ้นเองซึ่งสามารถลด **token cost** ในกระบวนการ RAG ได้สูงสุดถึง 4 เท่า โดยยังคงรักษาระดับความแม่นยำไว้ได้ และ **Private RAG App with Mistral and Ollama** เป็นเวอร์ชัน fully private ที่ทำงานในเครื่อง local ทั้งหมดโดยใช้ Mistral model ผ่าน Ollama เหมาะสำหรับองค์กรที่มีข้อจำกัดด้านความปลอดภัยและไม่ต้องการส่งข้อมูลออกไปยัง cloud ภายนอก นอกจากนี้ยังมี **Slides AI Search App** ที่รองรับการค้นหา multimodal บนไฟล์ PowerPoint และ PDF
### การติดตั้งและการ deploy
แต่ละเทมเพลตมาพร้อมกับไฟล์ README.md ของตัวเองที่ระบุขั้นตอนการรันอย่างละเอียด แนวทางการ deploy หลักคือผ่าน **Docker** โดยสามารถทดสอบบนเครื่อง local ก่อน แล้วจึง deploy ขึ้นบน cloud provider ต่าง ๆ ได้ทั้ง GCP, AWS, Azure, Render หรือแม้กระทั่งติดตั้งแบบ on-premises ภายในองค์กร เนื่องจากไม่มี infrastructure dependency ที่ต้องตั้งค่าแยกต่างหาก การเริ่มต้นใช้งานจึงมีความซับซ้อนน้อยกว่าสถาปัตยกรรม RAG แบบดั้งเดิมอย่างมีนัยสำคัญ
### บริบทใน Ecosystem ที่เกี่ยวข้อง
llm-app วางตำแหน่งตัวเองในฐานะ **alternative approach** ต่อสถาปัตยกรรม RAG แบบ component-based ที่ต้องประกอบชิ้นส่วนหลายอย่างเข้าด้วยกัน แทนที่จะใช้ ecosystem หลายชั้น โปรเจกต์นี้รวม data pipeline, vector index, full-text index, embedding, retrieval, และ LLM serving ไว้ใน unified stack เดียวผ่าน Pathway framework ในขณะเดียวกันก็รองรับการผสานรวมกับ **LangChain** และ **LlamaIndex** เพื่อให้นักพัฒนาที่ใช้ ecosystem เหล่านั้นอยู่แล้วสามารถใช้ llm-app เป็น retriever backend ได้
ในแง่ของ license โปรเจกต์นี้เผยแพร่ภายใต้ **MIT License** ซึ่งอนุญาตให้ใช้งาน ปรับแต่ง และนำไป deploy ในบริบทเชิงพาณิชย์ได้โดยไม่มีข้อจำกัดสำคัญ ทำให้เหมาะสมทั้งสำหรับการวิจัย การพัฒนา prototype และการนำไปใช้งานในระดับ production จริง
