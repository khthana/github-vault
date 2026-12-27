---
url: "https://github.com/vudovn/antigravity-kit"
displayName: "Antigravity Kit"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "antigravity"
  - "templates"
  - "agent-skills"
  - "slash-commands"
  - "workflows"
summary: "ชุด template สำหรับการสร้างระบบ AI Agent"
addedDate: "2026-05-19"
---

อัปเกรด AI ให้เก่งขึ้นแบบง่าย ๆ<br>.<br>แค่เพิ่ม Antigravity Kit เข้าไป<br>ช่วยให้ระบบทำงานมีประสิทธิภาพมากขึ้น รองรับ AI Agent Templates ที่รวมทั้ง Skills, Agents และ Workflows ไว้ครบในที่เดียว<br>.<br>ใช้งานได้ทันทีผ่านคำสั่งหลัก:<br>/brainstorm — คิดไอเดียก่อนเริ่มทำ<br>/create — สร้างฟีเจอร์หรือแอปใหม่<br>/debug — แก้บั๊กอย่างเป็นระบบ<br>/deploy — นำระบบขึ้นใช้งานจริง<br>/enhance — ปรับปรุงโค้ดให้ดีขึ้น<br>/orchestrate — จัดการหลาย Agent พร้อมกัน<br>/plan — วางแผนและแตกงานเป็นขั้นตอน<br>/preview — ดูตัวอย่างก่อนใช้งานจริง<br>/status — เช็กสถานะงาน<br>/test — สร้างและรันเทสต์<br>/ui-ux-pro-max — ออกแบบได้หลายสไตล์<br>.<br>ช่วยให้ทำงานได้เร็วขึ้น และจัดการระบบ AI ได้ง่ายขึ้น<br>.<br>ผมจะแปะลิงก์ GitHub ไว้ใต้คอมเมนต์นะครับ<br>สามารถติดตั้งได้ง่าย ๆ โดยอ่านตาม README ของโปรเจกต์ได้เลยครับ<br>.<br>หมายเหตุ:<br>หากติดตั้งแล้วมีโฟลเดอร์ `.agent` ขึ้นมาแล้ว แต่พิมพ์ `/` แล้วไม่มีคำสั่งขึ้นมา<br>ให้ลองปิด Antigravity แล้วเปิดใหม่ จากนั้นก็สามารถใช้งานได้เลยครับ
<empty-block/>
**Antigravity Kit** เป็น open-source project ที่นำเสนอชุด template สำหรับการสร้างระบบ **AI Agent** แบบครบวงจร ประกอบด้วย Skills, Agents, และ Workflows ที่ออกแบบมาเพื่อใช้งานร่วมกับ AI-powered code editor อย่าง **Cursor** และ **Windsurf** โดยตรง แนวคิดหลักคือการจัดโครงสร้าง context ที่ส่งให้ LLM ผ่านโฟลเดอร์ `.agent` ที่ติดตั้งอยู่ภายใน repository ของโปรเจกต์ผู้ใช้งาน ซึ่งทำให้ AI editor สามารถเข้าถึงและนำ persona, knowledge module, และ procedural workflow ไปใช้ในการตอบคำถามและสร้าง code ได้โดยอัตโนมัติ
โปรเจกต์นี้ได้รับความนิยมอย่างรวดเร็วในชุมชน developer ชาวเวียดนาม โดยมีสถิติ **7.3k stars** และ **1.4k forks** บน GitHub ซึ่งบ่งชี้ถึงการตอบรับที่ดีในวงกว้าง
### ผู้พัฒนา
ผู้พัฒนาหลักใช้ชื่อ username ว่า **vudovn** ซึ่งเป็น developer ชาวเวียดนาม โปรเจกต์นี้ได้รับการนำเสนอบนแพลตฟอร์ม **unikorn.vn** ซึ่งเป็น platform สำหรับ showcase โปรเจกต์ไอทีของชุมชนเวียดนาม รวมถึงได้รับการ feature บน **J2TEAM Launch** ซึ่งเป็นแพลตฟอร์ม community ชาวเวียดนามอีกแห่งหนึ่ง License ที่ใช้คือ **MIT** ซึ่งอนุญาตให้นำไปใช้ดัดแปลงได้อย่างเสรี
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
### โครงสร้างหลักสามชั้น
สถาปัตยกรรมของ Antigravity Kit แบ่งองค์ประกอบออกเป็นสามชั้นหลักที่ทำงานร่วมกัน ชั้นแรกคือ **Agents** ซึ่งเป็น persona หรือบทบาทเฉพาะทางที่กำหนดในรูปแบบไฟล์ Markdown ภายใต้โฟลเดอร์ `.agent/agents/` ชั้นที่สองคือ **Skills** ซึ่งเป็น knowledge module เฉพาะโดเมนที่จัดเก็บอยู่ใน `.agent/skills/` และชั้นที่สามคือ **Workflows** ซึ่งเป็น procedural template ที่ผู้ใช้สั่งงานผ่าน slash command เช่น `/create` หรือ `/debug`
### กลไก Agent Routing
ระบบใช้แนวคิด **Automatic Agent Detection** กล่าวคือ เมื่อผู้ใช้พิมพ์คำขอในภาษาธรรมชาติ AI editor จะวิเคราะห์ intent และ domain ของ request แล้วเลือก agent ที่เหมาะสมโดยอัตโนมัติ เช่น หาก request เกี่ยวข้องกับ JWT authentication ระบบจะ activate ทั้ง `@security-auditor` และ `@backend-specialist` พร้อมกัน และแจ้งให้ผู้ใช้ทราบว่ากำลังใช้ expertise ใดอยู่ กลไกนี้ทำให้ผู้ใช้ไม่จำเป็นต้องเรียนรู้ชื่อ agent หรือโครงสร้างระบบก่อนเริ่มใช้งาน
### Skill Loading Protocol
เมื่อ agent ถูก activate ระบบจะทำการ **Skill Loading** แบบ step-by-step โดยอ่านไฟล์ `SKILL.md` ซึ่งเป็น metadata หลักของแต่ละ skill จากนั้นโหลด reference document เพิ่มเติม และสุดท้ายอาจ execute Python script ที่แนบมาในกรณีที่ต้องการ validation เช่น `api_validator.py` หรือ `security_scanner.py` โดย script เหล่านี้จะไม่ถูก execute โดยอัตโนมัติ แต่ต้องรอการอนุมัติจากผู้ใช้ก่อน
### Validation Pipeline
ระบบมี script validation สองระดับ ระดับแรกคือ **checklist.py** สำหรับการตรวจสอบด่วนระหว่าง development ซึ่งครอบคลุม security scan, code quality ผ่าน ESLint และ TypeScript, schema validation, unit test, UX audit, และ SEO check ใช้เวลาประมาณ 30 วินาที ระดับที่สองคือ **verify_all.py** ซึ่งเพิ่มการทดสอบด้วย **Playwright** สำหรับ End-to-End test, **Lighthouse** สำหรับ Core Web Vitals, bundle analysis, mobile audit, และ i18n check ใช้เวลาประมาณ 3–5 นาที
### สัดส่วนภาษาในโปรเจกต์
codebase ประกอบด้วย **TypeScript 53.9%** สำหรับ CLI tool และ web application, **Python 40.5%** สำหรับ validation scripts ต่างๆ, และ **MDX 4.8%** สำหรับ documentation ของเว็บไซต์ประกอบโปรเจกต์
### ฟีเจอร์หลัก
### ชุด Agent 20 ตัว
โปรเจกต์รวม agent ครอบคลุมโดเมนหลักของการพัฒนาซอฟต์แวร์สมัยใหม่ ได้แก่ `frontend-specialist`, `backend-specialist`, `database-architect`, `mobile-developer`, `devops-engineer`, `security-auditor`, `penetration-tester`, `test-engineer`, `debugger`, `performance-optimizer`, `seo-specialist`, `documentation-writer`, `project-planner`, `game-developer`, และ `orchestrator` สำหรับการประสานงานหลาย agent
### Skill Module 37 ชุด
Skills ถูกออกแบบให้เชื่อมโยงกัน (cross-reference) เช่น skill `frontend-design` จะ link ไปยัง `web-design-guidelines` โดยอัตโนมัติหลังจาก coding เสร็จ เพื่อให้ครอบคลุม best practices ของ cycle การพัฒนา แต่ละ skill อาจมีหลายไฟล์ย่อย เช่น `api-patterns` มี `rest.md`, `graphql.md`, `auth.md`, และ `documentation.md`
### Workflow Slash Command 11 คำสั่ง
คำสั่งที่น่าสนใจเป็นพิเศษคือ **/orchestrate** ซึ่งทำหน้าที่เป็น **Multi-Agent Coordinator** โดยรับ task ที่ซับซ้อน แตกออกเป็น subtask แล้วมอบหมายให้ agent เฉพาะทางแต่ละตัว ทำงานแบบ sequential context-switching โดยสำคัญที่โปรเจกต์ระบุอย่างชัดเจนว่านี่ไม่ใช่ true parallel execution แต่เป็น simulated multi-agent behavior ที่ AI ผลิต code ต่อเนื่องกันโดยรักษา coherence ตลอดกระบวนการ คำสั่ง **/ui-ux-pro-max** ที่โดดเด่นอีกชุดหนึ่งให้การเข้าถึง design style 50 แบบ, color palette 21 ชุด, และ font combination 50 คู่
### Modern ES Template
โปรเจกต์มี template สำหรับ **Next.js 16** และ **React 19** ซึ่งรวมฟีเจอร์ใหม่อย่าง Cache Components, **Partial Pre-Rendering (PPR)**, และ Proxy pattern สะท้อนถึงความพยายามให้ template สอดคล้องกับ modern web stack ล่าสุด
### การติดตั้งและเริ่มต้นใช้งาน
การติดตั้งทำผ่าน **CLI tool** ชื่อ `@vudovn/ag-kit` ซึ่งเผยแพร่บน npm โดยมีสองวิธีหลัก วิธีแรกใช้ `npx @vudovn/ag-kit init` เพื่อรันแบบ on-demand โดยไม่ต้องติดตั้ง package ไว้ล่วงหน้า วิธีที่สองคือติดตั้งแบบ global ด้วย `npm install -g @vudovn/ag-kit` แล้วตามด้วย `ag-kit init`
คำสั่ง `init` จะสร้างโฟลเดอร์ `.agent` ภายใน project root ของผู้ใช้ พร้อม option เสริมเช่น `--force` สำหรับการ overwrite, `--path` สำหรับระบุ directory เป้าหมาย, `--branch` สำหรับเลือก branch ของ template, `--quiet` สำหรับ CI/CD pipeline, และ `--dry-run` สำหรับการ preview action ก่อน execute จริง
ข้อควรระวังสำคัญที่โปรเจกต์ระบุไว้คือ โฟลเดอร์ `.agent` **ไม่ควรถูกเพิ่มเข้า ****`.gitignore`** เนื่องจาก AI editor อย่าง Cursor และ Windsurf ต้องสามารถ index โฟลเดอร์ดังกล่าวได้เพื่อให้ slash command ปรากฏใน chat suggestion dropdown แต่หากต้องการไม่ให้ track ใน Git ให้เพิ่มใน `.git/info/exclude` แทน
### บริบทใน Ecosystem ที่เกี่ยวข้อง
Antigravity Kit อยู่ใน ecosystem ของ **Agentic Coding** ที่กำลังเติบโตอย่างรวดเร็ว โดยทำงานบนหลักการเดียวกับ **CLAUDE.md** ของ Anthropic, **rules** ของ Cursor, หรือ **.windsurfrules** ของ Windsurf ซึ่งล้วนเป็นวิธีการฝัง context และ instruction ไว้ใน repository เพื่อกำหนด behavior ของ AI assistant แต่ Antigravity Kit ยกระดับแนวคิดนี้ด้วยการจัดโครงสร้างแบบ modular ที่มี routing logic, skill dependency, และ validation pipeline ครบถ้วนในชุดเดียว
framework ที่รองรับครอบคลุมทั้ง frontend (React, Next.js, Vue, Nuxt, Astro), backend (Node.js, NestJS, FastAPI, Express), mobile (React Native, Flutter), database (Prisma, TypeORM, Sequelize), testing (Jest, Vitest, Playwright, Cypress), และ DevOps (Docker, Vercel, AWS, GitHub Actions) ซึ่งทำให้โปรเจกต์นี้เหมาะสำหรับทีม full-stack ที่ต้องการ standardize วิธีการทำงานร่วมกับ AI coding assistant ทั่วทั้ง stack
ในบริบทของ **Prompt Engineering** สำหรับ agentic system โปรเจกต์นี้เป็นตัวอย่างที่ดีของการใช้ **structured prompting** ผ่าน Markdown file แทนการ hardcode instruction ลงใน system prompt โดยตรง ทำให้ knowledge base สามารถ update และ extend ได้โดยอิสระจากตัว model และ editor ที่ใช้งาน
