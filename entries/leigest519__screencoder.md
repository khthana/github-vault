---
url: "https://github.com/leigest519/ScreenCoder"
displayName: "ScreenCoder"
category: "Design & UI/UX"
tags:
  - "ui-design"
  - "prototyping"
  - "multimodal"
summary: "UI-Agent AI Agent ที่สามารถทำงานบน GUI ได้เหมือนมนุษย์"
addedDate: "2026-04-15"
---

**leigest519/ScreenCoder** เป็นโปรเจกต์งานวิจัยที่เน้นการพัฒนา **"Multi-modal LLM"** ให้มีความสามารถในการ **"เข้าใจและควบคุมหน้าจอคอมพิวเตอร์ผ่านโค้ด"** (Screen Understanding & Code Generation for UI Automation) ครับ
สรุปหัวใจสำคัญของโปรเจกต์นี้มีดังนี้:
### **1. มันคืออะไร?**
- เป็นโมเดล AI ที่ไม่ได้แค่มองเห็นภาพหน้าจอ (Screen) แต่สามารถ **"อ่าน"** โครงสร้างของหน้าจอแล้วเปลี่ยนเป็น **โค้ด (Python/Layout Code)** เพื่อสั่งการทำงานได้
- เป้าหมายคือการสร้าง AI Agent ที่สามารถทำงานบน GUI (Graphical User Interface) ได้เหมือนมนุษย์ เช่น "ช่วยเปิดเบราว์เซอร์ ไปที่เว็บธนาคาร แล้วดาวน์โหลด Statement ของเดือนที่แล้วมาให้หน่อย"
### **2. ความสามารถหลัก**
- **Screen-to-Code:** แปลงภาพหน้าจอที่ซับซ้อนให้กลายเป็นโครงสร้างข้อมูลหรือโค้ด เพื่อให้ AI เข้าใจว่าปุ่มไหนอยู่ตรงไหน และแต่ละส่วนคืออะไร
- **Visual Grounding:** ความสามารถในการระบุตำแหน่ง (Coordinates) ของวัตถุบนหน้าจอได้อย่างแม่นยำ ซึ่งสำคัญมากสำหรับการทำ Automation
- **Reasoning & Acting:** AI สามารถคิดวางแผนเป็นลำดับขั้นตอน (Chain of Thought) แล้วเขียนโค้ดเพื่อ Execute การกระทำนั้นๆ บนหน้าจอจริง
---
### **ข้อสังเกต**
- **Hardware (GPU):** เป็นงานวิจัยด้าน Multi-modal (Vision + Language) ที่ใช้ทรัพยากรสูงพอสมควร VRAM 12GB รัน **Inference** ได้ค่อนข้างดีหากใช้โมเดลขนาดเล็กหรือกลาง แต่การ Fine-tune อาจจะตึงมือ
- **RPA (Robotic Process Automation):** เข้าใจหน้าจอที่เปลี่ยนแปลงตลอดเวลาได้ดีกว่าการใช้ Library แบบเก่าอย่าง PyAutoGUI เพียงอย่างเดียว
- **โครงสร้างซอฟต์แวร์:** แยก Class สำหรับจัดการภาพ (Image Processor) และตัวจัดการคำสั่ง (Action Executor) เป็นการประยุกต์ใช้ OOP ในระบบ AI ที่ซับซ้อน