---
url: "https://github.com/christinminor459/OnionClaw"
displayName: "OnionClaw"
category: "Cyber Security :: Tools"
tags:
  - "openclaw"
  - "osint"
  - "dark-web"
summary: "Python toolkit สำหรับให้ AI agent เข้าถึง Tor network และ dark web ได้อย่างเต็มรูปแบบ"
addedDate: "2026-05-02"
---

**OnionClaw** คือ open-source toolkit ที่เขียนด้วยภาษา Python สำหรับให้ AI agent เข้าถึง **Tor network** และ **dark web** ได้อย่างเต็มรูปแบบ วัตถุประสงค์หลักที่ประกาศอย่างเป็นทางการคืองาน **OSINT (Open Source Intelligence)**, **threat intelligence**, และ **security research** โปรเจกต์นี้พัฒนาโดย **JacobJandon** (ต้นทาง) และ repository ที่อ้างอิงนี้เป็น fork โดยผู้ใช้ชื่อ christinminor459 เผยแพร่ภายใต้สัญญาอนุญาต **MIT License** และเขียนด้วย Python ล้วน 100%
จุดเด่นที่แตกต่างจากเครื่องมือ OSINT ทั่วไปคือการออกแบบให้ทำงานได้สองโหมดควบคู่กัน ได้แก่ **OpenClaw skill** ซึ่งเป็น plugin ที่ agent สามารถโหลดและเรียกใช้ได้โดยอัตโนมัติ และ **standalone CLI tool** ที่รันได้โดยตรงจาก terminal โดยไม่ต้องพึ่งพา agent framework ใด ๆ
---
### ผู้พัฒนาและบริบทต้นกำเนิด
โปรเจกต์ระบุว่าสร้างขึ้นบนฐานของ engine ชื่อ **SICRY™** ซึ่งเป็น library ของ JacobJandon เองที่จัดการ dark web search engine integration ทั้งหมด นอกจากนี้ยังนำ **Robin OSINT pipeline** มาจากโปรเจกต์ Robin ของ @apurvsinghgautam (MIT license) มาเป็นแนวคิดหลักในการออกแบบ pipeline การสืบสวนแบบอัตโนมัติ ส่วน agent runtime รองรับ **OpenClaw** ซึ่งเป็น platform สำหรับ AI agent ที่รองรับ skill-based extension model
---
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
สถาปัตยกรรมของ OnionClaw แบ่งออกเป็นสามชั้นที่ทำงานต่อเนื่องกัน
ชั้นบนสุดคือ **OnionClaw command layer** ประกอบด้วย Python script แยกกัน 8 ไฟล์ แต่ละไฟล์รับผิดชอบฟังก์ชันเฉพาะ script ทั้งหมดเรียกใช้ **sicry.py** ซึ่งเป็นไฟล์ engine หลักไฟล์เดียว วิธีนี้ทำให้ codebase มีความชัดเจนและสามารถ maintain ได้ง่าย
ชั้นกลางคือ **SICRY engine** (sicry.py) ซึ่งถูก bundle มาพร้อมกับโปรเจกต์ ทำหน้าที่เป็น abstraction layer ระหว่าง command scripts กับ Tor network จัดการทั้ง SOCKS5 proxy routing ผ่าน `127.0.0.1:9050`, การสั่ง rotate circuit ผ่าน Tor Control Port `127.0.0.1:9051` โดยใช้ library **stem**, การ cache ผลลัพธ์ใน **SQLite**, และการ integration กับ LLM ผ่าน provider ต่าง ๆ
ชั้นล่างสุดคือ **Tor daemon** ที่ต้องติดตั้งแยกต่างหากในเครื่อง ทำหน้าที่เป็น SOCKS5 proxy ที่ route traffic ทุกอย่างผ่าน **onion routing** สามชั้น (3-hop circuit) ก่อนออกสู่ dark web หรือ clearnet ผ่าน exit node
สำหรับ LLM integration โปรเจกต์รองรับ provider ได้แก่ **OpenAI**, **Anthropic**, **Google Gemini**, **Ollama** (local inference) และ **LlamaCpp** ซึ่งหมายความว่าสามารถรันได้โดยไม่ต้องพึ่ง cloud API เลยหากใช้ Ollama
---
### ฟีเจอร์หลักและ Command ทั้งเจ็ด
OnionClaw เปิดเผยความสามารถหลักผ่าน 7 command ซึ่งแต่ละตัวออกแบบมาให้ทำงานแบบ composable ร่วมกันได้
**check_tor.py** ใช้ตรวจสอบว่า Tor daemon กำลังทำงานและแสดง exit IP ปัจจุบัน เป็นขั้นตอนแรกที่ต้องรันก่อนคำสั่งอื่น ๆ เสมอ
**renew.py** สั่งให้ Tor สร้าง circuit ใหม่ (rotate identity) ทำให้ exit IP เปลี่ยนทันที ใช้ได้ทั้งแบบ password authentication และ cookie authentication จาก DataDirectory
**check_engines.py** ping dark web search engine ทั้ง 18 ตัวพร้อมกัน แสดงสถานะ alive/down และ latency รองรับ `--cached` เพื่อนำผลเดิมกลับมาใช้หากยังไม่เกิน N นาที
**search.py** ส่ง query ไปยัง search engine ที่ระบุพร้อมกันแบบ parallel ผ่าน Tor และ deduplicate ผลลัพธ์ที่ได้ รองรับ engine อาทิ Ahmia, Tor66, OSS และอื่น ๆ อีก 15 ตัว
**fetch.py** ดึงเนื้อหา HTML จาก URL ทั้ง `.onion` hidden service และ clearnet ผ่าน Tor คืนค่า title, text content (สูงสุด 8,000 ตัวอักษร), extracted links, และ HTTP status code
**ask.py** รับ text content แล้วส่งให้ LLM วิเคราะห์ในรูปแบบ OSINT report รองรับสี่ **analysis mode** ได้แก่ `threat_intel`, `ransomware`, `personal_identity`, และ `corporate` แต่ละ mode มี output structure และ focus ของการสกัด indicator ที่แตกต่างกัน
**pipeline.py** รวมทุก command ข้างต้นเป็น end-to-end investigation workflow อัตโนมัติ 7 ขั้นตอน ตั้งแต่ verify Tor, ping engine, refine query ด้วย LLM, ค้นหา, filter ผลด้วย LLM, batch scrape แบบ concurrent, จนถึงสร้าง OSINT report สมบูรณ์ใน Markdown
---
### Analysis Mode เชิงลึก
ระบบ analysis ที่ฝังใน ask.py และ pipeline.py ถูกออกแบบให้ตอบสนองต่อ threat intelligence ประเภทต่าง ๆ **mode ****`ransomware`** สกัด C2 domain, file hash, MITRE ATT&CK TTP, victim sector, และ ransom amount จากข้อความที่ scrape มา **mode ****`corporate`** มุ่งเน้นการตรวจหา leaked credential, source code, internal document, และ initial access broker activity ที่เกี่ยวข้องกับองค์กรเป้าหมาย **mode ****`personal_identity`** สกัด PII เช่น อีเมล, รหัสผ่าน, SSN และประเมิน exposure risk **mode ****`threat_intel`** ทำงานแบบ general-purpose สกัด IoC และ infrastructure detail โดยรวม
---
### การติดตั้งและ Configuration
**Dependencies หลัก** ได้แก่ Python 3.10 ขึ้นไป, Tor daemon ที่ติดตั้งแยกในเครื่อง (SOCKS5 บน port 9050), และ Python package สี่ตัว ได้แก่ `requests[socks]`, `beautifulsoup4`, `python-dotenv`, และ `stem`
การติดตั้ง Tor บน Linux ใช้ `apt install tor` บน macOS ใช้ `brew install tor` หากต้องการใช้ฟีเจอร์ rotate identity ต้องเปิด Control Port เพิ่มเติมใน torrc
สำหรับ **OpenClaw skill mode** เพียง clone repository ลงใน `~/.openclaw/skills/onionclaw/` และสร้างไฟล์ `.env` จาก `.env.example` จากนั้น start OpenClaw session ใหม่ ระบบจะโหลด skill โดยอัตโนมัติและ agent จะตอบสนองต่อ trigger phrase เช่น "search the dark web for…" หรือ "run a Tor OSINT investigation on…"
Configuration ควบคุมผ่านไฟล์ `.env` เพียงไฟล์เดียว ประกอบด้วยพารามิเตอร์สำหรับ Tor host/port, Tor Control Port, และ LLM provider พร้อม API key ทั้งนี้ command ห้าตัว ได้แก่ `check_tor`, `renew`, `check_engines`, `search`, `fetch` ทำงานได้โดยไม่ต้องมี LLM key เลย
---
### บริบทใน Ecosystem และประเด็นด้าน Dual-use
OnionClaw วางตำแหน่งตัวเองอยู่ในกลุ่ม intersection ระหว่าง **AI agent framework**, **dark web OSINT**, และ **automated threat intelligence** ซึ่งเป็น niche ที่กำลังเติบโตอย่างรวดเร็ว integration กับ OpenClaw ทำให้เครื่องมือนี้กลายเป็นส่วนหนึ่งของ ecosystem ของ AI agent ที่ขยายความสามารถด้วย skill แบบ modular
README ของโปรเจกต์เองอุทิศพื้นที่ขนาดใหญ่ในส่วนที่ชื่อ "The Rabbit Hole" เพื่อระบุอย่างโปร่งใสว่าเครื่องมือนี้มี **dual-use potential** สูงมาก โดยชี้ให้เห็นว่า primitive เดียวกัน ได้แก่ anonymous routing, bulk scraping, AI-driven synthesis, และ automated identity rotation สามารถนำไปใช้ได้ทั้งในงาน defensive security และ criminal automation โดยที่ codebase ไม่สามารถแยกแยะ intent ของผู้ใช้ได้
โปรเจกต์ยังระบุชัดเจนว่าการเข้าถึง dark web แบบอัตโนมัติอาจผิดกฎหมายในหลายประเทศโดยไม่คำนึงถึงเจตนา และ Tor เป็นเพียง operational security ไม่ใช่การคุ้มครองทางกฎหมาย ผู้ที่พิจารณานำโปรเจกต์นี้ไปใช้ในบริบทของการวิจัยหรือ red-team จึงจำเป็นต้องศึกษากฎหมายที่บังคับใช้ในเขตอำนาจของตนเองอย่างละเอียดก่อนเสมอ
