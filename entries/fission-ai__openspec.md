---
url: "https://github.com/Fission-AI/OpenSpec"
displayName: "OpenSpec"
category: "AI-Coding :: Workflows & Orchestration"
tags:
  - "spec-driven-development"
  - "coding-agents"
  - "workflows"
summary: "Spec-Driven Development Framework สำหรับ AI Coding Assistants"
addedDate: "2026-05-27"
---

**OpenSpec** คือ open-source framework ที่นำแนวคิด **Spec-Driven Development (SDD)** มาประยุกต์ใช้กับกระบวนการพัฒนาซอฟต์แวร์ร่วมกับ AI coding assistants โดยตรง ปัญหาที่โปรเจกต์นี้มุ่งแก้ไขคือความไม่แน่นอนของผลลัพธ์ที่เกิดขึ้นเมื่อนักพัฒนาสั่งงาน AI ผ่าน chat history เพียงอย่างเดียว โดยไม่มี specification ที่ชัดเจนรองรับ ซึ่งมักนำไปสู่การเขียนโค้ดที่ไม่ตรงกับความต้องการ และต้องวนซ้ำแก้ไขอยู่เสมอ
OpenSpec แก้ปัญหานี้โดยแทรก **spec layer** ที่มีน้ำหนักเบาเข้าไปในกระบวนการ ทำให้นักพัฒนาและ AI ตกลงกันเรื่อง requirement ก่อนที่จะเขียนโค้ดจริง ปรัชญาของโปรเจกต์สรุปได้ในสี่หลักการ ได้แก่ "fluid not rigid" (ไม่มี phase gate บังคับ), "iterative not waterfall" (รองรับการเปลี่ยนแปลง requirement ระหว่างทาง), "easy not complex" (setup น้อย ceremony น้อย), และ "brownfield-first" (ออกแบบมาสำหรับ codebase ที่มีอยู่แล้ว ไม่ใช่แค่โปรเจกต์ใหม่)
### ผู้พัฒนาและสถานะโปรเจกต์
โปรเจกต์พัฒนาโดย **Fission-AI** ซึ่งเป็น organization บน GitHub ที่มุ่งเน้นด้าน AI-assisted software development tooling ณ ปัจจุบัน repository มี **star มากกว่า 46,000** และ **fork มากกว่า 3,300** นับเป็นโปรเจกต์ที่ได้รับความสนใจสูงมากในระยะเวลาอันสั้น เผยแพร่ภายใต้ **MIT License** และ publish เป็น npm package ชื่อ `@fission-ai/openspec` ปัจจุบันอยู่ที่ version 1.3.1
### สถาปัตยกรรมและโครงสร้างหลัก
OpenSpec ทำงานโดยจัดการไฟล์ภายในโฟลเดอร์ `openspec/` ในโปรเจกต์ของนักพัฒนา โดยแบ่งออกเป็นสองพื้นที่หลัก
**`openspec/specs/`** คือ source of truth ของระบบ ซึ่งเก็บ specification ที่อธิบายพฤติกรรมปัจจุบันของระบบ จัดระเบียบตาม domain เช่น `auth/`, `payments/`, `notifications/` แต่ละ spec เขียนในรูปแบบ requirement และ scenario โดยใช้ **RFC 2119 keywords** (SHALL, MUST, SHOULD) เพื่อระบุระดับความสำคัญ และใช้ Given/When/Then format สำหรับ scenario ที่ตรวจสอบได้จริง
**`openspec/changes/`** คือพื้นที่สำหรับ proposed modification แต่ละ change จะอยู่ใน folder ของตนเอง ประกอบด้วย artifacts ได้แก่ `proposal.md` (ทำไมและอะไร), `design.md` (สถาปัตยกรรมและแนวทาง), `tasks.md` (checklist การ implement), และ `specs/` ซึ่งเก็บ **delta specs** ที่ระบุเฉพาะส่วนที่เปลี่ยนแปลง (ADDED / MODIFIED / REMOVED) แทนที่จะเขียน spec ทั้งหมดใหม่
แนวคิด **delta spec** นี้เป็นจุดแตกต่างสำคัญจาก framework อื่น เนื่องจากช่วยให้ทำงานบน codebase ที่มีอยู่แล้วได้อย่างมีประสิทธิภาพ และสามารถทำงาน change หลายอันพร้อมกันโดยไม่เกิด conflict
**Schema** คืออีกหนึ่งแนวคิดสำคัญ ซึ่งกำหนด dependency graph ระหว่าง artifact ว่าต้องสร้างอะไรก่อนหลัง default schema ชื่อ `spec-driven` กำหนดลำดับ proposal → specs → design → tasks และรองรับการสร้าง custom schema สำหรับ workflow เฉพาะทีม
### เทคโนโลยีที่ใช้
OpenSpec พัฒนาด้วย **TypeScript** เป็นหลัก (98.9% ของ codebase) สร้างเป็น **CLI tool** ที่ติดตั้งผ่าน npm และ support package manager อื่น ได้แก่ pnpm, yarn, bun รวมถึง Nix สำหรับ reproducible environment ใช้ **Vitest** เป็น test framework และ **ESLint** สำหรับ code quality รองรับ **GitHub Actions** สำหรับ CI/CD pipeline มี `.devcontainer` configuration สำหรับ GitHub Codespaces และ container-based development และรองรับ AI coding assistants มากกว่า 25 เครื่องมือผ่านกลไก slash commands
### ฟีเจอร์หลักและ Workflow
กระบวนการทำงานหลักของ OpenSpec ผ่าน slash commands ที่ขึ้นต้นด้วย `/opsx:` ซึ่ง inject เข้าไปใน context ของ AI tool ที่นักพัฒนาใช้งานอยู่
**Core workflow** ใช้เพียงสามคำสั่ง: `/opsx:propose "<idea>"` เพื่อสร้าง change folder พร้อม artifacts, `/opsx:apply` เพื่อให้ AI ลงมือ implement tasks ตาม checklist, และ `/opsx:archive` เพื่อ merge delta specs เข้าสู่ main specs และย้าย change ไปยัง `changes/archive/` พร้อม date prefix
**Expanded workflow** เพิ่ม commands เช่น `/opsx:new`, `/opsx:continue`, `/opsx:ff` (fast-forward), `/opsx:verify` (ตรวจสอบว่า implementation ตรงกับ spec), `/opsx:bulk-archive`, และ `/opsx:onboard` สำหรับการใช้งานขั้นสูง
**Dashboard** คือ UI ที่แสดงภาพรวมของ changes ทั้งหมดใน workspace ช่วยให้ติดตามสถานะ feature ต่าง ๆ ได้ในมุมมองเดียว
OpenSpec ยังรองรับ **community schemas** ที่เป็น third-party schema bundle จาก repository ภายนอก ซึ่งทำหน้าที่คล้ายกับ extension catalog เพื่อ integrate กับ tool อื่น ๆ ใน ecosystem
### การติดตั้งและเริ่มต้นใช้งาน
ข้อกำหนดพื้นฐานคือ **Node.js 20.19.0 ขึ้นไป** การติดตั้งทำผ่าน npm ด้วยคำสั่ง `npm install -g @fission-ai/openspec@latest` จากนั้น navigate ไปยังโฟลเดอร์โปรเจกต์และรันคำสั่ง `openspec init` เพื่อ initialize structure ขั้นตอนนี้จะสร้างโฟลเดอร์ `openspec/` พร้อม agent instructions ที่เหมาะสมกับ AI tool ที่เลือก จากนั้นเปิด AI coding assistant และพิมพ์ `/opsx:propose <feature>` เพื่อเริ่ม workflow
ทีมผู้พัฒนาแนะนำให้ใช้ **high-reasoning models** เช่น Claude Opus หรือ GPT รุ่นสูง สำหรับขั้นตอน planning และ implementation และแนะนำให้รักษา **context hygiene** โดย clear context ก่อนเริ่ม implementation session ใหม่ เพื่อให้ AI มีความแม่นยำสูงสุด
### บริบทใน Ecosystem ที่เกี่ยวข้อง
OpenSpec อยู่ในกลุ่ม **AI-native development workflow tools** ที่กำลังเติบโตอย่างรวดเร็ว ผู้พัฒนาได้เปรียบเทียบ OpenSpec กับคู่แข่งหลักสองรายอย่างชัดเจน ได้แก่ **GitHub Spec Kit** ซึ่งมี phase gate เข้มงวดและต้องการ Python setup ซึ่ง OpenSpec มองว่าหนักเกินไป และ **AWS Kiro** ซึ่งทรงพลังแต่ lock ผู้ใช้ไว้กับ IDE และ model เฉพาะของตน ขณะที่ OpenSpec เน้นความเป็น tool-agnostic และทำงานร่วมกับ AI assistant ที่นักพัฒนามีอยู่แล้ว
ในบริบทของ **Context Engineering** ซึ่งเป็นศาสตร์ว่าด้วยการจัดการ context ให้กับ AI อย่างมีประสิทธิภาพ OpenSpec ทำหน้าที่เป็น structured context provider ที่ช่วยให้ AI เข้าใจ requirement อย่างแม่นยำและคงเส้นคงวาข้ามหลาย session ซึ่งแตกต่างจากการพึ่งพา chat history ที่สูญหายได้เมื่อเริ่ม context ใหม่
โปรเจกต์นี้จึงเป็นตัวแทนของแนวโน้มที่นักพัฒนาซอฟต์แวร์กำลังมองหาวิธีทำให้การทำงานร่วมกับ AI coding assistants มีความ **reproducible**, **reviewable**, และ **auditable** มากขึ้น แทนที่จะใช้ AI ในลักษณะ ad-hoc โดยไม่มีโครงสร้างรองรับ
