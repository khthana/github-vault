---
url: "https://github.com/qdhenry/Claude-Command-Suite"
displayName: "Claude Command Suite"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "slash-commands"
  - "workflows"
  - "agent-skills"
summary: "รวบรวม slash commands, AI agents, skills, และ automated workflows ไว้ในที่เดียว"
addedDate: "2026-05-19"
---

**Claude Command Suite** คือชุดเครื่องมือสำหรับ software development ที่ถูกออกแบบมาเพื่อขยายขีดความสามารถของ **Claude Code** ซึ่งเป็น command-line AI agent ที่พัฒนาโดย Anthropic โครงการนี้รวบรวม slash commands, AI agents, skills, และ automated workflows ไว้ในที่เดียว โดยมีเป้าหมายให้ developer สามารถเรียกใช้กระบวนการพัฒนาซอฟต์แวร์ที่ซับซ้อนได้ผ่านคำสั่งที่มีโครงสร้างชัดเจนและทำซ้ำได้ ณ ปัจจุบันโครงการอยู่ที่ version 4.0.0 มี star บน GitHub มากกว่า 935 และ fork 91 ราย แสดงถึงความสนใจจาก community อย่างมีนัยสำคัญ
### ผู้พัฒนาและที่มา
โครงการนี้ริเริ่มโดย **qdhenry** ซึ่งเป็น developer อิสระที่เผยแพร่งานบน GitHub โครงการได้รับแรงบันดาลใจโดยตรงจาก Anthropic's Claude Code Best Practices และมีผู้ร่วมพัฒนาทั้งหมด 5 คน นอกจากนี้ยังผนวก AI agents จำนวน 44 ชุดจากโปรเจกต์ภายนอก **wshobson/agents** เข้ามาเป็นส่วนหนึ่งของระบบด้วยการระบุ attribution อย่างชัดเจน บางส่วนของ commands ใน `/dev:*` namespace ได้รับการ contribute จาก IndyDevDan นักพัฒนาและ content creator ที่ติดตามด้าน AI tooling
### สถาปัตยกรรมและเทคโนโลยี
แกนกลางของ Claude Command Suite ใช้ประโยชน์จากระบบ **custom slash commands** ของ Claude Code ซึ่งทำงานโดยการอ่านไฟล์ Markdown ที่วางไว้ในไดเรกทอรี `.claude/commands/` ภายใน project directory โดยอัตโนมัติ แต่ละคำสั่งถูกนิยามด้วยไฟล์ `.md` ที่ประกอบด้วย title, description, และ instructions ซึ่ง Claude Code จะแปลงให้กลายเป็น executable workflow ได้ทันที
โครงสร้างไดเรกทอรีหลักแบ่งเป็นสามส่วน ได้แก่ `.claude/commands/` สำหรับ slash commands ที่จัดกลุ่มตาม namespace, `.claude/agents/` สำหรับ AI sub-agents, และ `.claude/skills/` สำหรับ model-invoked capabilities ภาษาที่ใช้ภายในโครงการประกอบด้วย **Shell (36.4%)**, **TypeScript (33.8%)**, **Python (26.7%)**, และ **JavaScript (3.1%)** สะท้อนให้เห็นว่า installation scripts และ automation workflows ถูกเขียนด้วย Shell และ TypeScript เป็นหลัก
ระบบ release ใช้ **Conventional Commits** มาตรฐาน ร่วมกับ **GitHub Actions** สำหรับ automated changelog generation และ semantic versioning โดยแยกประเภท commit ออกเป็น fix (patch), feat (minor), และ breaking change (major) ตามลำดับ
### องค์ประกอบและฟีเจอร์หลัก
### Slash Commands (148 คำสั่ง)
คำสั่งทั้งหมดถูกจัดระเบียบด้วยระบบ **namespace** ในรูปแบบ `/namespace:command-name` แบ่งออกเป็น 10 กลุ่มหลัก ได้แก่:
**`/project:*`** ครอบคลุมการจัดการ project เช่น initialization, dependency management, milestone tracking รวมถึงรองรับแนวคิด **Product as Code (PAC)** ซึ่งจัดการ epics และ tickets ผ่านไฟล์ข้อมูลที่ version-controlled
**`/dev:*`** รวมเครื่องมือสำหรับ code review, debugging, refactoring, และ architecture analysis มี commands พิเศษอย่าง `/dev:ultra-think` สำหรับ deep analysis และ `/dev:prime` สำหรับ enhanced reasoning mode
**`/test:*`** รองรับ testing ทุกระดับตั้งแต่ unit tests, integration tests, end-to-end tests, visual regression testing, mutation testing, จนถึง property-based testing
**`/security:*`** ให้บริการ security audit, dependency vulnerability scanning, และ authentication system implementation
**`/sync:*`** เป็น namespace สำหรับ **bidirectional synchronization** ระหว่าง GitHub Issues และ **Linear** (project management tool) รวมถึง conflict resolution และ bulk import
**`/deploy:*`** จัดการกระบวนการ deployment ตั้งแต่ release preparation, hotfix, rollback, containerization ด้วย Docker, ไปจนถึง Kubernetes deployment
**`/simulation:*`** เป็นกลุ่มที่โดดเด่น ให้บริการ scenario modeling สำหรับการตัดสินใจทางธุรกิจ เช่น digital twin creation, market response modeling, และ decision tree analysis ซึ่งอิงแนวคิดจาก AI-powered simulation ที่ AI agents ถูก leverage มากกว่าเพียง code generation
**`/orchestration:*`** เป็นระบบ task management ที่ผนวกกับ Git ช่วยให้ developer สามารถแบ่งโปรเจกต์ใหญ่เป็น subtasks, track progress, resume context, และสร้าง Git commits ที่เชื่อมโยงกับ task ได้โดยตรง
**`/wfgy:*`** เป็น namespace ที่อิงโปรเจกต์ภายนอก WFGY ออกแบบมาเพื่อ **semantic reasoning** และ hallucination prevention มีระบบ semantic memory tree ที่สามารถ export/import ข้ามเซสชันได้
### AI Agents (54 agents)
AI agents ทำงานแบบ isolated context โดยมี tool access ที่จำกัดเฉพาะงานของตัวเอง กลุ่มหลักได้แก่ **Code Quality Suite** (code review, security scanning, performance analysis), **Test Engineer** (test generation พร้อม coverage analysis), **Integration Manager** (GitHub-Linear sync), และ **Strategic Analyst** (business scenario modeling) agents 44 ชุดในจำนวนนี้ถูก import จาก wshobson/agents ครอบคลุม specialization ด้าน backend, frontend, mobile, cloud infrastructure, และ language-specific expertise
### Claude Code Skills
Skills เป็น model-invoked capabilities ที่แตกต่างจาก slash commands ตรงที่ Claude จะ activate skills ตามบริบทโดยอัตโนมัติ โดยไม่ต้องพิมพ์คำสั่งชัดเจน ปัจจุบันมี 2 skills หลัก คือ **linear-todo-sync** ซึ่งใช้ GraphQL API เชื่อมต่อ Linear เพื่อดึง task พร้อม priority-based organization และ **cloudflare-manager** สำหรับจัดการ Cloudflare infrastructure ครอบคลุม Workers deployment, KV Storage, R2 bucket, Pages, และ DNS configuration นอกจากนี้ยังมี **Skills Builder Framework** พร้อม four-phase process สำหรับให้ developer สร้าง custom skills ของตัวเองผ่าน `/skills:build-skill`
### การติดตั้ง
มีวิธีติดตั้งสองแนวทาง วิธีแรกคือ **Direct Installation** โดยสร้างไดเรกทอรี `.claude/commands/` ภายใน project แล้วดาวน์โหลดเฉพาะคำสั่งที่ต้องการผ่าน `curl` ซึ่งเหมาะสำหรับผู้ที่ต้องการเฉพาะบาง namespace วิธีที่สองคือ **Full Installation** โดย clone repository แล้วรัน `install.sh` ซึ่งจะ setup commands ทั้งหมด 148 คำสั่งพร้อมกัน ข้อกำหนดเพียงอย่างเดียวคือ Claude Code version 1.0 ขึ้นไป และสามารถใช้ได้กับ programming language หรือ framework ใดก็ได้โดยไม่มีข้อจำกัด
bash
`git clone https://github.com/qdhenry/Claude-Command-Suite.git<br>cd Claude-Command-Suite<br>chmod +x install.sh<br>./install.sh`
### บริบทใน Ecosystem
Claude Command Suite อยู่ในกลุ่มของ **Claude Code tooling ecosystem** ที่กำลังขยายตัวอย่างรวดเร็ว โปรเจกต์นี้เป็นตัวอย่างของแนวโน้มที่ community developer สร้าง meta-layer เหนือ AI coding agent เพื่อ standardize workflows ให้เป็น reusable patterns แทนที่จะพิมพ์ prompt ซ้ำซ้อนทุกครั้ง
ความสัมพันธ์กับ **Linear** (project management platform) ผ่าน `/sync:*` namespace สะท้อนให้เห็น use case จริงในทีม engineering ที่ใช้ Linear เป็น source of truth และต้องการให้ Claude Code เป็น bridge ระหว่าง codebase กับ task management ส่วน **Cloudflare** skill ชี้ให้เห็นว่าโปรเจกต์มุ่งเน้น modern cloud-native development workflow โดยเฉพาะ
จุดที่น่าสังเกตคือการรวม `/simulation:*` namespace เข้ามา ซึ่งขยายขอบเขตจาก developer tool ไปสู่ **strategic decision support tool** สะท้อนทิศทางของ agentic AI ที่ไม่จำกัดอยู่เพียงการเขียนโค้ด แต่ครอบคลุมการวิเคราะห์ทางธุรกิจและการสร้าง digital twin ของระบบจริง ทำให้ Claude Command Suite มีตำแหน่งที่แตกต่างจาก toolkits อื่นในกลุ่มเดียวกันอย่างชัดเจน
