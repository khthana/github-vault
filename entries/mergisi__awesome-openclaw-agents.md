---
url: "https://github.com/mergisi/awesome-openclaw-agents"
displayName: "Awesome OpenClaw Agents"
category: "AI-Coding :: Learning & Resources"
tags:
  - "openclaw"
  - "templates"
  - "ai-agents"
  - "awesome-list"
summary: "รวบรวม AI agent template สำเร็จรูปสำหรับ OpenClaw"
addedDate: "2026-05-19"
---

**awesome-openclaw-agents** คือ repository ในรูปแบบ "awesome list" บน GitHub ที่รวบรวม **AI agent template** สำเร็จรูปสำหรับ framework ชื่อว่า **OpenClaw** โดยเฉพาะ แนวคิดหลักคือการให้ผู้ใช้สามารถนำไฟล์ configuration ที่เรียกว่า **SOUL.md** ไปใช้งานได้ทันทีโดยไม่ต้องเขียนโค้ด เปรียบได้กับคลังสูตรสำเร็จที่ผู้ใช้เลือก template ที่เหมาะกับงาน แล้ว deploy agent ขึ้นมาได้ในไม่กี่คำสั่ง
ปัจจุบัน repository นี้มี template ครอบคลุมห้าหมวดหมู่หลัก ได้แก่ **Productivity**, **Development**, **Marketing & Content**, **Business** และ **Personal** รวมกันมากกว่า 160 รายการตามข้อมูลล่าสุด แต่ละรายการประกอบด้วยไฟล์ SOUL.md ที่พร้อมใช้งาน
### ผู้พัฒนาและที่มาของโปรเจกต์
Repository นี้ดูแลโดยผู้ใช้ GitHub ชื่อ **mergisi** ซึ่งมีความเชื่อมโยงกับแพลตฟอร์ม **CrewClaw** (crewclaw.com) โดยตรง CrewClaw ทำหน้าที่เป็น commercial layer ที่ wrap OpenClaw อีกชั้น ให้บริการ deploy agent แบบ no-code ผ่าน web interface
**OpenClaw** เองเป็น open-source AI agent framework ที่เดิมรู้จักกันในชื่อ **Clawdbot** และ **Moltbot** ก่อนที่จะ rebrand และ open-source อย่างเป็นทางการในช่วงปลายปี 2025 ปรัชญาของ framework นี้คือ **config-first** กล่าวคือนักพัฒนาไม่จำเป็นต้องเขียน Python, chain, หรือ graph ใด ๆ — เพียงแค่เขียนไฟล์ Markdown แล้วรัน CLI
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
หัวใจของ OpenClaw ecosystem คือไฟล์ configuration สามประเภทที่ทำงานร่วมกัน:
**SOUL.md** เป็นไฟล์ Markdown ที่กำหนดตัวตนของ agent แบบครบถ้วน โครงสร้างภายในแบ่งออกเป็นห้า section ได้แก่ `Role` (ขอบเขตหน้าที่), `Personality` (รูปแบบการสื่อสาร), `Rules` (ข้อห้ามและเงื่อนไขที่ agent ต้องปฏิบัติตาม), `Tools` (เครื่องมือที่ agent เรียกใช้ได้), และ `Handoffs` (กลไกส่งต่องานระหว่าง agent) ไฟล์นี้ถูก runtime อ่านทันทีที่ agent เริ่มทำงาน
**AGENTS.md** ใช้สำหรับระบบ multi-agent โดยกำหนดว่า agent แต่ละตัวสื่อสารกันอย่างไร รองรับ pattern สามแบบหลักคือ sequential pipeline, broadcast, และ hierarchical orchestration
**HEARTBEAT.md** กำหนด scheduled task ในรูปแบบ cron expression สำหรับงานที่ต้องรันตามกำหนดเวลาอัตโนมัติ เช่น daily report หรือ weekly audit
ในด้าน LLM backend OpenClaw รองรับการเชื่อมต่อกับ **Claude** (Anthropic), **GPT-4o** (OpenAI), **Gemini** (Google) และ **Ollama** สำหรับการรัน local model โดยไม่มีค่าใช้จ่าย ช่องทางสื่อสารที่รองรับแบบ built-in ได้แก่ **Telegram**, **Slack**, **Discord**, **Email** และ **REST API**
การขยายความสามารถของ agent ทำผ่าน **MCP (Model Context Protocol)** ซึ่งเป็นมาตรฐานของ Anthropic สำหรับเชื่อมต่อ external tool เข้ากับ LLM community MCP server ที่ระบุไว้ใน repository ครอบคลุม Notion, Google Calendar, GitHub, Slack, PostgreSQL, Stripe, Shopify, Twitter/X, Discord และ Linear
### Agent Template หลักในแต่ละหมวดหมู่
ในหมวด **Productivity** ตัวอย่างที่สำคัญได้แก่ **Orion** ซึ่งทำหน้าที่เป็น task coordinator และ project manager, **Pulse** เป็น analytics dashboard agent ที่ดึงข้อมูลจาก Mixpanel, Stripe และ GA4, และ **Minutes** สำหรับสรุปผลการประชุมพร้อมติดตาม action item
ในหมวด **Development** มี **Lens** สำหรับ PR review และ security scanning, **Scribe** สำหรับสร้างเอกสาร README และ API documentation, **Trace** สำหรับ bug analysis และ root cause investigation, และ **Probe** สำหรับทดสอบ API endpoint
ในหมวด **Business** มี **Radar** เป็น data analyst, **Compass** สำหรับ customer support ticket triage, **Pipeline** สำหรับ sales lead scoring, และ **Sentinel** สำหรับ churn prediction และ retention analysis
### กระบวนการติดตั้งและ Deploy
วิธีการ deploy ที่ repository นำเสนอมีสองเส้นทาง:
เส้นทางแรกคือ **self-hosted manual setup** โดยใช้ OpenClaw CLI โดยตรง ขั้นตอนคือ clone repository, คัดลอก SOUL.md ของ agent ที่ต้องการ, จากนั้นรันคำสั่ง `openclaw agents add` ระบุ workspace path แล้วตามด้วย `openclaw gateway start` เพื่อเปิด gateway ให้ agent รับคำสั่งได้
bash
`git clone https://github.com/mergisi/awesome-openclaw-agents.git<br>openclaw agents add my-agent --workspace ./awesome-openclaw-agents/agents/productivity/orion<br>openclaw gateway start`
เส้นทางที่สองคือผ่าน **CrewClaw** ซึ่งเป็น commercial service ที่ generate deployment package ครบชุด ประกอบด้วย `SOUL.md`, `Dockerfile`, `docker-compose.yml`, `bot.js` (Telegram bot ที่ใช้ library **grammy**), ไฟล์ `.env.example` และ `README.md` ให้โดยอัตโนมัติ บริการนี้มีราคา \$9 สำหรับ single agent และ \$19 สำหรับ team สามตัว ส่วนการใช้ SOUL.md เพียงอย่างเดียวนั้นฟรี
### บริบทใน Ecosystem ที่เกี่ยวข้อง
โปรเจกต์นี้วางตำแหน่งตัวเองในสายที่แตกต่างจาก framework ยุคก่อนอย่าง **LangChain**, **AutoGPT** และ **CrewAI** อย่างชัดเจน จุดต่างคือ LangChain และ CrewAI เป็น **developer library** ที่ต้องการทักษะการเขียนโค้ดในการสร้าง chain หรือ agent graph ในขณะที่ OpenClaw เป็น **agent runtime สำเร็จรูป** ที่ผู้ใช้กำหนดพฤติกรรมผ่าน Markdown ล้วน ทำให้กลุ่มเป้าหมายกว้างขึ้นครอบคลุมถึง non-developer
ในแง่ ecosystem repository นี้อาศัย MCP เป็นกลไกหลักในการขยาย capability ซึ่งสอดคล้องกับทิศทางที่ Anthropic กำลัง push ให้ MCP กลายเป็น standard ของอุตสาหกรรมสำหรับ tool integration ใน agentic system นอกจากนี้การรองรับ **Docker** และ **Telegram** เป็น first-class deployment target สะท้อนแนวโน้มของตลาด SMB ที่ต้องการ deploy agent บน messaging platform โดยไม่ผ่าน cloud AI service โดยตรง
โดยสรุป **awesome-openclaw-agents** ทำหน้าที่เป็น **community hub** สำหรับแชร์ agent configuration ในระบบนิเวศของ OpenClaw มูลค่าหลักอยู่ที่การลด barrier ในการสร้าง AI agent จาก code-level ลงมาเป็น configuration-level ซึ่งเป็นแนวคิดที่กำลังได้รับความนิยมอย่างมากในวงการ agentic AI ณ ปี 2025–2026
