---
url: "https://github.com/sickn33/agentic-awesome-skills"
displayName: "Antigravity Awesome Skills"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "antigravity"
  - "awesome-list"
summary: "รวบรวม agentic skill ในรูปแบบไฟล์ Markdown มากกว่า 1,239 รายการ"
addedDate: "2026-05-19"
---

**Antigravity Awesome Skills** คือ repository สาธารณะบน GitHub ที่รวบรวม **agentic skill** ในรูปแบบไฟล์ Markdown มากกว่า 1,239 รายการ โดยมีจุดประสงค์เพื่อขยายความสามารถของ **AI coding assistant** ประเภทต่าง ๆ ให้ทำงานได้อย่างแม่นยำและสม่ำเสมอในบริบทเฉพาะด้าน ชื่อ "Antigravity" อ้างอิงถึง **Antigravity IDE** ซึ่งเป็น agentic development environment ที่รองรับระบบ skill เป็นหนึ่งในแพลตฟอร์มหลัก แต่คลังนี้ออกแบบให้เป็น **universal** กล่าวคือทำงานได้กับ AI coding assistant หลายตัวโดยไม่ผูกกับเครื่องมือใดเครื่องมือหนึ่ง
repository นี้อยู่ภายใต้ license แบบ **MIT** และได้รับความนิยมอย่างสูงในชุมชนนักพัฒนา โดย ณ ต้น พ.ค. 2026 มี **star มากกว่า 22,900** และ **fork กว่า 4,000** ราย พร้อมผู้ร่วมพัฒนา (contributor) รวมกว่า 104 คน มีการ release ทั้งสิ้น 74 ครั้ง โดย version ปัจจุบันคือ **v7.4.1**

---

### ผู้พัฒนาและชุมชน

ผู้ริเริ่มโปรเจกต์ใช้ GitHub handle ว่า **sickn33** ซึ่งเป็นบัญชีส่วนตัว โปรเจกต์นี้เติบโตในรูปแบบ **community-driven open source** โดยผนวกรวม skill จากแหล่งที่มาหลายระดับ ได้แก่ แหล่งที่มาทางการ (official) จากองค์กรต่าง ๆ เช่น **Anthropic**, **Vercel Labs**, **OpenAI**, **Google Gemini**, **Microsoft**, **Supabase** และ **Apify** รวมถึง community contributor อีกหลายสิบรายที่นำ skill จากโปรเจกต์ของตนมารวมไว้ที่นี่ ตัวอย่างเช่น rmyndharis ผู้ contribute **300+ enterprise skills** พร้อม catalog generation logic และ VoltAgent ที่นำ skill ชุด 61 รายการจากทีม Sentry, Trail of Bits, Expo และ Hugging Face เข้ามาในเวอร์ชัน 4.3.0

---

### แนวคิดหลักและสถาปัตยกรรม

แนวคิดพื้นฐานของโปรเจกต์ตั้งอยู่บนข้อสังเกตว่า **AI agent** อย่าง Claude Code หรือ Gemini CLI มีความสามารถทั่วไปสูง แต่ขาด **domain-specific knowledge** เช่น รูปแบบ deployment ขององค์กร หรือ syntax เฉพาะของ AWS CloudFormation **Skill** คือไฟล์ Markdown ขนาดเล็กที่บรรจุ "คู่มือเฉพาะทาง" ให้ agent อ่านและนำไปใช้เป็น context ก่อนดำเนินงาน ทำให้ agent ตอบสนองได้อย่างถูกต้องและสม่ำเสมอทุกครั้งที่ถูกเรียกใช้
รูปแบบมาตรฐานของ skill เรียกว่า **SKILL.md** ซึ่งเป็นข้อกำหนดร่วมกันระหว่างเครื่องมือหลายตัว ทำให้ skill ชุดเดียวกันสามารถนำไปใช้ข้ามแพลตฟอร์มได้โดยไม่ต้องแก้ไข โครงสร้างไดเรกทอรีของ repository แบ่งออกเป็นส่วนสำคัญดังนี้: `skills/` เก็บ canonical skill library ทั้งหมด, `docs/` บรรจุเอกสารสำหรับผู้ใช้ ผู้ร่วมพัฒนา และผู้ดูแล, `apps/web-app/` เป็น **interactive browser** สำหรับค้นหา skill ผ่าน GUI, `tools/` เก็บ installer, validator และ generator script, `data/` เก็บ generated catalog และ metadata รูปแบบ JSON รวมถึง `skills_index.json` ซึ่งเป็น index หลักของ skill ทั้งหมด

---

### ความเข้ากันได้กับเครื่องมือต่าง ๆ

โปรเจกต์รองรับ AI coding assistant ครอบคลุมหลากหลายประเภท ทั้งแบบ CLI และ IDE ดังนี้: **Claude Code** (Anthropic) ใช้ path `.claude/skills/` และ invoke ผ่าน `>> /skill-name`, **Gemini CLI** (Google) ใช้ path `.gemini/skills/`, **Codex CLI** (OpenAI) ใช้ path `.codex/skills/`, **Kiro** (AWS) รองรับทั้ง CLI และ IDE, **Cursor** ใช้ผ่าน `@skill-name` ใน Chat panel, **GitHub Copilot** ต้อง paste เนื้อหา skill ด้วยตนเอง, **OpenCode CLI** ใช้ path `.agents/skills/`, **AdaL CLI** (Sylph AI) ใช้ path `.adal/skills/` และ **Antigravity IDE** ซึ่งใช้ path `~/.gemini/antigravity/skills/` เป็น default ของ global install

