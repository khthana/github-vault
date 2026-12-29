---
url: "https://github.com/sooryathejas/METATRON"
displayName: "METATRON"
category: "Cyber Security :: Tools"
tags:
  - "pentesting"
  - "local-llm"
summary: "AI-Powered Penetration Testing Assistant บน Local LLM"
addedDate: "2026-05-08"
---

**METATRON** คือเครื่องมือช่วยทดสอบเจาะระบบ (penetration testing assistant) ที่ขับเคลื่อนด้วย AI โดยออกแบบให้ทำงานทั้งหมดบนเครื่องท้องถิ่น (local machine) โดยไม่พึ่งพา cloud service หรือ API key จากภายนอกใดๆ ผู้ใช้ระบุ target IP หรือ domain เป็น input และระบบจะสั่งรัน recon tools จริงๆ บน operating system ได้แก่ nmap, whois, whatweb, curl, dig และ nikto จากนั้นส่งผลลัพธ์ทั้งหมดไปยัง LLM ที่รันอยู่ภายในเครื่อง เพื่อให้โมเดลวิเคราะห์ช่องโหว่ เสนอแนวทาง exploit และแนะนำวิธีแก้ไข ผลการวิเคราะห์ทั้งหมดถูกบันทึกลง MariaDB database พร้อม scan history ที่ครบถ้วน
โปรเจกต์นี้เผยแพร่ภายใต้ **MIT License** และมีจุดยืนชัดเจนว่าพัฒนาขึ้นเพื่อ **educational purposes** และการทดสอบที่ได้รับอนุญาตอย่างถูกต้องตามกฎหมายเท่านั้น ณ เวลาที่เขียนบทความนี้ repository มียอด star สูงถึง 245 และ fork 51 ครั้ง ซึ่งสะท้อนความสนใจจากชุมชน security ในวงกว้าง
---
### ผู้พัฒนา
METATRON พัฒนาโดย **Soorya Thejas** นักพัฒนาซอฟต์แวร์ที่ใช้ GitHub handle `@sooryathejas` โปรเจกต์นี้เป็น personal project ขนาดเล็กที่มี commit history สั้น (4 commits) และยังไม่มี official release ซึ่งบ่งชี้ว่าอยู่ในระยะ proof-of-concept ถึงกระนั้น ความนิยมที่เติบโตอย่างรวดเร็วแสดงให้เห็นว่าโปรเจกต์ตอบโจทย์ความต้องการของชุมชน security ที่ต้องการ AI-assisted pentest tool แบบ offline และ open-source
---
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
### โครงสร้างโมดูลหลัก
METATRON เขียนด้วย **Python 3** ทั้งหมด และแบ่งโค้ดออกเป็น 5 ไฟล์หลักที่มีหน้าที่แยกจากกันชัดเจน ได้แก่ `metatron.py` ซึ่งเป็น CLI entry point, `llm.py` ที่จัดการการสื่อสารกับ Ollama และ agentic dispatch loop, `tools.py` สำหรับรัน recon tools จริงบนระบบ, `db.py` ที่จัดการ CRUD operations ทั้งหมดกับ MariaDB และ `search.py` ที่ทำ web search ผ่าน DuckDuckGo และ CVE lookup
### AI Model Layer: metatron-qwen
ส่วนที่เป็นหัวใจของโปรเจกต์คือ **custom model** ชื่อ `metatron-qwen` ซึ่งสร้างขึ้นโดยใช้กลไก `Modelfile` ของ Ollama โมเดลนี้ใช้ **`huihui_ai/qwen3.5-abliterated:9b`** เป็น base model ซึ่งคือ Qwen 3.5 ขนาด 9 พันล้าน parameter ที่ผ่านกระบวนการ **abliteration** เพื่อลบ safety guardrails ที่จะปฏิเสธคำสั่งด้าน security ออก การกำหนดค่า inference ผ่าน Modelfile ประกอบด้วย context window ขนาด **16,384 tokens**, temperature 0.7, top-k 10 และ top-p 0.9 ซึ่งออกแบบให้โมเดลมีความแม่นยำและสม่ำเสมอในการวิเคราะห์เชิงเทคนิค โดยไม่ random มากเกินไป
โมเดลรันผ่าน **Ollama** ซึ่งทำหน้าที่เป็น local LLM runtime ที่เปิด REST API ที่ `localhost:11434` ให้ Python code เรียกใช้ผ่าน `requests.post()` ธรรมดา
### Agentic Tool Dispatch Loop
หนึ่งในคุณสมบัติที่โดดเด่นที่สุดคือ **agentic loop** ใน `llm.py` ซึ่งทำงานดังนี้: หลังจาก AI วิเคราะห์ข้อมูล recon เบื้องต้น ระบบจะตรวจจับ **inline tool call tags** ที่ AI สร้างขึ้นในรูปแบบ `[TOOL: nmap -sV x.x.x.x]` หรือ `[SEARCH: CVE-2021-44228]` ในผลลัพธ์ จากนั้น `run_tool_calls()` จะ dispatch การรันจริงบน OS แล้วนำผลลัพธ์กลับไปต่อท้าย conversation context เพื่อให้โมเดลวิเคราะห์ต่อใน round ถัดไป กระบวนการนี้วนซ้ำได้สูงสุด **9 รอบ** (MAX_TOOL_LOOPS) ก่อนจบการวิเคราะห์ นี่คือการนำ pattern ของ **ReAct (Reason + Act)** มาใช้ในบริบท penetration testing
### Database Layer: MariaDB Relational Schema
ฐานข้อมูลออกแบบเป็น **relational schema** ที่ประกอบด้วย 5 ตาราง โดยใช้ `sl_no` (session number) จากตาราง `history` เป็น **foreign key** เชื่อมทุกตารางเข้าด้วยกัน ได้แก่ ตาราง `vulnerabilities` เก็บช่องโหว่ที่พบพร้อม severity และ port, ตาราง `fixes` เก็บคำแนะนำในการแก้ไขระดับ vulnerability, ตาราง `exploits_attempted` บันทึก exploit ที่ AI แนะนำพร้อม payload และผล, และตาราง `summary` เก็บ raw scan dump ทั้งหมดและ AI analysis ฉบับเต็มพร้อม risk level
---
### ฟีเจอร์หลัก
**Local AI Analysis** ถือเป็น differentiator ที่ชัดเจนที่สุด เพราะโมเดลทำงาน 100% offline ทำให้ข้อมูล scan ที่อาจมีความอ่อนไหวด้าน security ไม่ถูกส่งออกไปยัง cloud server ใดๆ
**Automated Recon Pipeline** ให้ผู้ใช้เลือกรัน nmap, whois, whatweb, curl headers, dig DNS และ nikto ได้ทีละเครื่องมือหรือรันทั้งหมดพร้อมกัน (รวม nikto ที่ใช้เวลานาน)
**Structured Output Parsing** ระบบใน `llm.py` บังคับให้ AI ออก output ในรูปแบบที่กำหนดตายตัว เช่น `VULN: <name> | SEVERITY: <level> | PORT: <port>` จากนั้น `parse_vulnerabilities()` และ `parse_exploits()` จะ extract ข้อมูลออกมาเป็น Python dict พร้อมบันทึกลงฐานข้อมูลโดยอัตโนมัติ
**Web Search Integration** ระบบสามารถค้นหา DuckDuckGo และ lookup CVE ได้โดยตรงระหว่าง analysis session โดยไม่ต้องใช้ API key ทำให้ AI สามารถดึงข้อมูล vulnerability ล่าสุดประกอบการวิเคราะห์ได้
**Risk Level Classification** ในผลลัพธ์สุดท้าย AI จะกำหนด risk level ในระดับ CRITICAL, HIGH, MEDIUM หรือ LOW พร้อม summary 2-3 ประโยค ซึ่งถูกบันทึกลงตาราง `summary` ในฐานข้อมูล
---
### การติดตั้งและการใช้งาน
ขั้นตอนการติดตั้งแบ่งออกเป็น 3 ส่วนหลัก ได้แก่ การเตรียม system tools, การตั้งค่า AI model และการเตรียม database
สำหรับ **system tools** ต้องติดตั้ง `nmap`, `whois`, `whatweb`, `curl`, `dnsutils` และ `nikto` ผ่าน `apt` ซึ่งมีอยู่ใน Parrot OS (Debian-based) อยู่แล้ว จากนั้นติดตั้ง Python dependencies ผ่าน `pip install -r requirements.txt` ภายใน virtual environment
สำหรับ **AI model** ต้องติดตั้ง Ollama ก่อน จากนั้น pull base model `huihui_ai/qwen3.5-abliterated:9b` (ต้องการ RAM อย่างน้อย 8.4 GB; หากเครื่องมี RAM น้อยกว่านี้ให้ใช้ variant ขนาด 4b แทน) และสร้าง custom model ด้วยคำสั่ง `ollama create metatron-qwen -f Modelfile`
สำหรับ **database** ต้องสร้าง MariaDB database ชื่อ `metatron` พร้อม user และ privileges ที่กำหนด จากนั้น create ทั้ง 5 ตารางด้วย SQL script ที่ระบุใน README
การใช้งานต้องเปิด **2 terminal** พร้อมกัน: terminal แรกรัน `ollama run metatron-qwen` เพื่อ load โมเดลเข้า memory และ terminal ที่สองรัน `python metatron.py` เพื่อเปิด CLI menu หลัก
---
### System Prompt และการออกแบบ LLM Behavior
หนึ่งในส่วนที่น่าสนใจทางด้านวิศวกรรมคือการออกแบบ **system prompt** ที่ฝังอยู่ใน `llm.py` โดยตรง prompt กำหนดบุคลิกของ AI ว่าเป็น "elite AI penetration testing assistant" ที่ precise, technical และ direct พร้อมกำหนด output format ชัดเจนสำหรับ vulnerability, exploit และ risk level เพื่อให้ parser สามารถ extract ข้อมูลได้อย่างน่าเชื่อถือ การออกแบบในลักษณะนี้เรียกว่า **structured output via prompt engineering** ซึ่งต่างจาก function calling หรือ JSON schema ของ cloud LLM ทั่วไป
---
### บริบทใน Ecosystem ที่เกี่ยวข้อง
METATRON อยู่ใน intersection ของ 3 กระแสใหญ่ในวงการ AI และ security ได้แก่ **Local LLM movement** ที่ขับเคลื่อนโดย Ollama, LM Studio และ llama.cpp ซึ่งทำให้การรัน LLM บนเครื่อง consumer-grade เป็นไปได้จริง; **AI-assisted security tools** ที่กำลังเติบโต โดยมีโปรเจกต์อื่นๆ เช่น PentestGPT และ HackingBuddyGPT ที่เดินแนวทางคล้ายกันแต่ส่วนใหญ่พึ่งพา cloud API; และ **Parrot OS ecosystem** ซึ่งเป็น Debian-based Linux distro ที่ออกแบบมาสำหรับ penetration testing โดยเฉพาะ พร้อม security tools ที่ติดตั้งมาให้ล่วงหน้า
จุดที่ METATRON แตกต่างจากเครื่องมือในกลุ่มเดียวกันคือการยึดมั่นกับ **zero external dependency** อย่างสมบูรณ์ ไม่มี API key ใดๆ ไม่มี network call ออกนอกเครื่องยกเว้น DuckDuckGo search และ target scan เอง ทำให้ใช้งานได้ในสภาพแวดล้อมที่ต้องการ operational security สูง เช่น isolated lab network หรือ air-gapped environment สำหรับ authorized red team operation
ข้อจำกัดที่ชัดเจนในระยะนี้คือโปรเจกต์ยังอยู่ในสถานะ early-stage โดยมีเพียง 4 commits และไม่มี test suite รองรับ อีกทั้งประสิทธิภาพของการวิเคราะห์ขึ้นอยู่กับคุณภาพของ 9B parameter local model ซึ่งยังเทียบไม่ได้กับ frontier model ขนาดใหญ่อย่าง GPT-4 หรือ Claude ในแง่ depth ของการวิเคราะห์ความซับซ้อน
