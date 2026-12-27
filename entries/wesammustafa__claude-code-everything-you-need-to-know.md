---
url: "https://github.com/wesammustafa/Claude-Code-Everything-You-Need-to-Know"
displayName: "Claude-Code-Everything-You-Need-to-Know"
category: "AI-Coding :: Learning & Resources"
tags:
  - "claude-code"
  - "guide"
  - "hooks"
  - "mcp-servers"
summary: "omprehensive guide ที่รวบรวมเอกสารประกอบการใช้งาน Claude Code ไว้ในที่เดียว"
addedDate: "2026-05-19"
---

**Claude-Code-Everything-You-Need-to-Know** เป็น repository ประเภท knowledge base หรือ comprehensive guide ที่รวบรวมเอกสารประกอบการใช้งาน **Claude Code** ไว้ในที่เดียว โดย **Wesammustafa** นักพัฒนาซอฟต์แวร์อิสระ เป็นผู้รวบรวมและดูแลเนื้อหา โปรเจกต์นี้ไม่ใช่ซอร์สโค้ดของแอปพลิเคชัน แต่ทำหน้าที่เป็นแหล่งอ้างอิงที่ครอบคลุมสำหรับนักพัฒนาที่ต้องการใช้ Claude Code อย่างมีประสิทธิภาพ ขณะที่บันทึกนี้เขียนขึ้น repository ได้รับ **1.2k stars** และมี **136 forks** แสดงให้เห็นถึงการตอบรับที่ดีในชุมชน
### ลักษณะของโปรเจกต์และผู้พัฒนา
โปรเจกต์นี้ไม่ได้สร้างขึ้นโดย Anthropic โดยตรง แต่เป็นผลงานของชุมชนนักพัฒนาที่รวบรวมและสังเคราะห์เอกสารจากทั้งแหล่งทางการและประสบการณ์จริง Wesammustafa ออกแบบโครงสร้างเนื้อหาให้ครอบคลุมตั้งแต่พื้นฐาน ไปจนถึงหัวข้อขั้นสูง เช่น multi-agent orchestration และ hook system การอัปเดตล่าสุดถูกระบุไว้ที่ **February 2026** ซึ่งครอบคลุมฟีเจอร์ใหม่ของ Claude ในช่วงต้นปีนั้น
ผู้เขียนแนะนำให้ติดตั้ง **Obsidian** เพื่อเปิดอ่านเอกสารเหล่านี้ เนื่องจาก Obsidian รองรับการแสดงผล Markdown ที่ซับซ้อน รวมถึง internal link และ graph view ที่ช่วยให้เนื้อหาที่มีความเชื่อมโยงกันหลายหัวข้อนำทางได้ง่ายขึ้น
### สถาปัตยกรรมและโครงสร้างของ Repository
โครงสร้างไฟล์หลักภายใน repository ประกอบด้วยสี่ส่วนสำคัญ ได้แก่ ไดเรกทอรี **`.claude/`** ที่เก็บไฟล์ configuration และ custom slash commands ในรูปแบบ Markdown ไดเรกทอรี **`Images/`** ที่รวบรวม diagram และ screenshot ประกอบเนื้อหา ไดเรกทอรี **`mcp-servers/`** ที่มีเอกสารสำหรับการติดตั้งและใช้งาน MCP server ต่าง ๆ และไดเรกทอรี **`specialized-agents/`** ที่เก็บ system prompt สำหรับ agent เฉพาะทาง เช่น Security Reviewer
ในแง่ภาษาโปรแกรม repository ใช้ **Python 100%** โดยเฉพาะในส่วนของ hook scripts ที่รองรับการทำงานร่วมกับ **uv** ซึ่งเป็น Python package manager รุ่นใหม่ที่มีความเร็วสูง
### เนื้อหาและฟีเจอร์หลักที่ครอบคลุม
### Prompt Engineering และ Workflow
เอกสารนำเสนอ workflow สามรูปแบบหลัก ได้แก่ **Explore → Plan → Code → Commit** ซึ่งเหมาะกับปัญหาที่มีความซับซ้อนสูง **Test-Driven Workflow** ที่บังคับให้เขียน test ก่อนพัฒนา code จริง และ **Visual Iteration** ที่ใช้ screenshot เป็นตัวนำทางการพัฒนา UI นอกจากนี้ยังอธิบายการใช้ CLAUDE.md ซึ่งเป็นไฟล์ที่ Claude Code อ่านเป็น context หลักของโปรเจกต์
### Claude Skills และ Custom Slash Commands
ส่วนนี้อธิบาย **Skills** ซึ่งเป็นระบบสร้าง custom slash command ในรูปแบบ Markdown โดยเก็บไว้ในไดเรกทอรี `.claude/commands/` Skills เปรียบเทียบได้กับ macro สำหรับ AI กล่าวคือเป็นชุดคำสั่งที่นิยามครั้งเดียวและเรียกซ้ำได้ตลอดการทำงาน ตัวอย่าง skill ที่ repository นำเสนอ ได้แก่ `/pr` สำหรับสร้าง pull request อัตโนมัติ `/review` ที่วิเคราะห์โค้ดจากมุมมองหกบทบาทพร้อมกัน (Product Manager, Developer, QA, Security, DevOps, UX) `/tdd` ที่บังคับ Red-Green-Refactor cycle และ `/five` ที่ใช้เทคนิค Five Whys สำหรับหา root cause
สำคัญคือ skills project-level (`.claude/commands/`) มี **precedence** เหนือ global skills (`~/.claude/commands/`) และ skills ทุกตัวใช้ UTF-8 encoding เท่านั้น ขนาดไฟล์แนะนำไม่เกิน 50KB ต่อไฟล์
### AI Agents และ Multi-Agent System
เอกสารอธิบายการใช้ **Git worktrees** ร่วมกับ Claude Code เพื่อให้ agent หลายตัวทำงานพร้อมกันบน branch ที่แตกต่างกันโดยไม่กระทบกัน แต่ละ worktree จะมี Claude session แยกอิสระ แต่ยังคง share `.git` directory ร่วมกัน
ในระดับขั้นสูง มีการนำเสนอ **Agent Teams** ซึ่งเป็นฟีเจอร์ทดลอง (experimental) ที่เปิดใช้งานผ่าน environment variable `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` โดยจัดโครงสร้างเป็น Team Lead ที่ทำหน้าที่ orchestrate และ Teammate agents ที่เชี่ยวชาญเฉพาะด้าน เช่น backend developer, QA engineer, security reviewer ทั้งหมดทำงานผ่าน shared task list ร่วมกัน
### Hooks System
**Hooks** คือกลไก lifecycle event ที่ช่วยให้นักพัฒนาสามารถสกัดกั้น (intercept) และควบคุมการกระทำของ Claude Code ก่อนหรือหลังการ execute ต่าง ๆ Hook events ที่สำคัญ ได้แก่ `PreToolUse` ที่ทำงานก่อน tool call `PostToolUse` หลัง tool เสร็จสิ้น `UserPromptSubmit` เมื่อ user ส่ง prompt และ `SessionStart/SessionEnd` สำหรับ lifecycle ของ session ทั้งหมด Hooks ถูก configure ผ่านไฟล์ `settings.json` และเขียนเป็น Python scripts ที่รับข้อมูลผ่าน stdin ในรูปแบบ JSON Hook มี timeout 60 วินาที และ hooks ที่ match เงื่อนไขเดียวกันจะ execute แบบ **parallel** พร้อมกัน
### Model Context Protocol (MCP)
เอกสารอธิบายปัญหา **N×M fragmentation** ที่เกิดขึ้นก่อนยุค MCP กล่าวคือหาก AI application มี n ตัวและ tool มี m ประเภท ต้องสร้าง integration ทั้งหมด n×m ชุด MCP แก้ปัญหานี้ด้วยการสร้าง **open standard** เดียวที่ทำให้ทุก application คุยกับทุก tool ผ่าน interface เดียวกัน เทียบได้กับ **Language Server Protocol (LSP)** ในวงการ code editor
MCP แบ่ง interface ออกเป็นสามส่วนตาม control plane ที่ต่างกัน ได้แก่ **Tools** ที่ควบคุมโดย AI model **Resources** ที่ควบคุมโดย application developer และ **Prompts** ที่ควบคุมโดย end user ตั้งแต่เดือนกันยายน 2025 MCP มี **Official Registry** ที่ `registry.modelcontextprotocol.io` และ protocol ได้ถูกโอนให้ **Agentic AI Foundation** ภายใต้ Linux Foundation ดูแล เพื่อให้เป็น vendor-neutral open standard อย่างแท้จริง
### Fast Mode และ Model Family
เอกสารอธิบาย **Fast Mode** ซึ่ง toggle ด้วยคำสั่ง `/fast` และให้ความเร็วในการตอบสนองเร็วขึ้น 2.5 เท่า แต่มีค่าใช้จ่ายสูงกว่า standard pricing 6 เท่า (จาก \$5/MTok เป็น \$30/MTok สำหรับ input) Fast Mode รองรับเฉพาะ **Claude Opus 4.6** เท่านั้น และมีตัวบ่งชี้ด้วยสัญลักษณ์ ↯ ในหน้าต่าง session Model family ในปัจจุบันประกอบด้วย Claude Opus 4.6 (`claude-opus-4-6`) ที่มี context window 200K token (1M token ผ่าน API beta) Claude Sonnet 4.5 (`claude-sonnet-4-5-20250929`) และ Claude Haiku 4.5 (`claude-haiku-4-5-20251001`)
### การติดตั้งและการเริ่มใช้งาน
เนื่องจาก repository นี้เป็น knowledge base ไม่ใช่ซอฟต์แวร์ การ "ติดตั้ง" จึงหมายถึงขั้นตอนต่อไปนี้ ประการแรกคือ clone repository ลงเครื่องและเปิดด้วย **Obsidian** เพื่อประสบการณ์การอ่านที่ดีที่สุด ประการที่สองคือคัดลอกไดเรกทอรี `.claude/commands/` ไปยังโปรเจกต์ที่ต้องการใช้งาน skills เพื่อ enable custom slash commands ประการที่สามสำหรับ hooks คือคัดลอกไดเรกทอรี `.claude/hooks/` เข้าโปรเจกต์ ติดตั้ง **uv** package manager และอัปเดต path ใน `settings.json` ให้ตรงกับ environment ของตน และประการสุดท้ายสำหรับ specialized agents คือนำ system prompt จากไดเรกทอรี `specialized-agents/system-prompts/` ไปกำหนดค่าใน Claude Code ผ่าน `/agents` command
### บริบทใน Ecosystem ที่เกี่ยวข้อง
โปรเจกต์นี้เชื่อมโยงโดยตรงกับ ecosystem หลายส่วน ในส่วนของ framework ภายนอกมีการอ้างอิง **SuperClaude Framework** และ **BMAD Method** ซึ่งเป็น AI agent framework อิสระที่มีแนวทางการออกแบบ workflow เชิงระบบ ในแง่ tool integration เอกสารครอบคลุม MCP servers สำคัญอย่าง **Playwright** สำหรับ browser automation **Serena** สำหรับ semantic code intelligence และ **Sequential Thinking** server สำหรับ structured reasoning
ในบริบทของ **Software Development Life Cycle (SDLC)** เอกสารนำเสนอการนำ Claude Code เข้าสู่ทุกขั้นตอนตั้งแต่ planning ไปจนถึง deployment โดยเชื่อมกับเครื่องมือมาตรฐานอย่าง **Git**, **GitHub CLI**, **Biome** formatter และ **Tmux** สำหรับการบริหารจัดการ terminal session
โดยรวม repository นี้ทำหน้าที่เป็น **living documentation** ที่รวมแนวปฏิบัติที่ดีที่สุดสำหรับการพัฒนาซอฟต์แวร์ด้วย Claude Code ในฐานะ AI coding assistant รุ่นใหม่ที่ทำงานผ่าน command-line interface โดยเน้นการผสานรวมเข้ากับ workflow จริงของนักพัฒนา แทนที่จะเป็นเพียงเครื่องมือเสริม
