---
url: "https://github.com/shepherd-agents/shepherd"
displayName: "Shepherd"
category: "AI-Agent :: Frameworks & Platforms"
tags:
  - "agent-frameworks"
  - "sandbox"
  - "checkpoints"
  - "claude-code"
  - "meta-agents"
summary: "framework และ runtime สำหรับรัน AI agent ที่บันทึกการทำงานเป็น execution trace ซึ่งตรวจสอบ, fork, replay และย้อนกลับได้ เพื่อให้ meta-agent กำกับ agent อื่น และให้ตรวจผลงานก่อนนำไปใช้กับไฟล์จริง"
addedDate: "2026-12-29"
---

**Shepherd** เป็น framework และ **runtime substrate** สำหรับงานของ AI agent ที่ต้องการการตรวจสอบ การย้อนกลับ และการกำกับดูแล โดยบันทึกการทำงานของ agent เป็น **execution trace** ที่คงทนและมีลักษณะคล้าย Git ทำให้ **meta-agent** ซึ่งเป็น agent ที่กำกับ ปรับปรุง หรือฝึก agent อื่น สามารถสังเกต, fork, replay และ revert การทำงานแต่ละครั้งได้ ส่วนผลงานที่ agent เขียนจะถูกเก็บแยกไว้ให้ตรวจก่อน แล้วจึงเลือกว่าจะนำไปใช้หรือทิ้ง

## ผู้พัฒนา

โปรเจกต์เผยแพร่ภายใต้บัญชี GitHub **shepherd-agents** และใช้สัญญาอนุญาต **MIT** มีบทความวิชาการประกอบชื่อ *Shepherd: Enabling Programmable Meta-Agents via Reversible Agentic Execution Traces* บน arXiv ปี 2026 เขียนโดย Simon Yu, Derek Chong, Ananjan Nandi, Dilara Soylu, Jiuding Sun, Christopher D Manning และ Weiyan Shi โค้ดสำหรับทำซ้ำผลการทดลองในบทความอยู่ใน repository แยกชื่อ shepherd-experiments

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

Shepherd เป็น package ภาษา **Python** ที่มีทั้ง Python API และ `shepherd` CLI แนวคิดหลักประกอบด้วยสามส่วน

- **Task** คือฟังก์ชัน Python ที่ไม่มี body โดย signature และ docstring ทำหน้าที่เป็นสัญญาที่ agent ต้องทำให้สำเร็จเมื่อรันจริง
- **Execution trace** คือบันทึกการทำงานที่เรียกดูย้อนหลังได้ และยังคงอยู่แม้ผลงานของการรันนั้นจะถูกทิ้ง
- **Retained output** คือผลงานที่ agent เขียน ซึ่งเก็บไว้เป็นข้อเสนอนอก directory จริงจนกว่าจะได้รับการยอมรับ

การ fork ใช้วิธี **copy-on-write** ที่ผูก agent กับสภาพแวดล้อมไว้ด้วยกัน ผู้พัฒนาระบุว่าเร็วกว่า `docker commit` ประมาณ 5 เท่า และใช้ KV-cache ซ้ำได้ประมาณ 95% เมื่อ replay

การจำกัดสิทธิ์บังคับใช้ที่ระดับระบบปฏิบัติการ ผ่าน **Seatbelt** บน macOS และ **Landlock** บน Linux

## ฟีเจอร์หลัก

**การตรวจผลงานก่อนนำไปใช้** ทำได้โดยเปิดดูหรือทดลองรันไฟล์จาก retained output โดยไฟล์ใน workspace ยังไม่เปลี่ยนแปลง จากนั้นใช้ `select` เพื่อเก็บผลงาน, `apply` เพื่อรวมเข้ากับ workspace ที่เปลี่ยนไปแล้วด้วย three-way merge หรือ `discard` เพื่อทิ้ง ทั้งนี้ `apply` ใช้ได้เมื่อการเปลี่ยนแปลงของทั้งสองฝั่งอยู่คนละ path กัน

**การกำหนดสิทธิ์ใน signature** ทำให้การอ่าน signature ของ task เท่ากับการอ่านขอบเขตสิทธิ์ทั้งหมด `GitRepo` หมายถึงอ่านและเขียนได้ ส่วน `May[GitRepo, ReadOnly]` หมายถึงอ่านได้อย่างเดียว การเขียนไปยังส่วนที่ไม่ได้รับสิทธิ์จะถูกปฏิเสธตั้งแต่ระดับ **syscall**

**การทำงานกับหลาย repository** กำหนดสิทธิ์แยกกันได้ใน task เดียว เช่น ให้อ่านเอกสารได้อย่างเดียวแต่แก้ไข backend ได้ พร้อมตรวจผลงานแยกตาม repository อย่างไรก็ตาม สิทธิ์มีผลกับทั้ง repository และยังกำหนดเฉพาะบาง path ภายในไม่ได้

**Offline mode** ใช้ provider แบบ deterministic แทน agent จึงทดลองกลไก retained output ได้โดยไม่ต้องมี API key

**Citation checker** เป็น package ตัวอย่างสำหรับตรวจบรรณานุกรมของบทความจากไฟล์ PDF โดยใช้ pdfplumber ร่วมกับ Claude Code

## การติดตั้งและการใช้งาน

Shepherd ต้องใช้ **Python 3.11 ขึ้นไป** และรองรับ macOS กับ Linux โดยการบังคับใช้สิทธิ์บน Linux ทำงานใน privileged container ส่วน **Windows ไม่รองรับโดยตรง** และต้องใช้ผ่าน WSL

```bash
pip install shepherd-ai
```

ตัวอย่างที่ใช้ agent จริงต้องมี `claude` CLI ที่ลงชื่อเข้าใช้แล้ว หรือมี `ANTHROPIC_API_KEY` ขั้นตอนเริ่มต้นมีดังนี้

```bash
shepherd init                                  # ตั้ง directory ให้เป็น workspace
shepherd doctor claude                         # ตรวจความพร้อมของ CLI, สิทธิ์เข้าใช้ และ sandbox
shepherd demo write agent-task > agent_task.py
python agent_task.py
```

เมื่อรันเสร็จ ใช้คำสั่งกลุ่ม `shepherd run` เพื่อตรวจและตัดสินผลงาน

```bash
shepherd run changeset --latest    # ดูสิ่งที่ agent เขียน
shepherd run select <run-ref>      # เก็บผลงาน
shepherd run discard <run-ref>     # ทิ้งผลงาน
```

หากใช้ Claude แบบ subscription README แนะนำให้ใช้ token อายุยาวจาก `claude setup-token` เพราะ session อายุสั้นต่ออายุจากภายใน sandbox ไม่ได้

โปรเจกต์อยู่ในขั้น **early alpha** และ API อาจเปลี่ยนแปลงระหว่าง release

## บริบทในระบบนิเวศ

Shepherd อยู่ในชั้น runtime ที่รองรับการทำงานของ agent และเน้นให้การรันแต่ละครั้งตรวจสอบและย้อนกลับได้ เครื่องมือที่มีเป้าหมายทับซ้อนกันด้านการแยกสภาพแวดล้อมคือ [OpenSandbox](https://github.com/opensandbox-group/OpenSandbox) ซึ่งเป็น sandbox platform สำหรับรันโค้ด ท่องเว็บ และใช้งาน GUI ผ่าน Docker หรือ Kubernetes โดยมี SDK หลายภาษา ขณะที่ Shepherd เน้นการบันทึก trace การกำหนดสิทธิ์ต่อ repository และการตรวจผลงานก่อนนำไปใช้