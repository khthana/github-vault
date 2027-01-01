---
url: "https://github.com/SuperClaude-Org/SuperClaude_Framework"
displayName: "SuperClaude Framework"
category: "AI-Coding :: Workflows & Orchestration"
tags:
  - "claude-code"
  - "config-frameworks"
  - "slash-commands"
  - "mcp-servers"
  - "subagents"
  - "deep-research"
summary: "Configuration framework สำหรับ Claude Code ที่เพิ่ม slash commands, specialized agents, behavioral modes และการเชื่อมต่อ MCP servers เพื่อจัด workflow การพัฒนาซอฟต์แวร์ให้เป็นระบบ"
addedDate: "2026-05-19"
---

**SuperClaude Framework** คือ configuration framework แบบ open source สำหรับ **Claude Code** ที่เพิ่มชุด slash commands, agents เฉพาะทาง, behavioral modes และการเชื่อมต่อ MCP servers เพื่อให้งานพัฒนาซอฟต์แวร์ตั้งแต่การระดมความคิด การออกแบบ การเขียนโค้ด การทดสอบ ไปจนถึงการค้นคว้าข้อมูล ดำเนินไปตาม workflow ที่มีโครงสร้าง โปรเจกต์ทำงานผ่านจุดขยายที่ Claude Code มีอยู่แล้ว โดยไม่ได้แทนที่ Claude Code

## ผู้พัฒนา

โปรเจกต์อยู่ภายใต้องค์กร GitHub ชื่อ **SuperClaude-Org** โดยข้อมูลของ package ระบุผู้เขียนคือ Kazuki Nakai, NomenAK และ Mithun Gowda B องค์กรเดียวกันยังมี SuperGemini Framework และ SuperQwen Framework โปรเจกต์เผยแพร่ภายใต้ **MIT License** และระบุว่าไม่มีความเกี่ยวข้องกับ Anthropic และไม่ได้รับการรับรองจาก Anthropic

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

ตัวโปรเจกต์เป็น **Python package** ที่ประกอบด้วยสองส่วนซึ่งทำหน้าที่ต่างกัน

ส่วนแรกคือ **ชุดคำสั่งเชิงพฤติกรรมในรูปไฟล์ Markdown** ซึ่ง Claude Code อ่านเพื่อปรับวิธีทำงาน คำสั่ง `superclaude install` คัดลอก slash commands ไปยัง `~/.claude/commands/sc/` และคัดลอก agents ไปยัง `~/.claude/agents/` จึงเรียกใช้ได้ในรูป `/sc:<command>` และ `@<agent>`

ส่วนที่สองคือ **โค้ด Python** ซึ่งประกอบด้วย CLI ชื่อ `superclaude`, โมดูลสำหรับทำงานแบบขนาน และ **pytest plugin** ที่ pytest โหลดอัตโนมัติผ่าน entry point โดย plugin นี้ให้ fixtures และ markers ที่สร้างจากรูปแบบการทำงานของ PM Agent ดังนี้

- **ConfidenceChecker** ประเมินความพร้อมก่อนลงมือ จากการตรวจโค้ดซ้ำซ้อน ความสอดคล้องกับสถาปัตยกรรม เอกสารทางการ ตัวอย่าง open source และสาเหตุของปัญหา คะแนนตั้งแต่ 90% ขึ้นไปหมายถึงดำเนินการต่อได้ ช่วง 70–89% ให้สืบค้นและพิจารณาทางเลือกเพิ่ม และต่ำกว่า 70% ให้หยุด การทดสอบที่ใช้ marker `confidence_check` จะถูกข้ามเมื่อคะแนนต่ำกว่า 70%
- **SelfCheckProtocol** ตรวจผลหลังลงมือจากหลักฐาน ได้แก่ ผลการทดสอบ ความครบถ้วนตาม requirements และการยืนยันสมมติฐาน
- **ReflexionPattern** บันทึกข้อผิดพลาดและวิธีแก้ลงไฟล์ในโปรเจกต์ เพื่อค้นกลับมาใช้เมื่อพบปัญหาลักษณะเดียวกัน

โมดูลทำงานแบบขนานวิเคราะห์ dependency ระหว่างงาน จัดงานที่ไม่ขึ้นต่อกันไว้ในกลุ่มเดียวกัน แล้วรันแต่ละกลุ่มพร้อมกันด้วย thread pool เอกสารของโปรเจกต์เรียกแนวทางนี้ว่า **Wave → Checkpoint → Wave**

## ฟีเจอร์หลัก

**Slash commands** ครอบคลุมวงจรการพัฒนาซอฟต์แวร์ แบ่งตามหน้าที่ดังนี้

