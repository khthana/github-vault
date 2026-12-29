---
url: "https://github.com/FunnyWolf/agentic-soc-platform"
displayName: "Agentic SOC Platform"
category: "Cyber Security :: Tools"
tags:
  - "soc"
  - "ai-agents"
summary: "(SOC) แบบ open-source"
addedDate: "2026-05-04"
---

## From AI Agent in Cyber Security GitHub: Agentic SOC Platform

**Agentic SOC Platform** (ASP) คือแพลตฟอร์ม open-source สำหรับการดำเนินงานด้านความปลอดภัยทางไซเบอร์ (Security Operations) โดยมุ่งเน้นการนำ AI Agent มาเป็นแกนกลางของกระบวนการทำงาน แทนที่จะให้ AI เป็นเพียงฟีเจอร์เสริม ชื่อโปรเจกต์สะท้อนแนวคิดนี้ตรงไปตรงมา กล่าวคือ "Agentic" หมายถึงการที่ระบบขับเคลื่อนด้วย AI Agent อย่างแท้จริง ไม่ใช่เพียงการแสดงผล alert หรือ dashboard ตามแบบเดิม
โปรเจกต์ถูกพัฒนาโดย **FunnyWolf** (GitHub username: rootkit) และเผยแพร่ภายใต้ license MIT ซึ่งอนุญาตให้นำไปใช้งาน ดัดแปลง และแจกจ่ายต่อได้อย่างเสรี ปัจจุบัน (พฤษภาคม 2026) repository มียอด star เกิน 650 และ fork กว่า 88 ราย บ่งชี้ถึงความสนใจจากชุมชน infosec ในวงกว้าง โปรเจกต์ยังได้รับการยอมรับเข้าสู่ **404Starlink** ซึ่งเป็นโครงการรับรองเครื่องมือด้านความปลอดภัยคุณภาพสูงของ Knownsec บริษัท cybersecurity ชั้นนำจากจีน
---
### บริบทในระบบนิเวศ Security Operations
ก่อนทำความเข้าใจ ASP จำเป็นต้องทราบว่าในวงการ Security Operations นั้น มีเครื่องมือหลายกลุ่มที่ทำงานร่วมกัน ได้แก่ **SIEM** (Security Information and Event Management) ซึ่งรวบรวมและวิเคราะห์ log, **SOAR** (Security Orchestration, Automation, and Response) ซึ่งจัดการ workflow การตอบสนองอัตโนมัติ, **SIRP** (Security Incident Response Platform) ซึ่งเป็น interface สำหรับนักวิเคราะห์ในการจัดการ incident และ **Threat Intelligence** ที่ให้ข้อมูลเกี่ยวกับภัยคุกคาม ASP ถูกออกแบบให้เชื่อมโยงทุกส่วนเหล่านี้เข้าด้วยกัน โดยใช้ AI Agent เป็นเครื่องยนต์กลางในการประสานงาน
---
### ผู้พัฒนาและที่มา
นอกจาก FunnyWolf แล้ว หน้า Contributors บน GitHub ยังแสดงให้เห็นอย่างน่าสนใจว่า **Claude** (หมายถึง AI ของ Anthropic) ถูกระบุเป็น contributor ร่วม สะท้อนว่าโปรเจกต์นี้ใช้ AI-assisted development อย่างเปิดเผยในกระบวนการพัฒนา รวมถึงมี folder `.claude-plugin` และ `.gemini` อยู่ใน repository แสดงถึงการรองรับ AI coding assistant หลายตัว
---
### สถาปัตยกรรมระบบ
### Pipeline หลัก
ASP ออกแบบ pipeline การประมวลผล alert เป็นลำดับขั้นตอนที่ชัดเจน เริ่มจาก **SIEM/Alert Sources** อย่าง Splunk หรือ Kibana (ELK Stack) ส่ง alert ผ่าน **Webhook** มายัง ASP ซึ่ง ASP จะรับและส่งต่อ alert เข้าสู่ **Redis Stream** ที่ทำหน้าที่เป็น persistent message queue โดย alert แต่ละประเภทจะมี stream ของตัวเอง จากนั้น **ModuleEngine** จะดึง alert ออกจาก stream เพื่อทำการวิเคราะห์ ซึ่งมักใช้ AI Agent ในขั้นตอนนี้ ผลลัพธ์ที่ได้จะถูกส่งไปยัง **SIRP Platform** เพื่อแสดงผลและให้นักวิเคราะห์จัดการต่อ
### Model Object หลัก 7 ชั้น
ARCHITECTURE.md อธิบาย object model ของระบบในเชิงลึก ซึ่งประกอบด้วยชั้นสำคัญดังนี้
**Case** คือ object หลักในมุมมองของการสืบสวน เป็น aggregated view ของ alert หลายรายการที่ถูกรวมเข้าด้วยกันโดยอาศัย **Correlation UID** ผู้ใช้งานจะมองเห็นและทำงานกับ Case เป็นหลัก มากกว่าการดู alert ทีละรายการ
**Alert** คือ object ในชั้น detection ที่เก็บข้อมูลตามมาตรฐาน **OCSF** (Open Cybersecurity Schema Framework) ซึ่งเป็น open standard สำหรับ schema ข้อมูลความปลอดภัยที่ CISA และบริษัทใหญ่หลายแห่งสนับสนุน Alert หลายรายการที่มี Correlation UID เดียวกันจะถูกรวมเข้า Case เดียวกัน
**Artifact** คือ atomic object ที่เล็กที่สุด เช่น IP address, domain, URL, file hash, hostname, username หรือ process name Artifact เป็นหน่วยที่ใช้ในการ pivot ไปยังแหล่งข้อมูลอื่น เช่น Threat Intelligence หรือ CMDB
**Enrichment** คือชั้น structured data ที่แขวนได้กับ Case, Alert หรือ Artifact เพื่อเก็บผลการวิเคราะห์จากแหล่งต่างๆ ทั้ง AI, Threat Intelligence, asset query และผลการวิเคราะห์โดยผู้เชี่ยวชาญ โดยไม่ปนเปื้อนข้อมูลต้นฉบับ
**Ticket** ใช้สำหรับ synchronize ข้อมูลกับระบบ ticketing ภายนอก เช่น Jira โดยเชื่อมกับ Case แต่ไม่ได้ออกแบบมาเพื่อแทนที่ระบบ ticketing เดิมขององค์กร
**Playbook** เทียบเท่ากับแนวคิด playbook ใน SOAR ทั่วไป แต่ใน ASP นั้น Playbook ถูกออกแบบให้รองรับ **LangGraph**-style AI Agent orchestration ในอนาคต ปัจจุบัน Playbook เขียนในรูปแบบ Python script และสามารถ trigger ได้จาก UI เพื่อดำเนินการวิเคราะห์หรือ remediation โดยอัตโนมัติ
**Knowledge** คือชั้น shared knowledge ที่มี high availability และเป็น real-time ภายในระบบ ทำหน้าที่เป็น context ให้ทั้งนักวิเคราะห์มนุษย์และ AI Agent เช่น ข้อมูลว่า IP ใดคือ internal scanner, host ใดอยู่ในขอบเขตของ red team exercise หรือ baseline พฤติกรรมของระบบใด Knowledge layer ยังถูกออกแบบให้ใช้เป็น input layer สำหรับ RAG (Retrieval-Augmented Generation) โดยใช้ **Qdrant** เป็น vector database และรองรับ **Mem0** เป็น memory layer เพิ่มเติม
---
### เทคโนโลยีและ Stack
ASP เขียนด้วย **Python 100%** และใช้ **Django** เป็น web framework (สังเกตจากไฟล์ `manage.py` และการ start server ด้วย `runserver`) ส่วน dependency management ใช้ **uv** ซึ่งเป็น package manager Python รุ่นใหม่ที่มีความเร็วสูง ในแง่ของ AI/ML stack นั้น ASP รองรับ **LangGraph** และ **Dify** เป็น template สำหรับสร้าง AI Agent รองรับ LLM ทั้งแบบ cloud API (ที่เข้ากันได้กับมาตรฐาน OpenAI API) และ local LLM ผ่าน **Ollama** สำหรับ embedding นั้นรองรับทั้ง API และ **Huggingface** models ที่รันในเครื่อง infrastructure layer ใช้ **Redis Stack** เป็น message queue และ **Qdrant** เป็น vector database โดยทั้งหมดนี้ deploy ผ่าน **Docker**
ระบบ plugin ถูกออกแบบมาให้ขยายได้ง่าย โดยมี built-in plugin สำหรับ AlienVaultOTX (Threat Intelligence), Forwarder, SIEM integration และ MCP (Model Context Protocol) ซึ่งเป็น protocol มาตรฐานที่ Anthropic เปิดตัวสำหรับเชื่อม AI กับ tools ภายนอก การที่ ASP รองรับ MCP สะท้อนว่าโปรเจกต์ติดตามแนวโน้มของ agentic AI อย่างใกล้ชิด
---
### ฟีเจอร์หลักและความสามารถ
ฟีเจอร์หลักที่ทำให้ ASP แตกต่างจาก SOAR platform ทั่วไปคือการรวม **Threat Hunting Agent** และ **SOC L3 Analyst Agent** ไว้ใน playbook สำเร็จรูป โดย L3 Analyst Agent สามารถทำงานทั้งแบบ basic และแบบ tool calling ซึ่งหมายความว่า agent สามารถเรียกใช้ external tool เช่น SIEM query หรือ Threat Intelligence lookup ได้ด้วยตัวเองในขณะวิเคราะห์ นอกจากนี้ยังมี **Alert Analysis Agent** สำหรับวิเคราะห์ alert รายตัวก่อนที่จะยกระดับขึ้นไปยัง L3 และมี Artifact-level playbook สำหรับ Threat Intelligence enrichment โดยเฉพาะ
ในส่วนของ **SIRP Platform** นั้น ASP ใช้ **Nocoly** เป็น backend ซึ่งช่วยให้ผู้ดูแลระบบสามารถปรับแต่ง UI, data model, report และ workflow ได้อย่างรวดเร็วโดยไม่ต้องเขียนโค้ดใหม่ทั้งหมด
สำหรับ **Basic Agents** ที่มาพร้อมระบบนั้น ได้แก่ CMDB Agent (เชื่อมกับ Configuration Management Database), SIEM Agent (query SIEM โดยตรง), ThreatIntelligence Agent และ Knowledge Agent ซึ่ง agent เหล่านี้ทำหน้าที่เป็น "building block" ที่ Playbook ระดับสูงสามารถเรียกใช้ได้
---
### การติดตั้งและ Deployment
ASP แบ่ง deployment environment ออกเป็นสองส่วน คือ **Linux Server** ที่ทำหน้าที่รัน infrastructure (Redis Stack, Qdrant, SIRP/Nocoly) ผ่าน Docker และ **Development/Application Host** (Windows หรือ macOS) ที่รัน Python application ของ ASP เอง
สำหรับ Linux Server ต้องการ CPU 2 core, RAM 4GB ขั้นต่ำ และ storage 10GB ขึ้นไป โดยใช้ Ubuntu 24.04 เป็น reference environment ขั้นตอนการติดตั้งเริ่มจาก clone repository, deploy Redis Stack และ Qdrant ผ่าน Docker จากนั้น deploy SIRP platform ส่วน Python application นั้นใช้ `uv venv` สร้าง virtual environment และ `uv sync` ติดตั้ง dependencies จาก `pyproject.toml` ก่อน start service ด้วย `python manage.py runserver` การ deploy จริงในสภาพแวดล้อม production มี documentation แยกต่างหากสำหรับการ integrate กับ SIEM platform ที่มีอยู่แล้ว
---
### ตำแหน่งในระบบนิเวศ open-source security
ASP วางตัวเองในกลุ่ม **next-generation SOAR** ที่ใช้ AI Agent เป็นแกนหลัก แทนที่จะพึ่งพา rule-based automation ล้วนๆ ความแตกต่างจาก open-source security tool อื่นๆ อย่าง The Hive, Shuffle หรือ n8n ในบริบท security คือการที่ ASP มี **data model เฉพาะสำหรับ security operations** (Case/Alert/Artifact/Enrichment) ที่ออกแบบตามมาตรฐาน OCSF รวมกับ **AI Agent orchestration layer** ที่รองรับทั้ง LangGraph workflow และ Dify แพลตฟอร์มนี้จึงเหมาะสมสำหรับทีม SOC ที่ต้องการ self-hosted solution ที่ควบคุม data ได้เอง (data sovereignty) และต้องการผสานความสามารถของ LLM เข้ากับ security operations workflow โดยไม่ต้องส่งข้อมูลออกนอกองค์กร

