---
url: "https://github.com/onyx-dot-app/onyx"
displayName: "Onyx"
category: "RAG :: Frameworks & Tools"
tags:
  - "enterprise-search"
  - "deep-research"
  - "self-hosted"
summary: "RAG, Websearch, code execution, deep research, agent"
addedDate: "2026-05-07"
---

**Onyx** คือ open-source AI platform ที่ทำหน้าที่เป็น **application layer** สำหรับ Large Language Models (LLMs) โดยนำเสนอ interface ที่มีความสามารถสูงซึ่งองค์กรหรือบุคคลทั่วไปสามารถ self-host ได้อย่างอิสระ จุดเด่นหลักของโปรเจกต์คือการรวมความสามารถขั้นสูงอย่าง Retrieval-Augmented Generation (RAG), web search, code execution, deep research และ custom agents ไว้ในระบบเดียวกัน พร้อมรองรับการเชื่อมต่อกับแหล่งข้อมูลภายนอกกว่า 50 แหล่งผ่านระบบ connector
Repository มียอด star บน GitHub สูงถึง 28,900 ดาวและมี fork กว่า 3,900 ครั้ง ณ เดือนพฤษภาคม 2566 สะท้อนถึงความนิยมและการยอมรับในชุมชน open-source ระดับสากล โปรเจกต์เผยแพร่ภายใต้ **MIT License** สำหรับ Community Edition และมี Enterprise Edition ที่มีฟีเจอร์เพิ่มเติมสำหรับองค์กรขนาดใหญ่ ปัจจุบันอยู่ที่ version 3.3.0 (เผยแพร่เดือนพฤษภาคม 2026) และมี release history สะสมแล้วกว่า 185 releases แสดงถึงการพัฒนาที่ต่อเนื่อง
### ผู้พัฒนาและระบบนิเวศของโปรเจกต์
โปรเจกต์พัฒนาโดยทีมภายใต้ organization **onyx-dot-app** บน GitHub ซึ่งดูแล repository หลักควบคู่กับ sub-projects ที่เกี่ยวข้องอีกหลายรายการ ได้แก่ `onyx-foss` (สำหรับ fully open-source build), `vespa-helm-charts`, `EnterpriseRAG-Bench`, `onyx_deep_research_bench`, `python-sandbox` และ fork ของ `litellm` ที่ใช้เป็น LLM gateway ภายใน บริษัทเปิดให้บริการ **Onyx Cloud** เป็น hosted version สำหรับผู้ที่ต้องการทดสอบใช้งานโดยไม่ต้องติดตั้งเอง
codebase ประกอบด้วยภาษาหลักสามภาษา คือ **Python** 64.6% สำหรับ backend ทั้งหมด, **TypeScript** 29.7% สำหรับ frontend และ **Go** 1.8% สำหรับส่วนประกอบเฉพาะทาง
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
### Backend
Onyx สร้างด้วย Python และ Next.js รองรับการ deploy ผ่าน Docker, Kubernetes, Helm และ Terraform และผสานรวมกับ LLM provider รายสำคัญทุกราย ทั้ง OpenAI, Anthropic, Gemini, Ollama และ vLLM Backend ใช้ **FastAPI** เป็น web framework โดยรัน via **Uvicorn** (ASGI server) และใช้ **Celery** ร่วมกับ **Supervisord** สำหรับจัดการ background job queue หลายสาย ได้แก่ `docfetching`, `docprocessing`, `connector_doc_fetching`, `monitoring`, `sandbox` และ `opensearch_migration` [Open Apps Pro](https://openapps.pro/apps/onyx)
ฐานข้อมูลหลักใช้ **PostgreSQL** โดยมี **Alembic** จัดการ schema migration รองรับทั้ง single-tenant และ multi-tenant architecture ในระบบ multi-tenant จะมี private schema แยกต่างหากต่อ tenant
### Search และ Indexing Backend
จุดที่น่าสนใจเป็นพิเศษคือการตัดสินใจเชิงสถาปัตยกรรมในส่วน vector database ทีมพัฒนาตัดสินใจย้าย vector database จาก Vespa ไปสู่ OpenSearch โดย OpenSearch เป็น FOSS fork ของ ElasticSearch ซึ่งคาดว่าจะพัฒนาได้ง่ายกว่า ให้ประสิทธิภาพ search เทียบเท่าหรือดีกว่า และสำคัญคือมี memory footprint ที่เล็กกว่า [Onyx Documentation](https://docs.onyx.app/changelog)
Vespa ใช้ YQL (Yahoo! Query Language) สำหรับ retrieval และ ranking ที่ซับซ้อน รองรับ Hybrid Search ที่รวม BM25 keyword matching กับ vector similarity โดยใช้ operator `weakAnd` สำหรับ keyword search และใช้ HNSW index สำหรับ approximate nearest neighbor vector search ส่วน OpenSearch บรรลุ hybrid search ผ่านการรัน sub-queries หลายชุด (vector และ keyword) แล้วรวมผลลัพธ์ผ่าน Search Pipeline [DeepWiki](https://deepwiki.com/onyx-dot-app/onyx/8.5-document-search-and-indexing-backends)
### Infrastructure Components
ระบบประกอบด้วย component สำคัญหลายส่วน ได้แก่ **Redis** ทำหน้าที่เป็น in-memory cache และ lock manager สำหรับป้องกัน race condition ในงาน background, **MinIO** เป็น blob store สำหรับเก็บไฟล์ขนาดใหญ่, **Nginx** เป็น reverse proxy พร้อม **Certbot** สำหรับ SSL certificate management และ **Prometheus** / **OpenTelemetry** / **Sentry** สำหรับ observability
ระบบรองรับ multi-modal document processing ผ่าน Unstructured และ PyPDF พร้อม native integration สำหรับ enterprise collaboration platform อย่าง Slack, Jira และ Salesforce [Open Apps Pro](https://openapps.pro/apps/onyx)
### ฟีเจอร์หลักของระบบ
### Agentic RAG และ Deep Research
Onyx สร้าง knowledge index ด้วยเทคนิค LLM-native รวม contextual retrieval, advanced RAG, hybrid search และ AI-generated knowledge graph เพื่อให้ผลลัพธ์ที่เกี่ยวข้องมากที่สุดและลด hallucination ระบบ Deep Research ออกแบบมาเพื่อสร้างรายงานเชิงลึกผ่าน multi-step research workflow โดยผลงาน benchmark ชี้ว่า Onyx มีประสิทธิภาพเหนือกว่า ChatGPT, Claude และ Notion AI ในการทดสอบอิสระ [Onyx Documentation](https://docs.onyx.app/welcome)[Open Apps Pro](https://openapps.pro/apps/onyx)
### Connector ระบบเชื่อมต่อข้อมูล
Onyx ทำงานเป็น open-source enterprise search engine ที่ดูดซับเอกสารและข้อมูลจากกว่า 40 workplace application ผ่าน real-time connector แล้วนำเสนอคำตอบผ่าน natural language query ที่ประมวลผลโดย LLM backend รวม OpenAI, Anthropic หรือ self-hosted model ระบบรักษา document-level permission ที่สืบทอดมาจากระบบต้นทางอย่าง Slack, Notion และ Google Workspace connector ที่รองรับครอบคลุม GitHub, Confluence, Google Drive, SharePoint, Jira, Salesforce และอื่นๆ อีกมาก โดยข้อมูล permission จะถูก sync แบบ real-time เพื่อให้ผู้ใช้เห็นเฉพาะเนื้อหาที่ตนมีสิทธิ์เข้าถึง [Barndoor AI](https://barndoor.ai/ai-tools/onyx/)
### Actions และ MCP Integration
Onyx รองรับ **Model Context Protocol (MCP)** ซึ่งเป็น protocol มาตรฐานสำหรับการเชื่อมต่อ AI agent กับ external tool ช่วยให้ agent สามารถโต้ตอบกับระบบภายนอกได้โดยตรง ไม่ว่าจะเป็นการอ่าน/เขียนข้อมูล การเรียก API หรือการทำงานอัตโนมัติข้ามแพลตฟอร์ม ฟีเจอร์ **Code Execution** รัน code ใน sandbox environment สำหรับวิเคราะห์ข้อมูล สร้างกราฟ หรือแก้ไขไฟล์ได้อย่างปลอดภัย
### ความสามารถด้าน Multimodal
นอกจาก text-based chat แล้ว Onyx ยังรองรับ **Voice Mode** ผ่าน text-to-speech และ speech-to-text, **Image Generation** จาก text prompt และ **Artifacts** สำหรับสร้างเอกสาร กราฟิก และไฟล์ที่ดาวน์โหลดได้
### ฟีเจอร์ระดับ Enterprise
Onyx รองรับ SSO ผ่าน Google OAuth, OIDC หรือ SAML พร้อม group syncing และ user provisioning ผ่าน SCIM มี RBAC สำหรับควบคุมการเข้าถึง resource ที่ละเอียดอ่อน มี analytics dashboard แสดง usage metrics แยกตาม team, LLM หรือ agent และมี query history สำหรับ audit การใช้งาน ระบบ **whitelabeling** ช่วยให้องค์กรปรับแต่ง branding ชื่อ icon และ banner ได้ตามต้องการ ส่วนฟีเจอร์ multi-tenancy รองรับการแยก schema ระดับ database สำหรับองค์กรที่ต้องการความเป็นส่วนตัวระหว่าง tenant [github](https://github.com/onyx-dot-app/onyx)
### โหมดการ Deploy และการติดตั้ง
Onyx รองรับสองโหมด deployment ที่แตกต่างกัน คือ Standard และ Lite โดย Lite mode ทำงานเป็น lightweight Chat UI ใช้ทรัพยากรต่ำกว่า 1 GB memory เหมาะสำหรับทดสอบหรือทีมที่ต้องการเฉพาะ Chat UI และ Agents ส่วน Standard มีฟีเจอร์ครบถ้วนประกอบด้วย vector + keyword index, background worker สำหรับ connector sync, AI model inference server และ performance optimization ผ่าน Redis และ MinIO [github](https://github.com/onyx-dot-app/onyx)
Kubernetes deployment ใช้ Helm charts โดยมี sub-chart สำหรับ cloudnative-pg, Vespa, OpenSearch, Redis และ MinIO สามารถสลับระหว่าง search backend ผ่าน configuration `vectorDB.enabled` และ `opensearch.enabled` พร้อมกำหนด resource limit ของ CPU/Memory ได้อย่างละเอียด [DeepWiki](https://deepwiki.com/onyx-dot-app/onyx/2-setup-and-deployment)
การติดตั้งเร็วที่สุดทำได้ด้วยคำสั่งเดียว:
bash
`curl -fsSL https://onyx.app/install_onyx.sh | bash`
สำหรับ production ที่ต้องการความยืดหยุ่นสูงขึ้น ทีมงานแนะนำให้ใช้ Docker Compose กับไฟล์ `docker-compose.prod.yml` ซึ่งกำหนดค่า Nginx, Certbot, OIDC authentication และ logging policy ไว้พร้อม
### บริบทใน Ecosystem และการเปรียบเทียบ
Onyx อยู่ในกลุ่ม enterprise AI search platform เช่นเดียวกับ Perplexity for Teams, Microsoft Copilot, Glean และ Guru แต่แตกต่างอย่างมีนัยสำคัญตรงที่เป็น **open-source และ self-hostable อย่างสมบูรณ์** จึงเหมาะกับองค์กรที่มีข้อกำหนดด้าน data privacy และ compliance สูง เช่น ไม่ต้องการให้ข้อมูลภายในออกนอกโครงสร้างพื้นฐานขององค์กร
Onyx เหมาะสำหรับบุคคลและทีมขนาดเล็กที่ต้องการเริ่มต้นด้วย Docker startup แต่การ deploy ในระดับ production และการ integrate กับระบบ enterprise ต้องการความเชี่ยวชาญด้าน engineering และ operations สูงกว่า โดยเฉพาะการปรับแต่ง vectorization parameter, index sharding, similarity threshold และ connector permission mapping ซึ่งล้วนส่งผลโดยตรงต่อคุณภาพคำตอบและความปลอดภัยของข้อมูล [Refft](https://refft.com/en/onyx-dot-app_onyx.html)
ในแง่ของ ecosystem รอบข้าง Onyx organization ยังดูแล **EnterpriseRAG-Bench** และ **onyx_deep_research_bench** ซึ่งเป็น benchmark dataset สำหรับวัดประสิทธิภาพ RAG บนเอกสารภายในองค์กรจริง แสดงถึงแนวทางการพัฒนาที่ขับเคลื่อนด้วยหลักฐานเชิงประจักษ์ และ **onyx-chrome-extension** สำหรับการนำ Onyx เข้าสู่ browser workflow ของผู้ใช้โดยตรง
