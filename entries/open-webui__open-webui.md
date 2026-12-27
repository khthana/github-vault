---
url: "https://github.com/open-webui/open-webui"
displayName: "Open WebUI"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "self-hosted"
  - "web-ui"
  - "ollama"
  - "local-llm"
  - "document-chat"
summary: "แพลตฟอร์ม AI Interface แบบ Self-Hosted ที่ครอบคลุมที่สุดในโลก Open Source"
addedDate: "2026-05-12"
---

## From RAG GitHub: Open WebUI

### LLM Integration และ Model Support
ฟีเจอร์พื้นฐานที่สำคัญที่สุดคือความสามารถในการ integrate กับ **Ollama** ซึ่งเป็น runtime สำหรับรัน LLM ในเครื่องโดยตรง และยังรองรับ **OpenAI-compatible API** ทุกรูปแบบ ทำให้สามารถเชื่อมต่อกับบริการอื่นอย่าง LMStudio, GroqCloud, Mistral, OpenRouter ได้โดยเพียงแค่ระบุ endpoint URL นอกจากนี้ยังมีฟีเจอร์ **Many Models Conversations** ที่อนุญาตให้ผู้ใช้ส่ง prompt เดียวกันไปยังหลาย model พร้อมกันเพื่อเปรียบเทียบผลลัพธ์
### Retrieval Augmented Generation (RAG)
Open WebUI มีระบบ **Local RAG** ในตัว โดยรองรับ content extraction engine หลายตัวอย่าง Tika, Docling, Document Intelligence, Mistral OCR และ PaddleOCR-vl ผู้ใช้สามารถโหลดเอกสารเข้าไปใน document library และเรียกใช้ในการสนทนาผ่าน syntax `#` นำหน้าคำค้นหา นอกจาก document RAG แล้ว ยังมี **Web Search RAG** ที่รองรับ search provider มากกว่า 15 รายการ เช่น SearXNG, Google PSE, Brave Search, DuckDuckGo และอื่นๆ โดยผลการค้นหาจะถูก inject เข้าสู่ context ของการสนทนาโดยตรง
### Voice, Video และ Image Capabilities
ระบบรองรับ **Speech-to-Text** ผ่าน provider หลายราย ทั้ง Local Whisper, OpenAI, Deepgram และ Azure และยังมี **Text-to-Speech** ผ่าน Azure, ElevenLabs, OpenAI, Transformers และ Web API ในส่วน **Image Generation** รองรับ DALL-E, Gemini, ComfyUI (local) และ AUTOMATIC1111 (local) รวมถึงการแก้ไขภาพผ่าน prompt-based editing
### Function Calling และ Pipelines
Open WebUI มี **Native Python Function Calling** ที่มี built-in code editor ให้ผู้ใช้เขียน Python function โดยตรงและ integrate กับ LLM ได้ทันที แนวคิดนี้เรียกว่า **BYOF (Bring Your Own Function)** นอกจากนี้ยังมี **Pipelines Plugin Framework** ซึ่งเป็น plugin system แยกต่างหาก ช่วยให้นักพัฒนาสามารถ inject middleware-style logic เข้าสู่ request/response pipeline ได้ ตัวอย่าง use case ได้แก่ user rate limiting, usage monitoring ด้วย Langfuse, live translation ด้วย LibreTranslate และ toxic message filtering
### Access Control และ Enterprise Features
ระบบมี **Role-Based Access Control (RBAC)** แบบ granular ที่ผู้ดูแลระบบสามารถกำหนด user role และ permission ได้อย่างละเอียด ในระดับ enterprise ยังรองรับ **LDAP/Active Directory**, **SCIM 2.0** สำหรับ automated user provisioning และ **SSO** ผ่าน OAuth provider ต่างๆ รวมถึง Okta, Azure AD และ Google Workspace ซึ่งทำให้สามารถ integrate เข้ากับ identity management infrastructure ขององค์กรขนาดใหญ่ได้อย่างสมบูรณ์
### การติดตั้ง
Open WebUI มีวิธีการติดตั้งหลักอยู่สองแนวทาง คือผ่าน **Python pip** และผ่าน **Docker**
สำหรับการติดตั้งผ่าน pip ต้องใช้ Python เวอร์ชัน 3.11 และรันคำสั่ง `pip install open-webui` จากนั้นสั่ง `open-webui serve` เพื่อเปิดเซิร์ฟเวอร์ที่ port 8080
สำหรับการติดตั้งผ่าน Docker ซึ่งเป็นวิธีที่แนะนำสำหรับ production นั้น Open WebUI มี official image หลายแบบบน GitHub Container Registry (`ghcr.io/open-webui/open-webui`) ได้แก่ tag `:main` สำหรับการใช้งานทั่วไป, `:cuda` สำหรับเครื่องที่มี Nvidia GPU และ `:ollama` สำหรับ bundle ที่รวม Ollama ไว้ในตัวโดยไม่ต้องติดตั้งแยก คำสั่งพื้นฐานสำหรับ deploy บนเครื่องที่มี Ollama ติดตั้งอยู่แล้วมีดังนี้
bash
`docker run -d -p 3000:8080 \<br>  --add-host=host.docker.internal:host-gateway \<br>  -v open-webui:/app/backend/data \<br>  --name open-webui --restart always \<br>  ghcr.io/open-webui/open-webui:main`
สิ่งสำคัญที่ต้องระวังคือการ mount volume (`-v open-webui:/app/backend/data`) เพื่อให้ฐานข้อมูลคงอยู่เมื่อ container ถูก restart โปรเจกต์ยังมี `docker-compose.yaml` หลายรูปแบบสำหรับ use case ต่างกัน เช่น `docker-compose.gpu.yaml` สำหรับ GPU, `docker-compose.amdgpu.yaml` สำหรับ AMD GPU และ `docker-compose.otel.yaml` สำหรับ observability stack นอกจากนี้ยังรองรับการ deploy บน Kubernetes ผ่าน kubectl, kustomize และ Helm
### License และสถานะทางกฎหมาย
Open WebUI ใช้ **Open WebUI License** ซึ่งเป็น custom license ที่มีเงื่อนไขพิเศษ โดยบังคับให้ผู้ที่นำโค้ดไปใช้ต้องคงไว้ซึ่ง branding ของ "Open WebUI" โปรเจกต์มีประวัติการเปลี่ยน license ซึ่งบันทึกอยู่ใน `LICENSE_HISTORY` ซึ่งบ่งชี้ว่ามีการปรับเปลี่ยนเงื่อนไขการใช้งานมาแล้วอย่างน้อยหนึ่งครั้ง ผู้ที่ต้องการนำไปใช้ใน commercial context ควรศึกษา license ฉบับเต็มอย่างละเอียด
### บริบทใน Ecosystem ที่เกี่ยวข้อง
Open WebUI ตั้งอยู่ในจุดกึ่งกลางระหว่าง **LLM runtime layer** (Ollama, llama.cpp) และ **ผู้ใช้ปลายทาง** โดยทำหน้าที่เป็น **universal frontend** สำหรับ LLM ทุกรูปแบบ ในแง่การแข่งขัน โปรเจกต์นี้อยู่ในกลุ่มเดียวกับ **LM Studio** (ซึ่งเป็น desktop application), **Chatbot UI** และ **LibreChat** แต่มีจุดเด่นคือ feature set ที่ครอบคลุมกว่า และการรองรับ enterprise deployment อย่างจริงจัง
ในระบบนิเวศของ **local AI** Open WebUI มักถูก deploy คู่กับ Ollama เพื่อสร้าง private AI infrastructure ที่สมบูรณ์ภายในองค์กร ซึ่งตอบโจทย์ความต้องการด้าน data sovereignty และ compliance โดยเฉพาะอย่างยิ่งสำหรับอุตสาหกรรมที่มีข้อกำหนดทางกฎหมายเข้มงวด เช่น การเงิน สาธารณสุข และภาครัฐ
นอกจากนี้ Open WebUI ยังมี community platform ที่ชื่อว่า **openwebui.com** สำหรับแชร์ model definitions, characters และ agent configurations ระหว่างผู้ใช้ ซึ่งสร้าง network effect ให้กับ ecosystem และทำให้โปรเจกต์นี้ไม่ได้เป็นเพียง tool เดี่ยว แต่กำลังพัฒนาไปสู่การเป็น **platform** สำหรับ AI deployment อย่างเต็มรูปแบบ

