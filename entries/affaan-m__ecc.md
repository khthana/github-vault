---
url: "https://github.com/affaan-m/ECC"
displayName: "ECC"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "agent-harnesses"
  - "agent-skills"
  - "hooks"
  - "agent-memory"
  - "security"
summary: "agent harness performance optimization system ที่ถูกออกแบบมาเพื่อเพิ่มประสิทธิภาพการทำงานของ AI coding agent อย่างครบวงจร   โปรเจกต์นี้ได้รับรางวัลจาก Anthropic Hackathon"
addedDate: "2026-05-23"
---

<empty-block/>
**ECC** (ชื่อเต็มของ repository คือ `affaan-m/ECC`) เป็น **agent harness performance optimization system** ที่ถูกออกแบบมาเพื่อเพิ่มประสิทธิภาพการทำงานของ AI coding agent อย่างครบวงจร โปรเจกต์นี้ไม่ใช่เพียงชุด configuration ธรรมดา หากแต่เป็นระบบที่ประกอบด้วย skills, instincts, memory optimization, continuous learning, security scanning และแนวทางการพัฒนาแบบ research-first โดยมุ่งเน้นให้ agent ทำงานบนสภาพแวดล้อมจริงในระดับ production ได้ทันที
ผู้พัฒนาหลักคือ **Affaan Mustafa** (GitHub: `affaan-m`) ซึ่งพัฒนาระบบนี้จากประสบการณ์การใช้งานจริงในการสร้าง product จริงอย่างเข้มข้นกว่า 10 เดือน โปรเจกต์นี้ได้รับรางวัลจาก **Anthropic Hackathon** (ร่วมกับ Cerebral Valley, กุมภาพันธ์ 2026) และปัจจุบันมีสถิติ community ที่แข็งแกร่งด้วย star มากกว่า 182,000 fork กว่า 28,000 และ contributor กว่า 170 คน
---
### ผู้พัฒนาและบริบทการกำเนิด
ECC ถือกำเนิดจากแนวคิดว่า AI coding agent เช่น Claude Code มีประสิทธิภาพที่ซ่อนอยู่ซึ่งผู้ใช้ทั่วไปยังไม่สามารถดึงออกมาได้อย่างเต็มที่ Affaan Mustafa จึงรวบรวมความรู้เชิงปฏิบัติเกี่ยวกับ token optimization, memory persistence, continuous learning, verification loop, parallelization และ subagent orchestration เข้าด้วยกันในรูปแบบที่ติดตั้งและใช้ซ้ำได้ทันที การที่โปรเจกต์ถูก license ด้วย MIT ทำให้ OSS core เปิดให้ใช้ฟรีตลอดกาล ในขณะที่ **ECC Pro** ซึ่งเป็น hosted GitHub App สำหรับ private repository เป็นโมเดล commercial ที่อยู่ในราคา \$19 ต่อที่นั่งต่อเดือน
---
### สถาปัตยกรรมและเทคโนโลยี
โครงสร้างของ ECC ถูกจัดระเบียบเป็น directory ตามหน้าที่ที่ชัดเจน โดยมีส่วนประกอบหลักดังต่อไปนี้
**Agents** (60 ตัว) เป็น subagent เฉพาะทางที่ทำงานแยกอิสระจากกัน เช่น `planner` สำหรับวางแผน feature, `code-reviewer` สำหรับ code quality, `security-reviewer` สำหรับตรวจหาช่องโหว่, `build-error-resolver` สำหรับแก้ปัญหา build และ agent เฉพาะภาษาอย่าง `go-reviewer`, `typescript-reviewer`, `python-reviewer`, `java-reviewer`, `kotlin-reviewer`, `rust-reviewer`, `pytorch-build-resolver` และ `mle-reviewer` สำหรับ production ML pipeline แต่ละ agent ถูก define ด้วย Markdown frontmatter ระบุ tools, model และ persona ที่ใช้
**Skills** (232 ชุด) ถือเป็น primary workflow surface โดย skill คือชุดคำแนะนำเชิงกระบวนการที่ agent นำไปปฏิบัติ ครอบคลุมตั้งแต่ `tdd-workflow`, `security-review`, `continuous-learning-v2`, `eval-harness`, `deployment-patterns`, `api-design`, `docker-patterns`, `e2e-testing` ไปจนถึง skill เฉพาะ framework เช่น `django-patterns`, `springboot-patterns`, `laravel-patterns`, `quarkus-patterns`, `golang-patterns`, `swift-actor-persistence` และ skill ด้าน content เช่น `article-writing`, `investor-materials`, `market-research`
**Hooks** เป็นกลไก automation ที่ triggered ตาม tool event เช่น `PreToolUse`, `PostToolUse`, `Stop` โดย hook ทั้งหมดถูก rewrite เป็น Node.js เพื่อ cross-platform compatibility มี hook สำคัญอาทิ `session-start.js` สำหรับโหลด context เมื่อเริ่มต้น session, `session-end.js` สำหรับบันทึก state และ `evaluate-session.js` สำหรับดึง pattern จาก session
**Rules** เป็น guideline ที่ agent ต้องปฏิบัติตามเสมอ จัดเป็น `common/` สำหรับ principle ที่ language-agnostic และ directory เฉพาะภาษา เช่น `typescript/`, `python/`, `golang/`, `swift/`, `php/`, `arkts/`
**MCP Configurations** ใน `mcp-configs/` เก็บ configuration สำหรับ MCP server ต่าง ๆ เช่น GitHub, Supabase, Vercel, Railway รวมถึง `.mcp.json` ที่ root สำหรับ project-scoped MCP
เทคโนโลยีหลักที่ใช้ในตัว ECC ได้แก่ **TypeScript** สำหรับ hook scripts และ tooling, **Python** สำหรับ dashboard GUI (Tkinter) และ data pipeline, **Shell** สำหรับ installer และ **Markdown/YAML** สำหรับ agent/skill/command definition ส่วน ECC 2.0 alpha (`ecc2/`) กำลังพัฒนา control-plane ด้วย **Rust** ที่เปิดใช้งาน command เช่น `dashboard`, `start`, `sessions`, `status`, `stop`, `resume` และ `daemon`
---
### ฟีเจอร์หลัก
**Continuous Learning System (v2)** เป็นระบบเรียนรู้อัตโนมัติแบบ instinct-based โดยจะดึง pattern จาก session ของผู้ใช้ บันทึกเป็น instinct พร้อม confidence score แล้วสามารถ cluster ให้กลายเป็น skill ใหม่ด้วยคำสั่ง `/evolve` รองรับการ import/export instinct ข้าม project ได้
**AgentShield** เป็น security auditor ที่สแกน Claude Code configuration ครอบคลุม 5 หมวด ได้แก่ secrets detection (14 pattern), permission auditing, hook injection analysis, MCP server risk profiling และ agent config review ด้วย 1,282 test cases และ 102 static analysis rule รองรับ `--opus` flag ที่รัน Claude Opus 4.6 agent สามตัวในรูปแบบ red-team/blue-team/auditor pipeline
**Memory Persistence** ผ่าน hook lifecycle ทำให้ context ถูกบันทึกและโหลดข้าม session อัตโนมัติ ป้องกัน context loss ระหว่าง agent session
**Hook Runtime Controls** ให้ผู้ใช้ปรับพฤติกรรม hook ผ่าน environment variable เช่น `ECC_HOOK_PROFILE=minimal|standard|strict` และ `ECC_DISABLED_HOOKS` โดยไม่ต้องแก้ไข hook file โดยตรง
**Selective Install Architecture** ผ่าน `install-plan.js` และ `install-apply.js` ให้ติดตั้งเฉพาะ component ที่ต้องการ พร้อม state store ที่ track สถานะการติดตั้งและรองรับ incremental update
**Dashboard GUI** (`ecc_dashboard.py`) เป็น desktop application แบบ Tkinter มี tabbed interface สำหรับ Agents, Skills, Commands, Rules, Settings พร้อม dark/light theme toggle และ search ข้าม component
**Multi-agent Orchestration** ผ่านคำสั่ง `/multi-plan`, `/multi-execute`, `/multi-backend`, `/multi-frontend` รองรับการกระจายงานไปยัง agent หลายตัวพร้อมกัน โดยใช้ `ccg-workflow` runtime รองรับ PM2 สำหรับ multi-service lifecycle management
---
### การติดตั้ง
ECC รองรับสองเส้นทางหลักที่ไม่ควรผสมกัน เส้นทางแรกและแนะนำที่สุดคือการติดตั้งผ่าน **Claude Code Plugin** ด้วยคำสั่ง `/plugin marketplace add https://github.com/affaan-m/ECC` ตามด้วย `/plugin install ecc@ecc` ซึ่งจะโหลด agents, skills, commands และ hooks ทั้งหมดในครั้งเดียว อย่างไรก็ตาม plugin ไม่สามารถกระจาย `rules` ได้โดยอัตโนมัติ ผู้ใช้จึงต้อง clone repository แล้ว copy rule directory ที่ต้องการไปยัง `~/.claude/rules/ecc/` ด้วยตนเอง
เส้นทางที่สองคือ **Manual Installation** สำหรับผู้ที่ต้องการควบคุม component แต่ละส่วนอย่างละเอียด โดย clone repository แล้วรัน `./install.sh --profile full` หรือเลือก profile เช่น `--profile minimal` สำหรับการใช้งานที่ไม่ต้องการ hook ส่วน hook runtime ให้ติดตั้งผ่าน `install.sh --target claude --modules hooks-runtime` ซึ่งจะ rewrite path ให้ถูกต้องสำหรับแต่ละ platform รองรับ Windows, macOS และ Linux
System requirement ขั้นต่ำคือ **Claude Code CLI v2.1.0 หรือสูงกว่า** เนื่องจาก version ดังกล่าว auto-load `hooks/hooks.json` จาก installed plugin โดยอัตโนมัติ การ declare hooks ซ้ำใน `plugin.json` จะเกิด duplicate detection error
---
### บริบทใน Ecosystem
ECC ถูกออกแบบให้ทำงานข้าม harness หลายตัวด้วยสถาปัตยกรรม **cross-harness** โดยมี directory เฉพาะสำหรับแต่ละ platform เช่น `.claude/` สำหรับ Claude Code, `.cursor/` สำหรับ Cursor IDE, `.codex/` สำหรับ OpenAI Codex, `.opencode/` สำหรับ OpenCode, `.gemini/` สำหรับ Gemini CLI, `.zed/` สำหรับ Zed editor, `.vscode/` สำหรับ VS Code / GitHub Copilot และ `.codebuddy/` สำหรับ JoyCode/CodeBuddy
ในบริบทของ Claude Code ecosystem, ECC วางตัวอยู่ในชั้น **operator layer** ที่อยู่เหนือตัว harness — เปรียบได้กับ "operating system สำหรับ AI agent" ที่กำหนดพฤติกรรม, ความสามารถ และขอบเขตการตัดสินใจของ agent ทั้งหมด แนวคิดนี้สอดคล้องกับ Anthropic's operator model ที่แยก layer ของ system integrator ออกจาก base model
ECC ยังเชื่อมต่อกับ GitHub Marketplace ผ่าน **ECC Tools GitHub App** ซึ่งมีทั้งระดับ free, pro และ enterprise และมี tool เสริมอย่าง **Skill Creator** ที่วิเคราะห์ git history ของ repository แล้วสร้าง SKILL.md file โดยอัตโนมัติ ทำให้ project-specific knowledge ถูก encode เป็น reusable skill สำหรับ agent
ความโดดเด่นของ ECC ในเชิง ecosystem คือการที่มันไม่ผูกติดกับ provider หรือ model ใดเพียงรายเดียว — hooks, skills, commands และ rules ทั้งหมดเป็น model-provider agnostic และรองรับ custom API endpoint ผ่าน `ANTHROPIC_BASE_URL` ทำให้สามารถใช้ร่วมกับ LLM gateway ขององค์กรได้โดยไม่ต้องแก้ไขโครงสร้างภายในของ ECC
ผู้พัฒนาหลักคือ **Affaan Mustafa** (GitHub: `affaan-m`) ซึ่งพัฒนาระบบนี้จากประสบการณ์การใช้งานจริงในการสร้าง product จริงอย่างเข้มข้นกว่า 10 เดือน โปรเจกต์นี้ได้รับรางวัลจาก **Anthropic Hackathon** (ร่วมกับ Cerebral Valley, กุมภาพันธ์ 2026) และปัจจุบันมีสถิติ community ที่แข็งแกร่งด้วย star มากกว่า 182,000 fork กว่า 28,000 และ contributor กว่า 170 คน
---
### ผู้พัฒนาและบริบทการกำเนิด
ECC ถือกำเนิดจากแนวคิดว่า AI coding agent เช่น Claude Code มีประสิทธิภาพที่ซ่อนอยู่ซึ่งผู้ใช้ทั่วไปยังไม่สามารถดึงออกมาได้อย่างเต็มที่ Affaan Mustafa จึงรวบรวมความรู้เชิงปฏิบัติเกี่ยวกับ token optimization, memory persistence, continuous learning, verification loop, parallelization และ subagent orchestration เข้าด้วยกันในรูปแบบที่ติดตั้งและใช้ซ้ำได้ทันที การที่โปรเจกต์ถูก license ด้วย MIT ทำให้ OSS core เปิดให้ใช้ฟรีตลอดกาล ในขณะที่ **ECC Pro** ซึ่งเป็น hosted GitHub App สำหรับ private repository เป็นโมเดล commercial ที่อยู่ในราคา \$19 ต่อที่นั่งต่อเดือน
---
### สถาปัตยกรรมและเทคโนโลยี
โครงสร้างของ ECC ถูกจัดระเบียบเป็น directory ตามหน้าที่ที่ชัดเจน โดยมีส่วนประกอบหลักดังต่อไปนี้
**Agents** (60 ตัว) เป็น subagent เฉพาะทางที่ทำงานแยกอิสระจากกัน เช่น `planner` สำหรับวางแผน feature, `code-reviewer` สำหรับ code quality, `security-reviewer` สำหรับตรวจหาช่องโหว่, `build-error-resolver` สำหรับแก้ปัญหา build และ agent เฉพาะภาษาอย่าง `go-reviewer`, `typescript-reviewer`, `python-reviewer`, `java-reviewer`, `kotlin-reviewer`, `rust-reviewer`, `pytorch-build-resolver` และ `mle-reviewer` สำหรับ production ML pipeline แต่ละ agent ถูก define ด้วย Markdown frontmatter ระบุ tools, model และ persona ที่ใช้
**Skills** (232 ชุด) ถือเป็น primary workflow surface โดย skill คือชุดคำแนะนำเชิงกระบวนการที่ agent นำไปปฏิบัติ ครอบคลุมตั้งแต่ `tdd-workflow`, `security-review`, `continuous-learning-v2`, `eval-harness`, `deployment-patterns`, `api-design`, `docker-patterns`, `e2e-testing` ไปจนถึง skill เฉพาะ framework เช่น `django-patterns`, `springboot-patterns`, `laravel-patterns`, `quarkus-patterns`, `golang-patterns`, `swift-actor-persistence` และ skill ด้าน content เช่น `article-writing`, `investor-materials`, `market-research`
**Hooks** เป็นกลไก automation ที่ triggered ตาม tool event เช่น `PreToolUse`, `PostToolUse`, `Stop` โดย hook ทั้งหมดถูก rewrite เป็น Node.js เพื่อ cross-platform compatibility มี hook สำคัญอาทิ `session-start.js` สำหรับโหลด context เมื่อเริ่มต้น session, `session-end.js` สำหรับบันทึก state และ `evaluate-session.js` สำหรับดึง pattern จาก session
**Rules** เป็น guideline ที่ agent ต้องปฏิบัติตามเสมอ จัดเป็น `common/` สำหรับ principle ที่ language-agnostic และ directory เฉพาะภาษา เช่น `typescript/`, `python/`, `golang/`, `swift/`, `php/`, `arkts/`
**MCP Configurations** ใน `mcp-configs/` เก็บ configuration สำหรับ MCP server ต่าง ๆ เช่น GitHub, Supabase, Vercel, Railway รวมถึง `.mcp.json` ที่ root สำหรับ project-scoped MCP
เทคโนโลยีหลักที่ใช้ในตัว ECC ได้แก่ **TypeScript** สำหรับ hook scripts และ tooling, **Python** สำหรับ dashboard GUI (Tkinter) และ data pipeline, **Shell** สำหรับ installer และ **Markdown/YAML** สำหรับ agent/skill/command definition ส่วน ECC 2.0 alpha (`ecc2/`) กำลังพัฒนา control-plane ด้วย **Rust** ที่เปิดใช้งาน command เช่น `dashboard`, `start`, `sessions`, `status`, `stop`, `resume` และ `daemon`
---
### ฟีเจอร์หลัก
**Continuous Learning System (v2)** เป็นระบบเรียนรู้อัตโนมัติแบบ instinct-based โดยจะดึง pattern จาก session ของผู้ใช้ บันทึกเป็น instinct พร้อม confidence score แล้วสามารถ cluster ให้กลายเป็น skill ใหม่ด้วยคำสั่ง `/evolve` รองรับการ import/export instinct ข้าม project ได้
**AgentShield** เป็น security auditor ที่สแกน Claude Code configuration ครอบคลุม 5 หมวด ได้แก่ secrets detection (14 pattern), permission auditing, hook injection analysis, MCP server risk profiling และ agent config review ด้วย 1,282 test cases และ 102 static analysis rule รองรับ `--opus` flag ที่รัน Claude Opus 4.6 agent สามตัวในรูปแบบ red-team/blue-team/auditor pipeline
**Memory Persistence** ผ่าน hook lifecycle ทำให้ context ถูกบันทึกและโหลดข้าม session อัตโนมัติ ป้องกัน context loss ระหว่าง agent session
**Hook Runtime Controls** ให้ผู้ใช้ปรับพฤติกรรม hook ผ่าน environment variable เช่น `ECC_HOOK_PROFILE=minimal|standard|strict` และ `ECC_DISABLED_HOOKS` โดยไม่ต้องแก้ไข hook file โดยตรง
**Selective Install Architecture** ผ่าน `install-plan.js` และ `install-apply.js` ให้ติดตั้งเฉพาะ component ที่ต้องการ พร้อม state store ที่ track สถานะการติดตั้งและรองรับ incremental update
**Dashboard GUI** (`ecc_dashboard.py`) เป็น desktop application แบบ Tkinter มี tabbed interface สำหรับ Agents, Skills, Commands, Rules, Settings พร้อม dark/light theme toggle และ search ข้าม component
**Multi-agent Orchestration** ผ่านคำสั่ง `/multi-plan`, `/multi-execute`, `/multi-backend`, `/multi-frontend` รองรับการกระจายงานไปยัง agent หลายตัวพร้อมกัน โดยใช้ `ccg-workflow` runtime รองรับ PM2 สำหรับ multi-service lifecycle management
---
### การติดตั้ง
ECC รองรับสองเส้นทางหลักที่ไม่ควรผสมกัน เส้นทางแรกและแนะนำที่สุดคือการติดตั้งผ่าน **Claude Code Plugin** ด้วยคำสั่ง `/plugin marketplace add https://github.com/affaan-m/ECC` ตามด้วย `/plugin install ecc@ecc` ซึ่งจะโหลด agents, skills, commands และ hooks ทั้งหมดในครั้งเดียว อย่างไรก็ตาม plugin ไม่สามารถกระจาย `rules` ได้โดยอัตโนมัติ ผู้ใช้จึงต้อง clone repository แล้ว copy rule directory ที่ต้องการไปยัง `~/.claude/rules/ecc/` ด้วยตนเอง
เส้นทางที่สองคือ **Manual Installation** สำหรับผู้ที่ต้องการควบคุม component แต่ละส่วนอย่างละเอียด โดย clone repository แล้วรัน `./install.sh --profile full` หรือเลือก profile เช่น `--profile minimal` สำหรับการใช้งานที่ไม่ต้องการ hook ส่วน hook runtime ให้ติดตั้งผ่าน `install.sh --target claude --modules hooks-runtime` ซึ่งจะ rewrite path ให้ถูกต้องสำหรับแต่ละ platform รองรับ Windows, macOS และ Linux
System requirement ขั้นต่ำคือ **Claude Code CLI v2.1.0 หรือสูงกว่า** เนื่องจาก version ดังกล่าว auto-load `hooks/hooks.json` จาก installed plugin โดยอัตโนมัติ การ declare hooks ซ้ำใน `plugin.json` จะเกิด duplicate detection error
---
### บริบทใน Ecosystem
ECC ถูกออกแบบให้ทำงานข้าม harness หลายตัวด้วยสถาปัตยกรรม **cross-harness** โดยมี directory เฉพาะสำหรับแต่ละ platform เช่น `.claude/` สำหรับ Claude Code, `.cursor/` สำหรับ Cursor IDE, `.codex/` สำหรับ OpenAI Codex, `.opencode/` สำหรับ OpenCode, `.gemini/` สำหรับ Gemini CLI, `.zed/` สำหรับ Zed editor, `.vscode/` สำหรับ VS Code / GitHub Copilot และ `.codebuddy/` สำหรับ JoyCode/CodeBuddy
ในบริบทของ Claude Code ecosystem, ECC วางตัวอยู่ในชั้น **operator layer** ที่อยู่เหนือตัว harness — เปรียบได้กับ "operating system สำหรับ AI agent" ที่กำหนดพฤติกรรม, ความสามารถ และขอบเขตการตัดสินใจของ agent ทั้งหมด แนวคิดนี้สอดคล้องกับ Anthropic's operator model ที่แยก layer ของ system integrator ออกจาก base model
ECC ยังเชื่อมต่อกับ GitHub Marketplace ผ่าน **ECC Tools GitHub App** ซึ่งมีทั้งระดับ free, pro และ enterprise และมี tool เสริมอย่าง **Skill Creator** ที่วิเคราะห์ git history ของ repository แล้วสร้าง SKILL.md file โดยอัตโนมัติ ทำให้ project-specific knowledge ถูก encode เป็น reusable skill สำหรับ agent
ความโดดเด่นของ ECC ในเชิง ecosystem คือการที่มันไม่ผูกติดกับ provider หรือ model ใดเพียงรายเดียว — hooks, skills, commands และ rules ทั้งหมดเป็น model-provider agnostic และรองรับ custom API endpoint ผ่าน `ANTHROPIC_BASE_URL` ทำให้สามารถใช้ร่วมกับ LLM gateway ขององค์กรได้โดยไม่ต้องแก้ไขโครงสร้างภายในของ ECC