## From AI Agent in Cyber Security GitHub: Agentic SOC Platform

**Agentic SOC Platform** หรือที่เรียกโดยย่อว่า **ASP** คือแพลตฟอร์ม **Security Operations Center (SOC)** แบบ open-source ที่ออกแบบให้ขับเคลื่อนด้วย AI Agent เป็นแกนกลาง เป้าหมายหลักคือการแปลง workflow การรับมือภัยคุกคามทางไซเบอร์ที่เคยพึ่งพาแรงงานมนุษย์เป็นหลัก ให้กลายเป็นกระบวนการอัตโนมัติที่ AI สามารถวิเคราะห์ ตัดสินใจ และดำเนินการตอบสนองต่อภัยได้อย่างต่อเนื่อง โปรเจกต์นี้อยู่ภายใต้ **MIT License** และเขียนด้วย Python ทั้งหมด 100% ปัจจุบัน (พฤษภาคม 2026) มียอด Star บน GitHub มากกว่า 650 และมี Fork ประมาณ 88 รายการ แสดงถึงความสนใจจากชุมชน cybersecurity อย่างมีนัยสำคัญ
### ผู้พัฒนาและบริบทต้นกำเนิด
ผู้พัฒนาหลักคือ **FunnyWolf** (GitHub handle: rootkit) ซึ่งเป็นที่รู้จักในชุมชน security ภาษาจีนจากการพัฒนา **Viper C2 Framework** ซึ่งเป็นเครื่องมือ penetration testing ชื่อดัง ประสบการณ์จากฝั่ง offensive security ทำให้ ASP มีมุมมองที่เข้าใจวิธีคิดของผู้โจมตีอย่างลึกซึ้ง โปรเจกต์นี้ยังได้รับการยอมรับให้เข้าร่วม **404Starlink** ซึ่งเป็นคอลเลกชัน open-source security tools ที่คัดสรรโดย Knownsec บริษัทด้าน cybersecurity ของจีน สะท้อนให้เห็นว่า ASP ได้รับการยอมรับจากชุมชนความมั่นคงปลอดภัยในระดับมืออาชีพ
### สถาปัตยกรรมและ Data Flow
ASP ออกแบบ data pipeline ตามหลัก event-driven โดยมีขั้นตอนการไหลของข้อมูลที่ชัดเจน ดังนี้
**SIEM / Alert Sources** เช่น Splunk หรือ Kibana (ELK Stack) ซึ่งรับ alert จาก EDR, NDR หรือ security tools อื่น ๆ ส่ง alert ออกมาผ่าน **Webhook Forwarder** ไปยัง Webhook receiver ที่ฝัง built-in ไว้ใน ASP จากนั้น alert จะถูก push เข้า **Redis Stream** ซึ่งทำหน้าที่เป็น persistent message queue โดยแต่ละประเภทของ alert จะมี stream เป็นของตัวเอง **Module Engine** จะดึง alert จาก stream มาประมวลผล วิเคราะห์ด้วย AI Agent, enrich ข้อมูล และตัดสินใจผลลัพธ์ ก่อนส่งต่อไปยัง **SIRP Platform** เพื่อสร้างหรืออัปเดต Case, Alert, และ Artifact ขั้นสุดท้าย นักวิเคราะห์สามารถ trigger **Playbook** จาก SIRP UI เพื่อดำเนินการอัตโนมัติเพิ่มเติม เช่น threat intelligence enrichment หรือการแก้ไขปัญหา
### โมเดลข้อมูลหลัก (Core Object Model)
จุดแข็งที่สำคัญที่สุดของ ASP คือการออกแบบ object model ที่ซับซ้อนและครอบคลุมกระบวนการ SOC/IR อย่างแท้จริง ประกอบด้วยเจ็ดวัตถุหลักที่ทำงานร่วมกัน
**Case** คือ entry point สำหรับนักวิเคราะห์ ทำหน้าที่เป็น aggregated view ของ Alert หลาย ๆ ชิ้นที่เกี่ยวข้องกัน และเป็น object ที่ผู้ใช้งานมองเห็นและปฏิสัมพันธ์มากที่สุด **Alert** อยู่ในชั้น detection layer โดยยึดตามมาตรฐาน **OCSF (Open Cybersecurity Schema Framework)** เพื่อให้ข้อมูลมี interoperability สูง Alert หลายรายการที่มี **Correlation UID** เดียวกันจะถูกรวมเข้าสู่ Case เดียวกันโดยอัตโนมัติ ซึ่งเป็นกลไกลดปัญหา alert fatigue ได้อย่างมีประสิทธิภาพ
**Artifact** คือหน่วยข้อมูลที่เล็กที่สุด (atomic unit) ในระบบ ครอบคลุมสิ่งต่าง ๆ เช่น IP address, domain, URL, file hash, hostname, username, email, process name, และ cloud resource identifier Artifact เป็น object ที่เหมาะสมที่สุดสำหรับการทำ **pivot** ข้ามระบบ รวมถึงการ query ข้อมูลจาก threat intelligence, CMDB, หรือ log ย้อนหลัง
**Enrichment** คือชั้นข้อมูลเสริมที่มีโครงสร้าง (structured supplementary layer) สามารถ attach เข้ากับ Case, Alert, หรือ Artifact ได้ เป็นที่เก็บผลการวิเคราะห์จาก AI, external intelligence, internal asset queries โดยไม่ปนเปื้อนข้อมูล raw ต้นฉบับ **Ticket** ใช้สำหรับ sync ข้อมูลกับระบบ ticketing ภายนอก โดยไม่ได้แทนที่ระบบนั้น **Playbook** คือชุดคำสั่ง automation ที่เขียนด้วย Python สามารถ trigger กับ Case, Alert, หรือ Artifact ได้ สุดท้าย **Knowledge** คือชั้นความรู้ที่มีอายุสั้นและอัปเดตได้ตลอดเวลา ให้บริการทั้งนักวิเคราะห์มนุษย์และ AI Agent ผ่านกลไก vector retrieval และ rerank
### เทคโนโลยีที่ใช้ในระบบ
ฐานรหัส ASP ใช้ **Python** เป็นภาษาเดียว พร้อม **Django** เป็น web framework หลัก (จากไฟล์ `manage.py` และ `pyproject.toml`) และใช้ **uv** เป็น modern package manager สำหรับจัดการ dependency ในส่วนของ infrastructure layer ประกอบด้วย **Redis Stack** สำหรับ message queue และ caching, **Qdrant** สำหรับ vector database ที่รองรับการค้นหาด้วย embedding ซึ่งเป็นพื้นฐานของ Knowledge retrieval และ **Docker** สำหรับ container deployment ของ backend services
ในส่วนของ AI/ML layer, ASP รองรับ **LangGraph** สำหรับ multi-agent orchestration และ **Dify** สำหรับ no-code/low-code agent workflow รองรับทั้ง LLM ผ่าน OpenAI-compatible API และ local model ผ่าน **Ollama** รวมถึง embedding model จาก Huggingface ที่รัน local ได้ นอกจากนี้ version ล่าสุด (v0.3.0) ยังเพิ่มการรองรับ **MCP (Model Context Protocol)** และ **Claude Code Plugin** ทำให้ Claude สามารถใช้งานเครื่องมือของ ASP ผ่าน MCP server ได้โดยตรง
### ฟีเจอร์และส่วนประกอบหลัก
**SIRP (Security Incident Response Platform)** ที่ built-in อยู่บนพื้นฐาน **Nocoly** เป็น frontend web application ที่รองรับการ custom UI, data model, report, และ workflow โดยไม่ต้องมีการ configuration ที่ซับซ้อน
ระบบ **Module** ทำหน้าที่ consume alert จาก Redis Stream แบบ streaming real-time ตัวอย่าง module ที่มีใน documentation ได้แก่ AWS IAM Privilege Escalation Alert, User-reported Phishing Email, และ Suspicious C2 Communication ส่วน **Playbook** สำหรับ automation มีตัวอย่างที่น่าสนใจ ได้แก่ Threat Hunting Agent, SOC L3 Analyst Agent (ทั้งแบบ standard และ tool calling), Alert Analysis Agent, และ Threat Intelligence Enrichment ผ่าน AlienVaultOTX
**Basic Agents** ที่ built-in ประกอบด้วย CMDB Agent สำหรับค้นหาข้อมูล asset, SIEM Agent สำหรับ query log จาก SIEM โดยตรง, ThreatIntelligence Agent สำหรับค้นหา IOC, และ Knowledge Agent สำหรับดึงความรู้ภายในผ่าน vector search
**Plugin System** มีความยืดหยุ่นสูง ปัจจุบันรองรับ AlienVaultOTX, Embeddings, Forwarder, Huggingface, LLM, MCP, Qdrant, Redis, SIEM, และ SIRP ทุก plugin สามารถ configure แยกกันและพัฒนาเพิ่มเองได้
### การติดตั้งระบบ
การ deploy ASP แบ่งออกเป็นสองส่วน ได้แก่ Linux server สำหรับ backend services และ development host (Windows หรือ macOS) สำหรับรัน application code บน Linux server ใช้ Docker deploy Redis Stack, Qdrant, และ SIRP โดย configuration ขั้นต่ำของ server คือ CPU 2 core, RAM 4 GB, storage 10 GB บนระบบ Ubuntu 24.04
บน development host ใช้คำสั่ง `git clone` โหลด codebase จากนั้นติดตั้ง `uv` และใช้ `uv venv` และ `uv sync` สร้าง virtual environment พร้อม dependency ตาม `pyproject.toml` ก่อน start ต้องกำหนดค่า plugin หลัก ได้แก่ Redis, Qdrant, Embeddings, LLM, และ SIRP จากนั้นสั่ง `python manage.py runserver 127.0.0.1:7000` เพื่อเริ่ม backend service
LLM ต้องการ endpoint ที่ compatible กับ OpenAI API standard ซึ่งรองรับทั้ง cloud provider (เช่น OpenAI, Azure) และ local model ผ่าน Ollama ทำให้องค์กรที่มีข้อกำหนดด้าน data privacy สามารถ deploy แบบ fully on-premise ได้โดยไม่มีข้อมูลออกไปภายนอก
### บริบทในระบบนิเวศ (Ecosystem Context)
ASP อยู่ในกลุ่มเดียวกับ **SOAR (Security Orchestration, Automation and Response)** platforms แต่มีจุดแตกต่างคือการวาง AI Agent ไว้เป็นพลเมืองชั้นหนึ่ง (first-class citizen) แทนที่จะเป็นส่วนเสริม เมื่อเทียบกับ commercial SOAR อย่าง Splunk SOAR หรือ Palo Alto XSOAR, ASP เน้นความยืดหยุ่นในการ customize และ local deployment ส่วนเมื่อเทียบกับ open-source ทางเลือกอื่นในตลาด ASP โดดเด่นในด้านการออกแบบ data model ที่ละเอียดรอบด้านและการนำ LangGraph มาใช้สำหรับ stateful agent orchestration
การที่ ASP รองรับ **MCP** และมีโฟลเดอร์ `.claude-plugin` พร้อม `.gemini` สะท้อนให้เห็นว่าผู้พัฒนาออกแบบระบบให้ทำงานร่วมกับ AI coding assistant ได้อย่างลึกซึ้ง นักวิเคราะห์ความปลอดภัยสามารถใช้ Claude Code หรือ Gemini CLI interact กับ ASP API โดยตรงผ่าน MCP interface ซึ่งเป็นแนวทางที่ยังไม่พบในแพลตฟอร์ม SOC โดยทั่วไป
การเข้าร่วม **404Starlink** และการที่โค้ดเขียนด้วยภาษาจีนในส่วน ARCHITECTURE.md และ README_ZH.md บ่งชี้ว่า target audience หลักในระยะแรกคือตลาดความมั่นคงปลอดภัยในจีน แต่การจัดทำ documentation ภาษาอังกฤษแบบครบถ้วนและการปรากฏตัวใน community สากล แสดงถึงความตั้งใจขยายฐานผู้ใช้สู่ตลาดโลกอย่างชัดเจน
