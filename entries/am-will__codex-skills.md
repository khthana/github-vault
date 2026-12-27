---
url: "https://github.com/am-will/codex-skills"
displayName: "codex-skills"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "codex"
  - "claude-code"
summary: "รวบรวม skills  สำหรับ AI coding agent โดยเน้นที่ OpenAI Codex CLI และ Claude Code"
addedDate: "2026-05-19"
---

**codex-skills** คือ repository สาธารณะที่รวบรวม **skills (ชุดคำสั่งและเนื้อหาแนะนำที่ฝังตรงเข้าไปในบริบทของ AI agent)** สำหรับ AI coding agent โดยเน้นที่ OpenAI Codex CLI และ Claude Code เป็นหลัก แนวคิดหลักของโปรเจกต์คือการแพ็กเกจ best practices ความสามารถพิเศษ และ workflow แบบซับซ้อนให้อยู่ในรูปแบบที่ AI agent หยิบมาใช้ได้ทันที แทนที่ผู้ใช้จะต้องพิมพ์คำสั่งหรืออธิบายบริบทซ้ำๆ ในทุก session
โปรเจกต์นี้พัฒนาโดย **am-will** ซึ่งเป็น individual contributor บน GitHub โดยปัจจุบัน (พฤษภาคม 2026) repository มี star มากกว่า 900 และ fork กว่า 50 รายการ ซึ่งบ่งชี้ถึงความนิยมในกลุ่ม developer ที่ทำงานกับ agentic AI workflow
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โครงสร้างภายในของ repository แบ่งออกเป็นหลายชั้น ชั้นที่สำคัญที่สุดคือ **CLI entry point** ที่อยู่ใน `bin/codexskills.js` ซึ่งเป็นโค้ด Node.js แบบ CommonJS รองรับ Node เวอร์ชัน 18 ขึ้นไป โดยทำหน้าที่เป็นตัวกลางในการ install skills ลงใน project directory หรือ global user scope
แต่ละ skill จะถูกจัดเก็บในโฟลเดอร์แยกภายใต้ `skills/<skill-name>/` และต้องประกอบด้วยไฟล์ **SKILL.md** เป็นอย่างน้อย ซึ่งเปรียบเสมือน instruction manual ที่ AI agent จะอ่านเพื่อทำความเข้าใจวิธีใช้งาน skill นั้น นอกจากนี้ยังอาจมีโฟลเดอร์ย่อย เช่น `scripts/`, `references/`, หรือ `assets/` ตามความจำเป็น ภาษาหลักที่ใช้ใน codebase ได้แก่ Shell (63.7%), Python (27.6%), JavaScript (4.9%), HTML, CSS และ PowerShell ตามลำดับ
สำหรับระบบ hook นั้น ใช้ไฟล์ **hooks.json** เป็น configuration descriptor และสคริปต์ Python สำหรับ install bundle ลงใน project ส่วน custom agent configuration ใช้ **TOML** เป็น format มาตรฐานสำหรับกำหนด role และความสามารถของ agent
### ฟีเจอร์หลักและกลุ่มของ Skills
**กลุ่ม Agent Orchestration** ถือเป็นหัวใจสำคัญของโปรเจกต์ ประกอบด้วย `planner` และ `plan-harder` ซึ่งสั่งให้ agent สร้าง phased implementation plan แบบ sprint พร้อม atomic tasks จากนั้น `parallel-task` จะรับแผนดังกล่าวไปขยายผลโดย launch subagent หลายตัวพร้อมกันเพื่อทำงานแบบขนาน ฟีเจอร์ที่โดดเด่นที่สุดในกลุ่มนี้คือ **`llm-council`** ซึ่งเป็น multi-agent orchestration system ที่ spawn AI planner จากหลาย provider พร้อมกัน ได้แก่ Claude (Anthropic), Codex (OpenAI), และ Gemini (Google) จากนั้น judge agent จะสังเคราะห์แผนที่ดีที่สุดออกมา และยังมี real-time web UI สำหรับ monitor progress และปรับแผนแบบ interactive อีกด้วย
**กลุ่ม Documentation Access** ออกแบบมาเพื่อแก้ปัญหา knowledge cutoff ของ LLM โดย `ctx7old` เชื่อมต่อกับ Context7 API เพื่อดึง documentation ของ library ที่เป็นปัจจุบัน ขณะที่ `read-github` แปลง URL จาก `github.com/owner/repo` ให้เป็น `gitmcp.io/owner/repo` โดยอัตโนมัติเพื่อให้ AI อ่าน repository ได้ง่ายขึ้น ส่วน `openai-docs-skill` ใช้ OpenAI Docs MCP server สำหรับค้นหา documentation โดยตรง
**กลุ่ม Codex Tooling** มี skill สำหรับ meta-workflow ของ agent เอง ได้แก่ `create-hook` สำหรับสร้าง hook configuration, `pluginstaller` สำหรับจัดการ plugin จาก GitHub repository, และ `role-creator` สำหรับสร้าง custom agent ในรูปแบบ TOML
**กลุ่ม Browser Automation** มีสองตัวเลือก คือ `gemini-computer-use` ที่ใช้ Gemini 2.5 + Playwright สำหรับควบคุม browser พร้อม safety confirmation loop และ `agent-browser` ซึ่งเป็น headless browser แบบ Rust-based จาก Vercel Labs ที่เน้นความเร็วและใช้ snapshot/act pattern
### Codex Hook System
`hooks/` directory ประกอบด้วย **27 hook bundle** ที่พร้อมใช้งาน ครอบคลุม 8 หมวดหมู่ ได้แก่ automation (13 bundle รวม Slack/Discord/Telegram notification), development tools, git (conventional commits, branch validation), monitoring (LangSmith tracing), performance, pre-tool, quality gates (scope guard), และ security (dangerous command blocker, secret scanner) hook เหล่านี้ทำงานในลักษณะ event-driven โดยจะถูก trigger เมื่อ Codex agent ทำงานบางอย่าง เช่น ก่อนรัน bash command หรือเมื่อ agent หยุดทำงาน
### การติดตั้ง
การติดตั้งอาศัย **skills.sh CLI** ผ่านคำสั่ง `npx skills add am-will/codex-skills` โดยรองรับ flag หลายรูปแบบ เช่น `-g` สำหรับติดตั้ง global (ใช้ได้กับทุก project), `-a` สำหรับระบุ agent target เฉพาะ (เช่น `claude-code` หรือ `codex`), `-s` สำหรับเลือก skill เฉพาะ, `-l` สำหรับดูรายการก่อนติดตั้ง, และ `-y` สำหรับข้าม confirmation prompt skill จะถูก copy ไปยัง `.codex/skills/` ใน project directory หรือ user directory แล้วแต่ scope ที่เลือก
### บริบทใน Ecosystem ที่เกี่ยวข้อง
โปรเจกต์นี้ตั้งอยู่บน intersection ของ ecosystem หลายชั้น ชั้นแรกคือ **Agentic AI tooling** โดยเฉพาะ OpenAI Codex CLI และ Claude Code ซึ่งเป็น AI coding agent ที่ทำงานผ่าน terminal ชั้นที่สองคือ **skills.sh** ซึ่งเป็น ecosystem กลางสำหรับแชร์และ install skill ข้าม agent ต่างๆ ชั้นที่สามคือ **MCP (Model Context Protocol)** ซึ่งเป็น standard ของ Anthropic สำหรับเชื่อมต่อ AI agent กับ external tool และ data source หลาย skill ในโปรเจกต์นี้ใช้ MCP server เป็น backend เช่น OpenAI Docs MCP และ Context7
ในภาพรวม codex-skills สะท้อนแนวโน้มสำคัญของวงการ AI engineering ปัจจุบัน คือการ **shift จาก prompt engineering แบบ ad-hoc ไปสู่ reusable skill/tool library** ที่ agent สามารถ compose และใช้งานร่วมกันได้อย่างเป็นระบบ โดยเฉพาะ `llm-council` ที่ผสาน LLM จากหลาย provider เข้าด้วยกันในลักษณะ mixture-of-agents นั้นสอดคล้องกับทิศทางงานวิจัยด้าน multi-agent collaboration ที่กำลังได้รับความสนใจอย่างมากในปัจจุบัน
