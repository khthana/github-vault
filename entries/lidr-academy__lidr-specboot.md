---
url: "https://github.com/LIDR-academy/lidr-specboot"
displayName: "Specboot"
category: "AI-Coding :: Workflows & Orchestration"
tags:
  - "spec-driven-development"
  - "templates"
  - "coding-agents"
  - "coding-standards"
summary: "ให้นักพัฒนาสามารถ \"นำเข้า\" ชุด standards, rules, และ agent configurations เข้าสู่โปรเจกต์ใดก็ได้ทันที โดยไม่ต้องกำหนดค่าใหม่ทุกครั้งตั้งแต่ศูนย์"
addedDate: "2026-05-21"
---

### Specboot: Augmented Spec-Driven Development — ภาพรวมเชิงลึก
### โปรเจกต์คืออะไร
**Specboot** คือ repository สาธารณะที่ทำหน้าที่เป็น **starter kit สำหรับ AI-assisted development** โดยนำแนวคิด Spec-Driven Development มาผสานเข้ากับ AI coding copilot หลายตัวในคราวเดียว เป้าหมายหลักคือการให้นักพัฒนาสามารถ "นำเข้า" ชุด standards, rules, และ agent configurations เข้าสู่โปรเจกต์ใดก็ได้ทันที โดยไม่ต้องกำหนดค่าใหม่ทุกครั้งตั้งแต่ศูนย์ ความหมายของชื่อ "Specboot" สะท้อนถึงการ bootstrap โปรเจกต์ให้พร้อมใช้งานกับ Spec-Driven workflow ในทันที
แนวคิดหลักที่ Specboot ยึดถือคือ **Augmented Spec-Driven Development** กล่าวคือ แทนที่จะให้ AI coding agent ตัดสินใจเชิง implementation เองอย่างอิสระ Specboot จะกำหนด context ทางเทคนิค, มาตรฐานการเขียนโค้ด, และบทบาทของ agent แต่ละตัวให้ชัดเจนผ่าน specification documents เสียก่อน เพื่อให้ผลลัพธ์ที่ได้จาก AI มีความสม่ำเสมอและตรงกับ architecture จริงของโปรเจกต์
### ผู้พัฒนาและบริบทที่มา
Specboot พัฒนาและดูแลโดย **LIDR-academy** ซึ่งเป็น account ขององค์กร LIDR.co บนแพลตฟอร์ม GitHub โปรเจกต์นี้เป็นส่วนหนึ่งของโปรแกรม **AI4Devs** ของ LIDR.co ซึ่งเน้นการสอนนักพัฒนาให้ใช้ AI ในกระบวนการพัฒนาซอฟต์แวร์อย่างมืออาชีพ เนื้อหาของ repository ถูก license ภายใต้ **MIT License** ปี 2025 และจัดทำขึ้นสำหรับชุมชน LIDR โดยเฉพาะ โดยมีเนื้อหาทั้งภาษาอังกฤษและสเปนรองรับ
### โครงสร้างและสถาปัตยกรรมของ Repository
โครงสร้างไฟล์ของ Specboot ออกแบบมาเพื่อรองรับ **Single Source of Truth** อย่างชัดเจน โดยแบ่งออกเป็นส่วนหลักดังนี้
ส่วนแรกคือโฟลเดอร์ **`docs/`** ซึ่งเป็นแหล่งกำเนิดของกฎและมาตรฐานทั้งหมด ไฟล์ที่สำคัญที่สุดในนี้คือ `base-standards.md` ซึ่งทำหน้าที่เป็น single source of truth ที่ไฟล์อื่นทั้งหมดอ้างอิงถึง นอกจากนี้ยังมี `backend-standards.md`, `frontend-standards.md`, `documentation-standards.md`, ไฟล์ `api-spec.yml` ในรูปแบบ OpenAPI 3.0, `data-model.md`, และ `development_guide.md` รวมอยู่ด้วย
ส่วนที่สองคือโฟลเดอร์ **`ai-specs/`** ซึ่งแบ่งออกเป็น `agents/` สำหรับนิยามบทบาทของ agent แต่ละประเภท เช่น backend developer, frontend developer, analyst และ `skills/` สำหรับเก็บ reusable skill prompts และ workflows ที่ agent สามารถโหลดมาใช้ได้ตามสถานการณ์
ส่วนที่สามคือ **configuration files ที่ root level** ได้แก่ `CLAUDE.md`, `AGENTS.md`, `codex.md`, และ `GEMINI.md` ซึ่งแต่ละไฟล์ทำหน้าที่เป็น entry point สำหรับ AI copilot แต่ละตัว กลไกที่ใช้คือ **symbolic link** กล่าวคือไฟล์เหล่านี้ล้วนชี้ไปยัง `docs/base-standards.md` ตัวเดียวกัน ทำให้การแก้ไขกฎที่ไฟล์ต้นทางเพียงแห่งเดียวส่งผลต่อ copilot ทุกตัวพร้อมกัน ซึ่งหลีกเลี่ยง duplication ได้อย่างสมบูรณ์
โฟลเดอร์ **`.claude/`**, **`.cursor/`**, และ **`.vscode/`** ถูกสร้างขึ้นเพื่อให้ copilot แต่ละตัวสามารถ discover agents และ skills ผ่าน symlinks ที่ชี้ไปยัง `ai-specs/agents/` และ `ai-specs/skills/` ตามลำดับ ทำให้ทุก tool เห็นข้อมูลชุดเดียวกันโดยไม่ซ้ำซ้อน
### Multi-Copilot Support
จุดแข็งที่โดดเด่นที่สุดของ Specboot คือการออกแบบให้รองรับ **AI coding copilot หลายตัวพร้อมกัน** ด้วยกลไก naming convention ที่ตรงกับ entry point ที่แต่ละเครื่องมือมองหา ได้แก่ `CLAUDE.md` สำหรับ Claude Code และ Cursor, `codex.md` สำหรับ GitHub Copilot และ Codex, และ `GEMINI.md` สำหรับ Google Gemini ซึ่งหมายความว่านักพัฒนาในทีมสามารถใช้ tool ที่ตัวเองถนัดได้โดยไม่กระทบต่อมาตรฐานส่วนกลาง เนื่องจากทุก copilot อ่านข้อมูลจาก source เดียวกันในท้ายที่สุด
### ฟีเจอร์หลักและ Skills ที่ให้มา
Specboot ให้ชุด **skills** ที่พร้อมใช้งานซึ่งอยู่ใน `ai-specs/skills/` โดย skill ที่สำคัญในงานประจำวัน ได้แก่ `enrich-us` ซึ่งทำหน้าที่วิเคราะห์และเสริม Jira user story ที่คลุมเครือให้กลายเป็น ticket ที่มี acceptance criteria และรายละเอียดทางเทคนิคพร้อม implement, `using-git-worktrees` สำหรับสร้างและจัดการ isolated workspace ก่อนเริ่ม feature work, `code-auditing` สำหรับ code quality audit แบบ 6 phases ครอบคลุม security, performance, type safety และ dead code รวมถึง `writing-skills` สำหรับสร้างหรือแก้ไข skill ใหม่ตามแนวทาง TDD-style
### มาตรฐานการพัฒนาที่กำหนดไว้
ใน `docs/base-standards.md` มีการกำหนดหลักการหลักไว้อย่างชัดเจน ได้แก่ **Test-Driven Development (TDD)** โดยต้องเขียน failing test ก่อนเสมอ, **Type Safety** โดยใช้ TypeScript แบบ fully typed, การรักษา **test coverage ไม่ต่ำกว่า 90%** ในทุก layer, การเขียนโค้ดและ comment ทั้งหมดเป็นภาษาอังกฤษ, และการทำ **Incremental Changes** ที่มุ่งเน้น small, focused, reviewable commits ทุกครั้ง ส่วน backend standards กำหนดรูปแบบ API development, database best practices, security guidelines ส่วน frontend standards กำหนด React component patterns, state management และ UI/UX guidelines
### OpenSpec Workflow Integration
Specboot ถูกออกแบบมาให้ทำงานร่วมกับ **OpenSpec** framework โดยตรง ซึ่งเป็น Spec-Driven Development tool แยกต่างหากที่สามารถติดตั้งผ่าน npm ได้ด้วย `npm install -g @fission-ai/openspec@latest` workflow ที่แนะนำคือการใช้คำสั่ง `/enrich-us` เพื่อเสริม user story, `/ff` เพื่อสร้าง OpenSpec artifacts, `/apply` เพื่อ implement tasks, `/verify` เพื่อ validate ผลลัพธ์, `/adversarial-review` สำหรับ independent red-team code review, `/archive` เพื่อจัดเก็บ change, และ `/commit` เพื่อสร้าง commit และจัดการ Pull Request ขั้นตอนเหล่านี้ออกแบบให้ครอบคลุม development lifecycle ทั้งหมดจนถึง merge โดยใช้ AI เป็นผู้ขับเคลื่อน
นอกจากนี้ยังรองรับการเชื่อมต่อ **MCP (Model Context Protocol) servers** แบบ optional โดยเฉพาะ Jira MCP สำหรับให้ agent อ่าน Jira ticket โดยตรงระหว่าง `/enrich-us` และ Playwright MCP สำหรับ E2E testing แบบ automated ผ่าน browser
### การติดตั้งและการนำไปใช้
การนำ Specboot เข้าสู่โปรเจกต์ทำได้สองวิธี วิธีแรกคือการ clone แล้ว copy ไฟล์ด้วยคำสั่ง `cp -rn lidr-specboot/* your-project/` วิธีที่สองซึ่งเหมาะสำหรับผู้ใช้ Claude Code คือการรัน `npx @lidr/lidr-specboot` ซึ่งจะ copy ไฟล์ทั้งหมดและสร้าง symlink structure ให้อัตโนมัติโดยไม่เขียนทับไฟล์ที่มีอยู่แล้ว ขั้นตอนสำคัญที่ต้องทำหลังจากนั้นคือการแก้ไขไฟล์ใน `docs/` ให้สะท้อน tech stack, domain language, และ architecture จริงของโปรเจกต์ก่อนใช้งานจริง เพราะหากข้ามขั้นตอนนี้ AI จะใช้ context แบบ generic แทนที่จะเข้าใจโปรเจกต์จริง
### บริบทใน Ecosystem ที่เกี่ยวข้อง
Specboot อยู่ในกลุ่มเครื่องมือที่ถือกำเนิดขึ้นพร้อมกับยุค **agentic coding** ซึ่งเป็นช่วงที่ AI coding tools อย่าง Claude Code, GitHub Copilot Agent Mode, และ Cursor เปลี่ยนบทบาทจาก autocomplete ธรรมดาไปเป็น agents ที่สามารถ implement feature ได้โดยอัตโนมัติ ความท้าทายใหม่ที่เกิดขึ้นคือ agent เหล่านี้จำเป็นต้องได้รับ context ที่ถูกต้องและสม่ำเสมอเพื่อให้ผลลัพธ์ที่ได้ตรงกับมาตรฐานของทีม
Specboot แก้ปัญหานี้ด้วยแนวทางเดียวกับที่ repository อย่าง `obra/superpowers` และ `davila7/claude-code-templates` บุกเบิกไว้ก่อนหน้า กล่าวคือการสร้าง "layer of context" ที่ถาวรและ portable ให้กับ agent ทุกตัว แทนที่จะ prompt ใหม่ทุกครั้ง ความแตกต่างที่ Specboot เพิ่มเติมคือการรองรับ **multi-copilot** ในคราวเดียวและการผสาน OpenSpec workflow อย่างสมบูรณ์ ซึ่งทำให้ Specboot เหมาะสำหรับทีมที่สมาชิกใช้ AI tools ต่างกัน แต่ต้องการ output ที่มีมาตรฐานเดียวกัน
