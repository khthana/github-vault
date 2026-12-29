---
url: "https://github.com/langflow-ai/openrag"
displayName: "OpenRAG"
category: "RAG :: Frameworks & Tools"
tags:
  - "agentic-rag"
  - "document-chat"
  - "langflow"
  - "opensearch"
summary: "Agentic RAG"
addedDate: "2026-04-30"
---

**OpenRAG** เป็น open-source platform สำหรับสร้างระบบ Retrieval-Augmented Generation (RAG) แบบ agentic ที่รวมเครื่องมือหลายชิ้นเข้าไว้ใน single package เดียว จุดประสงค์หลักคือให้ผู้ใช้สามารถอัปโหลดเอกสาร ประมวลผล และสนทนากับข้อมูลในเอกสารเหล่านั้นผ่าน chat interface ที่ขับเคลื่อนด้วย large language model (LLM) และ semantic search โดยไม่ต้องประกอบ stack ของตนเองจากศูนย์
โปรเจกต์นี้พัฒนาโดย **Langflow AI** ซึ่งเป็นทีมเดียวกับที่อยู่เบื้องหลัง Langflow framework สำหรับสร้าง AI agent และ workflow OpenRAG เปิดเผย source code ภายใต้ **Apache 2.0 License** และเผยแพร่บน GitHub ภายใต้ organization ชื่อ `langflow-ai` ณ ปัจจุบัน (เมษายน 2569) repository มียอด star มากกว่า **3,700** และ fork มากกว่า **338** รายการ สะท้อนถึงความสนใจจากชุมชนนักพัฒนาในวงกว้าง

---

### ผู้พัฒนาและบริบทเชิง Ecosystem

**Langflow AI** ก่อตั้งบนฐานของชุมชน open-source ที่ขยายตัวรวดเร็วในกลุ่ม AI application development OpenRAG ถือเป็นผลงานที่ต่อยอดจาก Langflow โดยตรง โดยทำหน้าที่เป็น **opinionated distribution** หรือแพ็กเกจที่มีการตั้งค่าล่วงหน้าให้เหมาะสมกับการทำ RAG โดยเฉพาะ แทนที่ผู้ใช้จะต้องเลือก component ด้วยตนเอง โปรเจกต์ยังได้รับการสนับสนุนจาก **IBM** ซึ่งเปิดให้บริการ IBM Elite Support สำหรับ OpenRAG โดยตรง ซึ่งบ่งชี้ว่ามีการมุ่งเป้าไปที่การใช้งานระดับองค์กรด้วย

---

### สถาปัตยกรรมและเทคโนโลยีที่ใช้

OpenRAG ออกแบบบน **container-based architecture** ที่มีน้ำหนักเบา โดยรวมโปรเจกต์ open-source ที่ผ่านการพิสูจน์แล้วสามรายการเข้าด้วยกัน ได้แก่
**Langflow** ทำหน้าที่เป็น orchestration engine หลักของระบบ มีความสามารถในการสร้างและ deploy AI agent รวมถึง MCP server รองรับ LLM ชั้นนำจากผู้ให้บริการหลายราย เช่น OpenAI, Anthropic, และ open-source model ต่างๆ ภายใน OpenRAG จะมี Langflow instance แยกต่างหากที่รันในรูปแบบ container และสามารถเข้าถึงได้จาก embedded visual editor
**OpenSearch** ทำหน้าที่เป็น **vector database และ search engine** หลักของระบบ เป็น Apache 2.0 licensed fork ของ Elasticsearch ที่มีความสามารถด้าน hybrid search รวม keyword search และ vector similarity search เข้าด้วยกัน OpenRAG ใช้ OpenSearch เป็นที่จัดเก็บทั้งเนื้อหาเอกสารและ embedding vector เพื่อรองรับการค้นหาเชิงความหมาย (semantic search) ในระดับ production
**Docling** คือ library สำหรับ document parsing ที่พัฒนาโดย IBM Research รองรับไฟล์หลากหลายรูปแบบ รวมถึง PDF แบบซับซ้อน และสามารถแบ่งเนื้อหาออกเป็น chunk สำหรับการ index โดยอัตโนมัติ ภายใน OpenRAG จะมี **Docling Serve** ซึ่งเป็น local document processing service ที่ทำงานเป็น container แยกต่างหากและถูกจัดการโดย OpenRAG backend
**OpenRAG backend** คือ central orchestration service ที่เขียนด้วย **FastAPI** (Python) ทำหน้าที่ประสานงานระหว่าง component ทั้งหมด รวมถึงจัดการ external connector สำหรับเชื่อมต่อกับบริการจัดเก็บข้อมูลบน cloud เช่น Google Drive หรือ OneDrive ผ่าน OAuth
ส่วน **frontend** พัฒนาด้วย **Next.js** ทำหน้าที่เป็น user interface หลักสำหรับการ upload เอกสาร สนทนากับ AI agent และปรับแต่งการตั้งค่า ภาษาที่ใช้ใน codebase มีทั้ง Python (61.8%) และ TypeScript (34.9%) สะท้อนถึงการแยกส่วนอย่างชัดเจนระหว่าง backend และ frontend layer

---

### ฟีเจอร์หลัก

