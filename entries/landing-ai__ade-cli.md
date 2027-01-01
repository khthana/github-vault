---
url: "https://github.com/landing-ai/ade-cli"
displayName: "agentic-doc"
category: "Document Processing"
tags:
  - "document-understanding"
  - "information-extraction"
summary: "Python library สำหรับเชื่อมต่อกับ Agentic Document Extraction (ADE)"
addedDate: "2026-05-02"
---

**agentic-doc** คือ Python library สำหรับเชื่อมต่อกับ **Agentic Document Extraction (ADE)** API ซึ่งเป็นบริการ AI สำหรับดึงข้อมูลที่มีโครงสร้างออกจากเอกสารที่มีรูปแบบซับซ้อนทางสายตา (visually complex documents) ครอบคลุมทั้ง ตาราง (tables), ภาพ (images), แผนภูมิ (charts), แบบฟอร์ม (forms) รวมถึง checkboxes ผลลัพธ์ที่ได้กลับมาในรูปแบบ hierarchical JSON พร้อมข้อมูลตำแหน่งที่แน่นอน (bounding box coordinates) ของแต่ละองค์ประกอบในเอกสาร
library นี้ได้รับการประกาศให้เป็น **legacy** อย่างเป็นทางการแล้ว โดยทาง LandingAI ได้ย้าย codebase หลักไปยัง `landingai-ade` ซึ่งเป็น library รุ่นใหม่ที่รองรับ API endpoint ล่าสุด อย่างไรก็ตาม `agentic-doc` ยังคงมี star บน GitHub สูงถึง 2.4k และมีผู้ fork กว่า 254 ราย สะท้อนให้เห็นว่าฐานผู้ใช้ยังคงกว้างขวาง
---
### ผู้พัฒนา
โปรเจกต์นี้พัฒนาโดย **LandingAI** บริษัท AI จากเมือง Palo Alto รัฐ California ซึ่งก่อตั้งโดย Andrew Ng ผู้เชี่ยวชาญด้าน AI ระดับโลก LandingAI มีจุดเน้นด้าน computer vision และ agentic AI โดยเฉพาะการนำเทคโนโลยี AI ไปประยุกต์ใช้ในภาคอุตสาหกรรม เช่น การเงิน การแพทย์ การประกันภัย และการผลิต โค้ดเผยแพร่ภายใต้ **Apache-2.0 license** และมีผู้ร่วมพัฒนา 16 ราย
---
### ปัญหาที่โปรเจกต์นี้แก้ไข
ระบบ OCR แบบดั้งเดิมถูกออกแบบมาเพื่อดึงข้อความล้วนๆ โดยไม่คำนึงถึงความสัมพันธ์เชิงโครงสร้างที่ถ่ายทอดผ่านองค์ประกอบภาพ ซึ่งมีความสำคัญอย่างยิ่งต่อการทำความเข้าใจเอกสาร ส่งผลให้ข้อมูลสำคัญอย่างตาราง แผนภาพ และ checkboxes สูญหายไปในกระบวนการประมวลผล การใช้ LLM ทั่วไปร่วมกับ OCR ก็ยังไม่เพียงพอ เนื่องจาก generic LLM มักประสบปัญหาในการดึงข้อมูลภาพทั้งหมดจากเอกสารได้อย่างแม่นยำ ครบถ้วน และสม่ำเสมอ [LandingAI](https://landing.ai/developers/going-beyond-ocrllm-introducing-agentic-document-extraction)[LandingAI](https://landing.ai/news/landingai-expands-agentic-document-intelligence-with-a-document-pre-trained-transformer)
ADE แก้ปัญหานี้โดยการ มองเอกสารในฐานะ structured visual representation ซึ่งทำให้สามารถดึงข้อความ ตาราง แผนภูมิ และฟิลด์แบบฟอร์มได้ขณะที่รักษา layout และความสัมพันธ์ระหว่างองค์ประกอบต่างๆ ไว้ [LandingAI](https://landing.ai/developers/going-beyond-ocrllm-introducing-agentic-document-extraction)
---
### สถาปัตยกรรมและเทคโนโลยี
**โมเดลหลัก: Document Pre-trained Transformer (DPT-2)**
DPT-2 ผสมผสานระหว่าง structured deep learning models กับ agentic workflows เพื่อให้ได้ความแม่นยำสูงและผลลัพธ์ที่น่าเชื่อถือจากเอกสารที่ประกอบด้วยข้อความและข้อมูลในรูปแบบต่างๆ ทั้งตารางที่ไม่มีเส้นกริด ใบแจ้งหนี้ที่สแกนในมุมเอียง ลายเซ็นที่ฝังอยู่ในแบบฟอร์ม และ checkmarks [LandingAI](https://landing.ai/news/landingai-expands-agentic-document-intelligence-with-a-document-pre-trained-transformer)
**แนวคิด Visual Grounding**
จุดเด่นทางสถาปัตยกรรมที่สำคัญที่สุดคือ **visual grounding** ซึ่งหมายถึงการที่ทุกค่าที่ดึงออกมาจะมีข้อมูลอ้างอิงกลับไปยังตำแหน่งที่ชัดเจนในเอกสารต้นฉบับในรูปแบบ **bounding box coordinates** พร้อม page index ข้อมูลที่ได้จึงเป็น grounded data นั่นคือค่าต่างๆ จะมาพร้อมกับ page index และ bounding box ทำให้ได้ workflow ที่ตรวจสอบได้และ auditable [LandingAI](https://landing.ai/developers/bringing-vision-into-reasoning-with-mcp-building-real-agentic-ai)
**การทำงานของ library**
สถาปัตยกรรมของ `agentic-doc` ในฐานะ client library วางอยู่บนชั้น API โดยมีองค์ประกอบหลักดังนี้ ประการแรกคือ **auto-splitting** ซึ่งทำการแบ่ง PDF ขนาดใหญ่ออกเป็นส่วนย่อยโดยอัตโนมัติก่อนส่งไปยัง REST API ประการที่สองคือ **thread pool** สำหรับประมวลผลแบบขนาน (parallel processing) ทั้งในระดับไฟล์และระดับหน้า และประการที่สามคือ **exponential backoff with jitter** สำหรับจัดการข้อผิดพลาดจาก API เช่น HTTP 408, 429, 502, 503 และ 504
ภาษาโปรแกรมที่ใช้คือ **Python 100%** โดยรองรับเวอร์ชัน 3.9 ถึง 3.12 และใช้ **Poetry** เป็น dependency manager
---
### ฟีเจอร์หลัก
**Long-document Support** เป็นหนึ่งในฟีเจอร์ที่โดดเด่นที่สุด เนื่องจาก REST API endpoint มีข้อจำกัดด้านจำนวนหน้าต่อ request library จึงทำการ split PDF อัตโนมัติ ประมวลผลแบบขนานด้วย thread pool และนำผลลัพธ์กลับมาเชื่อมต่อกัน (stitch) เป็น result เดียว ทีมพัฒนาระบุว่าสามารถประมวลผล PDF ที่มีความยาวกว่า **1,000 หน้า** ได้สำเร็จ
**Structured Output** ผลลัพธ์จะถูกส่งกลับมาในสองรูปแบบพร้อมกัน ได้แก่ **hierarchical JSON** ที่ประกอบด้วย chunks ซึ่งแต่ละ chunk มีข้อมูล grounding (bounding box) และ **Markdown** ที่พร้อมสำหรับการนำไปใช้ต่อในระบบ downstream เช่น RAG
**Field Extraction ด้วย Pydantic Schema** ผู้ใช้สามารถกำหนด Pydantic model เพื่อระบุโครงสร้างข้อมูลที่ต้องการดึงออกมา พร้อม description ของแต่ละ field ระบบจะใช้ **LLM reasoning** ในการตีความและดึงค่าที่ตรงกับ schema รวมถึงรายงาน **confidence score** ของแต่ละ field กลับมาด้วย
**Connectors** library รองรับการเชื่อมต่อกับแหล่งข้อมูลหลากหลายผ่านระบบ connector ได้แก่ **Google Drive** (ผ่าน OAuth 2.0), **Amazon S3** (รองรับ IAM roles), **Local Directory** (รองรับ recursive search และ pattern filtering) และ **URL** ที่มี header authentication
**Visual Debugging** มีฟังก์ชัน `viz_parsed_document` สำหรับสร้างภาพ annotated ที่แสดง bounding box รอบแต่ละ chunk พร้อม label ประเภทเนื้อหา (ChunkType เช่น TITLE, TEXT, TABLE) และสีที่แตกต่างกันในแต่ละประเภท ช่วยให้ตรวจสอบความถูกต้องของการ extraction ได้สะดวก
---
### การติดตั้งและการใช้งานเบื้องต้น
การติดตั้งทำได้ด้วยคำสั่งเดียว:
bash
`pip install agentic-doc`
จากนั้นตั้งค่า **API key** จาก LandingAI ผ่าน environment variable:
bash
`export VISION_AGENT_API_KEY=<your-api-key>`
การใช้งานพื้นฐานเพียงเรียกฟังก์ชัน `parse()` ซึ่งรับ path ของไฟล์ URL หรือ raw bytes และคืนค่าเป็น list ของ result object ที่มี `.markdown` และ `.chunks` พร้อมใช้งาน
**Configuration** สามารถปรับแต่งผ่าน environment variables หรือไฟล์ `.env` โดย parameter สำคัญได้แก่ `BATCH_SIZE` (จำนวนไฟล์ที่ประมวลผลพร้อมกัน ค่าเริ่มต้น 4), `MAX_WORKERS` (จำนวน threads ต่อไฟล์ ค่าเริ่มต้น 5) และ `MAX_RETRIES` (ค่าเริ่มต้น 100)
---
### บริบทในระบบนิเวศ (Ecosystem)
**ความสัมพันธ์กับ VisionAgent และ landingai-ade**
`agentic-doc` เป็นรุ่น legacy ที่สืบทอดมาจาก `vision-agent` ซึ่งปัจจุบัน deprecated ไปแล้วเช่นกัน ลำดับวิวัฒนาการจึงเป็น `vision-agent` → `agentic-doc` → `landingai-ade` (รุ่นปัจจุบัน) ซึ่งรองรับ DPT-2 model และ API endpoint รุ่นใหม่
**บทบาทในระบบ RAG**
ผู้ใช้งานในระดับองค์กรได้นำ ADE ไปสร้าง Agentic RAG answer engine จากเนื้อหาเฉพาะทางด้านการแพทย์ เพื่อให้การสนับสนุนทันทีที่ผ่านการตรวจสอบแก่บุคลากรทางการแพทย์ ความสามารถในการดึงข้อมูลพร้อม bounding box ทำให้ผลลัพธ์ของ RAG มีแหล่งอ้างอิงที่ตรวจสอบได้ (traceable) ซึ่งสำคัญมากในการใช้งานด้านที่มีกฎระเบียบเข้มงวด [LandingAI](https://landing.ai/)
**การผสานกับ MCP**
Model Context Protocol (MCP) ทำหน้าที่เป็นสะพานเชื่อมให้ AI agent สามารถค้นพบและเรียกใช้ ADE ได้ในฐานะ external tool ผลที่ได้คือ workflow การประมวลผลเอกสารที่ตรวจสอบได้และ auditable ช่วยให้ reasoning model สามารถ reason บนข้อมูลจริงที่อยู่ในหน้าเอกสารได้อย่างเชื่อถือได้ [LandingAI](https://landing.ai/developers/bringing-vision-into-reasoning-with-mcp-building-real-agentic-ai)
**หลักสูตร DeepLearning.AI**
DeepLearning.AI ได้นำ ADE มาเป็นแกนกลางของหลักสูตร "Document AI: From OCR to Agentic Doc Extraction" ซึ่งครอบคลุมการสร้าง agentic document processing pipelines สำหรับแปลง PDF เป็น structured Markdown และ JSON รวมถึงการ deploy serverless RAG applications บน AWS ซึ่งสะท้อนให้เห็นว่า ADE ได้รับการยอมรับในแวดวงวิชาการและการศึกษาด้าน AI [DeepLearning.AI](https://www.deeplearning.ai/short-courses/document-ai-from-ocr-to-agentic-doc-extraction/)
โดยรวมแล้ว `agentic-doc` และระบบนิเวศ ADE ของ LandingAI วางตัวอยู่ในจุดตัดระหว่าง **document intelligence**, **vision-language models** และ **agentic AI workflows** โดยมีจุดแข็งสำคัญที่ visual grounding ซึ่งทำให้ข้อมูลที่ดึงออกมามีความน่าเชื่อถือและตรวจสอบย้อนกลับได้ในระดับที่ OCR+LLM แบบดั้งเดิมไม่สามารถทำได้
