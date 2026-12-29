---
url: "https://github.com/synthetic-sciences/openscience"
displayName: "OpenScience"
category: "Research & Writing"
tags:
  - "research-automation"
  - "research-assistants"
  - "ai-agents"
  - "agent-skills"
  - "desktop-apps"
  - "bioinformatics"
summary: "AI workbench แบบ open-source สำหรับงานวิจัยทางวิทยาศาสตร์ ให้ agent สืบค้นวรรณกรรม เขียนและรันโค้ด ทำการทดลอง และสรุปผล โดยบันทึกทุกขั้นตอนให้ตรวจสอบย้อนหลังได้"
addedDate: "2026-12-29"
---

**OpenScience** คือ AI workbench แบบ open-source สำหรับงานวิจัยทางวิทยาศาสตร์ ประกอบด้วย research agent และสภาพแวดล้อมการทำงานที่ล้อมรอบ agent นั้น เมื่อได้รับเป้าหมายเป็นภาษาธรรมชาติ ระบบจะวางแผน สืบค้นวรรณกรรม เขียนและรันโค้ด ทำการทดลอง แล้วเรียบเรียงผลลัพธ์พร้อมบันทึกทุกขั้นตอนให้ตรวจสอบได้ โปรเจกต์มุ่งรองรับงานส่วนที่ใช้แรงและเวลา เช่น การรวบรวมและทำความสะอาดข้อมูล การทำซ้ำผลการทดลอง การทดสอบค่าพารามิเตอร์ และการร่างส่วน methods โดยให้แนวคิดและการตัดสินใจยังคงเป็นของนักวิจัย

## ผู้พัฒนา

โปรเจกต์นี้พัฒนาโดย **Synthetic Sciences** ซึ่งเป็นผู้จัดทำ FrontierML benchmark สำหรับงานวิจัย ML แบบอัตโนมัติด้วย ตัวโปรเจกต์เผยแพร่ภายใต้ **Apache License 2.0** และระบุว่าเป็นโปรเจกต์อิสระที่ไม่มีความเกี่ยวข้องกับผู้ให้บริการ model รายใด

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

การทำงานมี **Research agent** เป็นแกนกลาง ทำหน้าที่วางแผนและดำเนินงานทีละขั้นผ่าน tool ต่าง ๆ ได้แก่ shell, kernel ของ Python และ R, ระบบไฟล์, การค้นหา, connector และ remote compute งานที่มีขอบเขตชัดเจนสามารถส่งต่อให้ **worker** ทำแบบขนาน ซึ่งมีทั้งแบบ explore, general และ specialist เฉพาะสาขา โดย agent หลักเป็นผู้สังเคราะห์และสรุปผลขั้นสุดท้าย

repository แบ่งออกเป็นส่วนหลักดังนี้

- **CLI และ local server** จัดการ session, tool, provider และ skill
- **Browser workspace** พัฒนาด้วย SolidJS และฝังรวมเข้ากับ CLI ในขั้นตอน build
- **Desktop app** ใช้ Electron พร้อมระบบอัปเดตตัวเอง
- **TypeScript SDK** สร้างจาก OpenAPI contract ของ server
- **Plugin runtime** สำหรับขยายความสามารถ

การพัฒนาและรันจาก source ใช้ **Bun**

## ฟีเจอร์หลัก

**การตรวจสอบย้อนหลัง** เป็นหลักการสำคัญของโปรเจกต์ แต่ละรอบการทำงานแสดงสิ่งที่ agent คิด ค้นหา รัน และเขียน ก่อนแสดงคำตอบพร้อมไฟล์ที่สร้างขึ้น

**Skill และฐานข้อมูลทางวิทยาศาสตร์** มี skill ให้มาในตัวหลายร้อยรายการ ครอบคลุมชีววิทยา เคมี ฟิสิกส์ ML และ data engineering พร้อม connector ไปยังแหล่งข้อมูล เช่น ChEMBL, UniProt, PubMed และ arXiv ทั้งนี้ skill เป็นคำอธิบายขั้นตอนการทำงาน ไม่ได้หมายความว่า tool หรือบริการที่ skill อ้างถึงติดตั้งไว้แล้ว

