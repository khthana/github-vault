---
url: "https://github.com/thedotmack/claude-mem"
displayName: "Claude-Mem"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "agent-memory"
  - "plugins"
  - "hooks"
summary: "persistent memory system ที่ออกแบบมาเพื่อแก้ปัญหา การสูญหายของ context"
addedDate: "2026-05-19"
---

**Claude-Mem** เป็น plugin ประเภท **persistent memory system** ที่ออกแบบมาเพื่อแก้ปัญหาพื้นฐานของ AI coding agent นั่นคือการสูญหายของ context เมื่อสิ้นสุด session การทำงาน โดยหลักการทำงานคือการดักจับ (capture) ทุกกิจกรรมที่ Claude ดำเนินการในระหว่าง session บีบอัดและสรุปด้วย AI จากนั้นนำ context ที่เกี่ยวข้องกลับมา inject เข้าสู่ session ใหม่โดยอัตโนมัติ ส่งผลให้ Claude Code สามารถรักษา continuity ของความรู้เกี่ยวกับโปรเจกต์ได้ข้าม session โดยไม่ต้องมีการ recap จากผู้ใช้
โปรเจกต์นี้เป็นที่นิยมอย่างมากในชุมชน AI developer โดยมีจำนวน **star กว่า 70,600** และ **fork กว่า 6,000** รายบน GitHub ซึ่งถือว่าสูงผิดปกติสำหรับ plugin ระดับนี้ และถูกจัดอยู่ใน Awesome Claude Code list อีกด้วย
### ผู้พัฒนาและสถานะโปรเจกต์
ผู้พัฒนาหลักคือ **Alex Newman** หรือ @thedotmack นักพัฒนาอิสระที่เผยแพร่โปรเจกต์นี้ในนามส่วนตัว โปรเจกต์มี release รวมแล้วกว่า **253 ครั้ง** ตั้งแต่เริ่มต้น โดย version ล่าสุดคือ **v12.4.9** (เผยแพร่เมื่อ 30 เมษายน 2026) ซึ่งบ่งชี้ถึง development velocity ที่สูงและ community ที่ยังคงเติบโตต่อเนื่อง โปรเจกต์ได้รับ license แบบ **AGPL-3.0** ซึ่งกำหนดให้ผู้ที่นำไปปรับแก้และ deploy บน network server ต้องเปิดเผย source code ด้วย
### สถาปัตยกรรมและเทคโนโลยี
**Claude-Mem** พัฒนาด้วย **TypeScript** เป็นหลัก (85.7% ของ codebase) ผสมกับ JavaScript และ Shell script ใช้ **Bun** เป็น JavaScript runtime และ process manager แทน Node.js ดั้งเดิม (แม้ต้องการ Node.js 18+ เพื่อ compatibility) สถาปัตยกรรมโดยรวมประกอบด้วยองค์ประกอบหลัก 6 ส่วนดังนี้
**Lifecycle Hooks** คือกลไกหัวใจของระบบ มี hook ที่ทำงานใน 5 จุดสำคัญของ Claude Code lifecycle ได้แก่ `SessionStart`, `UserPromptSubmit`, `PostToolUse`, `Stop`, และ `SessionEnd` รวมถึง pre-hook script สำหรับตรวจสอบ dependencies แบบ cached ซึ่งช่วยลดเวลา startup
**Worker Service** คือ HTTP API server ที่รันบน port 37777 ควบคุมโดย Bun พร้อม Web Viewer UI สำหรับดู memory stream แบบ real-time และรองรับ 10 search endpoints โดยบริการนี้ทำงานอยู่เบื้องหลังตลอดเวลาที่ใช้งาน Claude Code
**SQLite Database** ทำหน้าที่จัดเก็บข้อมูล sessions, observations, และ summaries แบบถาวรบนเครื่องของผู้ใช้ รองรับ **Full-Text Search (FTS5)** สำหรับการค้นหาแบบ keyword
**Chroma Vector Database** ถูกใช้เป็น backend สำหรับ **semantic search** โดย uv (Python package manager) จะถูกติดตั้งอัตโนมัติเพื่อจัดการ Chroma ร่วมกับ SQLite ทำให้ระบบสามารถค้นหาแบบ **hybrid search** (semantic + keyword) ได้
**MCP (Model Context Protocol) Tools** จำนวน 4 ตัว ทำหน้าที่เป็น interface ให้ Claude เข้าถึง memory ผ่าน natural language โดยไม่จำเป็นต้องมีการ query ด้วย syntax พิเศษ
**mem-search Skill** คือ skill ที่ install เข้าไปใน Claude Code และ Claude Desktop เพื่อให้ผู้ใช้สามารถ query project history ด้วยภาษาธรรมชาติได้โดยตรง
### ฟีเจอร์หลัก
ฟีเจอร์ที่โดดเด่นที่สุดคือ **Progressive Disclosure** ซึ่งเป็นแนวคิดการดึง context ออกมาเป็นชั้น ๆ ตามความจำเป็นจริง แทนที่จะโหลด memory ทั้งหมดเข้า context window ในครั้งเดียว โดย MCP tools ทำงานตาม 3-layer workflow ดังนี้ ขั้นแรก `search` คืน compact index (\~50-100 token ต่อผลลัพธ์) ขั้นที่สองใช้ `timeline` เพื่อดู chronological context รอบ observation ที่สนใจ และขั้นสุดท้าย `get_observations` ดึง full detail เฉพาะ ID ที่ต้องการ (\~500-1,000 token ต่อรายการ) กลยุทธ์นี้ช่วยประหยัด token ได้ประมาณ **10 เท่า** เมื่อเทียบกับการโหลดข้อมูลทั้งหมดในครั้งเดียว
ฟีเจอร์ **Privacy Control** อนุญาตให้ผู้ใช้ใช้ `<private>` tags ครอบ content ที่ต้องการกันไม่ให้บันทึกลง memory ได้ และระบบยังรองรับ **Citations** ที่ให้ Claude อ้างอิง observation ผ่าน ID พร้อม REST endpoint สำหรับเข้าถึงรายละเอียดเฉพาะรายการ
**Endless Mode** (beta feature) เป็น biomimetic memory architecture สำหรับ extended session ที่ยาวมากเป็นพิเศษ ยังอยู่ระหว่างการพัฒนาและเปิดให้ทดสอบผ่าน beta channel
### การติดตั้ง
วิธีติดตั้งที่แนะนำคือผ่าน `npx` ซึ่งจะดำเนินการ register hooks, setup worker service และติดตั้ง dependencies ทั้งหมดโดยอัตโนมัติ
bash
`npx claude-mem install`
หลังจากนั้นเพียง restart Claude Code เท่านั้น ระบบจะเริ่มทำงานอัตโนมัติทันที ไม่มีขั้นตอนเพิ่มเติม Configuration ถูกจัดเก็บที่ `~/.claude-mem/settings.json` ซึ่งสร้างพร้อม default values เมื่อรันครั้งแรก สามารถปรับแต่ง AI model, worker port, data directory, log level, และพฤติกรรม context injection ได้ตามต้องการ
นอกจาก Claude Code แล้ว ยังรองรับ **Gemini CLI** ของ Google และ **OpenCode** ผ่าน flag `--ide` และมี integration กับ **OpenClaw Gateway** สำหรับ deployment บน enterprise-level ที่ต้องการ real-time observation feed ไปยัง Telegram, Discord, หรือ Slack
### บริบทใน Ecosystem ที่เกี่ยวข้อง
Claude-Mem อยู่ในกลุ่มของ tool ที่เรียกว่า **AI Memory Layer** ซึ่งเป็นหมวดหมู่ที่กำลังเติบโตในระบบนิเวศ AI agent พร้อมกับโปรเจกต์อื่น ๆ เช่น **Mem0**, **SuperMemory**, และ **OpenMemory** แต่ Claude-Mem มีความแตกต่างตรงที่ออกแบบมาเฉพาะสำหรับ Claude Code workflow และฝังตัวเข้ากับ lifecycle hook ของ agent โดยตรงโดยไม่ต้องแทรกแซงจากผู้ใช้
ความสำคัญของโปรเจกต์นี้อยู่ที่การแก้ปัญหา **context window limitation** ซึ่งเป็อุปสรรคสำคัญในการใช้ LLM สำหรับงาน software development ระยะยาว เพราะ AI agent ตามธรรมชาติ "ลืม" ทุกอย่างเมื่อสิ้นสุด session แต่ Claude-Mem เปลี่ยนให้ Claude Code กลายเป็น agent ที่มี **long-term memory** ในลักษณะเดียวกับที่นักพัฒนามนุษย์จดจำประวัติการทำงานของโปรเจกต์ได้ข้ามวันและข้ามสัปดาห์
สำหรับผู้ที่ศึกษาด้าน **RAG (Retrieval-Augmented Generation)** Claude-Mem ถือเป็นตัวอย่างการประยุกต์ใช้ hybrid search ในบริบทของ agentic system โดยผสมผสาน FTS5 keyword search บน SQLite กับ dense vector search บน ChromaDB ซึ่งตรงกับแนวทาง RAG ที่ได้รับการยอมรับในงานวิชาการปัจจุบัน
