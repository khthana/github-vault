---
url: "https://github.com/langgenius/dify"
displayName: "Dify *"
category: "AI-Agent :: Frameworks & Platforms"
tags:
  - "low-code"
  - "workflows"
  - "self-hosted"
summary: "LLM, RAG"
addedDate: "2026-05-09"
---

### **ภาพรวมของโปรเจกต์**
**Dify** คือ open-source platform สำหรับพัฒนาแอปพลิเคชันที่ขับเคลื่อนด้วย LLM (Large Language Model) โดยมีเป้าหมายหลักคือการย่นระยะเวลาระหว่าง prototype ไปจนถึงการ deploy จริงในระดับ production ชื่อโปรเจกต์มาจากคำว่า "Do It For You" ซึ่งสะท้อนปรัชญาของแพลตฟอร์มที่ต้องการลดภาระด้าน infrastructure และ boilerplate ออกจากมือนักพัฒนา ให้ทีมสามารถมุ่งความสนใจไปที่ตรรกะทางธุรกิจและการออกแบบ workflow ของ AI แทน
ในแง่ของขนาด community Dify ได้รับความนิยมอย่างสูงในระดับ top-tier ของ open-source AI tooling โดยมี star สะสมกว่า 130,000 บน GitHub และมี contributor มากกว่า 1,143 รายจากทั่วโลก พร้อมกับ fork จำนวนกว่า 20,200 ครั้ง นับเป็นหนึ่งในโปรเจกต์ LLM application platform ที่ได้รับความสนใจสูงที่สุดในโลก
---
### **ผู้พัฒนาและที่มา**
Dify พัฒนาโดยบริษัท **LangGenius** ซึ่งเป็น startup ที่มุ่งเน้นด้าน LLM developer tooling โดยเฉพาะ โปรเจกต์เปิดเผย source code ภายใต้ **Dify Open Source License** ซึ่งอิงฐานจาก Apache 2.0 พร้อมข้อกำหนดเพิ่มเติม (additional conditions) อันหมายความว่าการนำไปใช้เชิงพาณิชย์บางรูปแบบอาจต้องขอ license เพิ่มเติมจาก LangGenius โดยตรง สำหรับตลาด enterprise บริษัทเปิดให้ติดต่อเพื่อเจรจา license โดยตรง และยังมี offering บน **AWS Marketplace** ในรูปแบบ AMI สำหรับ startup และธุรกิจขนาดเล็กที่ต้องการ deploy บน AWS VPC ของตนเอง เวอร์ชันล่าสุดของโปรเจกต์คือ **v1.13.0** (เผยแพร่เมื่อเดือนกุมภาพันธ์ 2026) ซึ่งเพิ่มฟีเจอร์ Human-in-the-Loop และการปรับปรุงระบบ Workflow Execution
---
### **สถาปัตยกรรมและเทคโนโลยีที่ใช้**
### **โครงสร้าง Codebase**
Dify แบ่งโครงสร้าง repository ออกเป็นสองชั้นหลักคือ `api/` และ `web/` ซึ่งสอดคล้องกับแนวทาง **decoupled architecture** ระหว่าง backend และ frontend อย่างชัดเจน
**ฝั่ง Backend** (`api/`) พัฒนาด้วย **Python** คิดเป็นสัดส่วนประมาณ 42.9% ของ codebase ทั้งหมด โดยใช้ **Flask** เป็น web framework หลัก ระบบ backend รับผิดชอบการจัดการ LLM integrations, RAG pipeline, agent orchestration, รวมถึงการจัดเก็บข้อมูลและ API endpoints ทั้งหมด
**ฝั่ง Frontend** (`web/`) พัฒนาด้วย **TypeScript** และ **Next.js** คิดเป็น 50.7% ของ codebase ครอบคลุมทั้ง visual workflow editor, Prompt IDE, และ dashboard สำหรับ monitoring
### **Infrastructure Layer**
Dify ใช้ชุดเทคโนโลยีต่อไปนี้เป็น foundation ของระบบ
**PostgreSQL** ทำหน้าที่เป็น primary relational database สำหรับเก็บข้อมูล application, user, workspace, และ conversation history รองรับ Grafana dashboard ที่ใช้ PostgreSQL เป็น data source สำหรับ metrics monitoring
**Redis** ใช้สำหรับ caching และ task queue เพื่อรองรับ asynchronous task processing
**Weaviate / Qdrant / Milvus** หรือ vector store อื่น ๆ ที่รองรับ เป็น backend สำหรับ RAG pipeline ซึ่งต้องการการจัดเก็บ embedding vector สำหรับ semantic search
**Celery** เป็น task queue สำหรับประมวลผล background task เช่น document indexing และ workflow execution
ทุก component ถูก orchestrate ผ่าน **Docker Compose** เป็น default deployment method ซึ่งทำให้การ spin up ระบบทั้งหมดสามารถทำได้ด้วยคำสั่งเดียว สำหรับ production scale มีการรองรับ **Kubernetes** ผ่าน Helm Charts ที่ community contribute ไว้ รวมถึง Terraform templates สำหรับ deploy บน Azure, Google Cloud, และ AWS CDK สำหรับ deploy บน EKS/ECS
---
### **ฟีเจอร์หลัก**
### **Agentic Workflow**
หัวใจหลักของ Dify คือ **visual workflow editor** ที่ช่วยให้ผู้ใช้สามารถสร้าง AI workflow แบบ directed graph บน canvas โดยแต่ละ node อาจเป็น LLM call, tool call, conditional logic, code execution, หรือ RAG retrieval ก็ได้ ระบบรองรับการทดสอบ workflow ก่อน deploy และตั้งแต่ v1.13.0 เป็นต้นมามีการเพิ่มกลไก **Human-in-the-Loop** ซึ่งช่วยให้ผู้ใช้มนุษย์สามารถ intervene ในกระบวนการทำงานของ agent ได้ที่จุดใดก็ได้ที่กำหนดไว้
### **Comprehensive Model Support**
Dify รองรับ LLM จาก provider หลายสิบรายทั้ง proprietary และ open-source ครอบคลุมตั้งแต่กลุ่ม OpenAI (GPT-4o, o-series), Anthropic (Claude series), Google (Gemini series), Meta (Llama 3), Mistral, รวมถึง model ใด ๆ ที่มี **OpenAI-compatible API endpoint** ซึ่งหมายความว่า model ที่ host ด้วย vLLM, Ollama, หรือ LM Studio สามารถ integrate เข้ากับ Dify ได้ทันที จุดนี้สร้างความยืดหยุ่นอย่างมากให้กับองค์กรที่ต้องการ run model แบบ on-premise
### **Prompt IDE**
**Prompt IDE** เป็น interface เฉพาะสำหรับออกแบบและทดสอบ prompt โดยรองรับการเปรียบเทียบผลลัพธ์จาก model หลายตัวพร้อมกัน (model comparison) และ integrate ฟีเจอร์เสริมเช่น text-to-speech เข้าไปได้โดยตรง ช่วยให้วิศวกรและ prompt engineer สามารถ iterate ได้รวดเร็วโดยไม่ต้องเขียน code
### **RAG Pipeline**
ระบบ **RAG (Retrieval-Augmented Generation) Pipeline** ของ Dify รองรับการ ingest เอกสารในรูปแบบที่หลากหลาย ได้แก่ PDF, PPTX, DOCX, TXT และรูปแบบอื่น ๆ กระบวนการ ingestion ครอบคลุมตั้งแต่ text extraction, chunking, embedding generation, ไปจนถึงการ index ลงใน vector store พร้อมทั้งมี retrieval strategy ให้เลือกหลายแบบเพื่อปรับสมดุลระหว่าง precision และ recall
### **Agent Capabilities**
Dify รองรับการสร้าง **AI Agent** สองรูปแบบหลักคือ **Function Calling** (สำหรับ model ที่รองรับ native tool use) และ **ReAct** (Reasoning + Acting สำหรับ model ที่ไม่รองรับ Function Calling) โดยมี built-in tool ให้ใช้งานมากกว่า 50 รายการ เช่น Google Search, DALL·E, Stable Diffusion, WolframAlpha รวมถึงการ integrate กับบริการภายนอกผ่าน **MCP (Model Context Protocol)** ซึ่งเป็น open standard ที่กำลังได้รับความนิยมในระบบนิเวศ agentic AI
### **LLMOps และ Observability**
Dify มีระบบ **LLMOps** ที่ครอบคลุมทั้ง logging, performance monitoring, และ annotation โดยผู้ดูแลระบบสามารถ review conversation history, ทำ annotation เพื่อ fine-tune prompt ในอนาคต, และ export ข้อมูลสำหรับการวิเคราะห์เพิ่มเติม ระบบรองรับการ integrate กับ **Grafana** ผ่าน PostgreSQL เพื่อสร้าง dashboard ที่แสดง metrics ในระดับ app, tenant, และ message
### **Backend-as-a-Service**
ฟีเจอร์ทุกอย่างใน Dify เปิดเผย **REST API** ที่สอดคล้องกัน ทำให้ developer สามารถ embed ความสามารถของ Dify เข้าไปในระบบที่มีอยู่แล้วได้โดยตรงโดยไม่จำเป็นต้องใช้ UI ของ Dify เลย รูปแบบนี้ทำให้ Dify ทำหน้าที่เป็น **AI middleware layer** สำหรับ enterprise application ได้อย่างมีประสิทธิภาพ
---
### **การติดตั้งและ Deployment**
ความต้องการขั้นต่ำของระบบคือ CPU ไม่น้อยกว่า 2 Core และ RAM ไม่น้อยกว่า 4 GiB การติดตั้งที่รวดเร็วที่สุดทำผ่าน **Docker Compose** ด้วยขั้นตอนดังต่อไปนี้
bash
`cd dify/docker<br>cp .env.example .env<br>docker compose up -d`
หลังจาก container ทั้งหมด start แล้ว ระบบจะพร้อมใช้งานที่ `http://localhost/install` สำหรับการ initialize ครั้งแรก การปรับแต่งระบบทำผ่านไฟล์ `.env` ซึ่งมี parameter ครอบคลุมตั้งแต่ database connection, vector store endpoint, model provider API keys, ไปจนถึงพฤติกรรมของ suggested questions ซึ่งสามารถกำหนด prompt template, max tokens, และ temperature ได้อย่างอิสระ
สำหรับ production environment ที่ต้องการ **high availability** มี Helm Charts จาก community หลายชุด (LeoQuote, BorisPolonsky, magicsong) รองรับการ deploy บน **Kubernetes** รวมถึง Terraform modules สำหรับ Azure Global และ Google Cloud และ AWS CDK สำหรับ deploy บน EKS (Kubernetes-based) และ ECS (container-based) นอกจากนี้ยังรองรับ **Alibaba Cloud Computing Nest** สำหรับ deploy แบบ one-click
สำหรับผู้ที่ไม่ต้องการ self-host มีบริการ **Dify Cloud** ที่ host โดย LangGenius โดยตรง ซึ่งมี sandbox plan ให้ใช้งานฟรีพร้อม GPT-4 call จำนวน 200 ครั้ง
---
### **บริบทในระบบนิเวศ (Ecosystem)**
Dify อยู่ในกลุ่ม **LLM application platform** ที่แข่งขันกับเครื่องมืออย่าง **Flowise**, **LangFlow**, และ **n8n** (ในส่วน AI node) แต่จุดที่ Dify แยกตัวออกมาชัดเจนคือการผสมผสานระหว่าง visual no-code/low-code interface กับ full-featured API backend ในแพลตฟอร์มเดียว ทำให้ both นักพัฒนาที่ต้องการ programmatic control และผู้ใช้ที่ไม่มีพื้นฐานโปรแกรมมิ่งสามารถใช้งานได้ในระดับที่แตกต่างกัน
ความโดดเด่นอีกประการคือการรองรับ **MCP (Model Context Protocol)** ซึ่งเป็น open standard ที่ Anthropic เริ่มนำเสนอและได้รับการยอมรับอย่างรวดเร็วใน agentic AI ecosystem ทำให้ Dify สามารถ integrate กับ tool ภายนอกจำนวนมากผ่าน MCP server ได้ทันทีโดยไม่ต้องเขียน custom integration สิ่งนี้ทำให้ Dify กลายเป็นส่วนสำคัญของระบบนิเวศที่กำลังก่อตัวรอบ agentic workflow
ในแง่ของ **LLMOps** Dify เปรียบได้กับ platform ที่รวม orchestration layer (เทียบเท่า LangChain/LlamaIndex), workflow automation (เทียบเท่า n8n), และ observability dashboard เข้าไว้ด้วยกันในที่เดียว ซึ่งลดความซับซ้อนในการดูแลรักษา stack ที่ผู้พัฒนาต้องประกอบเองจากหลาย library แยกกัน
Dify ยังอยู่ภายใต้การติดตามของ **Linux Foundation** ซึ่งบ่งชี้ถึงความจริงจังของโปรเจกต์ในแง่ governance และ sustainability ในระยะยาว สถิติจาก LFX Insights แสดงตัวชี้วัดด้านสุขภาพของโปรเจกต์ (Health Score) และจำนวน active contributor ซึ่งยืนยันว่า Dify มีชุมชนนักพัฒนาที่ active อย่างต่อเนื่อง โดยมี commit activity ที่สม่ำเสมอและ release cycle ที่ถี่ (158 releases นับถึงต้นปี 2026)
