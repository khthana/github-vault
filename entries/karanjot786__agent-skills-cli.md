---
url: "https://github.com/Karanjot786/agent-skills-cli"
displayName: "Agent Skills CLI"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "package-managers"
  - "cli"
  - "marketplaces"
summary: "command-line interface (CLI) แบบ universal ที่ออกแบบมาเพื่อทำหน้าที่เป็น package manager สำหรับ \"skills\""
addedDate: "2026-05-19"
---

**Agent Skills CLI** เป็น command-line interface (CLI) แบบ universal ที่ออกแบบมาเพื่อทำหน้าที่เป็น package manager สำหรับ "skills" ของ AI coding agent โดยเฉพาะ แนวคิดหลักคือการนำ workflow ที่คุ้นเคยจาก package manager อย่าง npm มาประยุกต์ใช้กับการจัดการ **SKILL.md** ซึ่งเป็น instruction file ที่ AI agent ใช้เป็นบริบทในการทำงาน แทนที่นักพัฒนาจะต้องเขียนหรือคัดลอก instruction เหล่านี้ด้วยมือ CLI นี้ช่วยให้สามารถ install, update, remove และ sync skill จาก marketplace หรือ repository ส่วนตัวได้ด้วยคำสั่งเดียว
### ผู้พัฒนาและสถานะของโปรเจกต์
โปรเจกต์นี้พัฒนาโดย **Karanjot Singh** (@Karanjot786) นักพัฒนาอิสระ เผยแพร่ภายใต้ MIT License โดยเริ่มต้นเป็น open source repository บน GitHub และเผยแพร่ package บน npm ในชื่อ `agent-skills-cli` ณ ปัจจุบัน (v1.1.7) repository มี star ประมาณ 132–138 และ fork ประมาณ 9–10 ซึ่งบ่งชี้ว่าเป็นโปรเจกต์ขนาดเล็กที่อยู่ในช่วงเติบโตในชุมชน AI developer ecosystem
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์เขียนด้วย **TypeScript** เป็นหลัก (คิดเป็นประมาณ 97.8% ของ codebase) โดยใช้ **Node.js 18+** เป็น runtime และ compile ด้วย `tsc` หรือ `tsup` ออกมาเป็น ES Module format โครงสร้างไฟล์แบ่งออกเป็น `src/` สำหรับ source code, `skills/` สำหรับ skill ตัวอย่าง และ `.agent/skills/` ซึ่งเป็น directory ที่ agent ต่างๆ จะอ้างถึง
**Dependencies** หลักประกอบด้วย `commander` สำหรับ CLI argument parsing, `@clack/prompts` และ `inquirer` สำหรับ interactive terminal UI, `chalk` สำหรับ terminal color output, `ora` สำหรับ spinner/loading indicator, `gray-matter` สำหรับ parse YAML front matter ใน SKILL.md, `glob` สำหรับ file pattern matching และ `yaml` สำหรับ config file processing ฝั่ง development ใช้ `vitest` เป็น test framework และ `typescript` พร้อม type definitions มาตรฐาน
กลไกการทำงานภายในคือการ resolve path ของแต่ละ AI agent (เช่น `.claude/skills/`, `.cursor/skills/`, `.github/skills/`) แล้วทำการ copy หรือ sync ไฟล์ SKILL.md ไปยัง directory ที่ถูกต้องตาม target agent ที่ระบุ
### ฟีเจอร์หลัก
ฟีเจอร์ที่โดดเด่นที่สุดคือ **รองรับ AI agent จำนวน 45 ตัว** ในคำสั่งเดียว ครอบคลุมทั้ง Cursor, Claude Code, GitHub Copilot, OpenAI Codex, Windsurf, Cline, Gemini CLI, Zed และอื่นๆ อีกกว่า 35 รายการ การติดตั้ง skill สามารถทำได้จากหลายแหล่ง ได้แก่ marketplace กลาง, GitHub/GitLab/Bitbucket repository (ทั้ง public และ private ผ่าน SSH key หรือ token), และ npm registry
**Context Budget** เป็นฟีเจอร์ที่น่าสนใจในเชิงเทคนิค โดยช่วยเลือก skill ที่เกี่ยวข้องภายในขีดจำกัด token ที่กำหนด (เช่น `skills budget -b 8000`) ซึ่งตอบโจทย์ข้อจำกัดด้าน context window ของ LLM นอกจากนี้ยังมี **Quality Scoring** ที่ประเมิน skill ใน 4 มิติ ได้แก่ Structure (30%), Clarity (30%), Specificity (30%) และ Advanced (10%) รวมเป็น score ตั้งแต่ 0–100 และให้เกรด F ถึง A
ระบบ **lock file** (`~/.skills/skills.lock`) ทำงานคล้าย `package-lock.json` ใน npm ช่วยให้ install ซ้ำได้แบบ deterministic ส่วน **watch mode** จะ auto-sync skill เมื่อมีการเปลี่ยนแปลงไฟล์ และ **sandbox preview** ช่วยตรวจสอบคุณภาพและ conflict ก่อนติดตั้งจริง
### รูปแบบของ Skill
Skill แต่ละรายการมีรูปแบบเป็นไฟล์ **SKILL.md** ซึ่งประกอบด้วย YAML front matter ระบุ metadata (เช่น `name`, `description`) และเนื้อหา Markdown ที่เป็น instruction สำหรับ agent โครงสร้างนี้เรียบง่ายและอ่านได้โดยมนุษย์ ทำให้สามารถจัดการผ่าน version control ได้โดยตรง นักพัฒนาสามารถสร้าง skill ของตนเองผ่านคำสั่ง `skills init` และส่งเข้า marketplace ผ่าน `skills submit-repo` เพื่อให้ระบบ auto-index
### การติดตั้งและใช้งาน
การติดตั้งทำผ่าน npm แบบ global installation:
bash
`npm install -g agent-skills-cli`
เมื่อติดตั้งแล้วจะได้ binary ชื่อ `skills` (หรือ `agent-skills`) สำหรับเรียกใช้งาน คำสั่งพื้นฐานที่ใช้บ่อย เช่น `skills install @anthropic/xlsx` สำหรับติดตั้ง skill จาก marketplace, `skills add vercel-labs/agent-skills` สำหรับ install จาก GitHub repository โดยตรง และ `skills install @lobehub/typescript --all` สำหรับ deploy skill ไปยัง agent ทั้ง 45 ตัวพร้อมกัน การ configure ค่าเริ่มต้นทำผ่านไฟล์ `.skillsrc` หรือ `.skillsrc.json` ในระดับ project หรือ home directory
### บริบทใน Ecosystem ที่เกี่ยวข้อง
โปรเจกต์นี้ตั้งอยู่บน **paradigm ของ AI-assisted development** ที่กำลังขยายตัวอย่างรวดเร็ว โดยเฉพาะในบริบทของ "agentic coding" ที่ AI agent ต้องการ instruction/context แบบ structured เพื่อทำงานให้ถูกต้อง แต่ละ platform อย่าง Claude Code ใช้ไฟล์ใน `.claude/` directory, Cursor ใช้ `.cursor/rules/`, GitHub Copilot ใช้ `.github/copilot-instructions.md` ซึ่งโครงสร้างเหล่านี้กำลังถูก standardize ในชุมชน และ Agent Skills CLI ทำหน้าที่เป็น **abstraction layer** ที่ซ่อนความแตกต่างระหว่าง agent แต่ละตัวไว้
ในมุมมองของ ecosystem, โปรเจกต์นี้เชื่อมโยงกับ marketplace **agentskills.in** ซึ่งอ้างว่ามี skill กว่า 175,000 รายการ และเป็นส่วนหนึ่งของขบวนการที่ต้องการสร้าง **standardized skill sharing** สำหรับ AI agent คล้ายกับที่ npm ทำสำเร็จในชุมชน Node.js ความแตกต่างจาก MCP (Model Context Protocol) คือ skill ในที่นี้เป็นเพียง static instruction file ไม่ใช่ executable tool ทำให้ deployment ง่ายและไม่ต้องการ server-side infrastructure