## From Claude Code: Coding Tools & Skills (GitHub): Open WebUI

### Open WebUI — แพลตฟอร์ม AI Interface แบบ Self-Hosted ที่ครอบคลุมที่สุดในโลก Open Source
### ภาพรวมและผู้พัฒนา
**Open WebUI** คือ self-hosted AI platform แบบ open source ที่ออกแบบมาเพื่อเป็น interface สำหรับโต้ตอบกับ Large Language Model (LLM) ทั้งที่รันในเครื่อง local และผ่าน cloud API โดยไม่ต้องพึ่งพาบริการของบุคคลที่สาม โปรเจกต์นี้เปิดตัวครั้งแรกในชื่อ "Ollama WebUI" เมื่อเดือนตุลาคม ค.ศ. 2023 โดย **Timothy Jaeryang Baek** นักพัฒนาที่สำเร็จการศึกษาระดับปริญญาตรีเกียรตินิยมสาขา Computer Science จาก University of London และปริญญาโทจาก Simon Fraser University ต่อมาในเดือนมกราคม ค.ศ. 2024 โปรเจกต์ได้รับการเปลี่ยนชื่อเป็น Open WebUI เพื่อสะท้อนถึงการรองรับ LLM backend ที่หลากหลายมากกว่าแค่ Ollama [AI Wiki](https://aiwiki.ai/wiki/open_webui)
ณ เดือนมีนาคม ค.ศ. 2026 โปรเจกต์ได้สะสม GitHub star มากกว่า 128,000 ดาว และมีชุมชนผู้ใช้กว่า 355,000 คน ทำให้เป็นหนึ่งในโปรเจกต์ AI interface ที่ได้รับความนิยมสูงสุดในโลก open source [AI Wiki](https://aiwiki.ai/wiki/open_webui)
### สถาปัตยกรรมและเทคโนโลยี
Open WebUI ออกแบบด้วยสถาปัตยกรรมแบบ three-tier ได้แก่ ชั้น Presentation ที่ใช้ **SvelteKit**, ชั้น Application ที่ใช้ **FastAPI**, และชั้น Data ที่รองรับ SQL, Vector database, Redis, และ Object Storage การแยกชั้นในลักษณะนี้ทำให้ระบบมีความยืดหยุ่นสูงและรองรับการ deploy ได้หลายรูปแบบ ตั้งแต่การติดตั้งขนาดเล็กที่ใช้ SQLite กับ local storage ไปจนถึง production deployment ขนาดใหญ่ที่ใช้ PostgreSQL, Redis, และ S3-compatible object storage [DeepWiki](https://deepwiki.com/open-webui/open-webui/2-architecture)
ในฝั่ง frontend ซอร์สโค้ดถูกจัดวางใน directory `src/` ซึ่งประกอบด้วย Svelte components, routes สำหรับแต่ละหน้า, และ utility functions ส่วน `src/lib/` รวบรวม reusable components, i18n support, และ logic สำหรับเชื่อมต่อกับ API ฝั่ง backend ถูกสร้างด้วย **Python FastAPI** โดยมี `main.py` เป็น entry point ที่ตั้งค่า middleware, mount routers, และ initialize core components ต่าง ๆ ระบบใช้ **Socket.IO** สำหรับ real-time communication เพื่อรองรับ streaming responses และ collaborative features รวมถึงใช้ Redis-backed AppConfig สำหรับ distributed configuration ที่อนุญาตให้อัปเดต configuration ได้โดยไม่ต้อง restart [GitHub](https://github.com/open-webui/open-webui/discussions/10044)[DeepWiki](https://deepwiki.com/open-webui/open-webui/2-architecture)
### ฟีเจอร์หลัก
**การรองรับ LLM หลายประเภท** คือจุดแข็งสำคัญของ Open WebUI แพลตฟอร์มรองรับ LLM provider ผ่าน OpenAI-compatible Chat Completions protocol ครอบคลุม Ollama สำหรับ local model, OpenAI API, Anthropic Claude, Google Gemini, Mistral AI, DeepSeek, Groq และอื่น ๆ อีกจำนวนมาก [AI Wiki](https://aiwiki.ai/wiki/open_webui)
**RAG (Retrieval-Augmented Generation)** เป็นฟีเจอร์หลักที่ถูก built-in ไว้ในแพลตฟอร์ม ระบบรองรับ vector database ถึง 9 ประเภท พร้อม content extraction engine หลายตัวเลือก ได้แก่ Tika, Docling, Document Intelligence, Mistral OCR, PaddleOCR-vl, และ External loaders ผู้ใช้สามารถโหลดเอกสารเข้าสู่ chat โดยตรง หรือเพิ่มไฟล์ไว้ใน document library แล้วเรียกใช้ด้วยคำสั่ง `#` นำหน้า query นอกจากนี้ ระบบรองรับ hybrid search ที่รวม BM25 กับ re-ranking โดยใช้ CrossEncoder พร้อมกับ configurable relevance score thresholds เพื่อให้ได้ผลลัพธ์การค้นหาที่แม่นยำยิ่งขึ้น [github](https://github.com/open-webui/open-webui)[Open WebUI](https://docs.openwebui.com/features/chat-conversations/rag/)
**Web Search Integration** ช่วยขยายความสามารถของ RAG ออกไปสู่อินเทอร์เน็ต โดยรองรับ search provider กว่า 15 บริการ เช่น SearXNG, Google PSE, Brave Search, Kagi, Tavily, Perplexity, DuckDuckGo, Bing, และ Jina เป็นต้น ผลลัพธ์จากการค้นหาจะถูก inject เข้าสู่ context ของ chat โดยตรง [github](https://github.com/open-webui/open-webui)
**ระบบ Plugin และ Extension** ถูกออกแบบให้มีความยืดหยุ่นสูง ผู้ใช้สามารถเขียน Python tools ที่รันภายใน chat ต่อเชื่อม external services ผ่าน OpenAPI หรือ MCP (Model Context Protocol) สร้าง pipelines สำหรับ filter, transform, หรือ route ทุก message และ import community-built extensions ด้วยการคลิกเพียงครั้งเดียว [Open WebUI](https://docs.openwebui.com/features/)
**Role-Based Access Control (RBAC)** รองรับสถานการณ์ multi-user ได้อย่างครบถ้วน ผู้ใช้คนแรกที่ติดตั้งระบบจะได้รับสิทธิ์ Admin โดยอัตโนมัติ และสามารถกำหนดให้ผู้ใช้ใหม่ต้องได้รับการอนุมัติก่อนเข้าใช้งาน ระบบควบคุมสิทธิ์ครอบคลุมในระดับ model การเข้าถึงฟีเจอร์ และการกำหนด user group [Mayhemcode](https://www.mayhemcode.com/2026/03/open-webui-complete-guide-install-rag.html)
ฟีเจอร์เพิ่มเติมที่น่าสนใจ ได้แก่ image generation ที่เชื่อมต่อกับ ComfyUI หรือ AUTOMATIC1111, voice interaction, Python code execution ในเบราว์เซอร์, และ Persistent Artifact Storage ซึ่งเป็น built-in key-value storage API ที่รองรับการจัดเก็บข้อมูลแบบ personal และ shared ข้ามเซสชัน [github](https://github.com/open-webui/open-webui)
### การติดตั้ง
วิธีที่แนะนำและนิยมใช้มากที่สุดคือผ่าน **Docker** ซึ่งใช้คำสั่งพื้นฐานดังนี้
bash
`docker run -d -p 3000:8080 \<br>  -v open-webui:/app/backend/data \<br>  --name open-webui \<br>  ghcr.io/open-webui/open-webui:main`
หลังจากนั้นสามารถเข้าใช้งานได้ผ่านเบราว์เซอร์ที่ `http://localhost:3000` โปรเจกต์มี `docker-compose.yaml` หลายรูปแบบให้เลือกใช้ตามสถานการณ์ เช่น `docker-compose.gpu.yaml` สำหรับ NVIDIA GPU, `docker-compose.amdgpu.yaml` สำหรับ AMD GPU, และ `docker-compose.api.yaml` สำหรับการเชื่อมต่อเฉพาะ OpenAI-compatible API โดยไม่ต้องติดตั้ง Ollama นอกจากนี้ยังรองรับการติดตั้งผ่าน **pip** ในกรณีที่ต้องการรันในรูปแบบ Python package โดยตรง
### บริบทใน Ecosystem ที่เกี่ยวข้อง
Open WebUI ดำรงอยู่ในศูนย์กลางของ ecosystem ที่กว้างขวาง โดยเชื่อมต่อกับเครื่องมือหลักหลายประเภทพร้อมกัน ในด้าน local LLM runtime นั้น **Ollama** คือ backend ที่ถูกออกแบบมาร่วมกันตั้งแต่ต้น ทำให้การดึง model และการจัดการ inference ทำได้ผ่าน UI โดยตรง ในด้าน image generation นั้น Open WebUI เชื่อมต่อกับ **Stable Diffusion** ผ่าน AUTOMATIC1111 และ **ComfyUI** ซึ่งทำให้กลายเป็น unified interface สำหรับทั้ง text และ image generation
ในด้าน **MCP (Model Context Protocol)** ซึ่งเป็น standard ที่กำหนดโดย Anthropic สำหรับการเชื่อมต่อ tool กับ LLM นั้น Open WebUI รองรับ native MCP support และ ecosystem ย่อยของโปรเจกต์เองยังมี **mcpo** (MCP-to-OpenAPI proxy) ซึ่งแปลง MCP server ให้กลายเป็น OpenAPI-compatible HTTP endpoint ทำให้เครื่องมือเดิมที่ไม่ได้รู้จัก MCP สามารถนำมาใช้ร่วมกับ Open WebUI ได้ทันที
ฟีเจอร์หลักของแพลตฟอร์มครอบคลุม RAG, web search integration, image generation, voice interaction, RBAC, plugin framework ที่เรียกว่า Pipelines, native MCP support, และ Python code execution ในเบราว์เซอร์ ความครบถ้วนเหล่านี้ทำให้ Open WebUI กลายเป็นตัวเลือกหลักสำหรับองค์กรและนักวิจัยที่ต้องการ AI workspace แบบ private และ self-hosted ที่ไม่ส่งข้อมูลออกสู่ภายนอก โดยเฉพาะในบริบทที่ข้อมูลมีความละเอียดอ่อนหรืออยู่ภายใต้ข้อกำหนดด้านความเป็นส่วนตัว
