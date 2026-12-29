---
url: "https://github.com/LibreChat-AI/LibreChat"
displayName: "LibreChat"
category: "LLM :: Apps & Tools"
tags:
  - "web-ui"
  - "self-hosted"
  - "model-providers"
summary: "Enhanced Self-Hosted AI Chat Platform"
addedDate: "2026-05-13"
---

**LibreChat** คือแพลตฟอร์ม chat ที่ใช้ AI แบบ open-source ซึ่งออกแบบมาเพื่อ self-hosting โดยมีแนวคิดหลักคือการรวม AI provider ชั้นนำทุกรายไว้ในอินเทอร์เฟซเดียว ชื่อ repository คือ `danny-avila/LibreChat` บน GitHub และได้รับความนิยมอย่างสูง โดย ณ ปัจจุบันมียอด star เกิน 33,800 และ fork กว่า 6,800 ราย ซึ่งสะท้อนให้เห็นถึงความต้องการของตลาดในเรื่อง AI interface ที่ไม่ผูกติดกับ vendor รายใดรายหนึ่ง
โปรเจกต์นี้ได้รับการพัฒนาโดย **Danny Avila** เป็นหลัก และมีผู้ร่วมพัฒนา (contributor) มากกว่า 340 ราย เผยแพร่ภายใต้ **MIT License** ซึ่งหมายความว่าสามารถนำไปใช้งาน ดัดแปลง หรือนำไปต่อยอดเชิงพาณิชย์ได้อย่างอิสระ โปรเจกต์นี้ได้รับการจัดอันดับใน ROSS Index ประจำ Q1 2024 ของ Runa Capital ในฐานะหนึ่งในโปรเจกต์ open-source ที่เติบโตเร็วที่สุด
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
LibreChat ถูกสร้างขึ้นในรูปแบบ **monorepo** โดย codebase ประกอบด้วยโค้ด **TypeScript** เป็นส่วนใหญ่ถึง 69.6% และ JavaScript อีก 29.2% โครงสร้างโปรเจกต์แบ่งออกเป็นไดเรกทอรีหลักสองส่วน ได้แก่ `api/` ซึ่งเป็น backend และ `client/` ซึ่งเป็น frontend โดยใช้ **Node.js** ฝั่ง server และ **React** ฝั่ง client
ฐานข้อมูลหลักที่รองรับคือ **MongoDB** สำหรับจัดเก็บข้อมูลการสนทนาและผู้ใช้ ร่วมกับ **MeiliSearch** สำหรับ full-text search engine ที่ทำให้ค้นหาประวัติการสนทนาได้ทันที นอกจากนี้ยังรองรับ **Redis** สำหรับการ scaling แบบ horizontal เพื่อรองรับการใช้งาน Resumable Streams และ session synchronization ข้ามอุปกรณ์
ส่วน **RAG API** ถูกแยกออกเป็น repository ต่างหาก (`danny-avila/rag_api`) ซึ่ง handle การ embed เอกสารและการ retrieve ข้อมูลแบบ vector-based เพื่อรองรับฟีเจอร์ "Chat with Files"
การ deploy รองรับหลายรูปแบบ ได้แก่ **Docker Compose** (แนะนำ), **npm** สำหรับ manual setup, และ Helm chart สำหรับ **Kubernetes** ซึ่งเห็นได้จากไดเรกทอรี `helm/` ในโปรเจกต์ นอกจากนี้ยังมี one-click deployment บนแพลตฟอร์มอย่าง Railway, Zeabur, และ Sealos
### การรองรับ AI Provider
จุดเด่นที่โดดเด่นที่สุดของ LibreChat คือความสามารถในการเชื่อมต่อกับ **AI provider ที่หลากหลายภายใน instance เดียว** โดยไม่ต้องใช้ proxy ระดับกลาง ระบบรองรับ API ของ **OpenAI** (รวมถึง Responses API และ GPT-5), **Anthropic** (Claude ทุกรุ่น), **Google** (Gemini และ Vertex AI), **AWS Bedrock**, **Azure OpenAI**, **Groq**, **Mistral**, **DeepSeek**, และ **OpenRouter** ซึ่งรวบรวม provider ต่าง ๆ ไว้อีกชั้นหนึ่ง
นอกจากนี้ยังรองรับ **Custom Endpoints** สำหรับ API ใด ๆ ที่ compatible กับ OpenAI format ทำให้สามารถเชื่อมต่อกับ **Ollama** (local LLM), **LM Studio**, **koboldcpp**, และ **together.ai** ได้ ผู้ใช้สามารถสลับระหว่าง model ต่าง ๆ ได้แม้กระทั่งระหว่างการสนทนาที่กำลังดำเนินอยู่
### ฟีเจอร์หลัก
### Agents และ MCP Integration
**LibreChat Agents** คือระบบ custom assistant แบบ no-code ที่ผู้ใช้สามารถสร้างและกำหนดค่าได้ โดยไม่ต้องเขียนโค้ด Agent แต่ละตัวสามารถติดตั้ง tools, file search, code execution, และ web search ได้อย่างอิสระ และมี **Agent Marketplace** สำหรับแชร์ agent ระหว่างผู้ใช้ในชุมชน
LibreChat เป็นหนึ่งในแอปพลิเคชันที่รองรับ **Model Context Protocol (MCP)** อย่างเป็นทางการ ซึ่งเป็น open standard ที่ Anthropic เสนอเพื่อให้ AI model เชื่อมต่อกับ external tool และ service ได้อย่างเป็นมาตรฐาน ผ่าน MCP ทำให้ Agent ใน LibreChat สามารถเรียกใช้งานบริการภายนอกได้อย่างยืดหยุ่น
### Code Interpreter API
ฟีเจอร์ **Code Interpreter** ของ LibreChat รองรับการ execute โค้ดในสภาพแวดล้อม sandboxed ที่ปลอดภัย รองรับภาษาโปรแกรม Python, Node.js (JavaScript/TypeScript), Go, C/C++, Java, PHP, Rust, และ Fortran ผู้ใช้สามารถอัปโหลดไฟล์ ประมวลผล และดาวน์โหลดผลลัพธ์ได้โดยตรงในหน้าต่าง chat
### RAG API และ Web Search
ระบบ **RAG API** ให้ผู้ใช้สามารถอัปโหลดเอกสารและ chat กับเนื้อหาในไฟล์ได้ โดยอาศัย retrieval-augmented generation ในส่วนของ **Web Search** ระบบรวม search provider, content scraper, และ result reranker เข้าด้วยกัน รองรับการกำหนดค่า **Jina Reranking** แบบ custom เพื่อให้ผลการค้นหาที่แม่นยำยิ่งขึ้น
### Artifacts และ Generative UI
ฟีเจอร์ **Code Artifacts** ช่วยให้ AI สามารถสร้าง React component, HTML page, และ Mermaid diagram ได้โดยตรงในหน้าต่าง chat ซึ่งเป็นการนำแนวคิด generative UI มาใช้จริงในบริบทของ conversational AI
### ระบบ Authentication และ Multi-User
LibreChat รองรับ **multi-user authentication** ในระดับ enterprise ได้แก่ **OAuth2**, **SAML**, **LDAP**, two-factor authentication, และ email login ผู้ดูแลระบบมี **Admin Panel** สำหรับจัดการผู้ใช้ ควบคุม token spend, และตั้งค่า automated moderation ซึ่งเหมาะสำหรับการ deploy ในองค์กรที่มีผู้ใช้หลายราย
### ฟีเจอร์ด้าน UX
ระบบ **Resumable Streams** ช่วยให้ response ของ AI สามารถ reconnect และทำงานต่อได้โดยอัตโนมัติหากการเชื่อมต่อหลุด รองรับการ sync ข้าม tab และข้ามอุปกรณ์ผ่าน Redis ฟีเจอร์ **Conversation Forking** ให้ผู้ใช้แยก branch การสนทนาออกไปเพื่อทดลองคำตอบในทิศทางต่าง ๆ และ **Presets** ให้บันทึก configuration ที่ใช้บ่อยและแชร์กับผู้ใช้อื่นได้
ส่วนด้าน **multimodal** รองรับการวิเคราะห์รูปภาพกับ model ที่ vision-capable และรองรับ **Speech-to-Text** และ **Text-to-Speech** ผ่าน OpenAI, Azure OpenAI, และ ElevenLabs
### การติดตั้ง
วิธีที่แนะนำและง่ายที่สุดคือผ่าน **Docker Compose** ซึ่งจะ spin up ทั้ง MongoDB, MeiliSearch, และ RAG API โดยอัตโนมัติ ขั้นตอนพื้นฐานคือ clone repository จาก GitHub, คัดลอกไฟล์ `.env.example` เป็น `.env` จากนั้นกรอก API key ของ provider ที่ต้องการ และรัน `docker compose up` เพียงเท่านี้ระบบก็พร้อมใช้งาน
สำหรับผู้ที่ต้องการ manual setup สามารถใช้ **npm** โดยต้องมี **Node.js v20.19+** และ MongoDB instance แยกต่างหาก ส่วน configuration หลักของระบบอยู่ในไฟล์ `librechat.yaml` ซึ่งใช้กำหนด endpoint, model list, feature flags, และการตั้งค่าต่าง ๆ อย่างละเอียด
### บริบทในระบบนิเวศ (Ecosystem)
LibreChat วางตำแหน่งตัวเองอยู่ในกลุ่ม **self-hosted AI chat frontend** ซึ่งเป็น segment ที่เติบโตรวดเร็วหลังจาก ChatGPT เปิดตัวในปลายปี 2022 โดยมีคู่แข่งหลักอย่าง **Open WebUI** (เน้น Ollama integration) และ **Chatbot UI** แต่ LibreChat แตกต่างตรงที่เน้นการรองรับ provider ที่หลากหลายและฟีเจอร์ระดับ enterprise
ในแง่ของ AI tooling ecosystem, LibreChat ทำหน้าที่เป็น **orchestration layer** ที่ประสาน provider, tool, และ agent เข้าด้วยกัน โดยรองรับทั้ง **LangChain** สำหรับ agent workflow และ **MCP** ในฐานะ protocol มาตรฐานสำหรับ tool integration ทำให้โปรเจกต์นี้ไม่เพียงแต่เป็น chat interface เท่านั้น แต่ยังเป็น **agentic AI platform** ที่ครบวงจรสำหรับการ deploy ในองค์กรที่ต้องการควบคุม data privacy และไม่ต้องการพึ่งพา SaaS ของ vendor รายใดรายหนึ่ง
