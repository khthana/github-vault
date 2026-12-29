---
url: "https://github.com/langwatch/better-agents"
displayName: "Better Agents"
category: "AI-Agent :: Frameworks & Platforms"
tags:
  - "evaluation"
  - "best-practices"
  - "cli"
summary: "พัฒนา AI Agent อย่างเป็นระบบ"
addedDate: "2026-04-29"
---

### Better Agents — มาตรฐานการพัฒนา AI Agent อย่างเป็นระบบ
### ภาพรวมของโปรเจกต์
**Better Agents** คือ CLI tool และชุดมาตรฐาน (standards) สำหรับการสร้าง AI agent อย่างมีระเบียบวินัยในระดับ production โปรเจกต์นี้ถูกออกแบบมาเพื่อสร้าง agent ที่มีความน่าเชื่อถือ ทดสอบได้ และพร้อมใช้งานจริง โดยไม่ผูกติดกับ agent framework ใดเป็นการเฉพาะ กล่าวคือ Better Agents ไม่ได้เป็น framework ใหม่ที่แข่งกับเครื่องมืออื่น แต่ทำหน้าที่เป็น **reliability layer** ที่ครอบทับ stack ที่ทีมพัฒนาเลือกใช้อยู่แล้ว ไม่ว่าจะเป็น Agno, Mastra, LangGraph, Vercel AI หรือ Google ADK [LangWatch](https://langwatch.ai/docs/better-agents/overview)
แนวคิดกลางของโปรเจกต์นี้เกิดจากการสังเกตปัญหาซ้ำซากในอุตสาหกรรม ในช่วงสองปีที่ผ่านมา LangWatch ได้ทำงานร่วมกับทีม AI engineering จากหลายอุตสาหกรรม ทั้ง fintech, retail, logistics และ security ทำให้เห็นรูปแบบความล้มเหลวที่ซ้ำกันอย่างชัดเจน โดยปัญหาหลักไม่ใช่การขาด framework แต่คือการขาดมาตรฐานในการจัดโครงสร้าง การทดสอบ และการวัดผล agent [Langwatch](https://langwatch.ai/blog/launch-week-day-5-better-agents-cli-the-reliability-layer-for-the-next-wave-of-agent-development)
### ผู้พัฒนาและที่มา
Better Agents พัฒนาโดย **LangWatch** บริษัทที่เชี่ยวชาญด้านการทดสอบและ evaluation ของ LLM-based system LangWatch ถ่ายทอดประสบการณ์จากการช่วยองค์กรต่าง ๆ ผ่านขั้นตอน agent reliability มาสู่เครื่องมือชิ้นนี้ repository บน GitHub ได้รับ star มากกว่า 1,500 รายการ และมี contributor ทั้งสิ้น 14 ราย แสดงถึงการตอบรับจากชุมชนผู้พัฒนา AI ในระดับที่มีนัยสำคัญ โปรเจกต์เผยแพร่ครั้งแรกในช่วงปลายปี 2025 ภายใต้ MIT License และมีการอัปเดตต่อเนื่องจนถึงเวอร์ชัน v0.1.23 [Langwatch](https://langwatch.ai/blog/launch-week-day-5-better-agents-cli-the-reliability-layer-for-the-next-wave-of-agent-development)
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
Better Agents เขียนด้วย **TypeScript** (คิดเป็น 99.7% ของ codebase) และทำงานบน **Node.js เวอร์ชัน 22 ขึ้นไป** ใช้ **pnpm** เป็น package manager และ **tsdown** สำหรับ build process ส่วน testing ภายในโปรเจกต์เองใช้ **Vitest** สำหรับทั้ง unit test และ end-to-end test
แก่นของสถาปัตยกรรมคือแนวคิด **Agent Testing Pyramid** ซึ่ง LangWatch นำมาจากประสบการณ์จริง โดยแบ่งการทดสอบออกเป็นสามระดับ ได้แก่ scenario tests ที่ทดสอบพฤติกรรมโดยรวม, evaluation notebooks ที่วัดผลส่วนประกอบย่อย เช่น RAG หรือ classification และ unit tests ที่ครอบคลุม logic ระดับโค้ด
โปรเจกต์ยังรองรับ **MCP (Model Context Protocol)** ผ่านไฟล์ `.mcp.json` ซึ่งเป็นมาตรฐานเชื่อมต่อระหว่าง coding assistant กับ external tools ทำให้ coding assistant เช่น Claude Code หรือ Cursor สามารถ "เข้าใจ" framework ที่เลือกใช้ได้โดยอัตโนมัติ
### ฟีเจอร์หลัก
### Better Agent Structure
Better Agents CLI สร้างโครงสร้าง repository ที่กำหนดตายตัว ประกอบด้วยไดเรกทอรี `app/` หรือ `src/` สำหรับโค้ด agent, `tests/scenarios/` สำหรับ end-to-end tests, `tests/evaluations/` สำหรับ Jupyter notebooks, และ `prompts/` สำหรับ versioned prompts รวมถึงไฟล์ `prompts.json`, `.mcp.json` และ `AGENTS.md` โครงสร้างนี้ไม่ใช่เพียงแค่ convention แต่มีผลโดยตรงต่อวิธีที่ coding assistant ตีความและสร้างโค้ดใหม่ เนื่องจาก `AGENTS.md` ทำหน้าที่เป็น instruction set สำหรับ AI assistant ที่จะเข้ามาช่วยพัฒนา [AiNews247](https://jarmonik.org/story/79965)
### Scenario Testing
**Scenario tests** คือหัวใจของระบบทดสอบใน Better Agents Scenario tests ไม่ใช่ unit tests ทั่วไป แต่เป็น conversational test cases ที่จำลองการโต้ตอบจริงของผู้ใช้กับ agent ในลักษณะ multi-turn conversation เพื่อตรวจสอบว่า agent ยังคงทำงานตามที่คาดหวังหลังจากการอัปเดตโมเดลหรือการแก้ไขโค้ด กลไกนี้ช่วยป้องกันปัญหา **capability drift** ซึ่งเป็นปรากฏการณ์ที่ agent เปลี่ยนพฤติกรรมไปโดยไม่ได้ตั้งใจเมื่อมีการอัปเดตส่วนใดส่วนหนึ่งของระบบ [LangWatch](https://langwatch.ai/docs/better-agents/overview)
### Prompt Versioning
Prompt ไม่ได้ถูกเก็บไว้เป็น ad-hoc artifacts อีกต่อไป แต่กลายเป็น tracked artifacts ที่แบ่งปันกันได้และพัฒนาร่วมกันได้เหมือนซอฟต์แวร์ทั่วไป ควบคุมผ่านไฟล์ `prompts-lock.json` เพื่อให้ versioning สอดคล้องกับ codebase และ sync กับ platform playground เพื่อการทำงานร่วมกันของทีม [Langwatch](https://langwatch.ai/blog/launch-week-day-5-better-agents-cli-the-reliability-layer-for-the-next-wave-of-agent-development)
### Observability แบบพร้อมใช้งาน
ทุกโปรเจกต์ที่สร้างผ่าน Better Agents CLI มาพร้อมกับ instrumentation สำหรับ full observability ซึ่งรวมถึงการเชื่อมต่อกับ LangWatch platform สำหรับดู reasoning traces, prompt versions และ evaluation metrics โดยไม่ต้องตั้งค่าเพิ่มเติม [LangWatch](https://langwatch.ai/docs/better-agents/overview)
### การรองรับ Coding Assistant หลายตัว
CLI รองรับ coding assistant หลายตัว รวมถึง Claude Code, Cursor, Antigravity และ Kilocode โดย CLI จะตรวจสอบอัตโนมัติว่ามี assistant ตัวใดถูกติดตั้งในระบบแล้วบ้าง และแสดงตัวเลือกที่พร้อมใช้ก่อน [GitHub](https://github.com/langwatch/better-agents/blob/main/docs/USAGE.md)
### การติดตั้งและเริ่มต้นใช้งาน
การติดตั้ง Better Agents ทำได้ผ่าน npm โดยใช้คำสั่ง
bash
`npm install -g @langwatch/better-agents`
หรือจะใช้ผ่าน npx โดยไม่ต้องติดตั้งก็ได้
bash
`npx @langwatch/better-agents init my-agent-project`
หลังจากนั้น CLI จะนำผู้ใช้ผ่าน interactive prompt เพื่อเลือก **programming language** (Python หรือ TypeScript), **agent framework**, **coding assistant**, **LLM provider** และ API keys ที่จำเป็น ได้แก่ LangWatch API key และ API key ของ LLM provider ที่เลือก API key ทั้งหมดถูกรับผ่าน environment variables แทนการส่งเป็น CLI argument เพื่อความปลอดภัยและรองรับการใช้งานกับ provider หลายรายได้ดีกว่า [GitHub](https://github.com/langwatch/better-agents/blob/main/docs/USAGE.md)
สิ่งที่ต้องมีก่อนใช้งาน ได้แก่ Node.js เวอร์ชัน 22 ขึ้นไป, coding assistant ที่รองรับอย่างน้อยหนึ่งตัว และ LangWatch API key ซึ่งสมัครใช้ได้ฟรีจาก platform ของ LangWatch
### บริบทใน Ecosystem
Better Agents อยู่ในจุดตัดระหว่างสามกระแสหลักในวงการ AI engineering ได้แก่ **LLMOps**, **agent frameworks** และ **coding assistants** โปรเจกต์นี้ทำหน้าที่เป็นตัวเชื่อมให้ทั้งสามส่วนทำงานร่วมกันอย่างเป็นระบบ
ในแง่ของ **agent frameworks** Better Agents รองรับทั้ง Agno, Mastra, LangGraph, Vercel AI SDK และ Google ADK โดยไม่บังคับให้ทีมเปลี่ยน stack ที่มีอยู่ ในแง่ของ **observability และ evaluation** โปรเจกต์ผูกติดกับ LangWatch platform และ Scenario testing library ซึ่งเป็นโปรเจกต์ open-source แยกต่างหากของ LangWatch เช่นกัน ส่วนในแง่ของ **coding assistants** Better Agents ใช้ประโยชน์จาก MCP protocol เพื่อฝัง domain knowledge เกี่ยวกับ agent framework ที่เลือกไว้เข้าไปใน context ของ coding assistant โดยตรง ส่งผลให้ AI ที่ช่วยเขียนโค้ดมีความเข้าใจ best practices ของ framework นั้นโดยอัตโนมัติ
จุดยืนเชิงปรัชญาของโปรเจกต์คือ องค์กรที่นำ evaluation-driven development มาใช้จะสามารถ ship งานได้เร็วและปลอดภัยกว่า ในขณะที่องค์กรที่พึ่งพาการทดลองและ trial-and-error จะสะดุดในระยะยาว ความแตกต่างนั้นไม่ได้อยู่ที่ความสามารถหรืองบประมาณ แต่อยู่ที่วินัยในกระบวนการพัฒนา
