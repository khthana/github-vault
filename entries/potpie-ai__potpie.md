---
url: "https://github.com/potpie-ai/potpie"
displayName: "Potpie.Ai"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "spec-driven-development"
  - "code-intelligence"
summary: "Agent for spec driven development"
addedDate: "2026-04-29"
---

# Potpie — แพลตฟอร์ม Open-Source สำหรับสร้าง AI Agent เฉพาะทางบน Codebase
## ภาพรวมของโปรเจกต์
**Potpie** เป็นแพลตฟอร์ม open-source ที่ออกแบบมาเพื่อให้ผู้พัฒนาซอฟต์แวร์สามารถสร้าง **AI agent** ที่เข้าใจ codebase ของตนได้อย่างลึกซึ้ง แนวคิดหลักของ Potpie คือแนวทางที่เรียกว่า **"Prompt-To-Agent"** กล่าวคือ ผู้ใช้สามารถกำหนด prompt เพียงหนึ่งประโยค แล้วระบบจะสร้าง agent ที่ทำงานเฉพาะทางให้โดยอัตโนมัติ ไม่ว่าจะเป็นการวิเคราะห์โค้ด การเขียน test การ debug หรือการวางแผนออกแบบ feature ใหม่
สิ่งที่ทำให้ Potpie แตกต่างจากเครื่องมือ AI-assisted coding ทั่วไป คือการสร้าง **knowledge graph** ของ codebase ทั้งหมดก่อนที่ agent จะเริ่มทำงาน ทำให้ agent ไม่ได้อ่านโค้ดเป็นไฟล์แยกส่วน แต่เข้าใจ **ความสัมพันธ์ระหว่าง component** ต่าง ๆ ทั้ง function call chain, dependency graph และ architectural pattern ซึ่งนำไปสู่คำตอบและผลลัพธ์ที่มีบริบทครบถ้วนกว่าการใช้ LLM อ่านไฟล์ตรง ๆ
โปรเจกต์นี้เผยแพร่ภายใต้ **Apache 2.0 License** และมีความนิยมในระดับหนึ่งบน GitHub โดยมียอด star ประมาณ 5,200 และ fork ประมาณ 530 (ณ เดือนเมษายน 2026)
## ผู้พัฒนาและชุมชน
Potpie พัฒนาโดยทีม **Potpie AI** ซึ่งเป็น startup ที่มุ่งเน้นด้าน developer tooling ร่วมกับ contributor จากชุมชน open-source กว่า 38 คน ทีมพัฒนามี presence บนหลายช่องทาง ได้แก่ Discord community, VS Code Marketplace สำหรับ extension, และ Slack integration สำหรับการใช้งานภายในทีม นอกจาก self-hosted version ที่เป็น open-source แล้ว Potpie ยังมีบริการ **hosted version** บน [app.potpie.ai](http://app.potpie.ai/) ซึ่งเป็น SaaS ที่ผู้ใช้สามารถเข้าถึง agent ผ่าน web interface ได้โดยไม่ต้อง deploy เอง
## สถาปัตยกรรมและเทคโนโลยีที่ใช้
### ภาษาและ Framework หลัก
Potpie เขียนด้วย **Python** เป็นหลัก (ประมาณ 98.8% ของ codebase) โดยใช้ **FastAPI** เป็น web framework สำหรับ backend API server ระบบจัดการ package ด้วย **uv** ซึ่งเป็น Python package installer รุ่นใหม่ที่มีความเร็วสูง และกำหนด dependency ผ่าน `pyproject.toml`
### ระบบฐานข้อมูลและ Infrastructure
สถาปัตยกรรมของ Potpie อาศัยระบบฐานข้อมูลหลายตัวทำงานร่วมกัน โดยแต่ละตัวรับผิดชอบหน้าที่ที่แตกต่างกัน **PostgreSQL** ทำหน้าที่เป็น relational database หลักสำหรับจัดเก็บข้อมูลผู้ใช้ conversation history และ metadata ของโปรเจกต์ โดยใช้ **Alembic** เป็นเครื่องมือ migration สำหรับจัดการ schema versioning ส่วน **Neo4j** ซึ่งเป็น graph database ทำหน้าที่จัดเก็บ knowledge graph ของ codebase ทำให้สามารถ query ความสัมพันธ์ระหว่าง node ต่าง ๆ ในโค้ดได้อย่างมีประสิทธิภาพ และ **Redis** ทำหน้าที่เป็นทั้ง cache layer และ message broker สำหรับ task queue
### Task Queue และ Background Processing
ระบบใช้ **Celery** เป็น distributed task queue โดยมี Redis เป็น broker การ parse repository และสร้าง knowledge graph เป็นงานที่ใช้เวลานาน จึงถูกส่งไปประมวลผลใน background ผ่าน Celery worker ทำให้ API server ไม่ถูก block ระหว่างที่ระบบกำลังวิเคราะห์ codebase กระบวนการทั้งหมดจัดการผ่าน **supervisord** เพื่อควบคุม process lifecycle ของ FastAPI server และ Celery worker พร้อมกัน
### LLM Integration
Potpie ใช้ **LiteLLM** เป็น abstraction layer สำหรับเชื่อมต่อกับ LLM provider ต่าง ๆ ทำให้ผู้ใช้สามารถเลือกใช้ model จาก provider ใดก็ได้ ไม่ว่าจะเป็น OpenAI, Anthropic, หรือแม้แต่ **Ollama** สำหรับ local inference ระบบแบ่ง model configuration ออกเป็นสองส่วน ได้แก่ **INFERENCE_MODEL** สำหรับการสร้าง knowledge graph และ **CHAT_MODEL** สำหรับ agent reasoning ซึ่งทั้งสองสามารถกำหนดเป็น model คนละตัวได้ตามความเหมาะสมของงาน
### Containerization และ Deployment
ระบบ deploy ผ่าน **Docker** และ **Docker Compose** โดยมี `compose.yaml` สำหรับจัดการ service ทั้งหมด (PostgreSQL, Neo4j, Redis) และ `dockerfile` สำหรับ build application container ผู้ใช้สามารถ start service ทั้งหมดได้ด้วย script เดียว (`scripts/start.sh`) ซึ่งจะจัดการ Docker services, database migration, FastAPI server และ Celery worker ให้โดยอัตโนมัติ
### Observability
Potpie รองรับ **Pydantic Logfire** สำหรับการ trace LLM call และ agent operation ซึ่งเป็น optional feature ที่ช่วยให้ผู้ใช้สามารถ monitor ประสิทธิภาพของ LLM call, ดูรายละเอียดของ agent reasoning chain และ debug ปัญหาที่เกิดขึ้นในระหว่างการทำงานของ agent ได้
## Knowledge Graph — หัวใจสำคัญของระบบ
กลไกที่ทำให้ Potpie มีความสามารถเหนือกว่าการส่งโค้ดตรง ๆ ไปให้ LLM อ่านคือ **knowledge graph** เมื่อผู้ใช้ส่ง repository เข้าสู่ระบบผ่าน parse API ระบบจะวิเคราะห์ codebase ทั้งหมดและสร้าง graph ที่ประกอบด้วย **node** แทน code entity ต่าง ๆ (เช่น function, class, module, file) และ **edge** แทนความสัมพันธ์ระหว่าง entity เหล่านั้น (เช่น function call, import, inheritance)
Knowledge graph นี้ถูกจัดเก็บใน Neo4j ทำให้ agent สามารถ query ได้ว่า function หนึ่งถูกเรียกจากที่ใดบ้าง, class หนึ่งมี dependency กี่ตัว หรือการเปลี่ยนแปลงโค้ดในจุดหนึ่งจะส่งผลกระทบไปถึง component ใดบ้าง (**blast radius analysis**) นอกจากนี้ระบบยังรองรับ **vector similarity search** ผ่าน knowledge graph ทำให้ agent สามารถค้นหา code entity ที่เกี่ยวข้องกับคำถามของผู้ใช้ได้แม้จะไม่ได้ระบุชื่อ function หรือ class ตรง ๆ
## ฟีเจอร์หลักและ Prebuilt Agent
### Agent สำเร็จรูปที่ Potpie จัดเตรียมไว้
Potpie มาพร้อมกับ agent สำเร็จรูป 7 ตัวที่ครอบคลุมงาน software engineering ทั่วไป **Debugging Agent** วิเคราะห์ stacktrace และให้ขั้นตอน debug ที่เฉพาะเจาะจงกับ codebase ของผู้ใช้ **Codebase Q&A Agent** ตอบคำถามเกี่ยวกับ codebase โดยอธิบาย function, feature และ architecture ให้เข้าใจ **Code Changes Agent** วิเคราะห์การเปลี่ยนแปลงโค้ด ระบุ API ที่ได้รับผลกระทบ และแนะนำการปรับปรุงก่อน merge **Integration Test Agent** สร้าง test plan และ test code สำหรับ integration test เพื่อตรวจสอบว่า component ต่าง ๆ ทำงานร่วมกันได้อย่างถูกต้อง **Unit Test Agent** สร้าง unit test สำหรับ function แต่ละตัวโดยอัตโนมัติ **LLD Agent** (Low Level Design Agent) สร้างแผนออกแบบระดับ low level สำหรับ feature ใหม่จาก functional requirement ที่ผู้ใช้กำหนด และ **Code Generation Agent** สร้างโค้ดสำหรับ feature ใหม่ refactor โค้ดเดิม และแนะนำ optimization
### Custom Agent
นอกจาก agent สำเร็จรูปแล้ว ผู้ใช้สามารถสร้าง **custom agent** ของตนเองผ่าน API ได้อย่างง่ายดาย โดยส่ง prompt ที่อธิบายว่า agent ควรทำอะไร ระบบจะสร้าง agent configuration ที่ประกอบด้วย **system instructions** (คำสั่งระบุเป้าหมายและ expected output), **agent information** (metadata เกี่ยวกับบทบาท), **tasks** (ขั้นตอนย่อยที่ agent ต้องทำ) และ **tools** (function สำหรับ query knowledge graph) ให้โดยอัตโนมัติ ความสามารถนี้ทำให้ผู้ใช้สามารถออกแบบ agent ที่จัดการ repeatable task ที่เฉพาะเจาะจงกับ workflow ของทีมตนเองได้
### Tooling System
Agent ทุกตัวใน Potpie มีชุดเครื่องมือ (**tools**) สำหรับโต้ตอบกับ knowledge graph ได้แก่ `get_code_from_probable_node_name` สำหรับค้นหาโค้ดจากชื่อที่คาดว่าตรง, `ask_knowledge_graph_queries` สำหรับทำ vector similarity search, `get_nodes_from_tags` สำหรับค้นหา node จาก tag, `change_detection` สำหรับตรวจจับการเปลี่ยนแปลงระหว่าง branch และ `get_code_file_structure` สำหรับดูโครงสร้างไฟล์ของ codebase เครื่องมือเหล่านี้ทำให้ agent สามารถ navigate codebase ได้อย่างเป็นระบบ แทนที่จะอ่านไฟล์ทีละไฟล์
## การติดตั้งและเริ่มต้นใช้งาน
### ความต้องการของระบบ
การติดตั้ง Potpie ต้องการ **Docker** (สำหรับ infrastructure services), **Git**, **Python 3.11+** และ **uv** (Python package installer) ส่วน frontend UI ต้องการ **pnpm** สำหรับ build
### ขั้นตอนการติดตั้ง
ผู้ใช้เริ่มจากการ clone repository และสร้างไฟล์ `.env` จาก template ที่ให้มา โดยต้องกำหนดค่า connection string ของ PostgreSQL, Neo4j, Redis และ API key ของ LLM provider ที่ต้องการใช้ จากนั้นติดตั้ง dependency ด้วยคำสั่ง `uv sync` และ start service ทั้งหมดด้วย `./scripts/start.sh` ซึ่งจะจัดการ Docker containers, database migration, FastAPI server และ Celery worker ให้ทั้งหมด
### ขั้นตอนการใช้งาน
เมื่อ service ทั้งหมดพร้อมแล้ว ผู้ใช้เริ่มต้นด้วยการส่ง repository ให้ระบบ parse ผ่าน REST API (`POST /api/v1/parse`) ซึ่งจะ return `project_id` กลับมา จากนั้นติดตาม parsing status จนกว่าจะเสร็จสมบูรณ์ เมื่อ knowledge graph สร้างเสร็จแล้ว ผู้ใช้สามารถเลือก agent ที่ต้องการ สร้าง conversation และเริ่มส่งข้อความโต้ตอบกับ agent ได้ทันที ทุกขั้นตอนสามารถทำผ่าน REST API หรือผ่าน Potpie UI ที่เป็น frontend web interface ก็ได้
### การ Authentication กับ GitHub
Potpie รองรับการเข้าถึง GitHub repository ได้สามรูปแบบ ได้แก่ **GitHub App** (แนะนำสำหรับ production) ที่ให้สิทธิ์ผ่าน App ID และ private key, **Personal Access Token (PAT) Pool** ที่รองรับ token หลายตัวเพื่อ load balancing (rate limit 5,000 requests/hour ต่อ token) และ **unauthenticated access** สำหรับ public repository เท่านั้น (rate limit เพียง 60 requests/hour) นอกจากนี้ยังรองรับ **self-hosted Git server** อย่าง GitLab และ GitBucket ผ่านการกำหนด `CODE_PROVIDER` และ `CODE_PROVIDER_BASE_URL`
## Integration และช่องทางการใช้งาน
Potpie ออกแบบมาให้ใช้งานได้หลากหลายช่องทาง นอกจาก REST API และ web UI แล้ว ยังมี **VS Code Extension** ที่ให้ผู้ใช้เข้าถึง agent ได้โดยตรงจาก editor, **Slack Integration** ที่ให้ทีมพัฒนาสามารถถามคำถามเกี่ยวกับ codebase ได้จาก Slack thread และ **API key access** สำหรับ integrate เข้ากับ **CI/CD pipeline** หรือ automated workflow อื่น ๆ ความยืดหยุ่นนี้ทำให้ Potpie สามารถเข้าไปอยู่ในทุกจุดของ development lifecycle ได้
## บริบทในระบบนิเวศที่เกี่ยวข้อง
Potpie อยู่ในจุดตัดของหลาย ecosystem ที่กำลังเติบโตอย่างรวดเร็ว
ในมิติของ **AI-assisted software development** Potpie แตกต่างจากเครื่องมืออย่าง GitHub Copilot หรือ Cursor ตรงที่ไม่ได้เน้น inline code completion แต่มุ่งเน้นการสร้าง agent ที่เข้าใจ codebase ในภาพรวมและทำงานระดับ task ที่ซับซ้อนกว่า เช่น การวิเคราะห์ blast radius ของ code change หรือการสร้าง integration test ที่ครอบคลุม dependency chain
ในมิติของ **knowledge graph** Potpie ใช้แนวคิดที่คล้ายกับ code intelligence platform อย่าง Sourcegraph แต่ต่อยอดด้วยการนำ graph มาเป็น context ให้ LLM-based agent ทำงานได้ แทนที่จะเป็นเพียงเครื่องมือ code navigation สำหรับมนุษย์
ในมิติของ **AI agent framework** Potpie มีความคล้ายคลึงกับ framework อย่าง CrewAI หรือ AutoGen ในแง่ที่ว่าเป็นระบบสร้างและจัดการ agent แต่ Potpie มีความเฉพาะทาง (domain-specific) ตรงที่ถูกออกแบบมาสำหรับงาน software engineering โดยเฉพาะ มีเครื่องมือที่เจาะจงกับ codebase analysis และมี knowledge graph เป็นแกนกลางของระบบ
ในมิติของ **RAG (Retrieval-Augmented Generation)** Potpie ใช้หลักการ RAG ในการให้ agent ดึงข้อมูลจาก knowledge graph มาเป็น context สำหรับ LLM แต่แทนที่จะใช้ vector store แบบ document chunk ทั่วไป Potpie ใช้ graph-based retrieval ที่สามารถ traverse ความสัมพันธ์ระหว่าง code entity ได้ ซึ่งให้ context ที่มีคุณภาพสูงกว่าสำหรับงาน code understanding
## สรุป
Potpie เป็นแพลตฟอร์มที่นำแนวคิด knowledge graph มาผสมผสานกับ LLM-based agent เพื่อสร้างเครื่องมือที่เข้าใจ codebase อย่างแท้จริง จุดแข็งอยู่ที่การแยก knowledge representation (graph) ออกจาก reasoning (LLM) ทำให้ระบบมีความยืดหยุ่นทั้งในแง่ของ model ที่ใช้และ task ที่ agent ทำได้ การที่โปรเจกต์เปิดเป็น open-source ภายใต้ Apache 2.0 พร้อมรองรับ self-hosting ทำให้เหมาะสำหรับทีมพัฒนาที่ต้องการ AI agent ที่ทำงานบน codebase ส่วนตัวโดยไม่ต้องส่งโค้ดออกไปยัง third-party service
