---
url: "https://github.com/j3ssie/osmedeus"
displayName: "Osmedeus"
category: "Cyber Security :: Tools"
tags:
  - "reconnaissance"
  - "workflow-automation"
summary: "declarative orchestration engine ที่ออกแบบมาสำหรับงานด้าน security automation โดยเฉพาะ"
addedDate: "2026-05-23"
---

**Osmedeus** คือ **declarative orchestration engine** ที่ออกแบบมาสำหรับงานด้าน security automation โดยเฉพาะ ชื่อเต็มของโปรเจกต์คือ "A Modern Orchestration Engine for Security" โดย repository หลักตั้งอยู่ที่ `j3ssie/osmedeus` บน GitHub มีจำนวน star มากกว่า 6,100 และ fork กว่า 967 ซึ่งสะท้อนให้เห็นถึงการยอมรับอย่างกว้างขวางในชุมชน penetration testing และ bug bounty
ผู้พัฒนาหลักคือ **@j3ssie** (j3ssie บน GitHub/Twitter) นักวิจัยด้าน security ที่เป็นที่รู้จักในแวดวง bug bounty และ offensive security โดยโปรเจกต์นี้เผยแพร่ภายใต้ **MIT License** และมี contributor รวมทั้งสิ้น 13 คน เวอร์ชันปัจจุบัน ณ เดือนกุมภาพันธ์ 2026 คือ **v5.0.1** ซึ่งเป็นการ reforge สถาปัตยกรรมครั้งใหญ่จาก version ก่อนหน้า
### บริบทและการใช้งาน
Osmedeus ถูกสร้างขึ้นเพื่อแก้ปัญหาสำคัญในงาน **attack surface management** และ **reconnaissance** กล่าวคือเมื่อ security researcher หรือ penetration tester ต้องการตรวจสอบ target ขนาดใหญ่ พวกเขามักต้องรันเครื่องมือหลายสิบชิ้นตามลำดับหรือพร้อมกัน ได้แก่ subdomain enumeration, port scanning, web crawling, vulnerability scanning และอื่น ๆ Osmedeus ทำหน้าที่เป็น **automation layer** ที่ห่อหุ้มเครื่องมือเหล่านั้นให้ทำงานร่วมกันในรูปแบบ pipeline โดยที่ผู้ใช้นิยาม workflow ด้วยไฟล์ YAML แทนการเขียน shell script ซ้ำซ้อน
### สถาปัตยกรรมและเทคโนโลยี
Osmedeus เขียนด้วยภาษา **Go** เป็นหลัก (99% ของ codebase) ซึ่งให้ประโยชน์ด้าน performance และการ compile เป็น binary เดี่ยวที่ deploy ได้ง่าย สถาปัตยกรรมภายในแบ่งออกเป็นชั้น (layer) ที่ชัดเจนดังนี้
**ชั้น Entry Points** ประกอบด้วย CLI (ใช้ Cobra framework), REST API (ใช้ Fiber framework), Scheduler และ Distributed Worker ซึ่งทั้งหมดส่ง request เข้าสู่ชั้น Executor กลาง
**ชั้น Executor** (`internal/executor`) ทำหน้าที่ประสานการทำงานทั้งหมด ตั้งแต่โหลด config จาก `osm-settings.yaml`, ส่งผ่านไปยัง Parser เพื่อตรวจสอบ YAML schema, จากนั้น dispatch แต่ละ step ไปยัง executor ที่เหมาะสม
**ชั้น Step Dispatcher** รองรับประเภทของ step ที่หลากหลาย ได้แก่ `bash`, `function`, `parallel`, `foreach`, `remote-bash`, `http`, `llm`, `agent`, `agent-acp` รวมถึง SARIF/SAST parsing ซึ่งทำให้ workflow สามารถผสมผสานการ execute command, เรียก HTTP API, รัน LLM, และประสาน AI agent ได้ในไฟล์เดียวกัน
**ชั้น Runner** รองรับสภาพแวดล้อมการ execute สามแบบคือ `HostRunner` (รันบนเครื่อง local โดยตรง), `DockerRunner` (รันใน container เพื่อ isolation), และ `SSHRunner` (รันบนเครื่องระยะไกลผ่าน SSH)
ในส่วนของ dependency สำคัญ ได้แก่ **SQLite/PostgreSQL** ผ่าน Bun ORM สำหรับจัดเก็บ state และผลลัพธ์, **Redis** สำหรับระบบ queue ในโหมด distributed, และ **Goja** ซึ่งเป็น JavaScript runtime สำหรับ execute utility functions ภายใน workflow
**Template engine** ภายในรองรับ syntax `{{Variable}}` สำหรับ interpolation ทั้ง ShardedEngine และ Engine ธรรมดา ทำให้ workflow สามารถรับ parameter แบบ dynamic ได้
### ฟีเจอร์หลัก
**Declarative YAML Workflows** เป็นหัวใจของ Osmedeus ทุก pipeline นิยามด้วยไฟล์ YAML ที่รองรับ hooks (`pre_scan_steps`, `post_scan_steps`), conditional branching, module exclusion, และ decision routing ทำให้ workflow อ่านและ audit ได้ง่าย
**Distributed Execution** ช่วยให้รัน scan แบบ scale-out ได้ผ่าน Redis-based master-worker pattern ที่รองรับ queue system, webhook triggers, และการ sync ไฟล์ข้ามเครื่อง worker
**Rich Function Library** มี utility functions มากกว่า **80 ฟังก์ชัน** ครอบคลุมการ integrate กับ nmap, การจัดการ tmux sessions, SSH execution, TypeScript/Python scripting, SARIF parsing และ CDN/WAF classification
**Event-Driven Scheduling** รองรับ trigger หลายประเภท ได้แก่ cron schedule, file-watch trigger, และ event trigger พร้อม deduplication และ delayed task queue
**Agentic LLM Integration** ซึ่งเป็นฟีเจอร์ที่โดดเด่นในยุคปัจจุบัน รองรับ step แบบ tool-calling agent loop พร้อม sub-agent orchestration, memory management, และ structured output นอกจากนี้ยังรองรับ **ACP subprocess agents** ซึ่งสามารถเรียก external AI coding agents เช่น Claude Code, Codex, OpenCode, และ Gemini ให้ทำงานเป็นส่วนหนึ่งของ workflow ได้
**Cloud Infrastructure** รองรับการ provision เครื่องบน cloud provider ชั้นนำ ได้แก่ DigitalOcean, AWS, GCP, Linode, และ Azure พร้อม cost controls และ automatic cleanup หลังจาก scan เสร็จสิ้น
**REST API และ Web UI** มี API server ที่สมบูรณ์พร้อม webhook triggers, database queries, และ embedded dashboard สำหรับ visualize ผลลัพธ์และ workflow diagram
**SAST Integration** รองรับการแปลง output จากเครื่องมือ SAST เช่น Semgrep และ Trivy ในรูปแบบ SARIF format มาเป็นส่วนหนึ่งของ pipeline
### การติดตั้ง
การติดตั้งพื้นฐานทำได้ด้วยคำสั่งเดียว:
bash
`curl -sSL http://www.osmedeus.org/install.sh | bash`
หลังติดตั้ง สามารถรัน workflow ได้ทันทีด้วย:
bash
`osmedeus run -m recon -t example.com       # รัน module workflow<br>osmedeus run -f general -t example.com     # รัน flow workflow<br>osmedeus serve                             # เปิด API server พร้อม Web UI`
รองรับการรันผ่าน **Docker** ด้วย:
bash
`docker run --rm -v $(pwd)/output:/root/workspaces-osmedeus \<br>    j3ssie/osmedeus:latest run -f general -t example.com`
ระบบ workflow ถูก distribute แยกออกจาก engine หลัก ต้องติดตั้ง workflow เพิ่มเติมผ่าน:
bash
`osmedeus install base --preset<br>osmedeus install workflow --preset`
### บริบทใน Ecosystem
Osmedeus อยู่ใน ecosystem ของ **offensive security automation** และ **bug bounty tooling** โดยจัดอยู่ในกลุ่มเดียวกับเครื่องมืออย่าง Axiom, ReconFTW, และ BugBountyAutomation แต่มีความแตกต่างคือการเน้น **declarative architecture** และ **extensibility** แทนการ hardcode pipeline
ในมิติของ **agentic AI** Osmedeus อยู่ในจุดตัดระหว่าง security automation และ LLM orchestration ซึ่งสอดคล้องกับแนวโน้มของ **agentic security tools** ที่กำลังเติบโต การรองรับ ACP agents และการฝัง LLM step เข้าไปใน workflow ทำให้ Osmedeus สามารถทำ **AI-assisted vulnerability analysis** ได้โดยไม่ต้องเปลี่ยน toolchain
สำหรับนักพัฒนาที่ต้องการต่อยอด สามารถใช้ Osmedeus เป็น **Go library** ได้โดยตรง หรือขยายระบบด้วยการเพิ่ม runner, step types, functions, และ CLI commands ผ่าน interface ที่กำหนดไว้อย่างชัดเจน ซึ่งทำให้โปรเจกต์นี้เหมาะสำหรับทั้งการใช้งานส่วนตัวและการสร้างเป็น internal platform ในระดับองค์กร
