---
url: "https://github.com/showlab/Paper2Video"
displayName: "Paper2Video"
category: "Research & Writing"
tags:
  - "video"
  - "research-papers"
summary: "สร้าง “วิดีโออธิบาย paper”"
addedDate: "2026-04-17"
---

👉 **“แปลงงานวิจัย (paper) → เป็นวิดีโอพรีเซนต์อัตโนมัติ”**
> เหมือนคุณเอา paper ไปใส่ แล้วได้ “คลิปอธิบายงานวิจัย” ออกมาเลย
---
## 🧠 มันคืออะไร?
โปรเจกต์ชื่อ **Paper2Video** คือระบบ AI ที่ทำ 2 อย่างหลัก:
### 1. 🎬 สร้างวิดีโอจาก paper
- รับ input:
	- paper (LaTeX)
	- รูปคน (optional)
	- เสียงตัวอย่าง
- แล้วสร้าง:
	- slides
	- subtitle
	- voice narration
	- cursor highlight
	- และ “คนพูด (talking head)”
👉 กลายเป็นวิดีโอ presentation ครบ ๆ
---
### 2. 📊 Benchmark + Evaluation
- มี dataset paper + video จริง \~100+ ตัว
- มี metric วัดว่า “วิดีโออธิบาย paper ดีแค่ไหน”
---
## ⚙️ ระบบทำงานยังไง (สำคัญมาก)
แกนหลักชื่อ **PaperTalker** → เป็น multi-agent system
pipeline คร่าว ๆ:
1. 📄 สร้าง **slides** จาก paper
2. 💬 สร้าง **subtitle + script**
3. 🖱️ ใส่ **cursor/จุด highlight**
4. 🔊 สร้าง **เสียงพูด (TTS)**
5. 🧑‍🏫 สร้าง **คนพูด (avatar/talking head)**
→ รวมทุกอย่างเป็นวิดีโอเดียว
---
## 🔥 จุดเด่นของโปรเจกต์นี้
### 1. End-to-end จริง
- ไม่ใช่แค่ text-to-video
- แต่ทำครบตั้งแต่ “paper → video presentation”
### 2. ลดเวลามาก
- ปกติทำ video conference ใช้ “หลายชั่วโมง”
- อันนี้ทำอัตโนมัติ
### 3. เข้าใจ content งานวิจัย
- ไม่ใช่แค่สวย
- แต่เน้น “สื่อสารเนื้อหาได้ถูกต้อง”
### 4. Multi-modal ของจริง
- รวม text + image + audio + video ใน pipeline เดียว
---
## 🧩 ใช้ทำอะไรได้
- ทำ video สำหรับ:
	- conference (NeurIPS, ICML ฯลฯ)
	- YouTube สรุป paper
	- research presentation
- ทำ content วิชาการอัตโนมัติ
- ใช้กับ AI agent / automation
---
## 🎯 สรุปแบบเข้าใจง่าย
- ❌ ไม่ใช่ text-to-video ธรรมดา
- ❌ ไม่ใช่ slideshow tool
- ✅ เป็น **AI ที่ “อ่าน paper แล้วทำวิดีโอพรีเซนต์ให้เลย”**
> เหมือนมี “นักวิจัย + designer + presenter” ทำงานแทนคุณครบชุด
---
## 🧠 เทียบกับตัวอื่น
- PaperBanana → สร้าง “รูปใน paper”
- DocLayout-YOLO → เข้าใจ “โครงสร้างเอกสาร”
- **Paper2Video → สร้าง “วิดีโออธิบาย paper”**
