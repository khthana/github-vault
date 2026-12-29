---
url: "https://github.com/ynulihao/AgentSkillOS"
displayName: "AgentSkillOS"
category: "AI-Agent :: Frameworks & Platforms"
tags:
  - "agent-skills"
  - "claude-code"
  - "workflows"
  - "benchmarks"
  - "research-papers"
  - "web-ui"
summary: "ระบบค้นหา agent skills ที่เหมาะกับงานจากคลังขนาดใหญ่ผ่าน skill tree แล้วประกอบหลาย skill เป็น workflow แบบ DAG ที่รันบน Claude Code ได้ทั้งทาง Web UI และ CLI"
addedDate: "2026-12-29"
---

**AgentSkillOS** คือระบบสำหรับค้นหา ประกอบ และรัน **agent skills** ตั้งแต่ต้นจนจบ โดยวางตัวเป็น "ระบบปฏิบัติการ" ของ skill จุดตั้งต้นคือจำนวน skill สาธารณะที่ README ระบุว่ามีมากกว่า 200,000 รายการ ทำให้เกิดคำถามสองข้อ คือจะหา skill ที่เหมาะกับงานได้อย่างไร และเมื่อ skill เดียวไม่พอ จะนำหลาย skill มาทำงานต่อกันอย่างไร ระบบตอบคำถามแรกด้วย **skill retrieval** ผ่านโครงสร้างต้นไม้ และตอบคำถามที่สองด้วย **skill orchestration** ในรูป directed acyclic graph (DAG)

## ผู้พัฒนา

โปรเจกต์เผยแพร่โดยบัญชี GitHub **ynulihao** ภายใต้ MIT License และมีบทความวิจัยประกอบบน arXiv ชื่อ *Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale* ซึ่งมี Hao Li เป็นผู้เขียนชื่อแรก

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

ระบบใช้ **Python 3.10+** และต้องมี **Claude Code** ติดตั้งไว้ในเครื่อง ส่วน retrieval และ orchestration เป็นโมดูลที่ถอดเปลี่ยนได้ การทำงานแบ่งเป็นสามขั้น

- **Skill tree construction** จัด skill เป็นลำดับชั้นตามความสามารถ เพื่อให้ค้นหาจากระดับกว้างลงไปหาระดับละเอียด
- **Skill retrieval** เลือกชุด skill ที่เกี่ยวข้องกับคำขอของผู้ใช้โดยอัตโนมัติ
- **Skill orchestration** ประกอบ skill ที่เลือกไว้เป็นแผนงานแบบ DAG ซึ่งจัดการลำดับการทำงาน dependency และการส่งข้อมูลระหว่างขั้นตอน

เหตุผลที่ใช้ต้นไม้ร่วมกับ LLM คือ **semantic retrieval** เพียงอย่างเดียวให้น้ำหนักกับความคล้ายของข้อความ จึงมักพลาด skill ที่ดูไม่เกี่ยวข้องใน embedding space แต่จำเป็นต่อการทำงานให้สำเร็จ การไล่ตามลำดับชั้นของความสามารถช่วยให้พบ skill กลุ่มนี้ได้ อย่างไรก็ตาม ระบบยังมี skill manager แบบ `vector` ให้เลือกนอกเหนือจาก `tree` และมี orchestrator แบบ `free-style` ซึ่งใช้ Claude Code โดยตรง นอกเหนือจาก `dag`

## ฟีเจอร์หลัก

**กลยุทธ์การประกอบงาน** มีสามแบบและให้โครงสร้าง DAG ต่างกัน **Quality-First** สร้าง pipeline ที่ลึกและมีหลายขั้น **Efficiency-First** ขยายกราฟในแนวกว้างเพื่อให้งานรันขนานกันได้มากที่สุด ส่วน **Simplicity-First** เก็บไว้เฉพาะขั้นตอนที่จำเป็น

