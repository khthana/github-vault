---
url: "https://github.com/dwzhu-pku/PaperBanana"
displayName: "PaperBanana"
category: "Research & Writing"
tags:
  - "scientific-figures"
  - "research-papers"
summary: "สร้าง “รูปใน paper วิจัย”"
addedDate: "2026-04-17"
---

เป็นโปรเจกต์ AI ที่
👉 **“สร้างรูป/diagram สำหรับงานวิจัยอัตโนมัติ”**
เช่น:
- แผนภาพ method (model architecture)
- flowchart งานวิจัย
- กราฟ/plot
จาก “ข้อความ” ที่เราเขียน
---
## 🧠 มันคืออะไร?
**PaperBanana** คือ
👉 **AI framework แบบ multi-agent สำหรับสร้างภาพใน paper วิชาการ**
> เอาข้อความ เช่น Methods section → แปลงเป็นรูปสวย ๆ พร้อมส่งตีพิมพ์
---
## ⚙️ มันทำงานยังไง (จุดสำคัญมาก)
ไม่ได้ใช้ prompt ยิงทีเดียวเหมือน text-to-image ธรรมดา
แต่ใช้ “ทีม AI หลายตัว” ทำงานร่วมกัน เช่น:
- 🔎 Retriever → หา reference รูปตัวอย่าง
- 🧠 Planner → วางโครงว่า diagram ควรหน้าตาแบบไหน
- 🎨 Stylist → ปรับให้สวยตามมาตรฐาน paper
- 🖼️ Visualizer → สร้างรูปจริง
- 🧪 Critic → ตรวจแล้วแก้ไขอัตโนมัติ
→ เป็น loop: **คิด → สร้าง → ตรวจ → แก้**
---
## 🔥 จุดเด่นของโปรเจกต์นี้
### 1. แก้ pain point นักวิจัย
- ปกติทำรูปใน paper ใช้เวลา “หลายชั่วโมง”
- ตัวนี้ลดเหลือ “ไม่กี่วินาที”
### 2. ได้รูป “ระดับ publish”
- ออกแบบมาให้ตรงสไตล์ NeurIPS / Nature
- เน้น readability + aesthetics
### 3. ไม่ใช่แค่ diagram
ยังทำได้:
- 📊 statistical plots
- 🧬 scientific diagrams (biology, chemistry ฯลฯ)
### 4. มี benchmark ของตัวเอง
- Dataset ชื่อ **PaperBananaBench**
- ใช้ทดสอบคุณภาพ diagram
---
## 🧩 ใช้ทำอะไรได้บ้าง
- เขียน paper → generate diagram อัตโนมัติ
- ทำ presentation / slide
- สร้างรูปประกอบงานวิจัย
- ลดเวลาทำ figure แบบ Figma / Illustrator
---
## 🎯 สรุปแบบเข้าใจง่าย
- ❌ ไม่ใช่ LLM
- ❌ ไม่ใช่ text-to-image ธรรมดา
- ✅ เป็น **AI สำหรับ “วาดรูปงานวิจัยให้คุณอัตโนมัติ”**
> เหมือนมี “designer + researcher assistant” ในตัวเดียว
---
## 🧠 เปรียบเทียบให้เห็นภาพ
<table header-row="true">
<tr>
<td>เครื่องมือ</td>
<td>ทำอะไร</td>
</tr>
<tr>
<td>Stable Diffusion</td>
<td>สร้างรูปทั่วไป</td>
</tr>
<tr>
<td>ChatGPT</td>
<td>สร้างข้อความ</td>
</tr>
<tr>
<td>**PaperBanana**</td>
<td>สร้าง “รูปใน paper วิจัย”</td>
</tr>
</table>
