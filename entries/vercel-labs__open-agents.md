---
url: "https://github.com/vercel-labs/open-agents"
displayName: "Open Agents"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "coding-agents"
  - "templates"
summary: "สร้างและรัน background coding agent บนโครงสร้างพื้นฐานของ Vercel"
addedDate: "2026-05-02"
---

**Open Agents** คือ open-source reference application สำหรับการสร้างและรัน background coding agent บนโครงสร้างพื้นฐานของ Vercel ตัวโปรเจกต์ครอบคลุม stack ทั้งหมดในระบบเดียวตั้งแต่ **web UI**, **agent runtime**, **sandbox orchestration** ไปจนถึง **GitHub integration** เพื่อให้ผู้ใช้สามารถส่ง prompt แล้วได้รับ code changes กลับมาโดยไม่ต้องพึ่งพาเครื่องของตนเองในกระบวนการนั้นเลย Repository นี้ออกแบบให้ fork แล้วนำไปดัดแปลง ไม่ใช่ให้ใช้เป็น black box
### ผู้พัฒนาและที่มา
โปรเจกต์นี้อยู่ภายใต้ organization **vercel-labs** ซึ่งเป็น experimental arm ของ **Vercel** บริษัทผู้พัฒนาแพลตฟอร์มสำหรับ frontend deployment และ serverless infrastructure ที่เป็นที่รู้จักกันดีในวงการ Next.js ตัวโปรเจกต์ถูกปล่อยเป็น open source ภายใต้ **MIT License** โดย ณ เวลาที่ศึกษา repository มี star มากกว่า 3,800 และ fork มากกว่า 400 ซึ่งสะท้อนความสนใจจากชุมชนนักพัฒนาในระดับที่มีนัยสำคัญ Codebase เขียนด้วย **TypeScript** เกือบทั้งหมด (99.3%)
### สถาปัตยกรรมหลัก
Open Agents ใช้โมเดล **three-layer separation** ที่ชัดเจน โดยแต่ละชั้นมีหน้าที่และ lifecycle เป็นของตัวเอง ดังนี้
`Web → Agent Workflow → Sandbox VM`
**ชั้นแรก (Web Layer)** คือ Next.js application ที่ดูแลเรื่อง authentication, session management, chat UI และ real-time streaming ไปยังผู้ใช้
**ชั้นที่สอง (Agent Layer)** คือ durable workflow ที่รันบน Vercel โดยใช้ **Vercel Workflow SDK** เป็น backbone ทำให้ agent สามารถทำงานข้ามหลาย workflow steps โดยไม่ถูกตัดจากการ timeout ของ request ปกติ
**ชั้นที่สาม (Sandbox Layer)** คือ isolated virtual machine สำหรับ execute code จริง ซึ่งมี filesystem, shell, git, dev server และ preview port
**การตัดสินใจทางสถาปัตยกรรมที่สำคัญที่สุด** ของโปรเจกต์นี้คือ agent ไม่ได้รันอยู่ภายใน sandbox VM แต่รันอยู่ภายนอกและสื่อสารกับ sandbox ผ่าน tool calls เช่น file read, file edit, search และ shell command การแยกนี้ทำให้ lifecycle ของ agent และ sandbox เป็นอิสระต่อกัน สามารถ hibernate และ resume ได้แยกกัน รวมทั้งยังทำให้การเปลี่ยน model provider หรือ sandbox implementation ในอนาคตทำได้โดยไม่ต้องแก้ส่วนอื่น
### เทคโนโลยีที่ใช้
โปรเจกต์ใช้ **Turborepo** เป็น monorepo build system ซึ่งแบ่ง packages ออกเป็น 4 ส่วนหลักตามโครงสร้าง repository ดังนี้
- `apps/web` — Next.js application ครอบคลุม workflow, auth, chat UI
- `packages/agent` — agent implementation, tools, subagents, skills
- `packages/sandbox` — sandbox abstraction และ Vercel sandbox integration
- `packages/shared` — shared utilities
ฝั่ง runtime ใช้ **Bun** เป็น package manager และ JavaScript runtime **Vercel Sandbox** ใช้ **Firecracker microVM** เป็น underlying technology สำหรับ isolated execution ซึ่งรองรับ snapshot-based resume อันเป็นคุณสมบัติสำคัญที่ทำให้ sandbox สามารถ hibernate เมื่อไม่มี activity แล้ว restore กลับมาได้อย่างรวดเร็ว Sandbox expose ports `3000`, `5173`, `4321` และ `8000` ตามลำดับ
ในส่วนของ model รองรับทั้ง **Anthropic Claude** (รวม adaptive thinking) และ **OpenAI** (รวม encrypted reasoning content) สะท้อนการออกแบบที่ไม่ผูกกับ provider ใดเป็นการเฉพาะ
### ฟีเจอร์หลัก
Open Agents มาพร้อมความสามารถที่ครบวงจรสำหรับ coding workflow โดย **chat-driven coding agent** รับ prompt แล้ว orchestrate การทำงานผ่าน tools หลากหลายชนิด ได้แก่ file manipulation (read, write, edit), bash shell execution, search (grep/glob), web fetching, task management และ skills
**Skills System** คือหนึ่งในฟีเจอร์ที่โดดเด่นของโปรเจกต์นี้ ระบบ skill ทำงานโดยสแกนหาไฟล์ `SKILL.md` ภายใน sandbox เพื่อโหลด domain-specific knowledge ซึ่งแบ่งเป็น **Global Skills** ที่แพลตฟอร์มจัดเตรียมไว้ และ **Project-Level Skills** ที่ผู้ใช้กำหนดเองในแต่ละ repository วิธีการนี้ทำให้ agent สามารถปฏิบัติตาม framework-specific conventions หรือ internal design system ของแต่ละโปรเจกต์ได้โดยอัตโนมัติ
**Durable execution** ผ่าน Workflow SDK ทำให้แต่ละ agent turn สามารถแตกออกเป็นหลาย persisted steps และสามารถ reconnect กลับมาที่ stream เดิมได้หากการเชื่อมต่อขาดหายไประหว่างทาง ระบบยังรองรับ cancellation ของ run ที่กำลังดำเนินอยู่ได้ด้วย
ด้าน GitHub integration รองรับทั้ง repo cloning, branch creation, auto-commit, auto-push และ **Pull Request creation** หลังจาก run สำเร็จ ซึ่งเป็น preference-driven feature ไม่ใช่พฤติกรรม default นอกจากนี้ยังมี **session sharing** ผ่าน read-only link และ **voice input** ผ่าน ElevenLabs transcription API
### การติดตั้งและ Environment Variables
### สำหรับ local development
bash
`bun install<br>cp apps/web/.env.example apps/web/.env<br># แก้ไข .env ให้ครบ<br>bun run web`
### Environment Variables ที่จำเป็น
ระบบแบ่ง environment variables ออกเป็น 3 ระดับตามความจำเป็น
**ขั้นต่ำสุดสำหรับ boot** ต้องการเพียง `POSTGRES_URL` สำหรับฐานข้อมูล (แนะนำ **Neon** PostgreSQL) และ `JWE_SECRET` สำหรับ session encryption
**สำหรับการ sign in และใช้งานจริง** ต้องเพิ่ม `ENCRYPTION_KEY` สำหรับเข้ารหัส token รวมทั้ง `NEXT_PUBLIC_VERCEL_APP_CLIENT_ID` และ `VERCEL_APP_CLIENT_SECRET` ซึ่งได้มาจากการสร้าง **Vercel OAuth App**
**สำหรับ GitHub integration เต็มรูปแบบ** ต้องสร้าง **GitHub App** แยกต่างหากและกรอก `GITHUB_APP_ID`, `GITHUB_APP_PRIVATE_KEY`, `GITHUB_CLIENT_SECRET`, `NEXT_PUBLIC_GITHUB_CLIENT_ID`, `NEXT_PUBLIC_GITHUB_APP_SLUG` และ `GITHUB_WEBHOOK_SECRET`
ส่วน **optional variables** ได้แก่ `REDIS_URL` หรือ `KV_URL` สำหรับ skills metadata cache (ถ้าไม่กำหนดระบบจะ fallback เป็น in-memory), `VERCEL_SANDBOX_BASE_SNAPSHOT_ID` สำหรับกำหนด base snapshot ที่กำหนดเอง และ `ELEVENLABS_API_KEY` สำหรับ voice input
### สำหรับ deploy บน Vercel
กระบวนการ deploy แนะนำให้ fork repository แล้วสร้าง PostgreSQL database ก่อน จากนั้นสร้าง secrets ด้วย `openssl` แล้ว import repo เข้า Vercel ขั้นตอนที่ซับซ้อนที่สุดคือการตั้งค่า Vercel OAuth App และ GitHub App ซึ่งต้องกำหนด callback URL ให้ถูกต้อง (`/api/auth/vercel/callback` และ `/api/github/app/callback` ตามลำดับ) โปรเจกต์ยังมีปุ่ม **Deploy with Vercel** ที่ช่วย provision Neon PostgreSQL และ Upstash KV ได้อัตโนมัติในขั้นตอนเดียว
### บริบทใน Ecosystem ที่เกี่ยวข้อง
Open Agents อยู่ในจุดตัดของสองกระแสหลักในวงการ AI infrastructure ปัจจุบัน ได้แก่ **agentic compute** และ **cloud-native development tools**
ในแง่ของ Vercel ecosystem ตัวโปรเจกต์เป็นการนำ Vercel Workflow, Vercel Sandbox และ Vercel AI SDK มาประกอบเข้าด้วยกันให้เป็น working system ซึ่ง Vercel มองว่าเป็นส่วนหนึ่งของ **agentic infrastructure** ที่ให้ developer เห็นว่าผลิตภัณฑ์ทั้งหมดทำงานร่วมกันอย่างไร
ในแง่ของ market positioning Open Agents อยู่ในกลุ่มเดียวกับ **Devin**, **GitHub Copilot Workspace** และ **Cursor** แต่มีจุดต่างที่ชัดเจนคือเป็น fully open source และออกแบบให้ self-host ได้ ผู้ที่นำไปใช้จะสามารถปรับแต่ง agent behavior, เปลี่ยน model provider หรือขยาย skill system ได้อย่างเต็มที่โดยไม่ติด vendor lock-in
ที่น่าสังเกตคือโปรเจกต์นี้ยังมีไฟล์ `AGENTS.md` และ `CLAUDE.md` ซึ่งเป็นแนวปฏิบัติสำหรับ AI coding assistant ที่จะทำงานกับ codebase นี้เอง สะท้อนแนวคิด **agent-native development** ที่ repository ถูกออกแบบให้ทั้ง human developer และ AI agent อ่านและทำงานด้วยได้อย่างราบรื่นพร้อมกัน