**การประมวลผล** งานทั่วไปใช้ kernel ในเครื่อง ส่วนงานที่ต้องใช้ GPU หรือใช้เวลานานส่งไปยัง Modal, เครื่องปลายทางผ่าน SSH หรือ cluster แบบ Slurm และ PBS ได้ โดยต้องอนุมัติก่อนรัน

**NVIDIA BioNeMo** มี adapter สำหรับ NIM endpoint เช่น Boltz-2, DiffDock, Evo 2, OpenFold3, ProteinMPNN และ RFdiffusion ซึ่งต้องใช้ NVIDIA API key ของผู้ใช้เอง และยังมีสถานะเป็น experimental

**การควบคุมสิทธิ์** เลือกได้ว่าจะให้ระบบขออนุญาตทุกครั้ง เฉพาะการกระทำที่มีความเสี่ยง หรือให้สิทธิ์เต็ม การอ่านหรือเขียนไฟล์นอกโปรเจกต์ต้องได้รับสิทธิ์อย่างชัดเจน และคำสั่งที่ใช้เครือข่ายจะขออนุญาตหนึ่งครั้งต่อ host ปลายทาง

**การเลือก model** ใช้ API key หรือบัญชีของ provider ที่รองรับ, local model ผ่าน Ollama, LM Studio หรือ endpoint ที่เข้ากันได้ หรือใช้ **Ace** ซึ่งเป็นบริการแบบจ่ายตามการใช้งานของโปรเจกต์

**การต่อขยาย** รองรับ MCP server, custom agent, custom command, plugin และ TypeScript SDK

## การติดตั้งและการใช้งาน

desktop app มีให้ใช้บน macOS, Windows และ Linux ส่วน CLI และ browser workspace ติดตั้งผ่าน npm ดังนี้

```bash
npm install -g @synsci/openscience
openscience
```

หากต้องการทดลองโดยไม่ติดตั้ง ใช้คำสั่ง `npx synsci` จากนั้นเชื่อมต่อ model ผ่านเมนู **Customize → Models** หรือผ่าน terminal

```bash
openscience keys add
openscience local add
```

การตั้งค่าครั้งแรกกำหนดให้ลงชื่อเข้าใช้บัญชี OpenScience ยกเว้นการรันแบบ headless ด้วย `openscience run` ซึ่งเหมาะกับการเรียกใช้จาก script หรือ pipeline สำหรับงานที่ต้องตกลงวิธีการก่อน สามารถเริ่มด้วยคำสั่ง `/plan` ผู้พัฒนาระบุให้ตรวจสอบแหล่งอ้างอิง สมมติฐาน โค้ด และผลลัพธ์ ก่อนนำข้อสรุปทางวิทยาศาสตร์ไปใช้

## บริบทในระบบนิเวศ

OpenScience ได้รับแรงบันดาลใจจาก **OpenCode** และรวบรวม skill ส่วนใหญ่จากชุด skill แบบเปิดของผู้พัฒนารายอื่น เช่น K-Dense Inc., Orchestra Research และ Hugging Face รวมถึง skill ด้านเอกสาร (docx, pdf, pptx, xlsx) จาก [Skills ของ Anthropic](https://github.com/anthropics/skills)

ในกลุ่ม AI agent สำหรับงานวิจัย [ScienceClaw](https://github.com/beita6969/ScienceClaw) มีขอบเขตใกล้เคียงกันในด้าน skill และการเชื่อมต่อฐานข้อมูลวิทยาศาสตร์ แต่สร้างบน OpenClaw และเน้นการสร้าง skill ใหม่ขณะทำงานกับหน่วยความจำข้าม session ส่วน [AutoResearchClaw](https://github.com/aiming-lab/AutoResearchClaw) เน้น pipeline ที่แปลงหัวข้อวิจัยเป็นบทความวิชาการฉบับสมบูรณ์ ขณะที่ OpenScience เป็นพื้นที่ทำงานสำหรับงานวิจัยหลายประเภท ตั้งแต่การทบทวนวรรณกรรมและวิเคราะห์ข้อมูลไปจนถึงการทำซ้ำผลการทดลอง