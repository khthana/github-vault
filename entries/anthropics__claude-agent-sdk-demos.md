---
url: "https://github.com/anthropics/claude-agent-sdk-demos"
displayName: "claude-agent-sdk-demos"
category: "AI-Coding :: Learning & Resources"
tags:
  - "claude-agent-sdk"
  - "ai-agents"
  - "tutorials"
  - "anthropic-official"
summary: "Anthropic แสดง pattern การใช้งาน Claude Agent SDK ในบริบทต่างๆ"
addedDate: "2026-05-19"
---

**claude-agent-sdk-demos** คือ repository สาธารณะที่ Anthropic พัฒนาและดูแลโดยตรง เผยแพร่ภายใต้ชื่อองค์กร `anthropics` บน GitHub โดยมีจุดประสงค์หลักเพื่อแสดง pattern การใช้งาน **Claude Agent SDK** ในบริบทต่างๆ ผ่านตัวอย่างแอปพลิเคชันที่สามารถรันได้จริง repository นี้มีสถานะเป็น reference implementation อย่างเป็นทางการ โดย Anthropic ระบุชัดเจนว่าตัวอย่างทั้งหมดออกแบบมาสำหรับ **local development เท่านั้น** ไม่เหมาะสำหรับ production deployment ปัจจุบัน (พฤษภาคม 2026) repository นี้ได้รับ star มากกว่า 1,400 และถูก fork ราว 226 ครั้ง สะท้อนความสนใจจากนักพัฒนาในวงกว้าง
### ผู้พัฒนาและบริบทของ SDK
โปรเจกต์นี้อยู่ภายใต้การดูแลของ **Anthropic** ซึ่งเป็นบริษัทวิจัย AI ผู้พัฒนาโมเดล Claude โดยตรง **Claude Agent SDK** ที่ demos ชุดนี้ใช้เป็นเครื่องมือสำหรับ embed Claude เข้าไปใน application ของนักพัฒนา SDK มีให้ใช้งานทั้งในรูปแบบ **TypeScript** (ผ่าน package `@anthropic-ai/claude-agent-sdk`) และ **Python** (ผ่าน package `claude_agent_sdk`) กลไกของ SDK นั้นทำงานโดยการห่อหุ้ม Claude Code CLI ไว้ภายใน process แทนที่จะเรียก Anthropic REST API โดยตรง ซึ่งทำให้ Claude สามารถใช้ toolset เต็มรูปแบบได้ เช่น Read, Write, Edit, Bash และ web search รวมถึง in-process MCP server ที่ไม่ต้องการ subprocess แยก
SDK มีสองรูปแบบการทำงานหลัก ได้แก่ **`query()`**** function** ซึ่งเป็น async generator สำหรับ single-turn หรือ multi-turn แบบง่าย และ **`ClaudeSDKClient`** ซึ่งรองรับ bidirectional interactive conversation พร้อมความสามารถด้าน custom tools และ hooks นอกจากนี้ยังมี **V2 Session API** (ยังอยู่ในสถานะ `unstable`) ที่แยก `send()` และ `stream()` ออกจากกัน รองรับ session persistence และการ resume session ที่มีอยู่
### สถาปัตยกรรมและ stack เทคโนโลยี
ภาษาที่ใช้ในโปรเจกต์ประกอบด้วย **TypeScript** ในสัดส่วน 88.4%, **Python** 9.4% และ **JavaScript** 1.1% โดยแต่ละ demo เลือก runtime ที่เหมาะสมกับลักษณะงาน demo ที่เขียนด้วย TypeScript ใช้ **Bun** เป็น runtime หลัก (หรือ Node.js 18+ เป็นทางเลือก) ส่วน demo ที่เขียนด้วย Python ใช้ **uv** เป็น package manager
สถาปัตยกรรมร่วมที่ปรากฏข้ามหลาย demo ได้แก่ pattern ของ **multi-agent orchestration** ซึ่ง lead agent ทำหน้าที่วางแผนและมอบหมายงานให้ subagents ผ่าน `Task` tool, การใช้ **Hooks system** (`pre_tool_use` และ `post_tool_use`) สำหรับ tracking และ observability, และการส่ง full conversation history ทุกครั้งที่ทำ completion เนื่องจาก Claude ไม่มี memory ระหว่าง session โดยค่าเริ่มต้น
### demo ที่มีให้ศึกษา
### Hello World และ Hello World V2
demo ทั้งสองนี้ทำหน้าที่เป็นจุดเริ่มต้นสำหรับผู้ที่ต้องการทำความเข้าใจ SDK **Hello World** (V1) แสดงการใช้งาน `query()` function รูปแบบพื้นฐาน ส่วน **Hello World V2** แสดง pattern ของ V2 Session API ที่แยก `send()`/`stream()` ออกจากกัน รองรับ multi-turn conversation และ session persistence ซึ่งเป็น paradigm ที่แตกต่างจาก V1 อย่างมีนัยสำคัญ
### Research Agent
ถือเป็น demo ที่ซับซ้อนที่สุดในชุดนี้ เขียนด้วย Python โดยสาธิต **multi-agent research system** ที่ lead agent รับ query จากผู้ใช้แล้วแบ่งหัวข้อออกเป็น subtopic จากนั้น spawn **researcher agents** ขึ้นมาทำงานแบบ parallel โดยแต่ละตัวค้นหาข้อมูลบนเว็บ ผลลัพธ์จากทุก agent ถูกส่งต่อให้ **data analyst agent** สังเคราะห์เป็นรายงานฉบับสมบูรณ์
ระบบผลิต output หลายประเภทได้แก่ Markdown research notes, data summaries, PNG visualizations และ PDF reports สิ่งที่น่าสนใจจากมุมมองของ observability คือการใช้ **`parent_tool_use_id`** เพื่อ link tool calls กลับไปหา subagent ต้นทาง ทำให้สามารถติดตามได้ว่า tool call นั้นมาจาก RESEARCHER-1, DATA-ANALYST-1 หรือ agent ตัวใด บันทึกทั้งหมดถูก log ออกในรูปแบบ `transcript.txt` และ `tool_calls.jsonl`
### Email Agent
เป็น IMAP email assistant ที่มี architecture แบบ client-server ฝั่ง server เป็น Express.js รองรับ WebSocket สำหรับ streaming responses มี IMAP integration สำหรับ sync inbox และสร้าง custom MCP tools สำหรับ email operations ฝั่ง client เป็น React สำหรับแสดง UI ส่วนการทำงาน AI ครอบคลุมการค้นหาอีเมล แสดง inbox และตอบคำถามแบบ agentic
### Excel Demo
สาธิตการทำงานกับ spreadsheet ผ่าน **Electron-based desktop application** ซึ่งให้ Claude สร้าง วิเคราะห์ และจัดการไฟล์ Excel ได้โดยตรง
### Resume Generator
สาธิตการใช้ Claude ค้นหาข้อมูลของบุคคลจากแหล่งต่างๆ (LinkedIn, GitHub, news) แล้วสังเคราะห์ออกมาเป็น resume ในรูปแบบ `.docx` โดยอัตโนมัติ
### Simple Chat App
เป็น React + Express application ที่แสดง full conversation loop ผ่าน WebSocket พร้อม streaming responses เป็น reference implementation สำหรับผู้ที่ต้องการสร้าง chat UI บน SDK
### Branding Assistant
สาธิตการใช้ `previewFormat: "html"` เพื่อ render ตัวเลือก `AskUserQuestion` ออกมาเป็น HTML preview cards แทนที่จะเป็น plain text และแสดง **plan mode** ที่ชี้นำให้ Claude ถามคำถามเพื่อทำความเข้าใจก่อนลงมือทำ
### การติดตั้งและ prerequisites
ข้อกำหนดพื้นฐานร่วมทุก demo ได้แก่ **Bun runtime** (หรือ Node.js 18+) และ **Anthropic API key** จาก Anthropic Console สำหรับ demo ที่เขียนด้วย Python จำเป็นต้องติดตั้ง **uv** เพิ่มเติม ขั้นตอนการติดตั้งเริ่มจาก clone repository, เข้าไปใน directory ของ demo ที่ต้องการ ตั้งค่า `ANTHROPIC_API_KEY` เป็น environment variable แล้ว sync dependencies ตามที่แต่ละ demo กำหนด แต่ละโฟลเดอร์มี README เป็นของตัวเองที่อธิบายขั้นตอนเฉพาะ
### บริบทในระบบนิเวศ (ecosystem)
repository นี้มีความสำคัญในฐานะ **canonical reference** สำหรับนักพัฒนาที่ต้องการสร้างแอปพลิเคชันบน Claude Agent SDK โดยมิได้เป็นเพียง tutorial แต่แสดง architectural pattern จริงที่ครอบคลุมทั้ง single-agent, multi-agent orchestration, agentic tool use และ session management Claude Agent SDK เองเป็นส่วนประกอบที่แตกต่างจาก Anthropic Messages API ธรรมดา ตรงที่ให้ Claude สามารถ execute tools ในสภาพแวดล้อมจริง ทำงานหลาย turn โดยอิสระ และ spawn subagents ซึ่งเป็นรากฐานของ **agentic AI applications** ที่ Anthropic กำลังผลักดัน โปรเจกต์นี้จึงทำหน้าที่เป็นสะพานเชื่อมระหว่าง SDK documentation ทางการกับ production-ready implementation pattern ที่นักพัฒนาสามารถนำไปปรับใช้ได้โดยตรง
