---
url: "https://github.com/msitarzewski/agency-agents"
displayName: "agency-agents"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "subagents"
  - "system-prompts"
summary: "รวบรวม system prompt สำหรับ AI agent ที่มีความเชี่ยวชาญเฉพาะทางในสาขาต่างๆ ไว้อย่างเป็นระบบ"
addedDate: "2026-04-29"
---

**agency-agents** หรือที่รู้จักในชื่อ **"The Agency"** คือ repository สาธารณะบน GitHub ที่รวบรวม **system prompt** สำหรับ AI agent ที่มีความเชี่ยวชาญเฉพาะทางในสาขาต่างๆ ไว้อย่างเป็นระบบ โปรเจกต์นี้ไม่ใช่ซอฟต์แวร์ที่ต้องติดตั้งในความหมายดั้งเดิม หากแต่เป็น **คลังของ agent personality** ที่ถูกออกแบบมาอย่างละเอียด เพื่อให้ผู้ใช้งานสามารถนำไปผสมผสานกับ AI coding tool และ agentic platform ต่างๆ ได้โดยตรง แนวคิดหลักคือการจำลองโครงสร้างขององค์กรดิจิทัล (agency) ที่ประกอบด้วยทีมผู้เชี่ยวชาญหลายฝ่าย โดยแทนที่บุคลากรจริงด้วย AI agent แต่ละตัวที่มีบุคลิกภาพ กระบวนการทำงาน และ deliverable ที่ชัดเจน
### ผู้พัฒนาและบริบทต้นกำเนิด
โปรเจกต์นี้ริเริ่มโดย **msitarzewski** (Mark Sitarzewski) นักพัฒนาอิสระที่เปิดเผยในชุมชน r/ClaudeAI บน Reddit ก่อนที่จะขยายตัวสู่โครงการ open source ขนาดใหญ่ในเวลาอันสั้น ภายใน 12 ชั่วโมงแรกหลังเผยแพร่บน Reddit มีผู้สนใจมากกว่า 50 คำขอในทันที ปัจจุบัน repository นี้ได้รับ **86,900 stars** และถูก fork ไปแล้วกว่า **14,000 ครั้ง** ซึ่งสะท้อนให้เห็นถึงการยอมรับในวงกว้างจากชุมชนนักพัฒนาและผู้ใช้ AI ทั่วโลก
### สถาปัตยกรรมและโครงสร้างของโปรเจกต์
โครงสร้างเชิงเทคนิคของ agency-agents มีความเรียบง่ายแต่มีระบบระเบียบสูง แต่ละ agent ถูกนิยามในรูปของ **ไฟล์ Markdown (.md)** ซึ่งประกอบด้วยส่วนประกอบหลักดังนี้ ได้แก่ **Identity & Memory** ที่กำหนดบุคลิกภาพและมุมมองของ agent, **Core Mission** ที่ระบุวัตถุประสงค์และขอบเขตงาน, **Critical Rules** ที่เป็นกฎเฉพาะทางในแต่ละโดเมน, **Technical Deliverables** พร้อมตัวอย่าง code จริง, **Workflow Process** ที่อธิบายขั้นตอนการทำงาน และ **Success Metrics** ที่วัดผลลัพธ์อย่างเป็นรูปธรรม
ภาษาหลักที่ใช้ในฝั่ง tooling คือ **Shell script (96.8%)** และ **PowerShell (3.2%)** ซึ่งใช้สำหรับ script การติดตั้งและแปลงไฟล์ agent ให้เข้ากับแต่ละ platform โดยเนื้อหาของ agent เองเป็นไฟล์ข้อความล้วน ไม่มี runtime dependency ใดๆ
### การจัดหมวดหมู่ Agent
agent ทั้งหมดถูกจัดไว้ใน **12 division** ที่สะท้อนโครงสร้างขององค์กรจริง ปัจจุบันมี agent ทั้งสิ้น **144 ตัว** โดยครอบคลุมสาขาต่างๆ ดังนี้
**Engineering Division** มี agent จำนวนมากที่สุด ครอบคลุมตั้งแต่ Frontend Developer, Backend Architect, DevOps Automator, Security Engineer, Database Optimizer ไปจนถึง AI Engineer, Embedded Firmware Engineer และ Voice AI Integration Engineer ซึ่งสะท้อนความครบถ้วนของ software development lifecycle
**Design Division** ครอบคลุม UI Designer, UX Researcher, UX Architect, Brand Guardian และ agent พิเศษอย่าง **Whimsy Injector** ซึ่งเป็น agent ที่ออกแบบมาเพื่อเติม micro-interaction และความน่ารื่นรมย์เข้าไปในผลิตภัณฑ์ดิจิทัลโดยเฉพาะ
**Marketing Division** มีความโดดเด่นตรงที่ครอบคลุม platform เฉพาะทางของตลาดจีน เช่น Xiaohongshu Specialist, WeChat Official Account Manager, Zhihu Strategist, Baidu SEO Specialist, Douyin Strategist และ Kuaishou Strategist ซึ่งบ่งชี้ว่าโปรเจกต์มีการขยายฐานชุมชนผู้ใช้ในเอเชียอย่างมีนัยสำคัญ
**Game Development Division** มีความลึกเป็นพิเศษ โดยแบ่ง agent ตาม game engine อย่างชัดเจน ได้แก่ Unity (Architect, Shader Graph Artist, Multiplayer Engineer, Editor Tool Developer), Unreal Engine (Systems Engineer, Technical Artist, Multiplayer Architect, World Builder), Godot, Blender และ Roblox Studio ซึ่งแสดงให้เห็นว่าโปรเจกต์มุ่งสู่ความเชี่ยวชาญระดับเครื่องมือ ไม่ใช่เพียงความรู้ทั่วไป
**Specialized Division** รวม agent ที่มีความเฉพาะเจาะจงสูง เช่น **Agents Orchestrator** สำหรับประสานงาน multi-agent workflow, **MCP Builder** สำหรับสร้าง Model Context Protocol server, **Agentic Identity & Trust Architect** สำหรับออกแบบระบบ identity ใน multi-agent environment และ **ZK Steward** สำหรับจัดการ knowledge base แบบ Zettelkasten
### ฟีเจอร์หลักและปรัชญาการออกแบบ
จุดที่แตกต่างจาก prompt library ทั่วไปคือ **หลักการออกแบบ 5 ประการ** ที่ทีมพัฒนาให้ความสำคัญ ได้แก่ การมี **Strong Personality** ที่ไม่ใช่ template กลางๆ, **Clear Deliverables** ที่ระบุ output ที่จับต้องได้, **Success Metrics** ที่วัดได้จริง, **Proven Workflows** ที่เป็นขั้นตอนที่ผ่านการทดสอบ และ **Learning Memory** ที่ช่วยให้ agent จดจำ pattern ของงาน
ความสามารถในการใช้ agent หลายตัวพร้อมกัน (**multi-agent coordination**) ถือเป็น use case หลักที่โปรเจกต์นำเสนอ เช่น ในสถานการณ์การพัฒนา startup MVP จะใช้ Frontend Developer ร่วมกับ Backend Architect, Growth Hacker, Rapid Prototyper และ Reality Checker ทำงานต่อเนื่องกันในลักษณะ pipeline
### การติดตั้งและการใช้งาน
กระบวนการติดตั้งถูกออกแบบมาให้รองรับหลาย agentic platform ผ่าน script อัตโนมัติ สำหรับ **Claude Code** ซึ่งเป็น platform หลักที่แนะนำ ผู้ใช้เพียง clone repository และรัน `./scripts/install.sh --tool claude-code` เพื่อคัดลอก agent ไปยัง `~/.claude/agents/` จากนั้นสามารถเรียกใช้ agent ใดก็ได้ภายใน Claude Code session โดยอ้างอิงชื่อ agent โดยตรง
สำหรับ platform อื่นๆ จะต้องรัน `./scripts/convert.sh` ก่อนเพื่อแปลงไฟล์ Markdown ให้อยู่ในรูปแบบที่แต่ละ tool รองรับ เช่น Cursor ใช้ไฟล์ `.mdc`, Aider รวมทุก agent ไว้ใน `CONVENTIONS.md` ไฟล์เดียว, Windsurf ใช้ `.windsurfrules` และ Kimi Code ใช้ YAML spec ต่อ agent
### บริบทในระบบนิเวศ AI Agent
agency-agents เกิดขึ้นในช่วงเวลาที่ ecosystem ของ **agentic AI** กำลังขยายตัวอย่างรวดเร็ว โดยเฉพาะหลังจากที่ Anthropic เปิดตัว **Claude Code** และ **Model Context Protocol (MCP)** ซึ่งทำให้การกำหนด agent personality ผ่านไฟล์ `.md` กลายเป็นมาตรฐานที่ใช้งานได้จริงในสภาพแวดล้อมการพัฒนา โปรเจกต์นี้จึงทำหน้าที่เป็น **layer ของ domain knowledge** ที่อยู่เหนือ LLM โดยตรง โดยไม่ต้องพึ่งพา fine-tuning หรือ model modification ใดๆ
เมื่อเปรียบเทียบกับโปรเจกต์ที่ใกล้เคียงอย่าง **awesome-claude-agents** หรือ prompt library ต่างๆ agency-agents มีความแตกต่างตรงที่เน้น **ความลึกของแต่ละ agent** มากกว่าความกว้าง โดยแต่ละ agent มี code example จริง มี workflow ที่ระบุขั้นตอนชัดเจน และมีตัวชี้วัดความสำเร็จที่วัดได้ ทำให้เหมาะสำหรับการนำไปใช้งานจริงในสภาพแวดล้อม production มากกว่าการใช้เพื่อทดลองเท่านั้น
โปรเจกต์เผยแพร่ภายใต้ **MIT License** ซึ่งอนุญาตให้ใช้งาน ดัดแปลง และนำไปใช้ในเชิงพาณิชย์ได้โดยเสรี และยังสนับสนุนการมีส่วนร่วมจากชุมชนผ่านการเพิ่ม agent ใหม่หรือปรับปรุง agent ที่มีอยู่ โดยมีแนวทาง contributing ที่ระบุ template structure ไว้อย่างชัดเจน
