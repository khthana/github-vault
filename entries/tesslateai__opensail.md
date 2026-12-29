---
url: "https://github.com/TesslateAI/OpenSail"
displayName: "OpenSail"
category: "AI-Agent :: Frameworks & Platforms"
tags:
  - "ai-agents"
  - "self-hosted"
  - "kubernetes"
  - "workflow-automation"
summary: "สร้าง รัน และแชร์ AI-powered workspace agents"
addedDate: "2026-05-19"
---

**OpenSail** เป็น open-source platform สำหรับการสร้าง รัน และแชร์ AI-powered workspace agents รวมถึง applications โดยรองรับการทำงานร่วมกับโมเดล AI ได้ทุกประเภท ไม่ว่าจะเป็น self-hosted หรือ cloud-based โดยไม่มีการผูกมัดกับ vendor รายใดรายหนึ่ง (vendor lock-in) แนวคิดหลักของโปรเจกต์นี้คือการทำให้ agentic workflow กลายเป็นสิ่งที่องค์กรสามารถ deploy บน infrastructure ของตนเองได้อย่างสมบูรณ์ ทั้งในแง่ของ data sovereignty, ความยืดหยุ่นของโมเดล และโครงสร้างต้นทุน
### ผู้พัฒนา
OpenSail พัฒนาโดย **Tesslate** (ชื่อ GitHub organization คือ TesslateAI) ซึ่งเป็นบริษัทที่มุ่งเน้นด้าน AI infrastructure โปรเจกต์เปิดตัว public release ครั้งแรกในเวอร์ชัน v0.1.0 เมื่อต้นเดือนมีนาคม 2026 ใช้ **Apache 2.0 License** และมีการพัฒนาแบบ open-source อย่างแท้จริง ปัจจุบัน repository มีประมาณ 454 stars และ 80 forks ณ เวลาที่ตรวจสอบ
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
OpenSail มีสถาปัตยกรรมแบบหลายชั้นที่ออกแบบให้ทำงานข้ามสภาพแวดล้อมได้อย่างยืดหยุ่น โดยมีองค์ประกอบหลักดังนี้
### ภาษาและ Framework
Codebase ของโปรเจกต์ประกอบด้วย **Python 58.5%** สำหรับส่วน backend และ orchestrator, **TypeScript 28.5%** สำหรับ frontend และ SDK, **Go 7.6%** สำหรับ services บางส่วน และ Shell, HCL สำหรับ infrastructure scripting ส่วน desktop application สร้างด้วย **Tauri v2** (Rust-based framework) ซึ่งห่อหุ้ม FastAPI sidecar ที่ถูก freeze ด้วย PyInstaller เพื่อให้รันบนเครื่องผู้ใช้ได้โดยไม่ต้องพึ่ง external runtime
### Runtime และ Infrastructure
ระบบรองรับ **สามระดับ runtime** ต่อ project ได้แก่ Local (subprocess + SQLite + asyncio), Docker Compose และ Kubernetes สำหรับ production scale โดยเมื่อรันบน Kubernetes นั้น โปรเจกต์ใช้ **three-tier compute model** คือ Tier 0 สำหรับ file operations และ agent reasoning (near-zero cost), Tier 1 คือ warm ephemeral containers สำหรับ shell commands และ Tier 2 คือ full K8s namespaces สำหรับ multi-container environments พร้อม live preview
ส่วนที่โดดเด่นเป็นพิเศษคือ **custom CSI driver ที่สร้างบน BtrFS** (B-tree Filesystem) ซึ่งรองรับ snapshot-based filesystem management, S3-backed storage และ backup/restore อย่างครบครัน ทำให้ workspace ของแต่ละ project มีความ portable และ persistent แม้ container จะล่มหรือ network ขาด
### Agent Runtime
การเรียกใช้โมเดลทั้งหมดผ่าน **LiteLLM** เป็น abstraction layer กลาง ทำให้สามารถสลับระหว่าง provider ได้โดยไม่ต้องแก้ไข agent code ระบบรองรับ **Redis Streams** สำหรับ pub/sub และ gateway event routing, **context compaction** อัตโนมัติเมื่อ session ใช้ context window เกิน 80% (โดย compact ด้วย cheap model ก่อน) และ **progressive persistence** ที่ stream ทุก agent step ลง database แบบ real-time เพื่อให้ resume งานได้แม้ browser ปิดหรือ pod ล่ม
### Architecture Panel
เป็น **visual node-graph canvas** ที่สร้างบน React Flow ซึ่งทำหน้าที่เป็น single source of truth ของโปรเจกต์ทั้งหมด โดย render มาจาก `.tesslate/config.json` ไฟล์เดียว ทั้ง agent และมนุษย์สามารถอ่านและเขียนไฟล์นี้ได้พร้อมกัน node ประเภทต่างๆ บน canvas ครอบคลุม Container nodes, Browser preview nodes, Deployment target nodes และ Hosted agent nodes ส่วน edge type มีหลายประเภทตาม dependency เช่น `env_injection`, `http_api`, `database`, `cache`, `browser_preview` และ `deployment`
### ฟีเจอร์หลัก
### Workspace และ Snapshot System
workspace ทุกอันสร้างบน BtrFS ซึ่งทำให้สามารถ fork workspace ได้ภายในไม่กี่วินาที, roll back ไปยังจุดใดก็ได้ในประวัติ และ branch ออกจาก agent ที่กำลังทำงานเพื่อทดลองสิ่งใหม่โดยไม่กระทบ state เดิม โดยระบบเก็บสูงสุด 5 snapshots ต่อ project และรองรับ **hibernation** ระดับ volume คือเมื่อ hibernate project ทั้งหมด ระบบจะ snapshot shared volume แล้วทำลาย namespace และสามารถ restore ทุก container กลับมาพร้อมกันได้ [github](https://github.com/TesslateAI/OpenSail)
### Design Engineer
เป็นฟีเจอร์ live-editing canvas ที่รัน dev server ใน iframe แล้ว inject bridge script เข้าไปใน running app เพื่อให้สามารถ **click-to-source** ได้ ระบบใช้ **React Fiber tree** ในการ resolve DOM element ไปยัง component name, source file และ line number โดยไม่ต้องใช้ source maps รองรับ two-way sync ต่ำกว่า 100ms และ canvas edit จะถูกแปลงเป็น typed `CodeDiffRequest` objects แทนที่จะเป็น character patches ทำให้ agent เข้าใจ intent ของการแก้ไขได้
### Apps Marketplace และ Approval Pipeline
app บน OpenSail คือ versioned, immutable, manifest-described bundle ที่ build ใน workspace แล้ว publish ให้ผู้อื่น install ด้วย one-click ซึ่งแต่ละ install สร้าง isolated project ของตัวเองพร้อม volume และ container เป็นของตัวเอง ทุก version ที่ publish ต้องผ่าน **4-stage approval pipeline** ซึ่งประกอบด้วย automated agent scan (ตรวจ OAuth scope, code patterns, leaked secrets, vulnerabilities), sandbox evaluation กับ synthetic inputs, และ human review ก่อนเข้า public marketplace [github](https://github.com/TesslateAI/OpenSail)
### Connectors และ MCP Support
OpenSail รองรับ **MCP (Model Context Protocol)** natively ทำให้ agent เชื่อมต่อกับ external tools ได้ครอบคลุม เช่น Slack, Gmail, Google Drive, Linear, Jira, Notion, GitHub, Salesforce, HubSpot และอื่นๆ โดย MCP tool schemas จะถูก cache และ bridge เข้า agent's tool registry โดยอัตโนมัติ นอกจากนี้ยังรองรับ **communication gateways** ผ่านช่องทางต่างๆ เช่น Slack, Telegram, Discord, WhatsApp, Signal และ CLI WebSocket
### Skills System
Skills เป็น reusable capabilities ที่สามารถ attach กับ agent ใดก็ได้ โดยใช้ **progressive loading** คือโหลดเพียง lightweight catalog (ชื่อ + description) ไว้ใน context ก่อน แล้วดึง full skill body มาเมื่อ agent ตัดสินใจใช้งานจริง ทำให้ context window ไม่ถูกใช้โดยไม่จำเป็น
### Deployment Targets
รองรับ **22 deployment targets** ครอบคลุมทั้ง Serverless (Vercel, Netlify, Cloudflare Pages, Railway, Fly.io, Heroku, Render ฯลฯ), Static hosting (GitHub Pages, Firebase Hosting ฯลฯ), Container push (AWS App Runner, GCP Cloud Run, Azure Container Apps) และ Registry/Export (Docker Hub, GHCR) การ deploy ทำโดยการลาก edge จาก container node ไปยัง deployment target บน Architecture Panel
### การติดตั้ง
การติดตั้งแบบ local สำหรับ development นั้นทำผ่าน:
bash
`git clone https://github.com/TesslateAI/opensail.git<br>cd opensail<br>./install.sh`
แล้วเปิดใช้งานผ่าน `http://localhost:3000` สำหรับการ deploy บน Kubernetes cluster ของตัวเอง รองรับผ่าน Helm:
bash
`helm install opensail TesslateAI/opensail`
Desktop application สำหรับผู้ใช้ทั่วไปไม่ต้องการ Docker หรือ Kubernetes และสามารถเลือก runtime ได้ระหว่าง Local subprocess, Docker Compose หรือ Kubernetes ต่อ project ทั้งนี้ยังรองรับ **cloud pairing** คือ pair desktop กับ cloud instance ของ Tesslate หรือ self-hosted cluster เพื่อให้ build locally แต่ push ไป scale บน cloud ได้
### บริบทใน Ecosystem ที่เกี่ยวข้อง
OpenSail เข้ามาแข่งขันในพื้นที่เดียวกับ **Dify, Flowise, LangFlow** ในส่วนของ agentic workflow builder แต่จุดที่ต่างออกไปอย่างมีนัยสำคัญคือความลึกของ infrastructure layer โดยเฉพาะ BtrFS-backed workspace, Kubernetes-native multi-container isolation และ visual Architecture Panel ที่เป็น single source of truth ในด้าน self-hosting นั้นอยู่ในกลุ่มเดียวกับ **n8n** และ **Activepieces** แต่มีโฟกัสที่ agentic coding และ app publishing มากกว่า automation pipeline
ในแง่ **MCP ecosystem** นั้น OpenSail วางตัวเป็นทั้ง MCP client (ใช้ MCP tools จาก external servers) และกำลังพัฒนา **MCP Server** เพื่อให้ external agents เช่น Claude Code, Cursor หรือ Codex สามารถ connect มาใช้ compute และ tools บน OpenSail instance ได้ ซึ่งจะทำให้ OpenSail กลายเป็น infrastructure layer สำหรับ agent-to-agent interaction ในอนาคต
โดยรวม OpenSail มีจุดยืนที่ชัดเจนในการเป็น **"self-hosted agentic cloud"** ที่องค์กรสามารถ own ได้ทั้งหมด ตั้งแต่ infrastructure, data, model choice ไปจนถึง marketplace สำหรับ sharing internal agents ระหว่างทีม ซึ่งเป็น positioning ที่ตอบโจทย์องค์กรที่มีข้อกำหนดด้าน data governance หรือต้องการความยืดหยุ่นในการเลือกโมเดลและ provider
