---
url: "https://github.com/shareAI-lab/learn-claude-code"
displayName: "Learn Claude Code  *"
category: "AI-Coding :: Learning & Resources"
tags:
  - "claude-code"
  - "agent-harnesses"
  - "tutorials"
summary: "ถอดรหัสสถาปัตยกรรมภายในของ Claude Code"
addedDate: "2026-05-19"
---

**learn-claude-code** คือ repository เชิงการศึกษาที่มีเป้าหมายถอดรหัสสถาปัตยกรรมภายในของ Claude Code และนำเสนอหลักการของ **harness engineering** สำหรับ AI agent อย่างเป็นระบบ โดยนิยามตัวเองผ่านสโลแกน *"Bash is all you need — A nano claude code–like agent harness, built from 0 to 1"* กล่าวคือ โปรเจกต์นี้ไม่ได้มุ่งสร้าง AI ใหม่ แต่สอนให้ผู้เรียนสร้าง **harness** อันเป็นโครงสร้างแวดล้อมที่ทำให้ LLM สามารถรับรู้สภาพแวดล้อม วางแผน และลงมือกระทำในโลกจริงได้
Repository นี้ได้รับความสนใจสูงผิดคาดในชุมชน open source โดยในช่วงเวลาไม่กี่เดือนมียอด star มากกว่า **54,600** และ fork เกือบ **9,000** ครั้ง สะท้อนให้เห็นถึงความต้องการของนักพัฒนาที่ต้องการเข้าใจกลไกเบื้องหลัง agentic AI อย่างลึกซึ้ง
### ผู้พัฒนาและบริบทการสร้าง
โปรเจกต์นี้พัฒนาโดย **shareAI-lab** ซึ่งเป็นกลุ่มวิจัยและพัฒนาที่สื่อสารผ่าน platform X (Twitter) ในชื่อ @baicai003 และมีช่องทาง WeChat สำหรับชุมชนภาษาจีน การที่ README มีทั้งภาษาอังกฤษ จีน และญี่ปุ่น บ่งชี้ว่ากลุ่มเป้าหมายหลักคือผู้พัฒนาชาวเอเชียตะวันออก แม้เนื้อหาหลักจะเป็นสากล โปรเจกต์เผยแพร่ภายใต้ **MIT License** และมีเว็บไซต์ประกอบที่ `learn.shareai.run`
### แนวคิดทางปรัชญาที่เป็นรากฐาน
ก่อนเข้าสู่รายละเอียดทางเทคนิค โปรเจกต์นี้ตั้งข้อถกเถียงสำคัญต่อแนวทางการสร้าง AI agent ที่แพร่หลายในอุตสาหกรรม โดยแยกแยะความแตกต่างระหว่างสองสิ่งอย่างชัดเจน คือ **การฝึก model** ซึ่งเป็นงานของ Anthropic, OpenAI และ DeepMind กับ **การสร้าง harness** ซึ่งเป็นสิ่งที่นักพัฒนาทั่วไปทำได้และเป็นเนื้อหาหลักของ repository นี้
ปรัชญาดังกล่าวปฏิเสธ "prompt plumbing agents" — ระบบที่ประกอบด้วยการเชื่อมต่อ API call ด้วย if-else, node graph หรือ prompt chain ที่ซับซ้อน โดยอ้างว่านั่นคือการฟื้นคืนชีพของ **GOFAI** (Good Old-Fashioned AI) ในรูปแบบใหม่ที่ไม่สามารถ generalize ได้จริง สูตรที่ repository นี้ยึดถือคือ **Agent Product = Model + Harness** โดย harness คือ Tools + Knowledge + Observation + Action Interfaces + Permissions
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์ใช้ **Python** เป็น primary language (39% ของ codebase) สำหรับ reference implementation ของ agent harness และ **TypeScript** (59.2%) สำหรับ web platform ที่เป็น interactive learning interface ส่วนที่เหลือเป็น CSS
โครงสร้างไดเรกทอรีแบ่งออกเป็นสี่ส่วนหลัก ได้แก่ `agents/` ซึ่งเก็บ Python implementation ตั้งแต่ s01 ถึง s12 รวมถึง capstone `s_full.py`, `docs/` ที่มีเอกสารสามภาษา, `web/` ซึ่งเป็น **Next.js** application สำหรับ interactive visualization, `skills/` สำหรับ skill file ที่ใช้ใน s05 และ `tests/` สำหรับ automated testing
Core pattern ที่ทุก session สร้างต่อยอดขึ้นมาคือ **agent loop** ที่มีโครงสร้างดังนี้: LLM รับ messages array แล้วตอบกลับ หาก `stop_reason` เป็น `"tool_use"` harness จะ execute tools ที่ model ร้องขอ แล้ว append ผลลัพธ์กลับเข้า messages loop ต่อไปจนกว่า model จะหยุด pattern นี้เรียบง่ายแต่ครอบคลุมพฤติกรรม agentic ทั้งหมด
### โครงสร้างการเรียนรู้ 12 Sessions
เนื้อหาจัดเป็น 12 sessions แบ่งเป็นสี่ phase ที่สะสมความซับซ้อนขึ้นเรื่อยๆ
**Phase 1: The Loop** ครอบคลุม s01 และ s02 ซึ่งสร้าง agent loop พื้นฐานและระบบ tool dispatch — แนวคิดหลักคือการ register tool handler ใหม่ไม่กระทบ loop หลัก
**Phase 2: Planning & Knowledge** ครอบคลุม s03–s06 โดย s03 แนะนำ **TodoWrite** ซึ่งบังคับให้ agent วางแผนก่อนลงมือทำ, s04 นำเสนอ **Subagent** ที่ใช้ messages array แยกอิสระเพื่อป้องกัน context contamination, s05 สอน **on-demand skill loading** ผ่าน `tool_result` แทนการยัดทุกอย่างลง system prompt และ s06 จัดการ **context compression** แบบสามชั้นสำหรับ session ที่ยาวนาน
**Phase 3: Persistence** ครอบคลุม s07–s08 โดย s07 สร้าง **file-based task graph** พร้อม dependency resolution และ s08 จัดการ **background tasks** ด้วย daemon thread ที่ inject notification เมื่อ operation เสร็จสิ้น
**Phase 4: Teams** ครอบคลุม s09–s12 ซึ่งเป็นส่วนที่ซับซ้อนที่สุด โดย s09 สร้าง **agent team** ด้วย persistent teammates และ JSONL mailbox สำหรับ async communication, s10 กำหนด **team protocol** แบบ request-response FSM, s11 ทำให้ agent สามารถ claim task เองโดยอัตโนมัติ (autonomous task assignment) และ s12 นำ **git worktree** มาใช้เพื่อให้แต่ละ agent ทำงานใน directory แยกกันโดยไม่เกิด conflict
### ฟีเจอร์หลักของ Repository
นอกจากโค้ด reference implementation ทั้ง 12 sessions แล้ว โปรเจกต์มี **web platform** ที่สร้างด้วย Next.js ซึ่งรวม interactive visualization, step-through diagram, source viewer และเอกสารประกอบในที่เดียว ซึ่งช่วยให้ผู้เรียนเห็นการทำงานของแต่ละ mechanism โดยไม่ต้อง run code ก่อน นอกจากนี้ยังมี CI pipeline ผ่าน GitHub Actions สำหรับ typecheck และ build validation
### การติดตั้งและเริ่มต้นใช้งาน
การติดตั้งต้องการ Python และ Node.js สำหรับส่วน web จากนั้น clone repository แล้วติดตั้ง dependency ด้วย `pip install -r requirements.txt` สิ่งสำคัญคือต้องตั้งค่า `ANTHROPIC_API_KEY` ใน `.env` เนื่องจาก harness ทุก session ต้องเรียก Anthropic API จริง ผู้เรียนเริ่มจาก `python agents/s01_agent_loop.py` แล้วไล่ไปตามลำดับ หรือจะรัน `s_full.py` ซึ่งเป็น capstone ที่รวมทุก mechanism ไว้ด้วยกัน สำหรับ web platform รัน `npm run dev` ใน directory `web/`
### บริบทใน Ecosystem ที่เกี่ยวข้อง
**learn-claude-code** วางตัวเองอยู่ใน ecosystem ที่กว้างกว่าผ่าน two sister projects ได้แก่ **Kode CLI** (`@shareai-lab/kode`) ซึ่งเป็น open-source coding agent ที่ support multiple LLM providers เช่น GLM, MiniMax และ DeepSeek และ **Kode Agent SDK** ที่ออกแบบสำหรับการ embed agent capability ลงใน application โดยไม่ต้องสร้าง process แยกต่อ user และ **claw0** ซึ่งเป็น companion repo ที่ขยายแนวคิด harness ไปสู่ **always-on agent** ผ่าน heartbeat mechanism และ cron scheduling รวมถึง multi-channel IM integration ครอบคลุม WhatsApp, Telegram, Slack และ Discord
ในแง่ของ ecosystem ใหญ่กว่านั้น โปรเจกต์นี้นำเสนอ alternative ต่อ framework อย่าง LangChain หรือ AutoGen โดยโต้แย้งว่า abstraction ที่ซับซ้อนทำให้ผู้พัฒนาไม่เข้าใจกลไกที่แท้จริง approach ของ shareAI-lab คือ "build from scratch" เพื่อให้ผู้เรียนสร้าง mental model ที่แข็งแกร่งก่อนนำไปประยุกต์ใช้ใน domain ใดก็ได้ ไม่ว่าจะเป็น healthcare, manufacturing หรือ educational agent
