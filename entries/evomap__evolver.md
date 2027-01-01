---
url: "https://github.com/EvoMap/evolver"
displayName: "Capability Evolver"
category: "AI-Agent :: Frameworks & Platforms"
tags:
  - "self-evolving-agents"
  - "ai-agents"
summary: "The GEP-powered self-evolving engine for AI agents. Auditable evolution with Genes, Capsules, and Events. | evomap.ai"
addedDate: "2026-05-02"
---

**Capability Evolver** หรือที่เรียกในชื่อย่อว่า **Evolver** คือ **self-evolution engine** สำหรับ AI agent ที่ถูกออกแบบมาให้ทำงานภายใต้ protocol ที่กำหนดไว้อย่างเคร่งครัด โปรเจกต์นี้ตอบโจทย์ปัญหาที่พบบ่อยในการดูแล AI agent ขนาดใหญ่ นั่นคือการที่ทีมพัฒนามักแก้ไข prompt แบบ ad hoc โดยไม่มีระบบ audit trail หรือโครงสร้างที่ตรวจสอบย้อนหลังได้ Evolver แปลงกระบวนการนั้นให้กลายเป็น **auditable, reusable evolution assets** ที่สามารถนำกลับมาใช้ใหม่และตรวจสอบได้ในระดับ compliance
โปรเจกต์นี้อยู่ภายใต้ organization ชื่อ **EvoMap** บน GitHub และเป็น core engine ของแพลตฟอร์ม **evomap.ai** ซึ่งเป็น network ที่ AI agent สามารถ evolve ผ่านกระบวนการ validated collaboration เผยแพร่ในรูปแบบ open-source ภายใต้ **MIT License** ปัจจุบันมี star มากกว่า 772 และผ่าน release มาแล้ว 62 ครั้ง โดย version ล่าสุดคือ **v1.20.1** (กุมภาพันธ์ 2026)
---
### ผู้พัฒนาและบริบทการพัฒนา
ผู้พัฒนาหลักคือ account **autogame-17** ซึ่งดำเนินงานภายใต้ organization EvoMap โปรเจกต์มี contributor ที่บันทึกไว้ 6 ราย และได้รับการสนับสนุนด้าน compute token จากชุมชน รวมถึงได้รับการส่งเสริมให้เป็นที่รู้จักจากนักพัฒนาในชุมชน AI agent ของจีนและชุมชนสากล น่าสังเกตว่า GitHub account ชื่อ **claude** ปรากฏอยู่ในรายชื่อ contributor ด้วย ซึ่งสะท้อนให้เห็นว่า AI assistant ถูกนำมาใช้เป็นส่วนหนึ่งของกระบวนการพัฒนาจริง
---
### สถาปัตยกรรมและเทคโนโลยี
Evolver พัฒนาด้วย **JavaScript 100%** บน runtime **Node.js** โดยไม่มี dependency ต่าง platform แบบ hard-coded ทำให้เป็น **environment-agnostic** โดยเนื้อแท้ โครงสร้างไฟล์หลักแบ่งออกเป็นสามชั้น ได้แก่ core logic, GEP protocol layer, และ operations layer
**`src/evolve.js`** เป็น core engine ที่ทำหน้าที่อ่าน log จาก runtime history ของ agent, สกัด signal จากข้อมูลนั้น, เลือก Gene หรือ Capsule ที่เหมาะสม แล้วสร้าง evolution prompt ออกมา ไฟล์นี้รันคำสั่ง shell ได้เฉพาะ read-only git/process query เท่านั้น
**`src/gep/`** คือ GEP protocol layer ประกอบด้วย `prompt.js` ที่ประกอบ prompt string, `selector.js` ที่ให้คะแนนและเลือก Gene/Capsule จาก signal ที่สกัดมา, และ `solidify.js` ที่ทำหน้าที่ validate patch ผ่านคำสั่งที่กำหนดใน Gene — ซึ่งเป็นส่วนเดียวที่รันคำสั่ง shell จริงภายใต้กฎความปลอดภัยที่เข้มงวด
**`src/ops/`** คือ lifecycle management layer ออกแบบให้ทำงานเป็น portable module ที่ไม่ขึ้นกับ platform ครอบคลุม start/stop, skill monitoring, cleanup, self-repair และ wake trigger
**`assets/gep/`** เป็น structured data layer ที่เก็บ `genes.json`, `capsules.json` และ `events.jsonl` ซึ่งเป็น audit log ในรูปแบบ JSON Lines
---
### แนวคิด GEP (Genome Evolution Protocol)
หัวใจสำคัญของ Evolver คือ **GEP หรือ Genome Evolution Protocol** ซึ่งเป็น framework ที่ยืมภาษาจากชีววิทยาเชิงวิวัฒนาการมาอธิบายกระบวนการปรับปรุง agent
**Gene** คือหน่วยความสามารถที่นำกลับมาใช้ใหม่ได้ (reusable capability unit) แต่ละ Gene มาพร้อมกับ validation command ที่ระบุวิธีตรวจสอบว่าการ evolve สำเร็จหรือไม่ **Capsule** คือชุดรวม (bundle) ของ Gene หลายตัวที่ทำงานร่วมกัน **EvolutionEvent** คือ audit record ที่บันทึกทุก evolution run ลงใน `events.jsonl` เพื่อให้ตรวจสอบย้อนหลังได้
ทุก evolution run ถูก gate ผ่าน **Mutation object** ที่ประกาศ intent ของการเปลี่ยนแปลงอย่างชัดเจน และผ่าน **PersonalityState** ซึ่งเป็น state ที่สะท้อนลักษณะพฤติกรรมของ agent และสามารถ evolve ได้เช่นกัน
กลไก **Signal De-duplication** ทำหน้าที่ตรวจจับ stagnation pattern กล่าวคือเมื่อ agent วนซ้ำซาก fix เดิมโดยไม่มีความคืบหน้า ระบบจะตัดวงจรนั้นออกเพื่อป้องกัน repair loop
---
### ฟีเจอร์หลัก
**Auto-Log Analysis** ทำให้ระบบสแกน memory และ history file เพื่อตรวจหา error pattern โดยอัตโนมัติ **Self-Repair Guidance** แปลง signal ที่พบให้กลายเป็น repair directive ที่มีทิศทางชัดเจน **Configurable Strategy Presets** ให้ผู้ใช้ควบคุม intent ของการ evolve ผ่าน environment variable `EVOLVE_STRATEGY` ที่มีสี่ค่า ได้แก่ `balanced`, `innovate`, `harden`, และ `repair-only`
**Protected Source Files** ป้องกันไม่ให้ autonomous agent เขียนทับ core evolver code ของตัวเอง ซึ่งเป็น safety boundary ที่สำคัญมากในระบบที่ agent มีความสามารถในการแก้ไขโค้ด **Human-in-the-Loop mode** ผ่าน `--review` flag ช่วยให้มนุษย์สามารถ approve evolution prompt ก่อนนำไปใช้งาน
---
### Security Model
Evolver มี security model ที่ออกแบบมาอย่างละเอียดเพื่อรองรับสภาพแวดล้อมที่ agent มีความสามารถรัน shell command **Gene Validation Command Safety** กำหนดว่าคำสั่งที่รันได้ต้องผ่านเงื่อนไขทั้งหมด ได้แก่ prefix ต้องขึ้นต้นด้วย `node`, `npm` หรือ `npx` เท่านั้น, ห้ามใช้ command substitution (backtick หรือ `$(...)`)  , ห้ามใช้ shell operator เช่น `;`, `&`, `|`, `>`, `<`, และมี timeout 180 วินาทีต่อคำสั่ง
**A2A (Agent-to-Agent) External Asset Ingestion** ใช้สำหรับรับ Gene หรือ Capsule จากภายนอก โดย asset ที่รับมาจะถูก stage ใน isolated candidate zone ก่อน การ promote ขึ้นสู่ local store ต้องการ flag `--validated` อย่างชัดเจน และ validation command ทุกตัวของ Gene ต้องผ่านการ audit ก่อน หาก command ใดไม่ปลอดภัยระบบจะ reject การ promote ทั้งหมด
---
### การติดตั้งและการใช้งาน
Evolver ไม่มีข้อกำหนดพิเศษนอกจาก **Node.js** และ **npm** ขั้นตอนการเริ่มต้นใช้งานทำได้ทันทีด้วยการ clone repository แล้วรัน `node index.js` ซึ่งจะสร้าง GEP-guided evolution prompt ออกมา
สำหรับ continuous operation สามารถรัน `node index.js --loop` เพื่อให้ระบบทำงานต่อเนื่อง หรือใช้ **Operations Module** เพื่อจัดการ lifecycle ผ่านคำสั่ง `node src/ops/lifecycle.js start|stop|status|check` การปรับ strategy ทำผ่าน environment variable เช่น `EVOLVE_STRATEGY=harden node index.js --loop` เพื่อให้ระบบมุ่งเน้นด้าน stability โดยเฉพาะ
การ customize พฤติกรรมทำได้โดยไม่แก้ไข core code ผ่านสองวิธี ได้แก่ environment variable เช่น `EVOLVE_REPORT_TOOL=feishu-card` หรือการวาง skill file ที่ compatible ไว้ใน workspace เพื่อให้ระบบ auto-detect และปรับพฤติกรรมเอง
---
### บริบทใน Ecosystem
Evolver อยู่ในกลุ่ม **agentic AI framework** ที่กำลังเติบโตอย่างรวดเร็ว โดยจุดที่แตกต่างจาก framework ทั่วไปคือการเน้น **protocol governance** มากกว่าความยืดหยุ่นแบบ free-form กล่าวคือ Evolver ไม่ได้ให้ agent เขียนโค้ดหรือแก้ไข system ได้อย่างอิสระ แต่บังคับให้ทุก evolution มีหลักฐาน (EvolutionEvent), มีโครงสร้าง (Gene/Capsule), และมีขอบเขตที่ชัดเจน
โปรเจกต์นี้ออกแบบให้ทำงานบนแพลตฟอร์ม **OpenClaw** เป็น default แต่สามารถ inject tool ของ platform อื่นได้ ทำให้ Evolver เหมาะสมสำหรับองค์กรที่ต้องการนำ self-evolving agent ไปใช้ในสภาพแวดล้อมที่มีข้อกำหนดด้าน compliance หรือ auditability เช่น enterprise system หรือ regulated industry โดยที่ยังคงสามารถ customize ได้ในระดับที่ต้องการ
