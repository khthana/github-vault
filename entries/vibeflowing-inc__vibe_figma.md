---
url: "https://github.com/vibeflowing-inc/vibe_figma"
displayName: "VibeFigma"
category: "Design & UI/UX"
tags:
  - "figma"
  - "ui-design"
summary: "แปลง design → code โดยตรง"
addedDate: "2026-04-17"
---

เป็นเครื่องมือสำหรับ
👉 **แปลงดีไซน์จาก Figma → เป็นโค้ด React (พร้อม Tailwind CSS)**
> พูดง่าย ๆ: “เอา UI จาก Figma แล้วได้โค้ด frontend ออกมาเลย”
---
## 🧠 มันคืออะไร?
**VibeFigma** คือ CLI tool ที่:
- รับ **Figma URL (frame / component)**
- ดึงข้อมูลผ่าน Figma API
- แล้ว generate:
	- ⚛️ React component (.tsx)
	- 🎨 Tailwind CSS styles
	- 🖼️ assets (รูป / icon)
---
## ⚙️ มันทำงานยังไง
Flow หลัก:
1. เอา URL จาก Figma (เลือก frame ที่ต้องการ)
2. ใส่ Figma access token
3. รันคำสั่ง CLI เช่น:
	```plain text
npx vibefigma "<figma-url>"
	```
4. ได้โค้ด React + assets ออกมา
👉 โค้ดที่ได้ “ใช้ได้จริง” แต่ต้องปรับอีกนิดก่อน production
---
## 🔥 จุดเด่น
### 1. ลดงานเขียน UI ซ้ำ ๆ
- ไม่ต้องนั่งเขียน HTML/CSS จากศูนย์
- แปลง design → code ได้ทันที
### 2. ได้โค้ดเป็นระบบ (ไม่ใช่แค่ screenshot)
- เป็น component React จริง
- มี structure + class ครบ
### 3. ใช้ Tailwind ได้เลย
- ได้ styling ที่พร้อมใช้
- เหมาะกับสาย modern frontend
### 4. ใช้เป็น “จุดเริ่มต้นของ AI dev workflow”
- Figma → Code → ให้ AI (เช่น agent) มาต่อยอด
---
## 🧩 ใช้ทำอะไรได้บ้าง
- ทำ frontend จาก design เร็วขึ้น
- สร้าง component library จาก Figma
- เอาไปต่อกับ AI coding tools (เช่น Cursor, Copilot)
- ใช้ใน workflow แบบ “vibe coding”
---
## ⚠️ ข้อควรรู้
- ❗ ต้องมี **Figma access token**
- ❗ โค้ดที่ generate ยังต้อง cleanup (responsive, logic ฯลฯ)
- ❗ ไม่ได้ใช้ AI แบบเต็ม ๆ (บางส่วนเป็น deterministic conversion)
---
## 🎯 สรุปแบบเข้าใจง่าย
- ❌ ไม่ใช่ AI สร้าง UI จาก prompt
- ❌ ไม่ใช่ design tool
- ✅ เป็น **“ตัวแปลง Figma → React code”**
> เหมือน “นักพัฒนา frontend ที่เขียนโค้ด UI ให้คุณอัตโนมัติจากดีไซน์”
---
## 🧠 เทียบกับตัวอื่น
- Figma → design อย่างเดียว
- ChatGPT → เขียนโค้ดจาก text
- **VibeFigma → แปลง design → code โดยตรง**
