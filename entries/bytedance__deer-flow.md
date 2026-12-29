---
url: "https://github.com/bytedance/deer-flow"
displayName: "DeerFlow"
category: "AI-Agent :: Frameworks & Platforms"
tags:
  - "agent-harnesses"
  - "deep-research"
  - "multi-agent"
summary: "Super Agent Harness โดย ByteDance"
addedDate: "2026-05-07"
---

**DeerFlow** (ย่อมาจาก **Deep Exploration and Efficient Research Flow**) คือ open-source **super agent harness** ที่พัฒนาโดย **ByteDance** บริษัทเทคโนโลยียักษ์ใหญ่สัญชาติจีน ผู้อยู่เบื้องหลัง TikTok และ Doubao โปรเจกต์นี้เผยแพร่บน GitHub ภายใต้สัญญาอนุญาต MIT และได้รับความสนใจจากชุมชนนักพัฒนาอย่างรวดเร็ว โดยสะสม star ได้กว่า 61,500 ครั้ง ณ ต้นปี 2026 และขึ้นสู่อันดับ 1 บน GitHub Trending ในวันที่ 28 กุมภาพันธ์ 2026 ภายหลังการเปิดตัว version 2.0
DeerFlow 2.0 ถือเป็น **การเขียนใหม่ตั้งแต่ต้น (ground-up rewrite)** ที่ไม่มีโค้ดร่วมกับ version 1.x เลย เดิมโปรเจกต์นี้เริ่มต้นในฐานะ Deep Research framework ที่เน้นการค้นคว้าข้อมูลอัตโนมัติ แต่ชุมชนผู้ใช้ได้ขยายขอบเขตการใช้งานออกไปกว้างกว่าที่คาด ทั้งการสร้าง data pipeline การสร้างสไลด์นำเสนอ การสร้าง dashboard และการทำ content workflow แบบอัตโนมัติ ซึ่งทำให้ทีมพัฒนาตระหนักว่าแกนแท้ของโปรเจกต์นี้คือ **harness** หรือโครงสร้างพื้นฐานที่ช่วยให้ agent สามารถทำงานได้จริง ไม่ใช่เพียง framework สำหรับงานวิจัย
### ผู้พัฒนาและต้นกำเนิด
โปรเจกต์นี้อยู่ภายใต้ organization **bytedance** บน GitHub และได้รับการสนับสนุนจาก **ByteDance Volcengine** แพลตฟอร์ม cloud ของ ByteDance ผู้พัฒนาหลักคือ **Daniel Walnut** และ **Henry Li** โดยมีนักพัฒนาจากชุมชน open-source ร่วมมีส่วนร่วมอีกจำนวนมาก ทีมพัฒนาแนะนำให้ใช้โมเดล Doubao-Seed-2.0-Code, DeepSeek v3.2 และ Kimi 2.5 เป็นพิเศษ สะท้อนถึงทิศทางการผลักดัน ecosystem ของ ByteDance เอง
นอกจากนี้ DeerFlow ยังรวม **InfoQuest** ซึ่งเป็น intelligent search และ crawling toolset ที่ BytePlus พัฒนาขึ้นมาใหม่ โดยให้บริการแบบ free online experience สำหรับผู้ที่ต้องการทดลองใช้
### สถาปัตยกรรมและเทคโนโลยีหลัก
DeerFlow 2.0 ถูกสร้างบน **LangGraph** และ **LangChain** ในฝั่ง backend และใช้ **TypeScript** ในฝั่ง frontend โดยโครงสร้าง codebase แบ่งออกเป็น directory หลักสองส่วนได้แก่ `backend/` และ `frontend/` ภาษาที่โดดเด่นในโปรเจกต์คือ Python (69.1%), TypeScript (19.1%), HTML (4.7%), Shell (2.3%) และ CSS (2.1%)
สถาปัตยกรรมการรันระบบมีสองรูปแบบหลัก ได้แก่ **Standard Mode** ซึ่งแยก Gateway API ออกจาก LangGraph server โดยทำงานรวม 4 กระบวนการ (frontend, gateway, langgraph, nginx) และ **Gateway Mode** (experimental) ที่รวม agent runtime เข้าไปใน Gateway API โดยตรง ลดลงเหลือ 3 กระบวนการ ซึ่งช่วยประหยัดทรัพยากรและลด cold start ได้อย่างมีนัยสำคัญ
ในด้าน sandbox หรือสภาพแวดล้อมการรันโค้ด DeerFlow รองรับ 3 โหมด ได้แก่ **Local Execution** ที่รันโดยตรงบน host machine, **Docker Execution** ที่แยก container เพื่อความปลอดภัย และ **Docker Execution with Kubernetes** ที่สเกลผ่าน provisioner service สำหรับ workload ขนาดใหญ่ รหัส `AioSandboxProvider` ใช้สำหรับโหมด container ส่วน `LocalSandboxProvider` ใช้สำหรับโหมดในเครื่อง โดย host bash ถูกปิดโดย default เพื่อความปลอดภัย
ระบบรองรับ **Model Context Protocol (MCP)** สำหรับการเชื่อมต่อกับ external tools และ services รวมถึงรองรับ OAuth token flow แบบ `client_credentials` และ `refresh_token` ด้วย สำหรับ model ระบบออกแบบให้ **model-agnostic** รองรับ provider ใดก็ได้ที่ implement OpenAI-compatible API ไม่ว่าจะเป็น OpenAI, Anthropic Claude, DeepSeek, Gemini ผ่าน OpenRouter หรือโมเดล local ผ่าน vLLM
### ฟีเจอร์หลัก
### Skills System
**Skills** คือ capability module หลักของ DeerFlow แต่ละ Skill ไม่ใช่โค้ดโดยตรง แต่คือไฟล์ Markdown ที่กำหนด workflow แนวปฏิบัติที่ดี และ reference ไปยังทรัพยากรสนับสนุน DeerFlow มี built-in skills สำหรับงานหลายประเภท เช่น research, report generation, slide creation, web page creation, image generation และ video generation Skills ถูกโหลดแบบ **progressive loading** คือโหลดเฉพาะเมื่องานต้องการ ไม่โหลดทั้งหมดพร้อมกัน เพื่อรักษา context window ให้มีประสิทธิภาพ
DeerFlow ยังมี **Claude Code Integration** ผ่าน skill `claude-to-deerflow` ที่ให้ผู้ใช้ Claude Code ส่ง research task, ตรวจสอบสถานะ และจัดการ thread ได้โดยตรงจาก terminal โดยไม่ต้องเปิด browser
### Sub-Agents และ Multi-Agent Orchestration
หัวใจของ DeerFlow 2.0 คือความสามารถในการ **สร้าง sub-agent แบบ dynamic** ในระหว่างการทำงาน Lead agent สามารถวิเคราะห์งานที่ซับซ้อนและแตกออกเป็น sub-agent หลายตัวที่ทำงานแบบ parallel โดยแต่ละ sub-agent มี context แยกจากกัน มี tool set เป็นของตัวเอง และมีเงื่อนไขการสิ้นสุดที่ชัดเจน เมื่อ sub-agent ทั้งหมดเสร็จสิ้น lead agent จะสังเคราะห์ผลลัพธ์ให้เป็นผลลัพธ์เดียวที่สอดคล้องกัน ไม่ว่าจะเป็น research report, website, หรือ slide deck ที่มี visual ที่สร้างโดย AI
### Sandbox และ Filesystem
DeerFlow มอบ **สภาพแวดล้อมการรันงานจริง** ให้กับ agent ไม่ใช่เพียงการ generate ข้อความ แต่ละ task ได้รับ filesystem view แยกต่างหากที่ประกอบด้วย `/mnt/user-data/uploads/` สำหรับไฟล์ input, `/mnt/user-data/workspace/` สำหรับ working directory ของ agent และ `/mnt/user-data/outputs/` สำหรับ deliverable สุดท้าย agent สามารถอ่าน เขียน และแก้ไขไฟล์ได้จริง รวมถึงรันคำสั่ง shell ได้ในสภาพแวดล้อมที่ isolated อย่างเหมาะสม
### Context Engineering
DeerFlow มีกลไก **Context Engineering** ที่จัดการกับปัญหา context window อย่างเป็นระบบ ระบบจะ summarize sub-task ที่เสร็จสิ้นแล้ว offload intermediate result ไปยัง filesystem และบีบอัดข้อมูลที่ไม่จำเป็นต้องใช้ในทันที ทำให้สามารถทำงานที่ใช้เวลาหลายนาทีถึงหลายชั่วโมงได้โดยไม่หมด context window นอกจากนี้ยังมี **Strict Tool-Call Recovery** ที่แก้ปัญหา tool call loop ที่ถูกขัดจังหวะกลางคัน โดยทำให้ history ยังคง valid สำหรับโมเดลที่ต้องการ `tool_call_id` ที่ถูกต้องตามลำดับ
### Long-Term Memory
ระบบ memory ของ DeerFlow ทำงานข้ามหลาย session โดยสร้าง persistent profile ของผู้ใช้จากรูปแบบการใช้งาน เช่น writing style, technical stack, และ recurring workflow ข้อมูล memory ถูกเก็บในเครื่องของผู้ใช้เอง ไม่ได้ส่งออกภายนอก และมีการกรอง duplicate fact เพื่อป้องกันการสะสมข้อมูลซ้ำข้ามหลาย session
### IM Channel Integration
DeerFlow รองรับการรับ task จาก messaging platform หลายประเภทโดยไม่ต้องใช้ public IP ได้แก่ **Telegram** (Bot API long-polling), **Slack** (Socket Mode), **Feishu/Lark** (WebSocket), **WeChat** (Tencent iLink), และ **WeCom** (WebSocket) แต่ละ channel รองรับการกำหนด session ที่แยกกันตาม user และรองรับ command พิเศษเช่น `/new`, `/models`, `/memory` และ `/help`
### การติดตั้ง
DeerFlow มี interactive setup wizard ผ่านคำสั่ง `make setup` ที่จะนำผู้ใช้ผ่านการเลือก LLM provider, web search provider และ execution mode โดยสร้างไฟล์ `config.yaml` และ `.env` ให้อัตโนมัติ กระบวนการนี้ใช้เวลาประมาณ 2 นาที นอกจากนี้ยังมีคำสั่ง `make doctor` สำหรับตรวจสอบความถูกต้องของ configuration ทุกเมื่อ
วิธีการ deploy มี 2 แนวทางหลัก แนวทางแรกคือ **Docker** (แนะนำ) ซึ่งใช้คำสั่ง `make docker-init` แล้วตามด้วย `make docker-start` สำหรับ development mode หรือ `make up` สำหรับ production mode แนวทางที่สองคือ **Local Development** โดยรัน `make install` เพื่อติดตั้ง dependencies และ `make dev` เพื่อเริ่มบริการทั้งหมด ระบบต้องการ Python 3.12+, Node.js 22+ และ pnpm โดยมีตัวเลขทรัพยากรขั้นต่ำที่แนะนำคือ 4 vCPU, 8 GB RAM สำหรับ local development และ 8 vCPU, 16 GB RAM สำหรับ Docker
สำหรับผู้ที่ใช้ coding agent เช่น Claude Code, Cursor หรือ Windsurf สามารถสั่งให้ agent ติดตั้ง DeerFlow ด้วยประโยคเดียวโดยอ้างถึงไฟล์ `Install.md` จาก repository โดยตรง
### Observability และ Tracing
DeerFlow รองรับการ trace ผ่าน **LangSmith** และ **Langfuse** ทั้งสองระบบสามารถเปิดใช้งานพร้อมกันได้ โดยระบบจะ attach tracing callback ของทั้งสองพร้อมกันและรายงาน model activity ไปยังทั้งสองแพลตฟอร์มในเวลาเดียวกัน ช่วยให้นักพัฒนามีทางเลือกในการ monitor LLM call, agent run และ tool execution อย่างละเอียด
### Embedded Python Client
DeerFlow ยังมี **DeerFlowClient** ที่ให้นักพัฒนาสามารถ embed ความสามารถของ agent ลงในโปรแกรม Python โดยตรง โดยไม่ต้องรัน HTTP service แยก client นี้ return schema เดียวกับ HTTP Gateway API ทำให้สามารถสลับระหว่าง embedded mode และ service mode ได้โดยไม่ต้องเปลี่ยนโค้ด และ method ทุกตัวที่ return dict ได้รับการตรวจสอบกับ Gateway Pydantic model ใน CI เพื่อให้มั่นใจว่า API ทั้งสองรูปแบบสอดคล้องกันเสมอ
### บริบทใน Ecosystem
DeerFlow อยู่ในกลุ่มเดียวกับ **super agent frameworks** ยุคใหม่ที่ไม่เพียงจัดการ prompt เท่านั้น แต่มอบ **execution environment** ให้กับ agent ด้วย ในเชิงการออกแบบ DeerFlow มีแนวคิดใกล้เคียงกับ **Manus** และ **OpenHands** ที่เน้น agent ที่มี computer use capability แต่ DeerFlow เลือกใช้ LangGraph เป็น orchestration engine ซึ่งต่างจากบางโปรเจกต์ที่สร้าง orchestration layer เอง การพึ่งพา LangGraph ทำให้ DeerFlow ได้รับประโยชน์จาก ecosystem ของ LangChain ทั้งหมด รวมถึง tool integration และ memory module ที่มีอยู่แล้ว
ในเชิง business DeerFlow สะท้อนให้เห็นถึงกลยุทธ์ของ ByteDance ในการสร้าง open-source tools ที่เชื่อมต่อกับ Volcengine cloud platform ของตนเอง ทั้งในแง่ของการแนะนำโมเดล Doubao และการผลักดัน InfoQuest search toolset ซึ่งอาจส่งผลให้เกิด **vendor lock-in** ในระยะยาวสำหรับผู้ที่เลือกใช้ ecosystem ของ ByteDance เต็มรูปแบบ อย่างไรก็ตาม สถาปัตยกรรมที่ model-agnostic ของ DeerFlow ยังคงเปิดโอกาสให้ผู้ใช้เชื่อมต่อกับ LLM ของผู้ให้บริการรายอื่นได้อย่างอิสระ
