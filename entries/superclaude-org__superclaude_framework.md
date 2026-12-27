---
url: "https://github.com/SuperClaude-Org/SuperClaude_Framework"
displayName: "SuperClaude Framework"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "config-frameworks"
  - "slash-commands"
  - "mcp-servers"
summary: "meta-programming configuration framework ที่ออกแบบมาเพื่อแปลงสภาพ Claude Code ซึ่งเป็น command-line tool ของ Anthropic ให้กลายเป็นแพลตฟอร์มพัฒนาซอฟต์แวร์ที่มีโครงสร้างและระเบียบวิธีชัดเจน"
addedDate: "2026-05-19"
---

**SuperClaude Framework** คือ **meta-programming configuration framework** ที่ออกแบบมาเพื่อแปลงสภาพ Claude Code ซึ่งเป็น command-line tool ของ Anthropic ให้กลายเป็นแพลตฟอร์มพัฒนาซอฟต์แวร์ที่มีโครงสร้างและระเบียบวิธีชัดเจน กลไกหลักของโปรเจกต์คือการฉีด **behavioral instruction** เข้าสู่ context ของ Claude Code ผ่านไฟล์ `CLAUDE.md` ประกอบกับการ orchestrate component ต่าง ๆ ผ่าน pytest plugin และ slash command ที่กำหนดไว้ล่วงหน้า ณ ปัจจุบัน (v4.3.0, มีนาคม 2026) repository นี้มีผู้ให้ star มากกว่า 21,900 ดาว และมี fork เกือบ 2,000 ครั้ง จัดเป็นหนึ่งในโปรเจกต์ที่ได้รับความนิยมสูงสุดในระบบนิเวศของ Claude Code
โปรเจกต์ระบุชัดเจนว่า **ไม่มีความเกี่ยวข้องกับหรือได้รับการรับรองจาก Anthropic** และเป็น community-driven open source project ที่มีผู้ร่วมพัฒนามากกว่า 52 คน เผยแพร่ภายใต้ **MIT License** พร้อมให้บริการผ่านทั้ง PyPI ในชื่อ `superclaude` และ npm ในชื่อ `@bifrost_inc/superclaude`
### ผู้พัฒนาและชุมชน
SuperClaude Framework บริหารจัดการโดยองค์กร GitHub ชื่อ **SuperClaude-Org** ซึ่งยังดูแล framework สาขาอื่นที่ port แนวคิดเดียวกันไปสู่ LLM ตัวอื่น ได้แก่ **SuperGemini Framework** สำหรับ Google Gemini และ **SuperQwen Framework** สำหรับ Alibaba Qwen codebase หลักเขียนด้วย Python (81.7%), TypeScript (10.1%) และ Shell script (6.6%) การพัฒนาดำเนินการผ่าน Smithery skills marketplace และได้รับการยกย่องใน awesome-claude-code list ซึ่งเป็นแหล่งรวบรวม community tools ที่สำคัญของ Claude Code ecosystem
### สถาปัตยกรรมและโครงสร้างทางเทคนิค
สถาปัตยกรรมปัจจุบัน (v4.x) ประกอบด้วยชั้นหลักสี่ชั้นที่ทำงานประสานกัน
**Core Package** ตั้งอยู่ใน `src/superclaude/` และเป็น Python package ที่โหลดเข้าสู่ pytest โดยอัตโนมัติผ่าน entry points ภายในประกอบด้วย submodule `pm_agent/` ที่รับผิดชอบ pattern สำคัญสามอย่าง ได้แก่ **confidence checking** ก่อนเริ่มงาน, **self-check protocol** หลังการ implement, และ **reflexion pattern** สำหรับ cross-session error learning รวมถึง submodule `execution/` ที่จัดการ **parallel execution** ตามรูปแบบ Wave → Checkpoint → Wave และ `cli/` ที่เป็น entry point ของคำสั่ง `superclaude`
**PM Agent Patterns** ถือเป็นหัวใจทางสถาปัตยกรรมที่แยก SuperClaude ออกจาก framework อื่น กลไก **confidence checking** กำหนดเกณฑ์ตัดสินใจก่อนดำเนินงาน โดยหากระดับความมั่นใจสูงกว่า 90% จะดำเนินการต่อทันที หากอยู่ระหว่าง 70–89% จะต้องนำเสนอทางเลือก และหากต่ำกว่า 70% จะหยุดและสืบค้นข้อมูลเพิ่มเติม แนวคิดนี้สะท้อน **token ROI** ที่ชัดเจน กล่าวคือ การตรวจสอบ confidence ที่ใช้ไปเพียง 100–200 tokens อาจช่วยประหยัด token ที่จะสูญเสียจากการทำงานผิดทิศทางได้ถึง 5,000–50,000 tokens
**Parallel Execution Framework** ใช้รูปแบบ Wave → Checkpoint → Wave เพื่อจัดการการดำเนินงานแบบขนานในส่วนที่ไม่มี dependency ต่อกัน เช่น การอ่านหลาย file พร้อมกัน หรือการแก้ไขหลาย file ในคราวเดียว ซึ่งอ้างว่าให้ประสิทธิภาพเร็วขึ้น 3.5 เท่าเมื่อเทียบกับการทำงานแบบ sequential
**Slash Commands Layer** คือชุดคำสั่งที่ติดตั้งไปยัง `~/.claude/commands/` จำนวน 30 คำสั่งที่ครอบคลุม development lifecycle ทั้งหมด ตั้งแต่ขั้นวางแผน การ implement โค้ด การทดสอบ เอกสาร การจัดการ Git จนถึงการค้นคว้าข้อมูล
### ฟีเจอร์หลักและระบบย่อยที่สำคัญ
**ระบบ Slash Commands (30 คำสั่ง)** จัดกลุ่มตามหน้าที่ ดังนี้ กลุ่ม Planning & Design ประกอบด้วย `/sc:brainstorm`, `/sc:design`, `/sc:estimate`, `/sc:spec-panel` กลุ่ม Development ประกอบด้วย `/sc:implement`, `/sc:build`, `/sc:improve`, `/sc:cleanup`, `/sc:explain` กลุ่ม Testing & Quality ประกอบด้วย `/sc:test`, `/sc:analyze`, `/sc:troubleshoot`, `/sc:reflect` กลุ่ม Project Management ประกอบด้วย `/sc:pm`, `/sc:task`, `/sc:workflow` และกลุ่ม Research & Analysis ประกอบด้วย `/sc:research` และ `/sc:business-panel`
**ระบบ Specialized Agents (20 agents)** เป็นชุด cognitive persona ที่ทำหน้าที่เป็นผู้เชี่ยวชาญเฉพาะด้าน เช่น **PM Agent** ที่รับผิดชอบการเรียนรู้ต่อเนื่องผ่านการจัดทำเอกสาร, **Deep Research Agent** ที่ค้นคว้าข้อมูลจากเว็บแบบอัตโนมัติ, **Security Engineer** ที่วิเคราะห์ vulnerability, และ **Frontend Architect** ที่มีความเชี่ยวชาญด้าน UI patterns agents เหล่านี้ถูกเรียกใช้งานแบบอัตโนมัติตาม context ของงาน
**Behavioral Modes (7 modes)** คือชุดการปรับพฤติกรรมที่สามารถเปิดใช้งานตามบริบท ประกอบด้วย Brainstorming mode, Business Panel mode (multi-expert strategic analysis), Deep Research mode, Orchestration mode, **Token-Efficiency mode** ที่ลด context การใช้งานได้ 30–50%, Task Management mode, และ Introspection mode
**Deep Research System** เป็นระบบค้นคว้าแบบ autonomous ที่ใช้ **multi-hop reasoning** สูงสุด 5 รอบ รองรับ strategy สามแบบ ได้แก่ Planning-Only, Intent-Planning, และ Unified พร้อม **confidence scoring** ที่ประเมิน source credibility ในช่วง 0.0–1.0 และ **case-based learning** ที่จดจำ pattern ที่ประสบความสำเร็จข้ามเซสชัน
**MCP Server Integration (8 servers)** เชื่อมต่อกับ external tools ผ่าน Model Context Protocol ได้แก่ **Tavily** สำหรับ web search, **Context7** สำหรับค้นหา official documentation, **Sequential-Thinking** สำหรับ multi-step reasoning, **Serena** สำหรับ session persistence, **Playwright** สำหรับ browser automation, **Magic** สำหรับ UI component generation, **Morphllm-Fast-Apply** สำหรับ context-aware code modification, และ **Chrome DevTools** สำหรับ performance analysis
### การติดตั้ง
วิธีที่แนะนำคือการติดตั้งผ่าน **pipx** เพื่อแยก environment ออกจากระบบหลัก
bash
`# ติดตั้ง package จาก PyPI<br>pipx install superclaude<br><br># ติดตั้ง slash commands ทั้ง 30 คำสั่งไปยัง ~/.claude/commands/<br>superclaude install<br><br># ติดตั้ง MCP servers ตามต้องการ (optional)<br>superclaude mcp --list<br>superclaude mcp --servers tavily --servers context7<br><br># ตรวจสอบความสมบูรณ์ของการติดตั้ง<br>superclaude doctor`
หลังติดตั้ง ผู้ใช้ต้อง restart Claude Code เพื่อให้ slash commands พร้อมใช้งาน สำหรับผู้ที่ต้องการติดตั้งจาก source โดยตรง สามารถ clone repository และรัน `./install.sh` ได้เช่นกัน การติดตั้ง MCP servers เป็นตัวเลือกเสริมที่อ้างว่าช่วยเพิ่มประสิทธิภาพการทำงานได้ 2–3 เท่า และลดการใช้ token ได้ 30–50%
### Ecosystem Context และนัยสำคัญ
SuperClaude Framework อยู่ในกลุ่มโปรเจกต์ที่เรียกว่า **Claude Code enhancement tools** ซึ่งเป็นระบบนิเวศที่เติบโตอย่างรวดเร็วควบคู่ไปกับการขยายตัวของ agentic coding tools โดยทั่วไป แนวคิดหลักของโปรเจกต์นี้คือการใช้ **CLAUDE.md** เป็นกลไกฉีด instruction เข้าสู่ LLM session ซึ่งเป็น pattern ที่โปรเจกต์หลายตัวในระบบนิเวศเดียวกันนำไปประยุกต์ใช้
จุดที่น่าสนใจทางสถาปัตยกรรมคือ SuperClaude ไม่ใช่ wrapper หรือ API client ธรรมดา แต่ทำงานในระดับ **behavioral programming** ซึ่งหมายความว่าไม่มี runtime ของตัวเอง แต่อาศัย Claude Code เป็น execution engine ทั้งหมด และพยายามปรับพฤติกรรมของ LLM ผ่านชุด instruction ที่ออกแบบมาอย่างรอบคอบ ทั้งด้าน confidence checking, self-validation, และ token budgeting
แผนงาน **v5.0** ที่อยู่ระหว่างพัฒนาจะเปลี่ยนสถาปัตยกรรมจาก Python package และ slash command ไปสู่ **TypeScript plugin system** ที่มีระบบ plugin marketplace ทำให้การติดตั้งและแจกจ่าย extension ทำได้ง่ายขึ้นอย่างมีนัยสำคัญ อย่างไรก็ตาม ณ ปัจจุบัน (v4.3.0) ระบบ TypeScript plugin ยังไม่พร้อมใช้งาน และไม่ได้กำหนด ETA ไว้อย่างเป็นทางการ
