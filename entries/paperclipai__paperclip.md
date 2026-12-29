---
url: "https://github.com/paperclipai/paperclip"
displayName: "Paperclip"
category: "AI-Agent :: Frameworks & Platforms"
tags:
  - "multi-agent"
  - "ai-agents"
  - "openclaw"
  - "cost-control"
summary: "ถ้า OpenClaw คือ employee, Paperclip คือ company\""
addedDate: "2026-05-27"
---

**Paperclip** คือ open-source platform สำหรับ **orchestrate** ทีม AI agents ให้ทำงานร่วมกันเสมือนบริษัท โดย repository อยู่ภายใต้ organization `paperclipai` บน GitHub ได้รับ license แบบ MIT และเผยแพร่ในปี 2026 ปัจจุบันได้รับ star มากกว่า 67,000 ดาว และมี fork กว่า 12,400 ครั้ง ซึ่งบ่งชี้ถึงการเติบโตอย่างรวดเร็วในชุมชน open-source
แนวคิดหลักของโปรเจกต์ถูกนิยามไว้ชัดเจนว่า *"ถ้า OpenClaw คือ employee, Paperclip คือ company"* กล่าวคือ เครื่องมืออย่าง Claude Code หรือ OpenClaw ทำหน้าที่เป็น agent ผู้ปฏิบัติงาน ขณะที่ Paperclip ทำหน้าที่เป็น **control plane** ที่ควบคุมภาพรวมขององค์กร ตั้งแต่การกำหนดเป้าหมาย การมอบหมายงาน ไปจนถึงการตรวจสอบต้นทุนและการกำกับดูแล
### ผู้พัฒนาและบริบทของโปรเจกต์
โปรเจกต์นี้พัฒนาโดย organization ชื่อ **paperclipai** โดยมีผู้ร่วมพัฒนาหลายราย และเปิดให้ community มีส่วนร่วมผ่าน CONTRIBUTING.md ช่องทาง Discord และ GitHub Discussions โดยเป็นโปรเจกต์ที่ self-hosted อย่างสมบูรณ์ ไม่บังคับให้สมัครบัญชีกับ Paperclip เพื่อใช้งาน
### สถาปัตยกรรมและเทคโนโลยี
Paperclip สร้างด้วย **TypeScript** เป็นหลัก (ประมาณ 97.8% ของ codebase) โดยมีโครงสร้างเป็น **monorepo** ที่บริหารจัดการด้วย **pnpm workspace** ประกอบด้วยส่วนสำคัญสองส่วนคือ **Node.js server** และ **React UI** ฝั่ง server ใช้ **PostgreSQL** เป็น database โดยมีการ embed ฐานข้อมูลไว้ภายในโดยอัตโนมัติสำหรับการใช้งานแบบ local ไม่จำเป็นต้องตั้งค่าแยก และรองรับ PostgreSQL ภายนอกสำหรับ production deployment
สถาปัตยกรรมภายในแบ่งออกเป็น subsystem หลัก 12 ชุด ได้แก่ Identity & Access, Org Chart & Agents, Work & Task System, Heartbeat Execution, Workspaces & Runtime, Governance & Approvals, Budget & Cost Control, Routines & Schedules, Plugins, Secrets & Storage, Activity & Events และ Company Portability ทั้งหมดนี้ทำงานอยู่บน server layer เดียว และรับการเชื่อมต่อจาก agents หลายประเภท เช่น Claude Code, OpenAI Codex, CLI tools อย่าง Cursor หรือ Bash รวมถึง HTTP/webhook bots
### ฟีเจอร์หลัก
**Heartbeat Execution** คือกลไกสำคัญที่ทำให้ agents ทำงานได้โดยอัตโนมัติตามตารางเวลาที่กำหนด agent จะ "ตื่น" ตามกำหนด ตรวจสอบงานที่ได้รับมอบหมาย และดำเนินการต่อ โดยสามารถส่งต่องาน (delegation) ขึ้นหรือลงตาม org chart ได้ตามความเหมาะสม
**Goal Alignment** ทำให้ทุก task ที่ agent ดำเนินการสามารถ trace กลับไปยัง mission ของบริษัทได้ ซึ่งหมายความว่า agent ไม่ได้รับเพียง title ของงาน แต่รับ context ทั้งสายตั้งแต่ระดับ company goal ลงมาถึงระดับ issue เพื่อให้ตัดสินใจได้อย่างสอดคล้อง
**Budget & Cost Control** ติดตามการใช้ token และต้นทุนในระดับละเอียด ทั้งแยกตาม company, agent, project, goal, issue, provider และ model รวมถึงมีกลไก hard stop ที่หยุด agent โดยอัตโนมัติเมื่อถึงเพดาน budget ป้องกันค่าใช้จ่ายที่เกินควบคุม
**Governance & Approvals** ให้ผู้ใช้ทำหน้าที่เป็น "board" ในการอนุมัติหรือปฏิเสธ strategy ที่ agent เสนอ สามารถ pause, resume หรือ terminate agent ได้ทุกเมื่อ พร้อมทั้งมี audit log แบบ immutable บันทึกทุกการตัดสินใจ
**Multi-Company Isolation** รองรับการรัน deployment เดียวแต่บริหาร บริษัทได้หลายบริษัท โดย data ของแต่ละบริษัทแยกกันอย่างสมบูรณ์ นอกจากนี้ยังมีฟีเจอร์ **Company Portability** ที่ให้ export/import ทั้งองค์กร รวม agents, skills, projects, routines และ issues พร้อม secret scrubbing อัตโนมัติ
**Plugin System** เป็น extensible architecture ที่ให้นักพัฒนาเพิ่มความสามารถใหม่โดยไม่ต้อง fork repository หลัก plugin ทำงานแบบ out-of-process worker และเข้าถึง host services ได้ผ่าน capability-gated interface
**Skills Manager** ซึ่งสังเกตได้จากโครงสร้าง directory ที่มีทั้ง `.claude/skills` และ `.agents/skills` บ่งชี้ว่าระบบรองรับ runtime skill injection ให้ agents เรียนรู้ workflow ของ Paperclip และ context ของโปรเจกต์ได้ในขณะ runtime
### การติดตั้ง
วิธีที่เร็วที่สุดคือผ่าน **npx** โดยไม่ต้อง clone repository:
bash
`npx paperclipai onboard --yes`
คำสั่งนี้จะสร้าง configuration ในโหมด trusted local loopback สำหรับใช้งานบนเครื่องเดียว หากต้องการเข้าถึงผ่าน network เช่น ผ่าน LAN หรือ Tailscale ให้ระบุ `--bind lan` หรือ `--bind tailnet` เพิ่มเติม ระบบจะสร้าง PostgreSQL database แบบ embedded โดยอัตโนมัติ ต้องการเพียง **Node.js 20+** และ **pnpm 9.15+** เป็น prerequisite
สำหรับการติดตั้งแบบ manual จาก source:
bash
`git clone https://github.com/paperclipai/paperclip.git<br>cd paperclip<br>pnpm install<br>pnpm dev`
API server จะเปิดที่ port 3100 โดย default
### บริบทใน Ecosystem
Paperclip วางตัวเองในฐานะ **orchestration layer** ที่อยู่เหนือ agent tools ทั้งหมด ไม่ว่าจะเป็น Claude Code, OpenAI Codex, Cursor, OpenClaw หรือแม้แต่ bash scripts ธรรมดา แนวคิดนี้แตกต่างจาก agent framework อย่าง LangGraph หรือ AutoGen ตรงที่ Paperclip ไม่ได้กำหนดวิธีสร้าง agent แต่กำหนดวิธีบริหารองค์กรที่ประกอบด้วย agents เหล่านั้น
ในระบบนิเวศของ **agentic AI** ปี 2026 ที่ผู้ใช้มักเผชิญปัญหาการจัดการ agent หลายตัวพร้อมกัน Paperclip แก้ปัญหาเชิงองค์กรที่ tools ระดับ agent ไม่ได้ออกแบบมารองรับ ได้แก่ การกำหนด org chart, การจัดการงบประมาณ, การตรวจสอบ governance, และการรักษา context ข้ามการทำงานหลาย session
โปรเจกต์นี้ยังมีแนวทาง **Clipmart** ที่กำลังจะเปิดตัว ซึ่งจะเป็น marketplace ที่ให้ผู้ใช้ download และ deploy "บริษัท" ทั้งบริษัทที่มี org structure, agent configs และ skills ครบชุดด้วยคลิกเดียว ซึ่งหากเกิดขึ้นจริงจะเป็นจุดเปลี่ยนสำคัญของ ecosystem ในการ share และ reuse agentic workflows ในระดับองค์กร