**Web UI แบบ human-in-the-loop** แสดงภาพรวมของ workflow ใน browser และเปิดให้มนุษย์เข้าแทรกแซงได้ในแต่ละขั้น พร้อม log และ metadata สำหรับตรวจสอบย้อนหลังและ debug

**Batch CLI** รันหลายงานพร้อมกันโดยไม่ต้องใช้ Web UI กำหนดค่าด้วยไฟล์ YAML ปรับจำนวนงานที่รันขนานได้ และรันต่อจากจุดที่หยุดได้โดยข้ามงานที่เสร็จแล้ว ผลลัพธ์แยกเก็บตามงาน พร้อมไฟล์สรุป metrics ค่าใช้จ่าย และคะแนนประเมิน

**Skill registry ที่ขยายได้** รองรับการเพิ่ม skill ของผู้ใช้เอง โดยสร้างไฟล์ `SKILL.md` ลงทะเบียนกลุ่มใน `src/config.py` แล้วสั่ง build ต้นไม้ใหม่

**Benchmark** ประกอบด้วยงานสร้างสรรค์ 30 งานใน 5 หมวด ซึ่งต้องส่งผลลัพธ์เป็นไฟล์จริง เช่น PDF, PPTX, DOCX, HTML, วิดีโอ และภาพ การประเมินใช้ **pairwise comparison** โดยสลับลำดับเพื่อลด position bias แล้วรวมเป็นคะแนนด้วยแบบจำลอง **Bradley-Terry** ผู้พัฒนารายงานว่า AgentSkillOS ทั้งสามแบบได้คะแนนสูงกว่า baseline ในคลังขนาด 200, 1,000 และ 200,000 skills และผล ablation ชี้ว่าทั้ง retrieval และ orchestration มีความจำเป็น

## การติดตั้งและการใช้งาน

หลังจาก clone repository แล้ว ให้ติดตั้ง package สร้างไฟล์ `.env` และเปิด Web UI ด้วยคำสั่งต่อไปนี้

```bash
pip install -e .
cp .env.example .env
python run.py --port 8765
```

ไฟล์ `.env` ใช้กำหนด model, base URL และ API key แยกกันระหว่าง **LLM** กับ **embedding model** หากต้องการใช้ LLM provider อื่น README แนะนำให้สลับผ่าน cc-switch ส่วนการรันแบบ batch ใช้คำสั่ง

```bash
python run.py cli --task config/batch.yaml
```

ค่าเริ่มต้นใช้ชุด `skill_seeds` ซึ่งคัดสรรไว้ประมาณ 50 skills และมีต้นไม้สำเร็จรูปให้ดาวน์โหลดในขนาด 200, 1,000 และ 10,000 skills

การรองรับ CLI อื่น ได้แก่ Codex, Gemini CLI และ Cursor รวมถึงการนำเข้า skill อัตโนมัติและการตรวจหา dependency ยังอยู่ในรายการงานในอนาคต

## บริบทในระบบนิเวศ

AgentSkillOS อยู่ระหว่างเครื่องมือจัดการ skill กับเครื่องมือ orchestration ด้านการจัดการ skill นั้น [Agent Skills CLI](https://github.com/Karanjot786/agent-skills-cli) ทำหน้าที่เป็น package manager ที่ติดตั้ง อัปเดต และ sync ไฟล์ `SKILL.md` ไปยัง AI agent หลายตัว ขณะที่ AgentSkillOS เน้นการเลือก skill ตามงานและนำมารันต่อกันเป็น workflow

ด้าน orchestration นั้น [microsoft/conductor](https://github.com/microsoft/conductor) มีทั้งการรันแบบขนาน จุดให้มนุษย์ตัดสินใจ และ dashboard ที่แสดง DAG เช่นเดียวกัน แต่ผู้ใช้เป็นผู้นิยาม agent และเส้นทางของ workflow เองในไฟล์ YAML ส่วน AgentSkillOS ประกอบ DAG จาก skill ที่ระบบค้นคืนมาตามคำขอ