---

### หมวดหมู่และฟีเจอร์หลัก

skill ทั้ง 1,239+ รายการถูกจัดหมวดหมู่ครอบคลุม software development lifecycle ทั้งหมด ได้แก่ **Architecture** (system design, ADR, C4 model), **Business** (growth, pricing strategy, SEO, CRO), **Data & AI** (RAG, LLM applications, prompt engineering, observability), **Development** (TypeScript, Python, React, framework patterns), **General** (brainstorming, documentation, product ops), **Infrastructure** (Docker, AWS serverless, Vercel deployment, CI/CD), **Security** (AppSec, penetration testing, vulnerability scanning, SQL injection testing), **Testing** (TDD, test design, QA workflows) และ **Workflow** (automation, orchestration, Inngest, Trigger.dev)
นอกจาก skill รายเดี่ยว ระบบยังมี **Bundle** ซึ่งเป็นชุด skill ที่คัดสรรแล้วตามบทบาท เช่น `Web Wizard`, `Security Engineer`, `OSS Maintainer`, `Full-Stack Developer` เป็นต้น Bundle ไม่ใช่ installation แยกต่างหาก แต่คือชุดรายการที่แนะนำให้เลือกใช้หลังติดตั้งครั้งแรกแล้ว นอกจากนี้ยังมี **Workflow** ซึ่งเป็น playbook แบบ step-by-step สำหรับเป้าหมายเฉพาะ เช่น "Ship a SaaS MVP", "Security Audit for a Web App", "Build an AI Agent System" และ "Design a DDD Core Domain"

---

### การติดตั้ง

วิธีการติดตั้งที่แนะนำใช้ **npx** ซึ่งไม่ต้องติดตั้ง dependency เพิ่มเติม คำสั่งพื้นฐานคือ `npx antigravity-awesome-skills` ซึ่ง default path จะติดตั้งไปที่ `~/.gemini/antigravity/skills` สำหรับ Antigravity global install สำหรับ tool อื่น ๆ สามารถระบุ flag เพิ่มเติมได้ เช่น `--claude` สำหรับ Claude Code, `--cursor` สำหรับ Cursor, `--gemini` สำหรับ Gemini CLI หรือใช้ `--path` เพื่อกำหนด path เอง เมื่อติดตั้งแล้วสามารถเรียกใช้ skill ได้ทันทีด้วยการพิมพ์ใน prompt เช่น `Use @brainstorming to plan a SaaS MVP` สำหรับผู้ใช้ Windows มีข้อควรระวังเรื่อง **symlink** ที่ต้องแก้ไขเพิ่มเติมตามคู่มือ troubleshooting นอกจากนี้ยังมี **web app** ที่รันในเครื่องได้ด้วย `npm run app:dev` หรือเข้าถึง hosted version ได้ที่ GitHub Pages

---

### เทคโนโลยีที่ใช้

stack ของโปรเจกต์ประกอบด้วย **Python** (77.1%) สำหรับ tool scripts และ automation, **Shell** (8.1%) สำหรับ installer และ setup scripts, **JavaScript/TypeScript** (11.5%) สำหรับ npm installer และ web app โดย web app ใช้ **Vite** เป็น development server ระบบ catalog generation ผลิต `skills_index.json` และ `CATALOG.md` โดยอัตโนมัติ และ deployment ของ web app ทำผ่าน **GitHub Actions** ไปยัง GitHub Pages ทุกครั้งที่มี push ไปยัง branch `main`

---

### บริบทใน Ecosystem ของ Agentic AI

โปรเจกต์นี้ตั้งอยู่ในจุดกึ่งกลางของกระแส **agentic coding** ที่เติบโตอย่างรวดเร็วตั้งแต่ปี 2024–2025 ซึ่ง AI agent ไม่ใช่แค่ chatbot แต่สามารถเขียนโค้ด รันคำสั่ง และตัดสินใจอย่างต่อเนื่องได้ด้วยตนเอง รูปแบบ **SKILL.md** สอดคล้องกับแนวทาง **context engineering** ที่เน้นการส่งข้อมูลเฉพาะด้านให้ agent ก่อนเริ่มงาน แทนที่จะพึ่งพา general knowledge อย่างเดียว
ความโดดเด่นของ Antigravity Awesome Skills ในฐานะ community project คือการรวบรวม skill จาก official repository ของผู้ผลิต AI หลายราย ทั้ง Anthropic, Google, OpenAI และ Microsoft ไว้ในที่เดียว ทำให้เป็น **aggregation hub** ที่นักพัฒนาสามารถเข้าถึงแนวปฏิบัติ best practice จากแหล่งต่าง ๆ ผ่าน interface เดียว และใช้งานได้กับ AI coding assistant ที่ตนถนัดโดยไม่ต้องเปลี่ยน workflow หลักของตน