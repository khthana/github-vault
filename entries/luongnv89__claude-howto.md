---
url: "https://github.com/luongnv89/claude-howto"
displayName: "claude-howto"
category: "AI-Coding :: Learning & Resources"
tags:
  - "claude-code"
  - "guide"
  - "templates"
  - "slash-commands"
summary: "คู่มือการเรียนรู้เชิงภาพ\" (visual, example-driven guide) สำหรับ Claude Code"
addedDate: "2026-05-19"
---

**claude-howto** คือ repository เอกสารแบบ open-source ที่มีจุดประสงค์เป็น "คู่มือการเรียนรู้เชิงภาพ" (visual, example-driven guide) สำหรับ **Claude Code** ซึ่งเป็น command-line AI coding tool ของ Anthropic โปรเจกต์นี้ไม่ได้เป็น software library หรือ application แต่เป็นชุดเอกสาร Markdown, template, และ shell script ที่ออกแบบให้ผู้ใช้นำไปใช้งานได้ทันทีโดยไม่ต้องดัดแปลง (copy-paste ready) เป้าหมายหลักคือเติมช่องว่างระหว่าง official documentation ของ Anthropic ซึ่งอธิบาย feature แต่ละตัวแบบ reference กับความต้องการของผู้ใช้จริงที่ต้องการเข้าใจว่าควร **ผสมผสาน feature เหล่านั้นเข้าด้วยกันอย่างไร** เพื่อสร้าง workflow จริงในระดับ production
### ผู้พัฒนาและชุมชน
repository นี้สร้างและดูแลโดย **luongnv89** นักพัฒนาที่เผยแพร่บทความเพิ่มเติมผ่าน Medium ณ ต้นปี 2026 โปรเจกต์มี **1,100+ GitHub Stars** และ **80 Forks** ซึ่งสะท้อนว่าได้รับความสนใจจากชุมชนนักพัฒนาที่ใช้ Claude Code เป็นจริง version ปัจจุบันอยู่ที่ **v2.1.1** (มีนาคม 2026) และได้รับการ maintain อย่างต่อเนื่องให้สอดคล้องกับทุก release ของ Claude Code รองรับ compatible models ทั้ง Claude Sonnet 4.6, Claude Opus 4.6, และ Claude Haiku 4.5
### สถาปัตยกรรมและโครงสร้างเนื้อหา
โครงสร้างของ repository แบ่งออกเป็น **10 modules** เรียงตามลำดับการเรียนรู้แบบ progressive คือผู้เรียนควรศึกษาตามลำดับเพราะแต่ละ module วางรากฐานให้กับ module ถัดไป ดังนี้
**Module 01 — Slash Commands** เป็นจุดเริ่มต้น คำสั่งเหล่านี้เก็บอยู่ในรูป Markdown file ใต้ directory `.claude/commands/` และผู้ใช้เรียกใช้ด้วย syntax `/command-name` ตัวอย่างที่ให้มาคือ `optimize.md`, `pr.md`, และ `generate-api-docs.md`
**Module 02 — Memory** ครอบคลุมกลไก **CLAUDE.md** ซึ่งเป็น file ที่ Claude Code โหลดโดยอัตโนมัติเพื่อสร้าง persistent context ข้ามหลาย session memory สามารถกำหนดได้ระดับ project (เก็บในโฟลเดอร์โปรเจกต์), ระดับ directory ย่อย (บังคับใช้เฉพาะส่วน), หรือระดับ personal (เก็บใน `~/.claude/`)
**Module 03 — Skills** คือ reusable capability ที่ Claude Code เรียกใช้โดยอัตโนมัติเมื่อตรวจพบว่า task ตรงกับความสามารถของ skill นั้น แต่ละ skill ประกอบด้วย `SKILL.md` ที่อธิบายเงื่อนไขการ trigger พร้อม script สนับสนุน
**Module 04 — Subagents** เป็น specialized AI assistant แต่ละตัวมี isolated context และ custom system prompt ของตนเอง ตัวอย่างที่มีในโปรเจกต์ได้แก่ `code-reviewer.md`, `test-engineer.md`, `secure-reviewer.md` ซึ่ง main agent จะ delegate งานไปให้ subagent โดยอัตโนมัติตามลักษณะของ task
**Module 05 — MCP Protocol** ครอบคลุม **Model Context Protocol** ซึ่งเป็น standard protocol ที่ช่วยให้ Claude Code เชื่อมต่อกับ external tool และ API ได้ เช่น GitHub, database, filesystem ตัวอย่างเป็น JSON configuration file ที่ copy ไปใช้ได้ทันที
**Module 06 — Hooks** คือกลไก event-driven automation ที่ execute shell script โดยอัตโนมัติเมื่อเกิด event บางอย่างใน Claude Code เช่น `PreToolUse` (ก่อน Claude เขียนไฟล์), `PostToolUse` (หลังเขียนไฟล์), `Stop` (เมื่อ session จบ) ตัวอย่าง script ในโปรเจกต์รวมถึง `format-code.sh`, `security-scan.sh`, และ `notify-team.sh`
**Module 07 — Plugins** คือ bundle ที่รวม slash commands, subagents, MCP config, และ hooks ไว้เป็นชุดสมบูรณ์ เช่น plugin `pr-review` ที่ครอบคลุม workflow การ review pull request ทั้งกระบวนการ
**Module 08 — Checkpoints** อธิบาย feature การบันทึก snapshot ของ conversation state เพื่อให้ผู้ใช้สามารถ rewind กลับมาสำรวจ approach อื่นได้ โดยไม่ทำลาย state ปัจจุบัน
**Module 09 — Advanced Features** ครอบคลุม Planning Mode, Extended Thinking, Background Tasks, Permission Modes ต่างๆ รวมถึง Headless Mode สำหรับการ integrate เข้ากับ CI/CD pipeline
**Module 10 — CLI Reference** เป็น reference สมบูรณ์ของ command-line interface พร้อมตัวอย่างการใช้งานในรูปแบบต่างๆ เช่น pipe input, JSON output, และ session management
### เทคโนโลยีที่ใช้
แม้ตัว repository จะเป็นเอกสารเป็นส่วนใหญ่ แต่ก็มีส่วนของ code infrastructure สำคัญ ภาษา **Python** (91.4%) ใช้เป็นหลักสำหรับ `scripts/build_epub.py` ซึ่ง generate offline EPUB ebook จากเนื้อหาทั้งหมด รวมถึง Mermaid diagram ที่ถูก render ลงใน EPUB ด้วย **Shell script** (6.6%) ใช้สำหรับ hook examples และ automation script ส่วน **JavaScript** (2.0%) ปรากฏในบางส่วนของ plugin configuration
ด้าน quality assurance โปรเจกต์ใช้ **pytest** สำหรับ unit testing รองรับ Python 3.10–3.12, **Ruff** สำหรับ linting และ formatting, **Bandit** สำหรับ security scanning, **mypy** สำหรับ static type checking และ **Codecov** สำหรับ coverage tracking ทั้งหมดนี้ run อัตโนมัติผ่าน GitHub Actions ทุกครั้งที่มี push หรือ pull request
เอกสาร tutorial ในแต่ละ module ใช้ **Mermaid diagram** เพื่ออธิบายกลไก internal ของแต่ละ feature ซึ่งทำให้ผู้อ่านเข้าใจว่า "ทำไม" feature นั้นจึงทำงานอย่างนั้น ไม่ใช่แค่ "อย่างไร"
### การติดตั้งและการเริ่มต้นใช้งาน
วิธีเริ่มต้นที่เร็วที่สุดคือ clone repository แล้ว copy template ไปยัง project ที่ต้องการ ดังนี้
bash
`git clone https://github.com/luongnv89/claude-howto.git<br>cd claude-howto<br><br># ติดตั้ง slash command แรก<br>mkdir -p /path/to/your-project/.claude/commands<br>cp 01-slash-commands/optimize.md /path/to/your-project/.claude/commands/<br><br># ติดตั้ง project memory<br>cp 02-memory/project-CLAUDE.md /path/to/your-project/CLAUDE.md<br><br># ติดตั้ง skill<br>cp -r 03-skills/code-review ~/.claude/skills/`
สำหรับ EPUB offline ใช้ `uv run scripts/build_epub.py` ซึ่งต้องการ `uv` (Python package manager รุ่นใหม่) ที่ติดตั้งล่วงหน้า
โปรเจกต์ยังมี **self-assessment system** ในตัว โดยหลังจาก install slash commands แล้ว ผู้ใช้สามารถรัน `/self-assessment` หรือ `/lesson-quiz [topic]` ใน Claude Code เพื่อรับ learning roadmap ส่วนตัวตามระดับความรู้ที่มีอยู่
### บริบทใน Ecosystem
**claude-howto** เป็นส่วนหนึ่งของ ecosystem ที่เติบโตขึ้นรอบ **Claude Code** ซึ่ง Anthropic วางตำแหน่งเป็น agentic coding assistant ที่ทำงานได้ทั้งใน interactive mode และ headless mode สำหรับ CI/CD ความสัมพันธ์ระหว่างโปรเจกต์นี้กับ ecosystem กว้างขึ้นมีหลายมิติ
**MCP (Model Context Protocol)** ที่ module 05 ครอบคลุมนั้นเป็น open standard ที่ Anthropic พัฒนาและเผยแพร่ให้ vendor อื่น implement ด้วย ทำให้ Claude Code สามารถต่อกับ third-party tool ได้โดยไม่ต้องรอ native integration โปรเจกต์ claude-howto ทำหน้าที่สอนการใช้ MCP พร้อม configuration template สำเร็จรูป
**Subagent pattern** ที่อธิบายใน module 04 สอดคล้องกับแนวคิด multi-agent orchestration ที่กำลังเป็น paradigm หลักในวงการ agentic AI โดย claude-howto ให้ตัวอย่างที่เป็นรูปธรรมของการออกแบบ agent ที่มี role เฉพาะ เช่น security reviewer ที่ทำงานใน read-only mode เพื่อความปลอดภัย
โดยรวมแล้ว **claude-howto** มีคุณค่าไม่ใช่ในฐานะ software ที่ install แล้วใช้ได้เลย แต่ในฐานะ **structured knowledge base** ที่เร่ง learning curve ของ Claude Code จาก 0 ถึง production-ready ภายในเวลาประมาณ 11–13 ชั่วโมง และให้ template ที่ reusable ซึ่งผู้ใช้สามารถนำไปปรับใช้กับ workflow ขององค์กรได้ทันที
