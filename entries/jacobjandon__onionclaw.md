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
