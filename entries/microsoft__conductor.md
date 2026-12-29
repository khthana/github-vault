---
url: "https://github.com/microsoft/conductor"
displayName: "microsoft/conductor"
category: "AI-Agent :: Frameworks & Platforms"
tags:
  - "multi-agent"
  - "cli"
  - "workflows"
summary: "CLI Tool สำหรับ Multi-Agent Workflow Orchestration"
addedDate: "2026-05-21"
---

### microsoft/conductor — CLI Tool สำหรับ Multi-Agent Workflow Orchestration
### ภาพรวมและผู้พัฒนา
**Conductor** คือ command-line interface (CLI) tool ที่พัฒนาโดยทีมงานภายใต้องค์กร Microsoft บน GitHub และเผยแพร่ภายใต้ลิขสิทธิ์ MIT โปรเจกต์อยู่ในสถานะ early-stage โดย release แรก (v0.1.0) เพิ่งเปิดตัวในเดือนมีนาคม 2569 วัตถุประสงค์หลักของโปรเจกต์คือการแก้ปัญหาที่พบบ่อยในการสร้างระบบ multi-agent ด้วย LLM นั่นคือ การที่ prompt เดี่ยวไม่สามารถ review งานของตัวเองได้ ไม่สามารถวิจัยจากหลายมุมมองพร้อมกัน หรือหยุดรอการอนุมัติจากมนุษย์ระหว่างกระบวนการ ผู้พัฒนาจึงออกแบบให้ Conductor เป็นเครื่องมือที่ **define และ run multi-agent workflow** ผ่านไฟล์ YAML โดยไม่ต้องเขียน orchestration logic ด้วย code เองทั้งหมด
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์เขียนด้วย **Python 3.12+** เป็นหลัก (คิดเป็น 92.5% ของ codebase) และมี TypeScript อีก 7.2% ซึ่งน่าจะเป็นส่วนของ web dashboard ที่แสดงผลแบบ real-time สำหรับ dependency management ใช้ **`uv`** ซึ่งเป็น package manager รุ่นใหม่จาก Astral ส่วน linting และ formatting ใช้ **Ruff** และ type checking ใช้ **`ty`** ซึ่งล้วนเป็น toolchain จาก ecosystem เดียวกัน
ในแง่ของ AI provider Conductor รองรับสองทางเลือกหลัก ได้แก่ **GitHub Copilot SDK** และ **Anthropic Claude** สามารถสลับ provider ได้ในระดับ workflow configuration โดย Copilot เหมาะกับผู้ใช้งานหนักที่มี subscription อยู่แล้ว ในขณะที่ Claude เหมาะกับ use case ที่ต้องการ context window ขนาดใหญ่ (สูงสุด 200K tokens) หรือต้องการจ่ายแบบ pay-per-token
ระบบ template ภายใน workflow ใช้ **Jinja2** เป็น expression engine หลัก ควบคู่กับ **simpleeval** สำหรับ route condition แบบ legacy syntax การอ้างอิง output ระหว่าง agent ใช้รูปแบบ `{{ agent_name.output.field }}` ซึ่งทำให้ data flow อ่านได้ชัดเจนในระดับ YAML
### ฟีเจอร์หลัก
**YAML-based Workflow Definition** คือแก่นกลางของโปรเจกต์ ผู้ใช้นิยาม agent แต่ละตัวในรูป list โดยกำหนด `name`, `model`, `prompt`, `output schema` และ `routes` ไว้ในไฟล์เดียว สามารถนำไปจัดการใน version control ได้เหมือน source code ทั่วไป ด้วย YAML tag พิเศษ `!file` ยังสามารถแยก prompt ยาว ๆ ออกไปเก็บเป็นไฟล์ Markdown ภายนอก หรือแยก output schema เป็นไฟล์ YAML แล้ว reference กลับมาได้ เพื่อความสะอาดและนำกลับมาใช้ซ้ำ (reuse) ได้ดีขึ้น
**Parallel Execution** มีสองรูปแบบ คือ **Static Parallel Groups** ซึ่งรัน agent ที่กำหนดล่วงหน้าพร้อมกัน และ **Dynamic Parallel (For-Each) Groups** ซึ่งรัน agent template สำหรับแต่ละ item ใน array ที่ได้รับในระหว่าง runtime โดยควบคุม concurrency ได้ผ่าน `max_concurrent` การจัดการ failure ใน group รองรับสามโหมด ได้แก่ `fail_fast`, `continue_on_error` และ `all_or_nothing`
**Conditional Routing** ช่วยให้ workflow แตกกิ่งได้ตาม output ของ agent ก่อนหน้า route ถูก evaluate ตามลำดับ และเส้นทางแรกที่ match จะถูกเลือก จุดสิ้นสุดของ workflow กำหนดด้วย `$end`
**Human-in-the-Loop Gate** คือ agent ประเภท `human_gate` ที่หยุด execution เพื่อให้มนุษย์ตัดสินใจผ่าน terminal UI ที่ render ด้วย Rich library ผู้ใช้เลือกคำตอบจาก option ที่กำหนดไว้ แล้ว workflow จะ route ต่อตาม choice ที่เลือก ฟีเจอร์นี้เหมาะสำหรับ use case เช่น approval flow หรือ human review loop
**Script Steps** เป็น agent ประเภท `script` ที่รัน shell command แทนการเรียก LLM โดยดักจับ stdout, stderr และ exit code แล้วส่งต่อให้ agent ถัดไปใน context ได้ เหมาะสำหรับการรัน test suite หรือเรียก external tool ที่ไม่ต้องการ AI
**Safety Limits** กำหนดได้ระดับ workflow ผ่าน `max_iterations` (default 10, สูงสุด 500) และ `timeout_seconds` เพื่อป้องกัน infinite loop และ runaway workflow
**Context Modes** ควบคุมว่า agent แต่ละตัวจะมองเห็น output ของ agent ก่อนหน้ามากแค่ไหน โดยมีสามโหมด ได้แก่ `accumulate` (เห็นทุก agent ที่ผ่านมา), `snapshot` (เห็นเฉพาะ input ตั้งต้น) และ `minimal` (เห็นเฉพาะ dependency โดยตรง)
**Web Dashboard** รองรับการแสดงผล DAG (Directed Acyclic Graph) ของ workflow แบบ real-time เปิดใช้ได้ด้วย flag `--web` หรือ `--web-bg` เพื่อรันในพื้นหลัง
### การติดตั้งและการใช้งาน
แนะนำให้ติดตั้งผ่าน **`uv`** ซึ่งเป็นวิธีที่เร็วที่สุด:
bash
`uv tool install git+https://github.com/microsoft/conductor.git<br>conductor run workflow.yaml --input question="What is Python?"`
หรือหากต้องการลองโดยไม่ติดตั้งถาวรสามารถใช้ `uvx` ได้โดยตรง รองรับการติดตั้งแบบระบุ branch, tag หรือ commit hash ได้ด้วย syntax `@branch-name` ต่อท้าย URL นอกจากนี้ยังรองรับการติดตั้งผ่าน `pipx` และ `pip` ตามลำดับ
สำหรับ developer ที่ต้องการพัฒนาต่อ ให้ clone repository แล้วรัน `make dev` เพื่อ setup environment ได้ทันที บน Windows ใช้ `uv sync --all-extras` แทน
### บริบทใน Ecosystem
Conductor อยู่ในกลุ่มเดียวกับ multi-agent orchestration framework เช่น LangGraph, CrewAI หรือ AutoGen แต่จุดต่างที่ชัดเจนคือ **YAML-first approach** ซึ่งลด barrier ในการนิยาม workflow สำหรับผู้ที่ไม่ต้องการเขียน Python เพิ่มเติม การที่ Microsoft เลือกรองรับทั้ง GitHub Copilot และ Anthropic Claude ในเครื่องมือเดียวกันสะท้อนให้เห็นกลยุทธ์ที่ต้องการให้ Conductor เป็น provider-agnostic layer บน top ของ AI model ต่าง ๆ
น่าสังเกตว่า repository มีโฟลเดอร์ `.claude/skills/conductor` ซึ่งเป็น Claude skill definition สำหรับใช้กับ Claude Code โดยตรง แสดงให้เห็นว่าทีมพัฒนาออกแบบให้ Conductor สามารถถูก orchestrate จาก Claude Code ได้ในฐานะ agentic skill เช่นกัน ทำให้บริบทการใช้งานขยายออกไปจากการรัน workflow ด้วย CLI ไปถึงการฝัง workflow เข้ากับ AI coding assistant workflow ได้ด้วย
