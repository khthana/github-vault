---
url: "https://github.com/rohitg00/awesome-openclaw"
displayName: "Awesome OpenClaw"
category: "AI-Agent :: Learning & Resources"
tags:
  - "openclaw"
  - "awesome-list"
summary: "รวบรวมทรัพยากร เอกสาร คู่มือ และลิงก์"
addedDate: "2026-05-02"
---

**awesome-openclaw** คือ repository ประเภท "awesome list" ที่รวบรวมทรัพยากร เอกสาร คู่มือ และลิงก์ชุมชนที่เกี่ยวข้องกับโปรเจกต์ **OpenClaw** ไว้ในที่เดียวอย่างเป็นระบบ โดย repository นี้สร้างและดูแลโดย **Rohit Ghumare** (rohitg00) ซึ่งเป็นนักพัฒนาอิสระในชุมชน OpenClaw ไม่ใช่ทีมหลักของโปรเจกต์ ครอบคลุมตั้งแต่วิธีการติดตั้ง การเลือก hosting provider การเปรียบเทียบต้นทุน การ hardening ด้านความปลอดภัย ไปจนถึงการ integrate กับระบบภายนอกต่าง ๆ ซึ่งเป็นรูปแบบที่ชุมชน open-source นิยมใช้เพื่ออำนวยความสะดวกให้ผู้ใช้ใหม่และผู้ที่ต้องการทำความเข้าใจ ecosystem ของโปรเจกต์
---
### OpenClaw คืออะไร
**OpenClaw** คือ autonomous AI agent แบบ open-source ที่รันบนฮาร์ดแวร์ของผู้ใช้เองหรือบน cloud infrastructure ใด ๆ ก็ได้ พัฒนาโดย **Peter Steinberger** ([@steipete](https://github.com/steipete)) โปรเจกต์นี้ผ่านการเปลี่ยนชื่อมาสามครั้ง โดยเริ่มต้นในชื่อ **Clawdbot** (พฤศจิกายน 2025) จากนั้นเปลี่ยนเป็น **Moltbot** เมื่อวันที่ 27 มกราคม 2026 เนื่องจาก Anthropic ยื่นเรื่องเรื่องเครื่องหมายการค้าที่คล้ายคำว่า "Claude" และในที่สุดรีแบรนด์เป็น **OpenClaw** เมื่อวันที่ 30 มกราคม 2026 ตามการโหวตของชุมชน โปรเจกต์นี้เติบโตอย่างรวดเร็วผิดปกติ โดยได้รับ star บน GitHub จาก 9,000 ไปสู่ 178,000 ในระยะเวลาเพียง 60 วัน ซึ่งเร็วกว่า Kubernetes ถึง 18 เท่า
จุดประสงค์หลักของ OpenClaw คือการทำหน้าที่เป็น **agentic AI interface** ที่ทำงานตลอด 24 ชั่วโมงโดยไม่ต้องมีผู้ใช้คอยดูแล สามารถเชื่อมต่อกับ messaging platform มากกว่า 10 แพลตฟอร์มพร้อมกัน อาทิ WhatsApp, Telegram, Slack, Discord, Signal, iMessage, Google Chat, Microsoft Teams, Matrix และ Zalo และยังมี **persistent memory** ข้ามเซสชันซึ่งทำให้ agent สามารถจดจำบริบทของงานที่ใช้เวลาหลายชั่วโมงหรือหลายวันได้ต่อเนื่อง
---
### สถาปัตยกรรมและเทคโนโลยี
OpenClaw ออกแบบสถาปัตยกรรมแบบ **6 ชั้น** ซึ่งแต่ละชั้นมีบทบาทชัดเจนและแยกออกจากกัน
**Gateway** ทำหน้าที่เป็น control plane กลาง รับผิดชอบการ routing ข้อความ การจัดการ session การโหลด plugin และกำหนด policy สำหรับการใช้ tool **Channels** คือ adapter ที่แปลง input จากแต่ละ messaging platform ให้เป็น message format มาตรฐาน **Routing + Sessions** ทำหน้าที่ตัดสินใจว่า agent ตัวใดจะรับผิดชอบการสนทนาแต่ละเส้น **Agent Runtime** คือหัวใจหลักของระบบ ทำหน้าที่ประมวลผล context เรียกใช้ model provider และ stream การตอบสนองกลับ **Tools** คือความสามารถเฉพาะ เช่น web fetch, browser control และ command execution และ **Surfaces** คือจุดปฏิสัมพันธ์กับผู้ใช้ ซึ่งรองรับทั้ง chat application, web dashboard, macOS menu bar และ Live Canvas
ด้าน runtime นั้น OpenClaw ต้องการ **Node.js เวอร์ชัน 22 ขึ้นไป** และรองรับระบบปฏิบัติการหลักทั้ง macOS 11+, Ubuntu 22.04+ และ Windows ผ่าน WSL2 ข้อกำหนดขั้นต่ำสำหรับ RAM คือ 2 GB แต่แนะนำที่ 4–8 GB สำหรับการใช้ cloud model และ 16–24 GB หากต้องการรัน local LLM
---
### การรองรับ AI Model Provider
OpenClaw ไม่ผูกติดกับ model provider รายใดรายหนึ่ง แต่รองรับผู้ให้บริการหลากหลาย ได้แก่ Anthropic (Claude), OpenAI (GPT-4o), Google (Gemini), OpenRouter, DeepSeek, Moonshot (Kimi K2.5), MiniMax และ Fireworks AI นอกจากนี้ยังรองรับการใช้ **local LLM** ผ่าน Ollama, LM Studio และ vLLM ซึ่งช่วยให้ผู้ใช้ที่มีฮาร์ดแวร์เพียงพอสามารถลดต้นทุน API ให้เป็นศูนย์ได้อย่างสมบูรณ์ ส่วนต่างของราคา API ระหว่างตัวแพงที่สุด (Claude Opus) กับถูกที่สุด (Gemini Flash) อยู่ที่ประมาณ 75 เท่า
---
### ฟีเจอร์หลักและความสามารถ
**Persistent Memory** คือหนึ่งในฟีเจอร์ที่สำคัญที่สุด ระบบจะบันทึกไฟล์ breadcrumb และประวัติการสนทนาไว้ใน `~/.openclaw/` ทำให้ agent สามารถทำงานที่ใช้เวลาหลายวันได้โดยไม่สูญเสีย context
**Skills และ Plugin System** ผ่าน ClawHub marketplace ซึ่งปัจจุบันมี skill ที่สร้างโดยชุมชนมากกว่า 5,700 รายการ ครอบคลุมทั้ง Slack, Gmail, Notion, GitHub, social media management และการควบคุม Home Assistant สำหรับระบบ smart home ผู้ใช้สามารถติดตั้ง skill ได้ด้วยคำสั่งเดียว: `openclaw skill install <skill-name>`
**Browser Automation** รองรับสามโหมด ได้แก่ Extension Relay สำหรับควบคุม Chrome tab ที่เปิดอยู่, isolated browser สำหรับ web scraping และ testing และ Remote CDP สำหรับ distributed deployment บน cloud
**Cron Jobs และ Webhook** ช่วยให้ agent ทำงานแบบ proactive โดยไม่ต้องรอคำสั่งจากผู้ใช้ ระบบ Heartbeat จะปลุก agent ทุก 30 นาที (configurable) เพื่ออ่านไฟล์ HEARTBEAT.md และตัดสินใจว่าต้องดำเนินการใดหรือไม่
**MCP (Model Context Protocol) Integration** ผ่าน openclaw-mcp-plugin และ openclaw-mcp-adapter ซึ่งช่วยให้ OpenClaw เชื่อมต่อกับ MCP server ภายนอกและเรียกใช้ tool เหล่านั้นเป็น native tool ของ agent ได้
**Multi-Agent Setup** รองรับการรัน agent หลายตัวพร้อมกัน แต่ละตัวมี workspace, persona, auth profile และ session แยกจากกันโดยสมบูรณ์ โดย routing สามารถแยกตาม channel, หมายเลขโทรศัพท์ หรือ persona
**Live Canvas (A2UI)** คือ visual workspace ที่ช่วยให้ agent render UI, chart และ diagram แบบ real-time ฝังตัวอยู่ใน macOS menu bar app โดยใช้ WKWebView
---
### วิธีการติดตั้ง
OpenClaw มีหลากหลายเส้นทางการติดตั้งตามระดับความเชี่ยวชาญของผู้ใช้ วิธีที่ง่ายที่สุดคือ **npm global install** ซึ่งใช้เพียงสามคำสั่ง
`npm install -g openclaw@latest<br>openclaw onboard --install-daemon<br>openclaw gateway --port 18789 --verbose`
สำหรับผู้ที่ต้องการ containerization สามารถใช้ **Docker** ซึ่งให้ความโดดเดี่ยวของ process และความ reproducible ของ environment ส่วนผู้ที่ต้องการ deploy บน cloud โดยไม่ต้องการ configuration มาก มีตัวเลือก One-Click Deploy บน DigitalOcean Marketplace, Railway Template, Render, Zeabur และ Northflank นอกจากนี้ Cloudflare ยังพัฒนา **Moltworker** ซึ่งเป็น adaptation อย่างเป็นทางการสำหรับ Cloudflare Workers แบบ serverless โดยใช้ Container sandbox ที่มี 1/2 vCPU และ 4 GiB RAM พร้อม R2 สำหรับ persistent storage
ในด้านต้นทุน ผู้ใช้สามารถรัน OpenClaw ได้ฟรีโดยใช้ Oracle Cloud Free Tier (4 ARM cores, 24 GB RAM) ร่วมกับ Gemini Flash-Lite ซึ่งมี free tier หรือหากต้องการประหยัดที่สุดในแบบ managed service สามารถเริ่มต้นที่ประมาณ \$6 ต่อเดือนด้วยการใช้ Agent37 (\$0.99) และ Claude Haiku (\$5)
---
### ประเด็นด้านความปลอดภัย
OpenClaw มีประวัติช่องโหว่ด้านความปลอดภัยที่สำคัญหลายรายการ โดยเฉพาะในช่วงต้นปี 2026 ช่องโหว่ที่ร้ายแรงที่สุดได้แก่ **CVE-2026-25593** (Critical: Unauthenticated Local RCE via WebSocket) และ **CVE-2026-25253** (Critical: 1-Click RCE via Cross-Site WebSocket Hijacking) ทั้งหมดได้รับการแก้ไขใน version 2026.1.29–2026.1.30 แล้ว อย่างไรก็ตาม มีรายงานว่ามีอินสแตนซ์ที่ expose โดยตรงบน internet มากกว่า 30,000 รายการโดยไม่มีการ bind กับ 127.0.0.1
ระบบ skills marketplace ก็เป็นพื้นที่ความเสี่ยงสำคัญ โดย Snyk รายงานว่า skill กว่า 280 รายการรั่วไหล API key และ PII และ Bitdefender ค้นพบแคมเปญ "ClawHavoc" ที่ฝัง Atomic Stealer malware ไว้ใน 341 skill ทำให้ผู้เชี่ยวชาญด้านความปลอดภัยแนะนำให้ตรวจสอบ skill ทุกรายการก่อนติดตั้ง และใช้เฉพาะ skill จาก ClawHub ที่ผ่านการสแกนด้วย VirusTotal เท่านั้น
---
### บริบทใน Ecosystem
OpenClaw วางตำแหน่งตัวเองในฐานะ **complementary tool** กับ Claude Code ไม่ใช่คู่แข่ง โดย Claude Code เหมาะกับงานพัฒนาซอฟต์แวร์แบบ interactive ในระยะสั้น ขณะที่ OpenClaw เหมาะกับงาน automation ที่ต้องการความต่อเนื่อง 24/7 เช่น การจัดการ inbox, การตรวจสอบ PR, การควบคุม smart home และการทำงานกับ calendar โดยนักพัฒนาหลายคนรัน tool ทั้งสองควบคู่กัน
ใน ecosystem ที่กว้างขึ้น OpenClaw แข่งขันกับ agent framework อื่น ๆ อาทิ Dify, Langflow, Flowise และ n8n แต่มีจุดแตกต่างหลักที่การ integrate กับ messaging app โดยตรงและ persistent memory ที่ทำงานตลอดเวลา โปรเจกต์ยังได้รับความสนใจจากบริษัทเทคโนโลยีรายใหญ่ในจีน ได้แก่ Alibaba Cloud, Tencent Cloud และ ByteDance ซึ่งต่างนำเสนอ hosting solution สำหรับ OpenClaw บนโครงสร้างพื้นฐานของตนเอง และ version 2026.2.2 ยังเพิ่ม native support สำหรับ **Feishu (飞书)** และ **Lark** ซึ่งเป็น messaging platform หลักของตลาดจีน
---
### สรุป
awesome-openclaw เป็น community-maintained resource index ที่มีคุณค่าสำหรับผู้ที่ต้องการเริ่มต้นหรือศึกษา OpenClaw อย่างจริงจัง ครอบคลุมตั้งแต่ข้อมูลสถาปัตยกรรม วิธี deploy บน infrastructure หลากหลายรูปแบบ การวิเคราะห์ต้นทุนอย่างละเอียด ไปจนถึงคำเตือนด้านความปลอดภัยที่จำเป็น สิ่งที่ทำให้ repository นี้มีประโยชน์จริงคือการรวบรวมบทเรียนจากผู้ใช้จริงจากทั่วโลกไว้ในรูปแบบที่เข้าถึงได้ง่าย แม้ตัว OpenClaw เองยังคงมีข้อจำกัดด้านความพร้อมสำหรับองค์กร (ดังที่ Gartner ระบุว่าไม่ใช่ enterprise software) แต่ในฐานะ personal AI agent สำหรับนักพัฒนาและผู้ใช้ที่มีความรู้ด้าน IT ถือว่าเป็นหนึ่งในโปรเจกต์ที่น่าจับตามองที่สุดในปี 2026
