---
url: "https://github.com/facebookresearch/sam3"
displayName: "SAM 3: Segment Anything"
category: "Vision & OCR"
tags:
  - "segmentation"
  - "open-models"
summary: "SAM 3 → เข้าใจภาพ + แยกทุก object ตามที่คุณบอก"
addedDate: "2026-04-17"
---

เป็นโปรเจกต์จาก Meta ที่
👉 **AI สำหรับ “แยกวัตถุในภาพ/วิดีโอ (segmentation)” แบบโคตรฉลาด**
> แค่พิมพ์คำ เช่น “แมว” → มันจะไฮไลต์แมวทุกตัวในภาพ/วิดีโอให้เลย
---
## 🧠 มันคืออะไร?
โปรเจกต์นี้คือโมเดลชื่อ **SAM 3 (Segment Anything Model 3)**
👉 เป็น **vision foundation model** ที่:
- แยกวัตถุ (segmentation)
- ตรวจจับ (detection)
- และติดตามวัตถุในวิดีโอ (tracking)
ได้จาก “prompt” เช่น:
- 📝 ข้อความ (text)
- 📍 จุดคลิก
- 📦 bounding box
---
## 🔥 ความโหดของ SAM 3 (ต่างจากรุ่นก่อนมาก)
### 1. 🧠 เข้าใจ “concept” ไม่ใช่แค่ object
- พิมพ์: **“people wearing red shirt”**<br>→ มันหา “ทุกคนที่ใส่เสื้อแดง” ได้หมด
👉 ไม่ใช่แค่ detect object แต่เข้าใจ “ความหมาย”
---
### 2. 🖼️ + 🎬 ใช้ได้ทั้งภาพและวิดีโอ
- ภาพ → แยกวัตถุ
- วิดีโอ → แยก + “ติดตามต่อเนื่อง”
👉 เช่น track คนคนเดียวทั้งคลิป
---
### 3. 🌍 Open-vocabulary (สำคัญมาก)
- ไม่ต้องจำกัด class แบบ YOLO
- พิมพ์อะไรก็ได้ เช่น:
	- “a broken chair”
	- “a player in white”
👉 AI เข้าใจ concept ใหม่ ๆ ได้
---
### 4. 🧠 แม่นระดับใกล้มนุษย์
- ทำได้ประมาณ **75–80% ของมนุษย์**
- dataset ใหญ่มาก (ล้าน ๆ concept)
---
## ⚙️ มันทำงานยังไง (ภาพรวมง่าย ๆ)
โมเดลมี 2 ส่วนหลัก:
- 🔍 **Detector** → หาวัตถุจาก prompt
- 🎯 **Tracker** → ติดตามในวิดีโอ
และมี:
- shared vision encoder
- architecture ใหม่ (presence token)
👉 ทำให้แยก object ที่คล้ายกันได้แม่นขึ้น
---
## 🧩 ใช้ทำอะไรได้บ้าง
โคตรกว้าง เช่น:
- 🎬 Video editing (ลบ object / mask)
- 🤖 Robotics / self-driving
- 🏥 Medical imaging
- 🧠 Dataset labeling (auto annotation)
- 📱 AI app ที่ “เข้าใจภาพ”
---
## 🎯 สรุปแบบเข้าใจง่าย
- ❌ ไม่ใช่แค่ object detection
- ❌ ไม่ใช่ segmentation ธรรมดา
- ✅ เป็น **AI ที่ “เข้าใจภาพระดับ concept แล้วแยกทุกสิ่งที่คุณสั่งได้”**
> เหมือนมี “AI ที่มองภาพแล้วเข้าใจความหมาย แล้วไฮไลต์ให้ทันที”
---
## 🧠 เทียบกับของอื่นให้เห็นภาพ
- YOLO → detect object (จำกัด class)
- Stable Diffusion → สร้างภาพ
- **SAM 3 → เข้าใจภาพ + แยกทุก object ตามที่คุณบอก**
---
