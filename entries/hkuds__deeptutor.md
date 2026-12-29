---
url: "https://github.com/HKUDS/DeepTutor"
displayName: "DeepTutor"
category: "Education"
tags:
  - "ai-tutor"
  - "ai-agents"
summary: "AI Tutor แบบ personalized ที่ถูกออกแบบมาเพื่อทำหน้าที่เป็น ผู้ช่วยการเรียนรู้อัจฉริยะ ครบวงจร"
addedDate: "2026-05-07"
---

**DeepTutor** คือระบบ AI Tutor แบบ personalized ที่ถูกออกแบบมาเพื่อทำหน้าที่เป็น **ผู้ช่วยการเรียนรู้อัจฉริยะ** ครบวงจร ครอบคลุมตั้งแต่การตอบคำถามจากเอกสารความรู้ขนาดใหญ่ การสร้างข้อสอบและแบบฝึกหัด การวิจัยเชิงลึก ไปจนถึงการสร้างไอเดียงานวิจัยใหม่ โปรเจกต์นี้ไม่ได้มุ่งเพียงการสร้าง chatbot ทั่วไป แต่วางตัวเองเป็น **All-in-One Knowledge System** ที่ผสานหลายโมดูลเข้าด้วยกันผ่านสถาปัตยกรรม multi-agent อย่างครบถ้วน ปัจจุบันมียอด star บน GitHub เกิน 10,000 และมี fork มากกว่า 1,400 ราย ซึ่งสะท้อนให้เห็นถึงความสนใจอย่างมากจากชุมชนนักพัฒนาและนักวิจัยทั่วโลก
### ผู้พัฒนาและบริบทเชิงสถาบัน
DeepTutor พัฒนาโดย **HKUDS (Data Intelligence Lab)** ซึ่งเป็นห้องปฏิบัติการวิจัยในสังกัด **The University of Hong Kong (HKU)** ห้องปฏิบัติการแห่งนี้มีผลงานที่เกี่ยวข้องใน open-source ecosystem หลายชิ้น ได้แก่ **LightRAG** ซึ่งเป็น Simple and Fast RAG framework, **RAG-Anything** สำหรับ Multimodal RAG, **DeepCode** สำหรับ AI code assistant และ **AI-Researcher** สำหรับ research automation โปรเจกต์ DeepTutor จึงถือเป็นส่วนหนึ่งของความพยายามระยะยาวในการสร้างระบบนิเวศ knowledge and learning ที่ขับเคลื่อนด้วย AI อย่างเต็มรูปแบบ โดยเปิดเผยซอร์สโค้ดภายใต้ **AGPL-3.0 License**
### สถาปัตยกรรมและเทคโนโลยีหลัก
สถาปัตยกรรมของ DeepTutor แบ่งออกเป็น 4 ชั้นหลัก ได้แก่ **User Interface Layer**, **Intelligent Agent Modules**, **Tool Integration Layer** และ **Knowledge & Memory Foundation**
ฝั่ง **backend** ใช้ **Python 3.10+** เป็น runtime หลัก ร่วมกับ **FastAPI** สำหรับ REST API และการสื่อสารแบบ real-time ผ่าน **WebSocket** ส่วน **frontend** สร้างด้วย **Next.js 16** และ **React 19** จัด styling ด้วย **TailwindCSS** การสื่อสารระหว่าง frontend และ backend ใช้ทั้ง HTTP และ WebSocket โดย WebSocket รองรับการแสดงผล reasoning process แบบ streaming แบบ real-time
ชั้น **Knowledge & Memory Foundation** ประกอบด้วยสามส่วนสำคัญ ได้แก่ **Knowledge Graph** สำหรับ entity-relation mapping เพื่อค้นหาความสัมพันธ์เชิงความหมาย, **Vector Store** สำหรับ embedding-based semantic search และ **Memory System** สำหรับ session state management และ citation tracking ซึ่งช่วยให้ระบบมีความต่อเนื่องทางบริบทระหว่างการสนทนา
ชั้น **Tool Integration** รองรับเครื่องมือหลายประเภทคือ **RAG hybrid retrieval** (ผสานระหว่าง dense และ sparse retrieval), **real-time web search** ผ่านผู้ให้บริการหลายราย (Perplexity, Tavily, Serper, Jina, Exa, Baidu), **academic paper search**, **Python code execution** และ **PDF parsing** โดยใช้ **MinerU** เป็น parser สำหรับเอกสาร
### โมดูลหลักของระบบ
### Smart Solver
**Smart Solver** เป็นหัวใจสำคัญของ DeepTutor ออกแบบตามหลักการ **Dual-Loop Architecture** ประกอบด้วย **Analysis Loop** และ **Solve Loop** โดย Analysis Loop ทำงานผ่าน InvestigateAgent ซึ่งสำรวจ knowledge base เพื่อรวบรวมข้อมูล จากนั้น NoteAgent บันทึกบริบทที่ค้นพบ ส่วน Solve Loop ต่อจากนั้นด้วย PlanAgent วางแผนกระบวนการแก้ปัญหา, ManagerAgent ประสานงาน, SolveAgent ดำเนินการแก้ไข, CheckAgent ตรวจสอบความถูกต้อง แล้วสรุปผลลัพธ์ในรูปแบบที่มีโครงสร้าง ผลลัพธ์ทั้งหมดถูกบันทึกแยกย่อยในไดเรกทอรี timestamped รวมถึง citation memory, solve chain log และ performance report
### Question Generator
โมดูลนี้รองรับสองโหมดหลัก คือ **Custom Mode** ซึ่งสร้างข้อสอบจาก knowledge base ตามข้อกำหนดของผู้ใช้ (หัวข้อ ระดับความยาก ประเภทคำถาม จำนวน) และ **Mimic Mode** ซึ่งรับ PDF ของข้อสอบจริงเป็น input แล้วสร้างข้อสอบใหม่ที่ลอกเลียน style, format และระดับความยากของต้นฉบับ การทำงานภายใน Custom Mode ใช้ **ReAct Engine** (think → act → observe) และมีการ validate ด้วย single-pass relevance analysis โดยตรวจสอบ `kb_coverage` และ `extension_points` เพื่อประเมินความเหมาะสม
### Guided Learning
โมดูลนี้สร้าง **personalized learning path** จากเนื้อหาที่บันทึกใน notebook ของผู้ใช้ ประกอบด้วย 4 agents คือ **LocateAgent** ที่ระบุ 3–5 knowledge points สำคัญแบบ progressive, **InteractiveAgent** ที่แปลง knowledge points เป็น interactive HTML pages, **ChatAgent** ที่ตอบคำถามเชิงบริบท และ **SummaryAgent** ที่สรุปผลการเรียนรู้เมื่อจบ session
### Deep Research (DR-in-KG)
โมดูลนี้เป็นจุดเด่นทางเทคนิคที่ซับซ้อนที่สุดในระบบ ใช้สถาปัตยกรรม **DR-in-KG (Deep Research in Knowledge Graph)** ซึ่งมีโครงสร้างสามเฟส ได้แก่ **Planning**, **Researching** และ **Reporting** ใจกลางของระบบคือ **Dynamic Topic Queue** ที่ควบคุมสถานะของ TopicBlock ตั้งแต่ `PENDING → RESEARCHING → COMPLETED/FAILED` รองรับการ**ค้นพบ subtopic ใหม่แบบ dynamic** ระหว่างกระบวนการ
ระบบรองรับ execution mode สองแบบ คือ **Series Mode** (ประมวลผลทีละ topic) และ **Parallel Mode** ที่ประมวลผลหลาย topic พร้อมกันผ่าน `asyncio.Semaphore` (จำกัด concurrent tasks สูงสุด 5 งาน) และ **AsyncCitationManagerWrapper** ที่ใช้ `asyncio.Lock()` เพื่อให้ citation ID generation เป็น thread-safe
ระบบ **Citation Management** เป็น centralized architecture โดย CitationManager ทำหน้าที่เป็น single source of truth สำหรับการสร้าง ID ในรูปแบบ `PLAN-XX` (Planning phase) และ `CIT-X-XX` (Researching phase) รวมถึงการ map citation ID ไปยัง sequential reference number และการ deduplicate academic papers มี preset ให้เลือก ได้แก่ `quick`, `medium`, `standard`, `deep` และ `auto`
### Automated IdeaGen และ Interactive IdeaGen (Co-Writer)
**Automated IdeaGen** ดึง knowledge points จาก notebook records ผ่าน MaterialOrganizerAgent แล้วผ่านกระบวนการกรองสองชั้น (Loose Filter → Explore Ideas → Strict Filter) เพื่อสร้างไอเดียงานวิจัยที่มีคุณภาพ ส่วน **Interactive IdeaGen** หรือ Co-Writer เป็น intelligent Markdown editor ที่รองรับ AI-assisted editing ผ่าน EditAgent (Rewrite, Shorten, Expand), Auto-Annotation และ NarratorAgent สำหรับสร้าง Text-to-Speech narration หลายเสียง
### ฟีเจอร์ข้ามโมดูล
ระบบ **Notebook** ทำหน้าที่เป็น unified record management ที่เชื่อมต่อ output จากทุกโมดูลเข้าด้วยกัน ผู้ใช้สามารถบันทึกผล problem solving, ข้อสอบที่สร้าง, research report และ co-writer documents ลงใน notebook พร้อม categorization tags และ custom appearance ระบบ Dashboard ทำหน้าที่เป็น entry point รวมศูนย์สำหรับจัดการ knowledge base, ติดตาม activity และเข้าถึงทุกโมดูล
ระบบรองรับ **LLM และ Embedding แบบ pluggable** ผ่านการตั้งค่า environment variables ได้แก่ `LLM_MODEL`, `LLM_API_KEY`, `LLM_HOST` และ `EMBEDDING_MODEL` ซึ่งหมายความว่าสามารถใช้กับ LLM ผู้ให้บริการใดก็ได้ที่มี OpenAI-compatible API รวมถึง Azure OpenAI
### การติดตั้งและ Deployment
มีสองแนวทางหลักในการติดตั้ง ประการแรกคือ **Docker Deployment** ซึ่งเหมาะสำหรับการใช้งานทั่วไปโดยไม่ต้องตั้งค่า Python หรือ Node.js ด้วยตนเอง โดยมี pre-built image ที่รองรับทั้ง AMD64 และ ARM64 (Apple Silicon) พร้อม multi-architecture image ที่ Docker detect สถาปัตยกรรมให้อัตโนมัติ
bash
`docker compose up`
ประการที่สองคือ **Manual Installation** สำหรับนักพัฒนา ต้องการ Python 3.10+ และ Node.js 18+ สามารถใช้ one-click installation script ที่ติดตั้ง dependencies ทั้ง Python และ Node.js พร้อมกัน หลังติดตั้ง backend รันที่ port `8001` และ frontend รันที่ port `3782`
การตั้งค่าหลักทำผ่านไฟล์ `.env` สำหรับ API keys และ endpoint URL ส่วนพฤติกรรมของ agent แต่ละตัว (temperature, max_tokens) ตั้งค่าผ่าน `config/agents.yaml` ซึ่งแยกชัดเจนตามโมดูล
### บริบทในระบบนิเวศและความสำคัญ
DeepTutor ตั้งอยู่ในจุดตัดระหว่างสองกระแสหลักของ AI ปัจจุบัน ได้แก่ **RAG-based knowledge systems** และ **multi-agent AI frameworks** ในขณะที่เครื่องมืออย่าง NotebookLM ของ Google มุ่งเน้น document Q&A เป็นหลัก DeepTutor ขยายขอบเขตออกไปสู่ problem solving, assessment generation, deep research และ idea generation ภายใต้ระบบเดียว
การที่ HKUDS เลือกใช้ **Knowledge Graph** เป็น foundation แทนที่จะพึ่งพา vector store เพียงอย่างเดียว สะท้อนแนวทางเดียวกับ **LightRAG** ซึ่งเป็นผลงานก่อนหน้าของกลุ่มวิจัย แนวคิดนี้เชื่อว่าการเชื่อมโยงความสัมพันธ์ระหว่าง entities ให้ผลการ retrieve ที่แม่นยำและมีบริบทมากกว่า similarity search ล้วนๆ
ด้านการเติบโต DeepTutor เปิดตัวปลายปี 2025 และมียอด star เกิน 10,000 ภายในเวลาไม่กี่เดือน ซึ่งเป็นสัญญาณว่าชุมชน AI education และ research automation ให้ความสนใจกับแนวทางนี้อย่างจริงจัง โดยเฉพาะความสามารถด้าน Deep Research ที่รองรับ parallel execution และ dynamic topic discovery ซึ่งตรงกับความต้องการของนักวิจัยและนักศึกษาระดับบัณฑิตที่ต้องการเครื่องมือ literature synthesis ที่มีประสิทธิภาพ
