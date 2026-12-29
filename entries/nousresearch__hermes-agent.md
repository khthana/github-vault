---
url: "https://github.com/nousresearch/hermes-agent"
displayName: "Hermes Agent"
category: "AI-Agent :: Apps & Assistants"
tags:
  - "personal-assistants"
  - "self-evolving-agents"
  - "agent-memory"
summary: "\"The agent that grows with you\""
addedDate: "2026-05-07"
---

**Hermes Agent** คือ AI agent แบบ open-source ที่พัฒนาขึ้นภายใต้คำขวัญ "The agent that grows with you" หรือ agent ที่เติบโตไปพร้อมกับผู้ใช้ จุดเด่นที่แยก Hermes ออกจาก AI agent ทั่วไปคือการมี **self-improving learning loop** ซึ่งทำให้ระบบสามารถสร้าง skill ใหม่จากประสบการณ์การทำงาน ปรับปรุง skill เหล่านั้นระหว่างการใช้งาน และสะสมความรู้เกี่ยวกับผู้ใช้ข้ามหลาย session แทนที่จะเป็นเพียง chatbot ที่ตอบสนองต่อคำสั่งเท่านั้น Hermes ออกแบบมาเพื่อทำงานแบบ autonomous บน infrastructure ระยะไกล ไม่ว่าจะเป็น VPS, GPU cluster, หรือ serverless platform และสามารถรับคำสั่งผ่านแอปส่งข้อความบนมือถือขณะที่ตัว agent ทำงานอยู่บน cloud ได้พร้อมกัน
### ผู้พัฒนา: NousResearch
โปรเจกต์นี้พัฒนาโดย **NousResearch** ซึ่งเป็นองค์กรวิจัย AI ที่มีชื่อเสียงในชุมชน open-source โดยเฉพาะด้านการพัฒนา LLM ที่เน้นสมรรถนะสูงและโปร่งใส NousResearch เป็นที่รู้จักจากการปล่อย model ในตระกูล Hermes (fine-tuned จาก LLaMA/Mistral) และการวิจัยด้าน function calling, tool use, และ agentic behavior อย่างต่อเนื่อง repository นี้มีสถิติที่บ่งบอกถึงความนิยมอย่างกว้างขวาง โดยมีประวัติ commit กว่า 6,916 รายการ และได้รับ release อย่างสม่ำเสมอ ล่าสุดคือ v0.12.0 เมื่อเดือนเมษายน 2026 ภาษาหลักที่ใช้คือ **Python** (88%) และ **TypeScript** (8.5%)
### สถาปัตยกรรมของระบบ
สถาปัตยกรรมของ Hermes แบ่งออกเป็นชั้นที่ชัดเจน โดยมี **entry point** หลายช่องทาง ได้แก่ CLI แบบ interactive, messaging gateway, ACP adapter สำหรับ IDE, batch runner สำหรับงานวิจัย, และ API server ทุก entry point เชื่อมต่อมายัง core component ที่ชื่อ `AIAgent` ซึ่งอยู่ใน `run_agent.py` (มีความยาวโค้ดถึง \~13,700 บรรทัด)
ภายใน `AIAgent` ประกอบด้วยสามส่วนหลักที่ทำงานร่วมกัน ได้แก่ **Prompt Builder** ที่ทำหน้าที่ประกอบ system prompt จากส่วนประกอบต่าง ๆ รวมถึง skill, memory, และ context files, **Provider Resolution** ที่รองรับ API mode สามแบบ (OpenAI chat completions, Codex responses format, และ Anthropic Messages API), และ **Tool Dispatch** ที่จัดการ tool registry ซึ่งมีเครื่องมือมากกว่า 61 รายการและ toolset กว่า 52 ชุด
**Session Storage** ใช้ **SQLite** ร่วมกับ **FTS5 full-text search extension** สำหรับบันทึกและค้นหาประวัติการสนทนาข้าม session ส่วน **Context Compression** มีกลไก summarization แบบ lossy เพื่อจัดการขนาด context window และรองรับ **Anthropic prompt caching** เพื่อลดต้นทุนการเรียก API
### ฟีเจอร์หลัก
### Closed Learning Loop และ Skill System
จุดสำคัญที่สุดของ Hermes คือ **closed learning loop** ซึ่งทำงานในสามระดับ ระดับแรกคือ **agent-curated memory** ที่มีกลไก periodic nudge ให้ agent บันทึกความรู้สำคัญไว้ใน `MEMORY.md` และ `USER.md` ระดับที่สองคือ **autonomous skill creation** โดยหลังจากทำงานซับซ้อนเสร็จสิ้น agent สามารถสร้าง skill ใหม่จากขั้นตอนที่เรียนรู้ได้ และ skill เหล่านั้นจะ **self-improve** ระหว่างการใช้งานครั้งต่อ ๆ ไป ระดับที่สามคือ **FTS5 session search** ที่ใช้ LLM สรุปเนื้อหาเพื่อการค้นหาข้าม session
Skill system รองรับ **agentskills.io open standard** ซึ่งหมายความว่า skill ที่สร้างขึ้นสามารถแชร์และนำไปใช้ในชุมชนได้ นอกจากนี้ยังรองรับ **Honcho** dialectic user modeling สำหรับการสร้าง model ความเข้าใจผู้ใช้ในระยะยาว
### Messaging Gateway แบบ Multi-Platform
**Gateway** เป็นส่วนที่ทำให้ Hermes ทำงานข้ามแพลตฟอร์มได้อย่างโปร่งใส โดยรองรับ platform adapter ถึง **20 ช่องทาง** ได้แก่ Telegram, Discord, Slack, WhatsApp, Signal, Matrix, Mattermost, Email, SMS, DingTalk, Feishu, WeCom, Weixin, BlueBubbles, QQBot, Home Assistant, Webhook, API Server, Yuanbao และ WeChat (ผ่าน community project HermesClaw) ผู้ใช้สามารถสนทนาจากแอปใดก็ได้ขณะที่ agent ทำงานอยู่บน server
### Tool System และ Execution Backends
Hermes มี tool ครบครันสำหรับงาน agentic โดยแบ่งเป็นหมวดหมู่หลัก ได้แก่ file tools (read, write, patch, search), web tools (search, extract), browser automation (10 tools), code execution sandbox, delegate tool สำหรับสร้าง subagent, และ MCP client (\~3,100 บรรทัด) สำหรับเชื่อมต่อ MCP server ภายนอก
**Terminal backends** รองรับ 6 รูปแบบ ได้แก่ local, Docker, SSH, Daytona, Singularity, และ Modal โดย **Daytona** และ **Modal** เป็น serverless backend ที่ทำให้ execution environment ของ agent หยุดทำงานเมื่อไม่มีการใช้งานและตื่นขึ้นมาตามต้องการ ซึ่งช่วยลดค่าใช้จ่ายได้อย่างมีนัยสำคัญ
### Cron Scheduler และ Subagent Delegation
ระบบ **cron scheduler** ในตัวช่วยให้ผู้ใช้ตั้งงาน automation ด้วยภาษาธรรมชาติ เช่น รายงานประจำวัน, backup กลางคืน, หรือ audit รายสัปดาห์ โดยส่งผลลัพธ์ไปยัง platform ที่กำหนดได้ ส่วน **subagent delegation** ผ่าน `delegate_tool.py` ช่วยให้ agent หลักสามารถ spawn subagent เพื่อทำงานแบบ parallel ได้ และยังสามารถเรียก tool ผ่าน RPC จาก Python script ภายนอกได้อีกด้วย
### Provider-Agnostic Design
Hermes ออกแบบให้ไม่ผูกติดกับ model หรือ provider ใดเป็นการเฉพาะ รองรับ Nous Portal, OpenRouter (200+ models), NVIDIA NIM, Xiaomi MiMo, z.ai/GLM, Kimi/Moonshot, MiniMax, Hugging Face, OpenAI, Anthropic, และ endpoint ของตนเอง การเปลี่ยน model ทำได้ด้วยคำสั่ง `hermes model` โดยไม่ต้องแก้ไข code
### การติดตั้ง
การติดตั้งทำผ่าน shell script เพียงคำสั่งเดียว:
bash
`curl -fsSL https://raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.sh | bash`
รองรับ Linux, macOS, WSL2, และ Android ผ่าน **Termux** ส่วน Windows native ยังไม่รองรับ จำเป็นต้องใช้ผ่าน WSL2 หลังติดตั้งเสร็จ ใช้คำสั่ง `hermes setup` สำหรับ wizard ตั้งค่า provider และ model สำหรับนักพัฒนาที่ต้องการ clone และรัน development version สามารถใช้ `setup-hermes.sh` ซึ่งใช้ **uv** เป็น package manager และต้องการ Python 3.11 เป็นอย่างน้อย
### บริบทในระบบนิเวศ (Ecosystem)
Hermes วางตัวอยู่ในจุดตัดของหลาย ecosystem สำคัญ ในด้าน **agentic AI framework** Hermes เชื่อมต่อกับ **Atropos** RL environment ของ NousResearch เพื่อสนับสนุน reinforcement learning จาก trajectory ที่ agent สร้างขึ้นระหว่างการทำงานจริง โดยมีโมดูล `batch_runner.py`, `trajectory_compressor.py`, และ `rl_cli.py` สำหรับ pipeline งานวิจัย
ในด้าน **protocol compatibility** Hermes รองรับ **MCP (Model Context Protocol)** ของ Anthropic สำหรับการเชื่อมต่อ tool และ resource ภายนอก และรองรับ **ACP (Agent Communication Protocol)** สำหรับการทำงานร่วมกับ IDE เช่น VS Code, Zed, และ JetBrains
ในด้าน **community tool sharing** Hermes เชื่อมต่อกับ **agentskills.io** ซึ่งเป็น platform กลางสำหรับแชร์ skill ระหว่างผู้ใช้ และรองรับการ migrate จาก **OpenClaw** (predecessor ของโปรเจกต์) อย่างสมบูรณ์ รวมถึง persona file, memory, skill, API key, และการตั้งค่า messaging
โดยสรุป Hermes Agent เป็น open-source AI agent ที่มีความสมบูรณ์สูงในระดับ production-grade ทั้งในแง่ความกว้างของฟีเจอร์ ความลึกของสถาปัตยกรรม และการวางตัวเชิงกลยุทธ์ในระบบนิเวศของ agentic AI ที่กำลังพัฒนาอย่างรวดเร็ว