- **Planning & Design:** `brainstorm`, `design`, `estimate`, `spec-panel`
- **Development:** `implement`, `build`, `improve`, `cleanup`, `explain`
- **Testing & Quality:** `test`, `analyze`, `troubleshoot`, `reflect`
- **Documentation และ Version Control:** `document`, `help`, `git`
- **Project Management:** `pm`, `task`, `workflow`
- **Research & Analysis:** `research`, `business-panel`
- **Utilities:** `agent`, `index-repo`, `index`, `recommend`, `select-tool`, `spawn`, `load`, `save`, `sc`

**Agents** เป็นผู้เชี่ยวชาญเฉพาะด้าน เช่น system architect, frontend architect, security engineer, root cause analyst, technical writer และ PM Agent ซึ่งดูแลการเรียนรู้ต่อเนื่องผ่านการจัดทำเอกสาร

**Behavioral modes** ปรับลักษณะการตอบสนองตามบริบท ได้แก่ Brainstorming, Business Panel, Deep Research, Orchestration, Token Efficiency, Task Management และ Introspection โดยโปรเจกต์ระบุว่า Token Efficiency ลดการใช้ context ได้ 30–50%

**Deep Research** ค้นคว้าข้อมูลจากเว็บแบบหลายทอดได้สูงสุด 5 รอบ เลือกกลยุทธ์ได้สามแบบคือ Planning-Only, Intent-Planning และ Unified กำหนดความลึกได้สี่ระดับคือ Quick, Standard, Deep และ Exhaustive และให้คะแนนความน่าเชื่อถือของแหล่งข้อมูล

**MCP servers** เป็นส่วนเสริมที่ไม่บังคับ ตัวเลือกประกอบด้วย Tavily สำหรับค้นเว็บ, Context7 สำหรับเอกสารทางการ, Sequential Thinking สำหรับการให้เหตุผลหลายขั้น, Serena สำหรับวิเคราะห์โค้ดและเก็บบริบทข้าม session, Playwright สำหรับควบคุม browser, Magic สำหรับสร้าง UI component, Morphllm Fast Apply สำหรับแก้ไขโค้ด, Chrome DevTools สำหรับวิเคราะห์ประสิทธิภาพ และ deja-vu สำหรับค้น agent session เก่าในเครื่อง

## การติดตั้งและการใช้งาน

ต้องใช้ Python 3.10 ขึ้นไป วิธีที่โปรเจกต์แนะนำคือติดตั้งจาก PyPI ผ่าน **pipx** แล้ว restart Claude Code

```bash
pipx install superclaude
superclaude install

# ตรวจสอบการติดตั้ง
superclaude install --list
superclaude doctor

# ติดตั้ง MCP servers เพิ่มเติม (ไม่บังคับ)
superclaude mcp --list
superclaude mcp --servers tavily --servers context7
```

ทางเลือกอื่นคือ clone repository แล้วรัน `./install.sh` หรือติดตั้ง `@bifrost_inc/superclaude` จาก npm ซึ่งเป็น wrapper ของ Python package ส่วน skill `confidence-check` ติดตั้งแยกด้วย `superclaude install-skill confidence-check`

การติดตั้ง MCP servers รองรับทั้งแบบเลือกทีละตัวและแบบรวมผ่าน **AIRIS MCP Gateway** ซึ่งต้องใช้ Docker โดย Tavily, Magic และ Morphllm Fast Apply ใช้ API key ของแต่ละบริการ

ระบบ plugin ที่เขียนด้วย TypeScript และติดตั้งผ่าน plugin marketplace อยู่ระหว่างพัฒนาสำหรับ v5.0 และยังใช้งานไม่ได้ แม้เอกสารเก่าบางส่วนจะกล่าวถึงไว้

## บริบทในระบบนิเวศ

SuperClaude Framework อยู่ในกลุ่มเครื่องมือที่เพิ่มชั้น configuration ให้ Claude Code โปรเจกต์ที่เป็นทางเลือกในกลุ่มเดียวกันมีจุดเน้นต่างกัน

- [claude-forge](https://github.com/sangrokjung/claude-forge) รวม agents, commands, skills, hooks และ rules โดยติดตั้งผ่าน symbolic link และมี security hooks สำหรับกรองข้อมูลลับและป้องกันคำสั่งอันตราย
- [Claude Command Suite](https://github.com/qdhenry/Claude-Command-Suite) เน้น slash commands ที่จัดกลุ่มตาม namespace รวมถึงการ sync ระหว่าง GitHub Issues กับ Linear และการจำลองสถานการณ์ทางธุรกิจ
- [claude-code-templates](https://github.com/davila7/claude-code-templates) ทำหน้าที่คล้าย package manager ให้เลือกติดตั้ง agents, commands, MCPs, settings, hooks และ skills เป็นรายชิ้น