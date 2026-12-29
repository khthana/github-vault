---
url: "https://github.com/opendatalab/DocLayout-YOLO"
displayName: "DocLayout-YOLO"
category: "Vision & OCR"
tags:
  - "document-understanding"
  - "object-detection"
summary: "(Document Layout Analysis)"
addedDate: "2026-04-17"
---

เป็นโปรเจกต์ AI สำหรับ
👉 **“วิเคราะห์โครงสร้างเอกสาร (Document Layout Analysis)”**
เช่น:
- แยกว่าอะไรคือ **หัวข้อ**
- อะไรคือ **ย่อหน้า**
- ตารางอยู่ตรงไหน
- รูปภาพอยู่ตรงไหน
---
## 🧠 มันทำงานยังไง?
โปรเจกต์นี้ใช้โมเดลสาย **YOLO (object detection)** มาปรับให้ใช้กับ “เอกสาร” แทนรูปภาพทั่วไป
> โมเดลจะมองเอกสารเหมือนภาพ แล้วตรวจจับ element ต่าง ๆ เช่น text block, table, figure
---
## 🔍 จุดเด่นของ DocLayout-YOLO
- ⚡ **เร็ว (real-time)** → ตรวจจับ layout ได้ทันที
- 📄 รองรับเอกสารหลายแบบ (PDF, สแกน ฯลฯ)
- 🧠 ใช้ dataset ใหญ่ชื่อ **DocSynth300K** (เอกสารสังเคราะห์ 300K+)
- 🎯 มีระบบ **Global-to-Local** → ตรวจได้ทั้งส่วนใหญ่และรายละเอียดเล็ก ๆ
---
## 🧩 ใช้ทำอะไรได้บ้าง
โปรเจกต์นี้มักใช้ในงานพวก:
### 1. 📄 PDF / Document AI
- แปลง PDF → structured data
- ดึงข้อมูลจากเอกสารอัตโนมัติ
### 2. 🤖 OCR + AI pipeline
- ใช้คู่กับ OCR เพื่อเข้าใจ layout ก่อนอ่านตัวอักษร
### 3. 📊 Data extraction
- ดึงตาราง / ฟอร์ม / invoice
### 4. 🧠 AI ที่เข้าใจเอกสาร
- เช่น chatbot ที่อ่านเอกสารได้
