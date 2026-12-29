---
url: "https://github.com/tophant-ai/ClawVault"
displayName: "ClawVault"
category: "Cyber Security :: Tools"
tags:
  - "openclaw"
  - "ai-security"
summary: "Security Vault สำหรับ AI agent"
addedDate: "2026-05-02"
---

### ClawVault คืออะไร
**ClawVault** เป็นโปรเจกต์ open-source ด้าน AI Security ที่ออกแบบมาเพื่อทำหน้าที่เป็น **Security Vault** สำหรับ AI agent และ model invocation โดยเฉพาะ แนวคิดหลักของโปรเจกต์นี้คือการวางตัวระหว่าง AI tool กับ external API เพื่อดักจับ ตรวจสอบ และควบคุม traffic ทุกสายที่ AI agent ส่งออกไปยังผู้ให้บริการอย่าง OpenAI หรือ Anthropic ก่อนที่ข้อมูลจะถูกส่งออกไปจริง
slogan ที่ปรากฏในโปรเจกต์คือ "Atomic claw control: every AI reach, within your sight" ซึ่งสะท้อนปรัชญาของโปรเจกต์ได้อย่างตรงไปตรงมา กล่าวคือผู้ใช้จะต้องสามารถมองเห็นและควบคุมได้ทุกการกระทำที่ AI agent เอื้อมมือไปถึง ณ ระดับ atomic capability
### ผู้พัฒนาและสถานะโปรเจกต์
โปรเจกต์นี้พัฒนาโดย **Tophant AI** ซึ่งเป็น organization บน GitHub ในชื่อ `tophant-ai` และวางสิทธิ์การใช้งานภายใต้ **MIT License** ตั้งแต่ปี 2026 นับจากวันที่ปรากฏในเอกสาร repository มีจำนวน star อยู่ที่ประมาณ 1,100 stars พร้อม fork อีก 18 ราย ซึ่งแสดงถึงการได้รับความสนใจจากชุมชนในระยะเวลาอันสั้น ณ ปัจจุบันโปรเจกต์อยู่ในระยะ V1 โดยบางความสามารถยังคงอยู่ในสถานะ in progress เช่น File-side Monitoring และ Generative Policy Orchestration ขณะที่ API Gateway Monitoring & Interception ถือเป็น core capability ที่ implement แล้วครบถ้วน
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
ภาษาหลักที่ใช้พัฒนาคือ **Python** (75.6% ของ codebase) ร่วมกับ HTML (18.8%) และ Shell script (5.6%) โปรเจกต์รองรับ Python 3.10 ขึ้นไป และใช้ `pyproject.toml` เป็นไฟล์จัดการ configuration ตามมาตรฐาน modern Python packaging
สถาปัตยกรรมโดยรวมแบ่งออกเป็นชั้นที่ทำงานต่อเนื่องกันดังนี้ ชั้นแรกคือ **Transparent Proxy** ที่ทำงานบน port 8765 โดยใช้ mitmproxy เป็น underlying library สำหรับดักจับ HTTP/HTTPS traffic ทั้งขาเข้าและขาออก ชั้นที่สองคือ **Detection Engine** ซึ่งประกอบด้วย module ย่อยหลายตัวที่ทำงานแบบ pipeline ได้แก่ Sensitive Data Detector, Command Guard, Prompt Injection Detector, และ Token Counter ชั้นที่สามคือ **Rule Engine** ซึ่งรับผลจาก detection pipeline แล้วตัดสินใจว่าจะ allow, block, sanitize หรือ ask_user ชั้นที่สี่คือ **Audit Store** ที่ใช้ **SQLite** เก็บบันทึก event ทุกรายการ และชั้นสุดท้ายคือ **Dashboard** ที่สร้างบน **FastAPI** พร้อม Single-page Web UI บน port 8766
โครงสร้าง module ภายใน `src/claw_vault/` แสดงให้เห็นการออกแบบที่แยก concern ชัดเจน โดยแต่ละ subdirectory รับผิดชอบหน้าที่เฉพาะ ได้แก่ `proxy/`, `detector/`, `sanitizer/`, `guard/`, `vault/`, `monitor/`, `audit/`, `skills/`, และ `dashboard/`
### ฟีเจอร์หลัก
**Sensitive Data Detection** เป็นความสามารถแรกและสำคัญที่สุด ระบบสามารถตรวจจับ pattern ได้มากกว่า 15 ประเภท ได้แก่ API keys, passwords, PII (Personally Identifiable Information), credit card numbers และอื่น ๆ โดยใช้ regex ร่วมกับ rule-based detection ผลลัพธ์ของการตรวจจับแต่ละรายการจะมี `risk_score` (0.0–10.0) และ `confidence` (0.0–1.0) ประกอบด้วยเสมอ
**Prompt Injection Defense** คือกลไกป้องกันการโจมตีที่พบบ่อยใน AI agent ได้แก่ role hijacking, instruction override, และ data exfiltration ซึ่งล้วนเป็นรูปแบบการโจมตีที่ใช้ประโยชน์จากธรรมชาติของ LLM ที่ตอบสนองต่อ natural language instructions
**Sanitize & Restore Flow** เป็นกลไกที่มีความละเอียดอ่อนทางด้าน privacy อย่างมาก กล่าวคือเมื่อระบบตรวจพบข้อมูลที่ sensitive เช่น password หรือ IP address ระบบจะแทนที่ค่าดังกล่าวด้วย placeholder อย่าง `[CRED_1]` ก่อนส่งออกไปยัง AI provider จากนั้นเมื่อได้รับ response กลับมา ระบบจะ restore placeholder กลับเป็นค่าจริงก่อนส่งให้ผู้ใช้ mapping นี้เก็บไว้ใน memory และถูกลบทิ้งเมื่อจบ session
**Token Budget Control** ช่วยควบคุมค่าใช้จ่ายด้าน AI โดยตั้งเพดาน token ได้ทั้งรายวันและรายเดือน พร้อมส่ง alert เมื่อใกล้ถึงขีดจำกัด ซึ่งเป็นความต้องการพื้นฐานสำหรับทีมที่ deploy AI agent ในสภาพแวดล้อม production
**Guard Mode** มีสามระดับได้แก่ `permissive` ที่แจ้งเตือนโดยไม่บล็อก, `interactive` ที่ถามผู้ใช้ก่อนดำเนินการ, และ `strict` ที่บล็อกทันทีเมื่อพบสิ่งต้องสงสัย ซึ่งให้ความยืดหยุ่นสูงในการปรับระดับ security ตามบริบทการใช้งาน
### Generative Policy Orchestration
หนึ่งในความสามารถที่น่าสนใจและกำลังพัฒนาคือ **Generative Policy** ซึ่งช่วยให้ผู้ใช้สร้าง security policy ผ่านภาษาธรรมชาติแทนการเขียน configuration ด้วยมือ ตัวอย่างเช่น การบอกระบบว่า "For customer service Agent, if a user uploads a PDF containing 'contract', it must first go through sensitive information desensitization, and only GPT-4o-mini is allowed, with a single call limit of 2000 tokens" ระบบจะแปลงข้อความดังกล่าวเป็น policy rule ที่ executable โดยอัตโนมัติ ซึ่งเป็นการนำแนวคิด **LLM-as-Policy-Generator** มาใช้ในบริบทของ AI Security โดยตรง
### หลักการด้าน Security
โปรเจกต์ระบุหลักการด้าน security ไว้อย่างชัดเจนห้าข้อ ได้แก่ **Least Privilege** ซึ่ง proxy จะดักจับเฉพาะ host ที่กำหนดไว้เท่านั้น, **Local-first** ที่ทุก detection ทำงานบนเครื่องของผู้ใช้โดยไม่ส่งข้อมูลออกภายนอก, **Encrypted Storage** ที่เข้ารหัส credential ด้วย AES-256, **No Telemetry** ที่ไม่มีการส่งข้อมูลกลับไปยัง vendor โดยไม่ได้รับอนุญาต และ **Auditable** ที่ core security logic ถูกออกแบบให้กระชับและตรวจสอบได้
เป้าหมายด้าน performance ที่กำหนดไว้คือ proxy latency ต้องน้อยกว่า 50ms ที่ p95, blocking decision ไม่เกิน 200ms, และ memory footprint ต่ำกว่า 100MB ซึ่งแสดงให้เห็นถึงความตั้งใจในการ deploy ในสภาพแวดล้อม production จริง ไม่ใช่เพียง proof-of-concept
### การติดตั้ง
การติดตั้งมีสองแนวทางหลัก แนวทางแรกคือติดตั้งผ่าน **OpenClaw Skill** ซึ่งเป็นวิธีที่ผู้พัฒนาแนะนำ โดยใช้คำสั่ง `openclaw skills install tophant-clawvault` หรือผ่าน `clawhub install tophant-clawvault` ซึ่งจะได้รับ AI-guided installation experience พร้อม CLI commands เฉพาะอย่าง `/clawvault install`, `/clawvault health`, `/clawvault generate-rule` และ `/clawvault test`
แนวทางที่สองคือติดตั้งเป็น **Python Package** โดยตรงผ่าน `pip install -e .` แล้วเริ่มบริการด้วยคำสั่ง `clawvault start` ซึ่งจะเปิดทั้ง proxy server บน port 8765 และ dashboard บน port 8766 พร้อมกัน สำหรับการ deploy บน server มีสคริปต์ `deploy.sh` ที่ทำ pack, upload และ install ในขั้นตอนเดียว
### บริบทใน Ecosystem
ClawVault เกิดขึ้นภายใต้ ecosystem ของ **OpenClaw** ซึ่งเป็น AI IDE หรือ agent platform ที่ Tophant AI พัฒนา ความสัมพันธ์นี้คล้ายกับที่ plugin ด้าน security ทำงานร่วมกับ IDE หลัก โดย ClawVault ทำหน้าที่เป็น skill หรือ plugin ที่เพิ่มชั้น security เข้าไปใน workflow ของ OpenClaw และผู้ใช้สามารถ publish skill นี้ผ่าน **ClawHub** ซึ่งเป็น marketplace ของ ecosystem นี้
ในมุมมองที่กว้างขึ้น ClawVault อยู่ในกลุ่มเดียวกับเครื่องมือด้าน **AI Security / LLMOps** ที่กำลังเติบโตอย่างรวดเร็ว เช่น LLM Guard, NeMo Guardrails หรือ Rebuff แต่มีจุดเด่นที่แตกต่างคือการทำงานในฐานะ **transparent proxy** ที่ไม่ต้องแก้ไข application code เดิม และมีความสามารถด้าน generative policy ที่ช่วยให้ผู้ที่ไม่ใช่ security expert สร้าง policy ได้โดยใช้ภาษาธรรมชาติ ซึ่งเป็นแนวทางที่สอดคล้องกับกระแสการ democratize AI security ในยุคที่ AI agent กลายเป็นส่วนหนึ่งของ production system มากขึ้นเรื่อย ๆ
