---
url: "https://github.com/psyray/oasis"
displayName: "OASIS"
category: "Cyber Security :: Tools"
tags:
  - "vulnerability-scanning"
  - "ollama"
  - "static-analysis"
summary: "Ollama Automated Security Intelligence Scanner"
addedDate: "2026-05-04"
---

### OASIS — Ollama Automated Security Intelligence Scanner
**OASIS** (ย่อมาจาก Ollama Automated Security Intelligence Scanner) เป็นเครื่องมือวิเคราะห์ความปลอดภัยของ source code แบบ open-source ที่ขับเคลื่อนด้วย AI โดยอาศัย **Ollama** เป็น inference backend สำหรับรัน large language model (LLM) บนเครื่องของผู้ใช้เอง (local) โครงการนี้พัฒนาโดย **psyray** นักพัฒนาอิสระบน GitHub และเผยแพร่ภายใต้ license **GPL v3** ปัจจุบันอยู่ที่ version 0.4.0 (release ล่าสุด มีนาคม 2025) มี star มากกว่า 230 และมีชุมชนผู้ใช้ที่ใช้งาน Discord เป็นช่องทางสนับสนุน
---
### บริบทและแนวคิดหลัก
OASIS เกิดขึ้นจากแนวคิดที่ว่า **security code review** ด้วย AI ไม่จำเป็นต้องพึ่งพา cloud API ที่ส่ง source code ไปยังเซิร์ฟเวอร์ภายนอก ซึ่งก่อให้เกิดความเสี่ยงด้านความลับของ codebase โดยเฉพาะในองค์กรที่มีข้อกำหนดด้าน data privacy Ollama ซึ่งเป็น runtime สำหรับรัน LLM แบบ local บน macOS, Linux และ Windows ทำให้ OASIS สามารถวิเคราะห์ช่องโหว่ได้ทั้งหมดบน infrastructure ของผู้ใช้เองโดยไม่มีข้อมูลรั่วไหลออกไปภายนอก
---
### สถาปัตยกรรมและเทคโนโลยี
OASIS เขียนด้วย **Python 3.9+** เป็นหลัก (สัดส่วนประมาณ 70% ของ codebase) ส่วนที่เหลือเป็น JavaScript, CSS และ HTML สำหรับ web interface ติดตั้งผ่าน **pipx** ซึ่งจัดการ virtual environment แบบ isolated ทำให้ไม่กระทบ Python environment หลักของระบบ
กระบวนการทำงานภายในแบ่งออกเป็นสองชั้น ชั้นแรกคือ **embedding layer** ที่แปลง source code ให้เป็น vector representation โดยใช้ embedding model เช่น `nomic-embed-text` แล้วคำนวณ similarity score เทียบกับ pattern ของ vulnerability ประเภทต่าง ๆ ชั้นที่สองคือ **LLM analysis layer** ที่ส่ง code chunk ที่มีความสงสัยสูงไปให้ LLM วิเคราะห์เชิงลึก
ระบบ **dual-layer caching** เป็นหนึ่งในส่วนสำคัญของสถาปัตยกรรม โดยแยก cache สำหรับ embedding และ cache สำหรับผลการวิเคราะห์ออกจากกัน ทำให้เมื่อ scan ซ้ำบน codebase เดิม ระบบจะไม่คำนวณ embedding ใหม่โดยไม่จำเป็น และสามารถ reuse ผลการวิเคราะห์ของ model เดิมได้ cache แต่ละชุดผูกกับ model ที่ใช้และประเภทการวิเคราะห์ และมีอายุ default 7 วัน
สำหรับ report generation OASIS ใช้ **Jinja2** เป็น template engine และ **WeasyPrint** สำหรับแปลง HTML เป็น PDF
---
### รูปแบบการวิเคราะห์
OASIS นำเสนอสองแนวทางหลักในการสแกน
**Standard Two-Phase Workflow** เป็นแนวทางพื้นฐาน โดย Phase 1 ใช้ lightweight model (เช่น `gemma3:4b` หรือ `llama3.2:3b` ขนาด 4–7B parameter) สแกน codebase ทั้งหมดเพื่อระบุ chunk ที่น่าสงสัย จากนั้น Phase 2 ส่งเฉพาะส่วนที่ถูก flag ไปให้ powerful model (เช่น `gemma3:27b`, `deepseek-r1:32b`, หรือ `qwen2.5-coder:32b`) วิเคราะห์เชิงลึก วิธีนี้ประหยัด resource เพราะไม่ต้องรัน large model กับ code ทุกส่วน
**Adaptive Multi-Level Workflow** ใช้ flag `--adaptive` เป็นการวิเคราะห์แบบไดนามิกที่ปรับระดับความลึกตาม risk score โดยแบ่งเป็น 4 ระดับ ตั้งแต่ static pattern matching (เร็วที่สุด) ไปจนถึง deep LLM analysis เฉพาะ high-risk chunk วิธีนี้เหมาะกับระบบที่ codebase มี risk profile ที่หลากหลายและต้องการลด false positive
นอกจากนี้ยังมี **Audit Mode** (`--audit`) ซึ่งเป็น pre-scan mode สำหรับวิเคราะห์ embedding distribution ของ codebase ทั้งหมดเทียบกับ vulnerability pattern โดยไม่ต้องรัน full scan เหมาะสำหรับใช้วางแผนว่าจะ focus vulnerability type ใดในการสแกนจริง และควรตั้ง similarity threshold ที่ระดับใด
---
### ประเภท Vulnerability ที่รองรับ
OASIS รองรับช่องโหว่ที่พบบ่อยในระดับ application security ครบถ้วน 15 ประเภท ได้แก่ **SQL Injection (sqli)**, **Cross-Site Scripting (xss)**, **Remote Code Execution (rce)**, **Server-Side Request Forgery (ssrf)**, **XML External Entity (xxe)**, **Path Traversal (path)**, **Insecure Direct Object Reference (idor)**, **Cross-Site Request Forgery (csrf)**, **Authentication Issues (auth)**, **Session Management Issues (session)**, **Sensitive Data Exposure (data)**, **Insecure Cryptographic Function Usage (crypto)**, **Security Misconfiguration (config)**, **Insufficient Input Validation (input)** และ **Sensitive Data Logging (logging)** ผู้ใช้สามารถเลือกสแกนเฉพาะบาง type ได้ผ่าน flag `-v` หรือระบุ `all` เพื่อสแกนครบทุกประเภท
---
### ฟีเจอร์และความสามารถเสริม
**Multi-Model Parallel Analysis** ช่วยให้ระบุ model หลายตัวพร้อมกันใน flag `-m` เช่น `llama3:latest,codellama:latest` แล้ว OASIS จะรัน deep analysis คู่ขนานเพื่อเปรียบเทียบผล
**Content Chunking** จัดการกับไฟล์ขนาดใหญ่โดยอัตโนมัติ ผู้ใช้สามารถกำหนด `--chunk-size` หรือปล่อยให้ระบบตรวจจับ auto และยังรองรับการ embed ในระดับ **function** แทนทั้งไฟล์ (experimental) ซึ่งให้ผลละเอียดกว่าแต่ใช้ context น้อยกว่า
**Web Interface** เป็น dashboard แบบ password-protected ที่ serve ผ่าน HTTP local หรือ expose ออก network ได้ ใช้สำหรับ browse รายงานความปลอดภัยแบบ interactive เหมาะสำหรับทีม
**Output Format** รองรับสามรูปแบบพร้อมกัน คือ **Markdown**, **HTML** และ **PDF** โดย output ถูกจัดเก็บในโฟลเดอร์ `security_reports/` แยกตาม model name และประเภทรายงาน รวมถึงมี **executive summary** แยกต่างหากสำหรับผู้บริหาร
---
### ข้อกำหนดด้าน Hardware
OASIS มีข้อกำหนด hardware สูงกว่าเครื่องมือ security ทั่วไป เนื่องจากต้องรัน LLM บน local machine ขั้นต่ำต้องการ RAM **16 GB** และ CPU 4 core แต่สำหรับโปรเจกต์ขนาดกลาง (10,000–100,000 LOC) แนะนำ RAM 32 GB และ 8 core หากมี **GPU NVIDIA ที่มี VRAM 8 GB ขึ้นไป** (เช่น RTX 3060) จะช่วยเพิ่มความเร็วได้อย่างมีนัยสำคัญ สำหรับ model ขนาด 30B+ parameter ขึ้นไป ต้องการ VRAM อย่างน้อย 24 GB และสำหรับ enterprise-scale codebase แนะนำ GPU ระดับ A100 หรือ H100
---
### การติดตั้ง
ขั้นตอนการติดตั้งเริ่มจากการ clone repository แล้วติดตั้งผ่าน pipx ในรูปแบบ editable install ซึ่งทำให้คำสั่ง `oasis` พร้อมใช้งาน global โดยไม่ต้องสร้าง virtual environment เอง
bash
`git clone https://github.com/psyray/oasis.git<br>cd oasis<br>pipx install --editable .`
เมื่อต้องการ update สามารถใช้ `git pull` แล้ว `pipx upgrade oasis` หรือ checkout feature branch เพื่อทดสอบ version ที่ยังไม่ release อย่างเป็นทางการได้ การใช้งานพื้นฐานทำผ่าน command:
bash
`oasis --input [path_to_analyze]`
และสำหรับ two-phase analysis ที่แนะนำสำหรับการใช้งานจริง:
bash
`oasis -i ./src -sm gemma3:4b -m gemma3:27b`
---
### บริบทใน Ecosystem
OASIS อยู่ในกลุ่มเดียวกับเครื่องมือ **AI-assisted SAST (Static Application Security Testing)** แต่จุดเด่นที่ต่างจากทางเลือกอื่น เช่น Semgrep, CodeQL หรือ Snyk คือการเน้น **privacy-preserving analysis** ที่ไม่ต้องส่ง code ออกภายนอก และไม่ต้องพึ่ง cloud subscription ทำให้เหมาะกับองค์กรที่มีข้อจำกัดด้าน data sovereignty หรือ compliance
ในฐานะ tool ที่สร้างบน Ollama, OASIS เติบโตพร้อมกับ ecosystem ของ local LLM ที่ขยายตัวอย่างรวดเร็ว การที่ model อย่าง `gemma3`, `deepseek-r1` และ `qwen2.5-coder` ได้รับการรองรับอย่างชัดเจน สะท้อนให้เห็นว่าโปรเจกต์ติดตามพัฒนาการของ open-weight model อยู่ตลอด อย่างไรก็ตาม OASIS ยังอยู่ในช่วงพัฒนาแรก คุณภาพการวิเคราะห์ขึ้นอยู่กับ capability ของ LLM ที่เลือกใช้โดยตรง และควรใช้ร่วมกับ security review กระบวนการอื่นแทนที่จะพึ่งเป็นเครื่องมือหลักเพียงอย่างเดียว
