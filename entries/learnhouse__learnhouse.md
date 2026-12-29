---
url: "https://github.com/learnhouse/learnhouse"
displayName: "learnhouse"
category: "Education"
tags:
  - "lms"
  - "self-hosted"
summary: "LMS ที่น่าสนใจ"
addedDate: "2026-04-15"
---

**learnhouse/learnhouse** เป็นแพลตฟอร์มการเรียนรู้แบบโอเพนซอร์ส (Open Source Learning Platform) ยุคใหม่ที่ถูกออกแบบมาเพื่อเป็นทางเลือกให้กับ LMS (Learning Management System) แบบเดิมๆ โดยเน้นความสวยงาม ใช้งานง่าย และรองรับเทคโนโลยีสมัยใหม่ครับ
สรุปความสามารถหลักของ LearnHouse มีดังนี้:
### **1. การสร้างคอร์สเรียน (Course Creation)**
- **Block-based Editor:** มีตัวแก้ไขเนื้อหาที่ใช้งานง่ายเหมือน Notion (Notion-like) สามารถลากวางวิดีโอ, ข้อความ, แบบทดสอบ (Quiz), และ Code Blocks ได้ในที่เดียว
- **Interactive Playgrounds:** จุดเด่นที่เหมาะกับสายคอมพิวเตอร์คือ มีสภาพแวดล้อมที่สามารถเขียนและรันโค้ดจริงในหน้าบทเรียนได้เลย
### **2. ฟีเจอร์ AI ในตัว**
- **AI Study Assistant:** มีผู้ช่วยอัจฉริยะคอยตอบคำถามนักเรียน
- **Content Generation:** ช่วยผู้สอนสร้างเนื้อหาบทเรียนหรือข้อสอบได้อัตโนมัติ
- **Automated Grading:** สามารถตรวจงานเขียนโปรแกรมหรือแบบทดสอบได้โดยใช้ AI ช่วย
### **3. ระบบจัดการและชุมชน (Management & Community)**
- **Assignments & Tracking:** ระบบสั่งงานและติดตามความคืบหน้าของนักศึกษา
- **Boards & Podcasts:** รองรับการสร้างพื้นที่ทำงานร่วมกัน (Collaborative Boards) และการจัดเก็บไฟล์เสียงแบบ Podcast สำหรับการเรียนรู้
### **4. สำหรับนักพัฒนา (Developer-First)**
- **Self-hosting:** คุณสามารถนำไปรันบน Server ของตัวเองได้ (มี Docker Compose ให้ใช้) เพื่อความเป็นส่วนตัวของข้อมูล
- **Tech Stack:** พัฒนาด้วย **Next.js (Frontend)** และ **FastAPI/Python (Backend)**
- **API & CLI:** มี Command Line Interface สำหรับจัดการระบบ และ API ที่ช่วยให้นักพัฒนาเชื่อมต่อระบบอื่นๆ เข้ามาได้ง่าย
---
### **ข้อสังเกต**
- **ทางเลือกแทนระบบเดิม:** เป็นทางเลือกแบบ Modern Web แทน Google Classroom หรือ Moodle
- **การออกแบบซอฟต์แวร์:** ใช้ FastAPI (Python) เป็น Backend จึงเป็นตัวอย่างสถาปัตยกรรม (Architecture) ของระบบ Open Source ขนาดใหญ่ที่ใช้งานจริง
- **การใช้งาน GPU:** ตัวเว็บไม่ได้ใช้ GPU แต่จะใช้ในส่วนของ **AI Features** ถ้าเลือกต่อกับ Local LLM อย่าง Ollama