OpenRAG เน้นความพร้อมใช้งานทันทีโดยไม่ต้องปรับแต่งมาก (**pre-packaged & ready to run**) ผู้ใช้เพียงติดตั้งและรันก็สามารถเริ่ม ingest เอกสารและสนทนากับข้อมูลได้เลย
**Agentic RAG workflows** เป็นจุดเด่นสำคัญที่ OpenRAG แตกต่างจาก RAG pipeline ทั่วไป ระบบรองรับการ orchestrate แบบ multi-agent ที่มีความสามารถ re-ranking และ intelligent nudge ซึ่งหมายความว่า agent สามารถตัดสินใจว่าจะค้นหาข้อมูลเพิ่มเติมหรือปรับวิธีการตอบคำถามได้แบบ dynamic
**Drag-and-drop workflow builder** ผ่าน Langflow visual editor ช่วยให้นักพัฒนาสามารถแก้ไข flow ที่ built-in มาได้ หรือสร้าง flow ใหม่จากศูนย์โดยไม่ต้องเขียน code ทุกขั้นตอน ทุกส่วนของ stack สามารถสลับเปลี่ยนได้ตั้งแต่ LLM provider ไปจนถึง custom component ที่เขียนเอง
ระบบรองรับ **Model Context Protocol (MCP)** ซึ่งเป็น standard ใหม่สำหรับเชื่อม AI assistant กับ external tool ผู้ใช้สามารถ install `openrag-mcp` แล้วเชื่อม OpenRAG knowledge base เข้ากับ AI assistant อย่าง Claude Desktop หรือ Cursor IDE ได้โดยตรง

---

### การติดตั้ง

OpenRAG ออกแบบให้ติดตั้งได้ง่ายผ่าน **uv** ซึ่งเป็น Python package manager รุ่นใหม่จาก Astral วิธีที่เร็วที่สุดคือผ่าน `uvx` ซึ่งจะ install OpenRAG และ dependency ทั้งหมดรวมถึง Docker หรือ Podman โดยอัตโนมัติหากยังไม่มีในระบบ
bash
`uvx --python 3.13 openrag`
เมื่อรันคำสั่งนี้ ระบบจะเปิด **OpenRAG terminal session (TUI)** ที่นำผู้ใช้ผ่านขั้นตอนการตั้งค่า เช่น กำหนด password สำหรับ OpenSearch และ Langflow จากนั้นจะ pull และรัน container image ที่จำเป็นทั้งหมด configuration จะถูกบันทึกลงในไฟล์ `.env` ที่ `~/.openrag/tui` และนิยาม container จะถูกจัดเก็บใน `docker-compose` file ในตำแหน่งเดียวกัน
สำหรับผู้ที่ต้องการ deploy แบบ production มีตัวเลือกเพิ่มเติมคือการ deploy ผ่าน **Docker Compose** โดยตรง หรือผ่าน **Kubernetes** โดยใช้ Helm chart ที่อยู่ใน repository ซึ่งเหมาะกับการติดตั้งในระดับองค์กรที่ต้องการควบคุม infrastructure เองทั้งหมด

---

### SDK และการบูรณาการโปรแกรม

OpenRAG มี official SDK ทั้งในรูปแบบ **Python** (`openrag-sdk`) และ **TypeScript/JavaScript** (`openrag-sdk` บน npm) เพื่อให้นักพัฒนาสามารถ integrate ความสามารถ RAG เข้ากับ application ของตนได้โดยตรงโดยไม่ต้องผ่าน web UI รูปแบบการใช้งานเป็น async client ที่เชื่อมต่อกับ OpenRAG backend และเรียก endpoint สำหรับ chat และ search
python
`async with OpenRAGClient() as client:<br>    response = await client.chat.create(message="What is RAG?")`

---

### บริบทใน Ecosystem ของ RAG และ AI Application Development

OpenRAG เกิดขึ้นในบริบทที่ชุมชน AI กำลังเคลื่อนตัวจากการสร้าง RAG prototype แบบง่ายไปสู่ **agentic RAG** ที่ซับซ้อนกว่า ซึ่งต้องการ orchestration layer ที่แข็งแกร่ง โปรเจกต์นี้แข่งขันอยู่ใน space เดียวกับโซลูชัน RAG แบบ packaged อื่นๆ เช่น AnythingLLM หรือ Dify แต่ OpenRAG มีจุดแข็งที่การ expose Langflow visual editor แบบ fully เพื่อให้ผู้ใช้สามารถ customize flow ได้ในระดับลึก รวมถึงการเลือกใช้ OpenSearch แทน vector database เฉพาะทาง ซึ่งทำให้ได้ทั้ง keyword search, semantic search, และ hybrid search ในเครื่องมือเดียวกัน
การที่ IBM เข้ามาสนับสนุน enterprise support บ่งชี้ว่า OpenRAG มีแนวโน้มจะถูกนำไปใช้ใน enterprise knowledge management system โดยเฉพาะในองค์กรที่ต้องการ self-hosted RAG solution ที่ไม่ส่งข้อมูลไปยัง cloud service ของบุคคลที่สาม ซึ่งตอบโจทย์ด้านความปลอดภัยและ data privacy ได้ในระดับหนึ่ง