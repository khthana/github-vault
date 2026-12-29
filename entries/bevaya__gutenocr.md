---
url: "https://github.com/bevaya/GutenOCR"
displayName: "GutenOCR"
category: "Vision & OCR"
tags:
  - "ocr"
  - "document-understanding"
summary: "GutenOCR → อ่าน + เข้าใจ + ชี้ตำแหน่ง + โต้ตอบได้"
addedDate: "2026-04-17"
---

เป็นโปรเจกต์ AI ที่
👉 **“อ่านเอกสาร (PDF/ภาพ) แบบเข้าใจตำแหน่ง + โต้ตอบได้” (OCR ยุคใหม่)**
> ไม่ใช่แค่แปลงภาพเป็นข้อความ แต่ “รู้ว่าข้อความอยู่ตรงไหน และถามตอบได้”
---
## 🧠 มันคืออะไร?
**GutenOCR** คือ
👉 ระบบ **OCR + Vision-Language Model (VLM)**
ที่ถูกออกแบบให้:
- อ่านเอกสาร
- เข้าใจ layout
- และเชื่อม “ข้อความ ↔ ตำแหน่งในภาพ”
📌 แนวคิดสำคัญเรียกว่า
👉 **Grounded OCR** (อ่านข้อความ + รู้ตำแหน่งจริงบนภาพ)
---
## ⚙️ มันทำอะไรได้บ้าง
ต่างจาก OCR ทั่วไปเยอะมาก:
### 1. 📄 อ่านทั้งหน้า (Full-page OCR)
- แปลง PDF / รูป → ข้อความ
- รองรับ layout ซับซ้อน (multi-column, scientific paper)
---
### 2. 📍 รู้ตำแหน่งข้อความ (Grounding)
- ได้ทั้ง:
	- text
	- bounding box (ตำแหน่ง)
👉 ทำให้รู้ว่า “ข้อความนี้อยู่ตรงไหนในภาพ”
---
### 3. 🔍 ค้นหาแบบถามได้
เช่น:
- “คำว่า invoice อยู่ตรงไหน?”
- “หาชื่อบริษัทในเอกสารนี้”
👉 AI จะหาและชี้ตำแหน่งให้
---
### 4. 🎯 อ่านเฉพาะส่วน (region-based)
- เลือกเฉพาะพื้นที่
- แล้วให้ AI อ่านแค่ส่วนนั้น
👉 ใช้กับ form / table / invoice ได้ดีมาก
---
### 5. 💬 ใช้ prompt สั่งได้
เหมือน ChatGPT แต่กับเอกสาร เช่น:
- “อ่านเฉพาะ table นี้”
- “ดึงข้อมูลยอดรวม”
👉 เป็น OCR แบบ “คุยได้”
---
## 🔥 จุดเด่น (สำคัญมาก)
### 1. รวมทุกอย่างในโมเดลเดียว
- OCR + detection + reasoning<br>👉 ไม่ต้องใช้หลาย tool ต่อกัน
---
### 2. แม่นกว่า OCR แบบเก่า
- คะแนน OCR เพิ่มจาก **0.40 → 0.82**<br>👉 ดีขึ้นเกิน 2 เท่าใน benchmark
---
### 3. เหมาะกับเอกสารจริง (production)
- invoice
- insurance claim
- research paper
👉 ไม่ใช่แค่ demo แต่ใช้ในงานจริงได้
---
### 4. ตรวจสอบได้ (verifiable)
- รู้ว่า text มาจากตำแหน่งไหน<br>👉 ลด hallucination ของ OCR
---
## 🧩 ใช้ทำอะไรได้
- 📄 Document AI (invoice / form extraction)
- 🏥 medical / insurance document processing
- 📚 research paper parsing
- 🤖 RAG system (เอาเอกสารเข้า AI)
- 🔍 search ใน PDF แบบฉลาด
---
## 🎯 สรุปแบบเข้าใจง่าย
- ❌ ไม่ใช่ OCR ธรรมดา
- ❌ ไม่ใช่แค่ text extraction
- ✅ เป็น **“AI ที่อ่านเอกสาร + เข้าใจตำแหน่ง + ตอบคำถามได้”**
> เหมือน “ChatGPT + OCR + Computer Vision รวมกันในตัวเดียว”
---
## 🧠 เทียบให้เห็นภาพ
- Tesseract → แค่แปลงภาพเป็น text
- DocLayout-YOLO → เข้าใจ layout
- **GutenOCR → อ่าน + เข้าใจ + ชี้ตำแหน่ง + โต้ตอบได้**
