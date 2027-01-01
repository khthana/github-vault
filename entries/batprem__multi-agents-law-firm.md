---
url: "https://github.com/batprem/multi-agents-law-firm"
displayName: "multi-agents-law-firm"
category: "RAG :: Frameworks & Tools"
tags:
  - "multi-agent"
  - "thai"
  - "legal"
  - "finance"
summary: "ไทย ระบบ RAG แบบ multi-agent สำหรับตอบคำถามทางกฎหมายทางการเงิน"
addedDate: "2026-05-03"
---

**multi-agents-law-firm** เป็นโปรเจกต์ open-source ที่พัฒนาโดย **batprem** (Prem Bathaworn) นักพัฒนาซอฟต์แวร์ชาวไทย โดยมีเป้าหมายหลักคือการสร้างระบบ **Retrieval-Augmented Generation (RAG)** ที่ใช้สถาปัตยกรรม **multi-agent** สำหรับตอบคำถามทางกฎหมายทางการเงิน โดยเฉพาะกฎเกณฑ์และแนวปฏิบัติของ **Securities and Futures Commission (SFC)** ซึ่งเป็นหน่วยงานกำกับดูแลตลาดหลักทรัพย์ของฮ่องกง แนวคิดหลักของโปรเจกต์นี้อ้างอิงจากงานวิจัย "Large Language Model based Multi-Agents: A Survey of Progress and Challenges" ซึ่งเสนอแนวทางการประสานงาน (orchestration) ระหว่าง LLM agents หลายตัวเพื่อทำงานที่ซับซ้อนให้สำเร็จ
โปรเจกต์นี้จัดเป็นงานในลักษณะ **research prototype** มากกว่าผลิตภัณฑ์เชิงพาณิชย์ โดยมีจุดประสงค์เพื่อสาธิตแนวทางการสร้างระบบ AI ที่สามารถค้นหาและสังเคราะห์ข้อมูลทางกฎหมายเฉพาะโดเมนได้อย่างมีโครงสร้าง ณ เวลาที่บันทึกข้อมูล repository มี 4 stars และ 2 forks
---
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
ระบบแบ่งออกเป็นสองส่วนหลักที่ทำงานร่วมกัน ได้แก่ **Data Ingestion Pipeline** และ **Multi-Agent Inference Pipeline** โดยมีฐานข้อมูลเวกเตอร์เป็นตัวเชื่อมกลาง
**OpenSearch** ถูกเลือกใช้เป็น **vector database** และ **full-text search engine** กลางของระบบ ข้อมูลแต่ละ chunk ที่จัดเก็บประกอบด้วย metadata ได้แก่ URL ของไฟล์ต้นฉบับ, ชื่อหัวข้อ, หมายเลขหน้า, ดัชนีของ chunk, เนื้อหาข้อความ และ embedding vector ซึ่งช่วยให้ระบบรองรับทั้ง **text-based search** และ **vector-based semantic search** ในคราวเดียว
ด้าน **Language Model** โปรเจกต์นี้ใช้ **Ollama** เป็นตัวรันโมเดลภาษาในเครื่อง (local inference) โดยเลือก **llama3:8b-instruct-q6_K** เป็น main language model และ **all-minilm** เป็น embedding model สำหรับแปลงข้อความเป็น vector นอกจากนี้ยังมี notebook อีกชุดหนึ่งที่ทดลองใช้ **Gemma 2** แทน แสดงให้เห็นว่าสถาปัตยกรรมนี้ออกแบบมาให้เปลี่ยน model ได้อย่างยืดหยุ่น
โปรเจกต์นี้มีความน่าสนใจพิเศษในแง่ที่ **นำเสนอ implementation สองภาษา** ได้แก่ Python และ Rust โดยทั้งสองใช้ multi-agent architecture แบบเดียวกัน Python version อยู่ใน Jupyter Notebook (61.1% ของ codebase) เหมาะสำหรับการ prototype และทดลอง ในขณะที่ Rust version (37.2%) มุ่งเน้น **performance** ด้วยการใช้ async/await และ strong type system ของ Rust ซึ่งเหมาะกับ production workload ที่มี throughput สูง
---
### กระบวนการ Data Ingestion
ขั้นตอนแรกของระบบคือการสะสมข้อมูลจากแหล่งต้นทาง โดย script ใน `01_data_ingestion.ipynb` จะทำงานสามขั้นตอนต่อเนื่องกัน
ขั้นแรก ระบบใช้ utility module ใน `utils/sfc_look_up.py` เพื่อ scrape URL ของไฟล์ PDF จากเว็บไซต์ SFC โดยเฉพาะหมวด Codes and Guidelines ซึ่งประกอบด้วยเอกสารเช่น Code on Real Estate Investment Trusts และ Code on Pooled Retirement Funds ขั้นที่สอง ระบบดาวน์โหลดและสกัดข้อความจาก PDF ด้วย **pdfplumber** ซึ่งเป็น library สำหรับ text extraction โดยระบบจะข้ามหน้าที่ว่างหรือมีเนื้อหาสั้นเกินไป ขั้นที่สาม ข้อความที่สกัดได้จะถูกแบ่งเป็น chunk แล้วแปลงเป็น embedding vector ด้วย all-minilm ก่อนอัปโหลดเข้า OpenSearch พร้อม metadata ที่เกี่ยวข้อง
---
### สถาปัตยกรรม Multi-Agent
หัวใจหลักของโปรเจกต์อยู่ที่การออกแบบ agent pipeline ซึ่งประกอบด้วย agent ห้าตัวที่ทำงานเรียงลำดับกัน
**Topic Selector Agent** รับคำถามจากผู้ใช้และทำการ mapping คำถามนั้นกับ topic ของเอกสารที่มีในระบบ หากไม่สามารถจับคู่ topic ได้ จะส่ง flow ไปยัง Apologize Agent ทันที **Text Query Builder Agent** รับ topic ที่เลือกได้แล้วสร้าง query สำหรับค้นหาใน OpenSearch โดยสกัด keyword จากคำถาม จากนั้นระบบจะค้นหาแบบ **hybrid search** คือทำทั้ง text search และ vector search พร้อมกัน **Source Summarizer Agent** ตรวจสอบผลลัพธ์ที่ได้จากการค้นหาทั้งสองแบบ และกรองเฉพาะข้อมูลที่มีประโยชน์ออกมาเป็น context หากไม่มี context ที่มีคุณภาพเพียงพอ จะส่ง flow ไปยัง Apologize Agent เช่นกัน **User Interactor Agent** รับ context ที่ผ่านการกรองแล้วไปสังเคราะห์เป็นคำตอบสำหรับผู้ใช้ และ **Apologize Agent** ทำหน้าที่สร้างการตอบสนองกรณีที่ระบบไม่สามารถตอบคำถามได้
การออกแบบนี้สะท้อนแนวคิด **graceful degradation** กล่าวคือระบบมีเส้นทางสำรองชัดเจนเมื่อข้อมูลไม่เพียงพอ แทนที่จะสร้างคำตอบที่ผิดพลาด (hallucination)
---
### ฟีเจอร์หลัก
ระบบรองรับ **streaming response** ผ่าน Python generator ซึ่งช่วยให้ผู้ใช้เห็นคำตอบทยอยออกมาแบบ real-time แทนที่จะรอผลลัพธ์ทั้งหมด นอกจากนี้คำตอบจะมาพร้อม **reference** ที่ระบุ URL ของเอกสารต้นฉบับและหมายเลขหน้าที่อ้างอิง ซึ่งสำคัญมากในบริบทของข้อมูลทางกฎหมายที่ต้องการความน่าเชื่อถือ ระบบยังออกแบบมาให้ **reject คำถามที่ไม่เกี่ยวข้อง** กับโดเมนที่มีข้อมูลอยู่อย่างชัดเจน ดังที่เห็นในตัวอย่างคำถามเรื่องการทอดไก่ที่ระบบปฏิเสธอย่างสุภาพ
---
### การติดตั้งและการใช้งาน
โปรเจกต์กำหนดให้มี **Python 3.11** สำหรับ Python version และ **Rust stable** สำหรับ Rust version ส่วน OpenSearch จะรันผ่าน **Docker Compose** ทำให้การติดตั้งสภาพแวดล้อมทำได้ง่ายผ่านคำสั่ง `docker compose -d up --env-file=.env` ค่า environment variable ที่จำเป็นได้แก่ `OPENSEARCH_USERNAME`, `OPENSEARCH_PASSWORD` และ `OPENSEARCH_URL` ส่วน Ollama ต้องติดตั้งแยกและ pull model สองตัวก่อนใช้งาน สำหรับ Rust version สามารถรันได้ด้วย `dotenv run -- cargo run -- --question "..."` โดยใช้ `dotenv` จัดการ environment variable
---
### บริบทในระบบนิเวศที่เกี่ยวข้อง
โปรเจกต์นี้อยู่ในกลุ่มของ **domain-specific RAG systems** ที่กำลังได้รับความนิยมสูงในวงการ AI ประยุกต์ โดยเฉพาะในงานที่ต้องการความแม่นยำสูงและอ้างอิงแหล่งข้อมูลได้ เช่น งานกฎหมาย การแพทย์ และการเงิน จุดที่แตกต่างจาก RAG ทั่วไปคือการใช้ **multi-agent orchestration** ซึ่งเพิ่ม layer ของ reasoning และ validation ก่อนสร้างคำตอบ แทนที่จะ retrieve แล้วตอบตรงๆ
ในแง่ของ **local-first AI** การที่โปรเจกต์นี้เลือกใช้ Ollama และ OpenSearch self-hosted ทั้งหมดสะท้อนแนวคิดเรื่อง **data privacy** และ **cost efficiency** ซึ่งเป็นข้อพิจารณาสำคัญในบริบทของข้อมูลทางกฎหมายที่มักเป็นความลับ
ส่วน **Rust implementation** ที่เพิ่มเข้ามาสะท้อนแนวโน้มในระบบนิเวศของ AI infrastructure ที่มีการนำ Rust มาใช้สำหรับส่วนที่ต้องการ performance สูง เช่น inference server, vector search engine และ data pipeline โดย Rust version ใช้ประโยชน์จาก **Tokio async runtime** เพื่อประมวลผล agent หลายตัวแบบ concurrent ซึ่งเป็นแนวทางที่ดีกว่า Python's GIL-limited concurrency
แนวทางการพัฒนาต่อที่ผู้พัฒนาเสนอไว้ได้แก่ การใช้ **PUB/SUB** หรือ **message queue** แทนการส่งค่าผ่าน function arguments เพื่อรองรับ horizontal scaling, การใช้โมเดลขนาดเล็กเช่น Phi สำหรับ agent ที่ไม่ต้องการ reasoning ซับซ้อน และการเพิ่ม **Vision-Language Model** เช่น LLaVA เพื่อรองรับการสกัดข้อมูลจากตารางหรือรูปภาพในเอกสาร PDF
