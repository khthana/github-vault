---
url: "https://github.com/JacobJandon/OnionClaw"
displayName: "OnionClaw"
category: "Cyber Security :: Tools"
tags:
  - "openclaw"
  - "osint"
  - "dark-web"
summary: "ให้ AI agent และนักวิจัยด้านความมั่นคงไซเบอร์สามารถเข้าถึงเครือข่าย Tor และ dark web"
addedDate: "2026-05-07"
---

**OnionClaw** เป็น open-source toolkit ที่เขียนด้วยภาษา Python มีจุดประสงค์หลักเพื่อให้ AI agent และนักวิจัยด้านความมั่นคงไซเบอร์สามารถเข้าถึงเครือข่าย **Tor** และ **dark web** (.onion hidden services) ได้อย่างเป็นระบบและอัตโนมัติ โดยเน้นการใช้งานในบริบทของ **OSINT (Open Source Intelligence)**, threat intelligence และ red-team engagement โปรเจกต์นี้พัฒนาโดย **JacobJandon** และเผยแพร่ภายใต้สัญญา MIT License เวอร์ชันล่าสุดคือ v2.1.13 ซึ่ง release ในเดือนมีนาคม 2026
OnionClaw ออกแบบมาใน 2 รูปแบบพร้อมกัน ได้แก่ **OpenClaw skill** ซึ่งเป็น drop-in plugin สำหรับ agent runtime ที่ชื่อว่า OpenClaw และ **standalone CLI tool** ที่ใช้งานได้โดยตรงจาก terminal โดยไม่ต้องพึ่ง agent framework ใด ๆ
### ผู้พัฒนาและบริบทของการเกิดโปรเจกต์
โปรเจกต์นี้สร้างขึ้นโดย JacobJandon ในฐานะ extension ของ **SICRY** ซึ่งเป็น engine ที่ผู้พัฒนาคนเดียวกันสร้างขึ้นก่อนหน้า SICRY ทำหน้าที่เป็น core backend ที่รวบรวม dark web search engine ไว้ถึง 18 engines พร้อม logic สำหรับการ crawl และ analysis ส่วน OnionClaw เป็น layer ที่นำ SICRY มาห่อหุ้มในรูปแบบที่ AI agent สามารถเรียกใช้ได้โดยตรง นอกจากนี้ยังได้รับ credit จากโปรเจกต์ **Robin** ของ @apurvsinghgautam สำหรับโครงสร้าง OSINT pipeline และรายชื่อ dark web search engines
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
OnionClaw ประกอบด้วย 3 layer หลัก ทำงานซ้อนกันจากบนลงล่าง
**Command Layer** ประกอบด้วย Python script 8 ไฟล์ที่ผู้ใช้หรือ agent เรียกโดยตรง ได้แก่ `check_tor.py`, `renew.py`, `check_engines.py`, `search.py`, `fetch.py`, `ask.py`, `pipeline.py` และ `sync_sicry.py` แต่ละไฟล์เป็น wrapper บาง ๆ ที่ delegate การทำงานจริงลงไปยัง layer ถัดไป
**SICRY Engine** (`sicry.py`) คือ core library ที่ถูก bundle มาในรูปแบบ single file ภายใน repository ทำหน้าที่ทั้งหมดตั้งแต่ `check_tor()`, `renew_identity()`, `fetch()`, `search()`, `scrape_all()`, `ask()`, `refine_query()` ไปจนถึง `filter_results()` นอกจากนี้ SICRY ยังมี **SQLite database** สำหรับ cache ผลลัพธ์, ติดตาม engine health stats และจัดการ watch jobs
**Network Layer** ใช้ Tor daemon ทำงานเป็น SOCKS5 proxy บน `127.0.0.1:9050` ทุก HTTP request ถูก route ผ่าน Tor อัตโนมัติด้วย `requests[socks]` library โดยไม่มีการเชื่อมต่อ clearnet โดยตรง ส่วนการ rotate identity ใช้ `stem` library เพื่อส่งคำสั่งผ่าน **Tor Control Port** (port 9051) ซึ่งทำให้สามารถเปลี่ยน circuit และ exit node ได้แบบ programmatic
การเชื่อมต่อกับ LLM รองรับ provider หลายราย ได้แก่ OpenAI, Anthropic, Google Gemini, Ollama และ llama.cpp สามารถใช้งานแบบ fully local inference ผ่าน Ollama ได้หากไม่ต้องการส่งข้อมูลออกสู่ภายนอก
สำหรับ **TorPool mode** (optional) สามารถตั้งค่า `SICRY_POOL_SIZE=N` เพื่อรัน Tor process หลายตัวพร้อมกัน แต่ละตัวใช้ port แยกกัน เพิ่ม throughput ในการ search แบบ parallel ได้อย่างมีนัยสำคัญ
### ฟีเจอร์หลัก
**`pipeline.py`** คือจุดศูนย์กลางของระบบ ทำงานเป็น end-to-end autonomous OSINT loop ประกอบด้วย 7 ขั้นตอน ตั้งแต่การตรวจสอบ Tor, ตรวจสอบ engine ที่ active, **refine query** ด้วย LLM ให้เหลือไม่เกิน 5 keywords, search ผ่านทุก engine พร้อมกัน, **filter ผลลัพธ์** ด้วย LLM ให้เหลือ 20 URLs ที่เกี่ยวข้องที่สุด, scrape หน้าเว็บแบบ concurrent batch และสรุปเป็น OSINT report ผ่าน LLM ขั้นตอน 1–2 และ 4, 6 ทำงานได้โดยไม่ต้องการ LLM key
**`search.py`** ส่ง query ไปยัง dark web search engine ทั้ง 18 engines พร้อมกันและ deduplicate ผลลัพธ์ รองรับการระบุ engine subset เพื่อลด latency
**`renew.py`** ทำการ rotate Tor circuit เพื่อเปลี่ยน exit node และ identity รองรับ authentication หลายรูปแบบทั้ง password, cookie-based และ null auth
**`ask.py`** เป็น LLM analysis module รองรับ **4 analysis mode** ได้แก่ `threat_intel` สำหรับ OSINT ทั่วไป, `ransomware` สำหรับ malware/RaaS intelligence โดยเน้น IoC, MITRE ATT&CK TTPs และ C2 infrastructure, `personal_identity` สำหรับตรวจสอบ PII และ breach exposure และ `corporate` สำหรับตรวจหา leaked credentials, source code หรือ initial access broker activity ที่เกี่ยวกับองค์กร
### การติดตั้งและการกำหนดค่า
ระบบต้องการ Python 3.10 ขึ้นไป และ Tor daemon ที่รันอยู่บนเครื่อง dependencies Python มีเพียง 4 package ได้แก่ `requests[socks]`, `beautifulsoup4`, `python-dotenv` และ `stem`
การติดตั้งในรูปแบบ **OpenClaw skill** ทำโดย clone หรือ copy โฟลเดอร์ทั้งหมดไปยัง `~/.openclaw/skills/onionclaw/` จากนั้น OpenClaw จะ load skill นี้อัตโนมัติเมื่อเริ่ม session ใหม่ agent จะมีคำสั่ง dark web 7 คำสั่งพร้อมใช้งาน และถูก trigger โดยอัตโนมัติเมื่อผู้ใช้พูดถึง dark web หรือ .onion topics
การกำหนดค่าทั้งหมดทำผ่านไฟล์ `.env` ซึ่ง copy มาจาก `.env.example` ตัวแปรสำคัญได้แก่ `TOR_SOCKS_HOST`, `TOR_SOCKS_PORT`, `TOR_CONTROL_PORT`, `TOR_DATA_DIR` และ `LLM_PROVIDER` พร้อม API key ของ provider ที่เลือกใช้
### บริบทใน Ecosystem ที่เกี่ยวข้อง
OnionClaw อยู่ใน ecosystem ของ **OpenClaw** ซึ่งเป็น AI agent runtime ที่ใช้แนวคิด skill-based extension คล้ายกับ MCP (Model Context Protocol) ของ Anthropic แต่เป็น framework แยกต่างหาก ความสัมพันธ์ระหว่างโปรเจกต์เหล่านี้ทำงานในลักษณะที่ SICRY เป็น core engine, OnionClaw เป็น agent-compatible wrapper, และ OpenClaw เป็น runtime ที่ host agent
โปรเจกต์นี้ถือเป็นตัวอย่างที่ชัดเจนของ trend ที่กำลังเติบโตในแวดวง security research คือการนำ **AI agent มาผสานกับ anonymization network** เพื่อสร้าง automated threat intelligence pipeline ซึ่งลดการพึ่งพา human analyst ลงอย่างมาก ในขณะเดียวกัน README ของโปรเจกต์เองก็เขียนอธิบาย dual-use risk อย่างตรงไปตรงมาในหัวข้อ "The Rabbit Hole" โดยระบุว่าชุดความสามารถเดียวกันนี้ทั้ง anonymous routing, bulk scraping, autonomous identity rotation และ LLM synthesis สามารถนำไปใช้ในลักษณะตรงข้ามกับ defensive research ได้อย่างสมบูรณ์ ซึ่งเป็นการยอมรับปัญหา dual-use ที่หายากใน security tooling โดยทั่วไป

## From christinminor459/OnionClaw (fork ที่ไม่พบบน GitHub แล้ว)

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
