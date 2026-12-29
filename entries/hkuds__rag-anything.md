---
url: "https://github.com/HKUDS/RAG-Anything"
displayName: "RAG-Anything"
category: "RAG :: Frameworks & Tools"
tags:
  - "multimodal"
  - "document-understanding"
  - "knowledge-graphs"
summary: "All-in-One Multimodal RAG Framework"
addedDate: "2026-05-07"
---

**RAG-Anything** คือ framework สำหรับ **Retrieval-Augmented Generation (RAG)** แบบ all-in-one ที่ออกแบบมาเพื่อแก้ไขข้อจำกัดพื้นฐานของระบบ RAG ทั่วไปที่รองรับได้เพียงข้อมูลประเภทข้อความ (text) เท่านั้น เอกสารในโลกความเป็นจริง โดยเฉพาะเอกสารวิชาการ รายงานทางการเงิน และเอกสารทางเทคนิค มักประกอบด้วยเนื้อหาหลากหลายรูปแบบทั้ง ข้อความ รูปภาพ ตาราง และสมการคณิตศาสตร์ RAG-Anything จึงถูกสร้างขึ้นเพื่อให้ระบบ RAG สามารถประมวลผลและสืบค้นข้อมูลจาก **multimodal content** ทั้งหมดเหล่านี้ผ่าน interface เดียว โดยไม่จำเป็นต้องพึ่งพาเครื่องมือเฉพาะทางหลายตัวแยกกัน โปรเจกต์นี้มี technical report ตีพิมพ์บน arXiv (arXiv:2510.12323) และได้รับความสนใจอย่างมากในชุมชน โดยสะสม star บน GitHub ได้มากกว่า 15,000 ดาว ณ ช่วงต้นปี 2026
### ผู้พัฒนาและที่มา
RAG-Anything พัฒนาโดยทีมวิจัยจาก **HKUDS (Hong Kong University Data Science Lab)** ซึ่งเป็นกลุ่มวิจัยจากมหาวิทยาลัยฮ่องกง ผู้เขียนหลักของ technical report ได้แก่ Zirui Guo, Xubin Ren, Lingrui Xu, Jiahao Zhang และ Chao Huang กลุ่มวิจัยเดียวกันนี้ยังเป็นผู้สร้าง **LightRAG** ซึ่งเป็น base framework ที่ RAG-Anything ถูกสร้างขึ้นมาต่อยอด นอกจากนี้ HKUDS ยังมี repository อื่นในระบบนิเวศเดียวกัน เช่น **VideoRAG** สำหรับ long-context video และ **MiniRAG** สำหรับการใช้งานแบบเบา
### สถาปัตยกรรมและ Pipeline หลัก
RAG-Anything ออกแบบโครงสร้างเป็น **multi-stage multimodal pipeline** ที่แบ่งออกเป็น 5 ขั้นตอนหลักที่เชื่อมต่อกันอย่างต่อเนื่อง
**ขั้นที่ 1: Document Parsing Stage** คือจุดเริ่มต้นของ pipeline ซึ่งระบบรองรับ parser หลายตัว โดย parser หลักคือ **MinerU** จาก OpenDataLab ซึ่งเชี่ยวชาญด้านการแยกโครงสร้างเอกสาร PDF และการรักษา layout ที่ซับซ้อน นอกจาก MinerU แล้ว ยังรองรับ **Docling** ซึ่งเหมาะสำหรับ Office documents และ **PaddleOCR** สำหรับงานที่เน้น OCR เป็นหลัก โดยระบบจะทำ **Adaptive Content Decomposition** เพื่อแยกแยะองค์ประกอบต่าง ๆ ออกเป็นประเภทแล้วส่งต่อไปยัง pipeline ที่เหมาะสม
**ขั้นที่ 2: Multi-Modal Content Understanding** ระบบใช้ **Concurrent Multi-Pipeline Architecture** ที่ประมวลผล text และ multimodal content ผ่าน pipeline แยกกันแบบขนาน (concurrent) เพื่อเพิ่ม throughput พร้อมกับรักษา **Document Hierarchy** ซึ่งหมายถึงความสัมพันธ์ระหว่างองค์ประกอบในเอกสาร เช่น caption กับรูปภาพ หรือ footnote กับตาราง
**ขั้นที่ 3: Multimodal Analysis Engine** คือหัวใจของระบบ ซึ่งประกอบด้วย processor เฉพาะทางสำหรับแต่ละ modality ได้แก่ **Visual Content Analyzer** ที่ใช้ Vision Language Model (VLM) วิเคราะห์รูปภาพและสร้าง descriptive caption, **Structured Data Interpreter** สำหรับตีความข้อมูลในตารางและค้นหา pattern ทางสถิติ, **Mathematical Expression Parser** สำหรับแปลง LaTeX formula ให้อยู่ในรูปแบบที่ระบบจัดการได้ และ **Extensible Modality Handler** ที่เปิดให้นักพัฒนาเพิ่ม processor แบบ custom ผ่าน plugin architecture
**ขั้นที่ 4: Multimodal Knowledge Graph Index** เป็นขั้นตอนที่ RAG-Anything สืบทอดจาก LightRAG โดยตรง ระบบจะแปลง multimodal entity ทั้งหมดให้กลายเป็น node ใน **knowledge graph** พร้อมสร้าง **cross-modal relationship** เชื่อมโยงระหว่าง entity ข้ามรูปแบบ เช่น เชื่อมรูปภาพกับข้อความที่อธิบายในย่อหน้าเดียวกัน การให้คะแนนความสัมพันธ์แบบ **Weighted Relationship Scoring** ช่วยให้ retrieval มีความแม่นยำมากขึ้นเมื่อเปรียบเทียบกับ vector search แบบดั้งเดิม
**ขั้นที่ 5: Modality-Aware Retrieval** ใช้การรวมกัน (fusion) ระหว่าง **vector similarity search** และ **graph traversal** ในแบบ hybrid เพื่อให้ได้ผลลัพธ์ที่ครอบคลุมทั้งความใกล้เคียงเชิง semantic และความสัมพันธ์เชิงโครงสร้าง
### ฟีเจอร์หลักและความสามารถ
ฟีเจอร์ที่โดดเด่นที่สุดของ RAG-Anything คือ **VLM-Enhanced Query** ซึ่งเปิดตัวในช่วงกลางปี 2025 เมื่อ query ที่เข้ามามีความเกี่ยวข้องกับรูปภาพในเอกสาร ระบบจะโหลดไฟล์ภาพจริง encode เป็น base64 แล้วส่งทั้ง text context และรูปภาพเข้า VLM พร้อมกัน ทำให้โมเดลสามารถ "มองเห็น" รูปภาพได้โดยตรง ไม่ใช่แค่อ่าน caption ที่สร้างไว้ล่วงหน้า
ระบบรองรับ query mode ทั้งหมด 3 แบบ ได้แก่ **Pure Text Query** สำหรับค้นหาข้อมูลจาก knowledge base โดยตรงผ่าน LightRAG, **VLM Enhanced Query** ที่วิเคราะห์รูปภาพใน context ที่ retrieve มาได้ด้วย VLM, และ **Multimodal Query** ผ่านฟังก์ชัน `aquery_with_multimodal` ที่รับ multimodal content เป็น input เพิ่มเติมพร้อม query เช่น ส่ง LaTeX formula หรือ markdown table เข้ามาพร้อมคำถาม แต่ละ mode รองรับ LightRAG query mode ย่อยอีก 4 แบบ คือ `hybrid`, `local`, `global` และ `naive`
**Direct Content List Insertion** คือฟีเจอร์สำหรับกรณีที่ผู้ใช้มีผลลัพธ์จาก parser ภายนอกอยู่แล้ว ฟังก์ชัน `insert_content_list` รับ list ของ dictionary ที่แต่ละ item ระบุ `type` เป็น `text`, `image`, `table`, `equation` หรือ custom type พร้อมข้อมูลประกอบ เพื่อให้ bypass ขั้นตอน document parsing ได้โดยตรง ซึ่งเป็นประโยชน์อย่างมากในงานที่มีการใช้ parser หลายตัวหรือต้องการ reuse ผลลัพธ์ที่ cache ไว้
**Context Configuration Module** ช่วยให้สามารถฝังข้อมูล context ที่เกี่ยวข้องเข้ากระบวนการประมวลผล multimodal content เพื่อเพิ่มคุณภาพของ entity extraction และ relationship mapping
### รูปแบบไฟล์และ dependency
RAG-Anything รองรับ format เอกสารหลากหลาย ได้แก่ PDF, Office documents (DOC, DOCX, PPT, PPTX, XLS, XLSX), ไฟล์รูปภาพ (JPG, PNG, BMP, TIFF, GIF, WebP) และไฟล์ข้อความ (TXT, MD) โดย Office document ต้องการ **LibreOffice** ติดตั้งในระบบก่อน เนื่องจากใช้เป็นตัวกลางในการแปลงรูปแบบ ส่วน image format ขยายเพิ่มเติมและ text file รองรับผ่าน optional extras ของ Python package
### การติดตั้งและการใช้งาน
วิธีการติดตั้งที่แนะนำคือผ่าน PyPI โดยตรง
bash
`pip install raganything`
สำหรับผู้ที่ต้องการ feature ครบทุกประเภทสามารถใช้
bash
`pip install 'raganything[all]'`
การติดตั้งจาก source ใช้ **uv** เป็น package manager ที่แนะนำ ซึ่งจัดการ virtual environment และ dependency resolution ได้รวดเร็วกว่า pip มาตรฐาน
bash
`git clone https://github.com/HKUDS/RAG-Anything.git<br>cd RAG-Anything<br>uv sync`
หลังติดตั้งแล้ว จำเป็นต้องตรวจสอบว่า **MinerU** ถูกติดตั้งและ configure ถูกต้อง โดยเฉพาะ model ที่จะถูก download อัตโนมัติในการใช้งานครั้งแรก การใช้งานพื้นฐานต้องกำหนด `llm_model_func` สำหรับ language model, `vision_model_func` สำหรับ VLM (เช่น GPT-4o), และ `embedding_func` สำหรับ embedding model จากนั้นจึงสร้าง instance ของ `RAGAnything` พร้อม `RAGAnythingConfig` ที่กำหนด `working_dir` และ parser settings ก่อนจะเรียก `process_document_complete` เพื่อเริ่ม pipeline
### บริบทในระบบนิเวศ (Ecosystem)
RAG-Anything ตั้งอยู่ในจุดตัดระหว่างสองกระแสหลักของวงการ AI ปัจจุบัน คือ **RAG systems** และ **multimodal AI** โปรเจกต์นี้สร้างขึ้นบน LightRAG ซึ่งมีจุดเด่นด้าน knowledge graph-based retrieval ซึ่งแตกต่างจาก RAG แบบดั้งเดิมที่ใช้เพียง vector database อย่างเดียว การที่ RAG-Anything ขยาย LightRAG ให้รองรับ multimodal content ทำให้สามารถนำความสามารถด้าน graph traversal มาใช้กับ entity ที่เป็นรูปภาพหรือตารางได้เช่นเดียวกับข้อความ
ในแง่การแข่งขัน RAG-Anything อยู่ใน category เดียวกับเครื่องมืออย่าง LlamaIndex หรือ Haystack แต่มีจุดเน้นที่ชัดเจนกว่าในด้าน multimodal document processing โดยเฉพาะเอกสารวิชาการที่มี equation และ figure ผสมอยู่ ซึ่งเป็น use case ที่ framework เอนกประสงค์ทั่วไปยังจัดการได้ไม่ดีนัก
ความสัมพันธ์กับ ecosystem กว้างขึ้นยังรวมถึง MinerU ซึ่งทำหน้าที่เป็น document parser ชั้นนำ และโมเดลตระกูล GPT-4o ที่ทำหน้าที่ทั้ง language model และ vision model ในตัวอย่างโค้ดทางการ อย่างไรก็ดี สถาปัตยกรรมของ RAG-Anything ออกแบบให้ **model-agnostic** ผู้ใช้จึงสามารถแทนที่ด้วย model อื่นจากผู้ให้บริการรายใดก็ได้ที่รองรับ OpenAI-compatible API
