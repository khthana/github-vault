---
url: "https://github.com/arinspunk/claude-talk-to-figma-mcp"
displayName: "AI Agents Talk to Figma MCP"
category: "Design & UI/UX"
tags:
  - "figma"
  - "mcp-servers"
summary: "สะพานเชื่อม AI ↔ Figma"
addedDate: "2026-04-17"
---

เป็นโปรเจกต์ที่
👉 **ทำให้ AI (เช่น Claude, Copilot) “คุยกับ Figma ได้โดยตรง”**
> พูดง่าย ๆ: คุณพิมพ์สั่ง AI → แล้วมันไปสร้าง/แก้ดีไซน์ใน Figma ให้เลย
---
## 🧠 มันคืออะไร?
โปรเจกต์นี้คือ
👉 **MCP (Model Context Protocol) plugin**
ที่ทำหน้าที่เป็น “ตัวกลาง” ระหว่าง:
- 🤖 AI (Claude, Cursor, Copilot)
- 🎨 Figma
ทำให้ AI:
- อ่าน design
- แก้ UI
- สร้าง layout ใหม่
ได้แบบ real-time
---
## ⚙️ มันทำงานยังไง
โครงสร้างหลัก:
```plain text
AI (Claude)
   ↕
MCP Server
   ↕
WebSocket
   ↕
Figma Plugin
```
👉 flow คือ:
- คุณสั่ง AI
- AI ส่งคำสั่งผ่าน MCP
- Figma ทำตามทันที
---
## 🔥 ทำอะไรได้บ้าง (โคตร powerful)
### 1. 🎨 สร้าง UI จากคำสั่ง
เช่น:
- “สร้าง login screen แบบ modern”
- “ทำ dashboard มี sidebar + cards”
👉 AI จะวาดใน Figma ให้เลย
---
### 2. ✏️ แก้ดีไซน์อัตโนมัติ
- เปลี่ยนสี
- ปรับ layout
- เพิ่ม shadow / auto-layout
---
### 3. 📄 อ่านและวิเคราะห์ design
- ดู component
- ตรวจ typography
- export asset
---
### 4. 🧩 ใช้ component system
- ดึง component จาก design system
- reuse ได้
---
## 🧠 Insight สำคัญ (ตัวนี้คืออนาคต workflow)
จากข่าวและเทรนด์ MCP:
👉 AI เริ่ม “ไม่ใช่แค่ตอบคำถาม”
แต่เป็น **ตัวควบคุมแอปจริง ๆ (Figma, Slack ฯลฯ)**
---
## 🧩 ใช้ในงานจริงยังไง
- UX/UI design เร็วขึ้นมาก
- Dev + Designer ทำงานร่วมกันผ่าน AI
- ทำ prototype ภายในไม่กี่นาที
---
## ⚠️ ข้อควรรู้
- ต้อง setup:
	- Claude Desktop / Cursor
	- Figma plugin
	- MCP server
- ยังเป็น tool ระดับ dev (ไม่ plug-and-play 100%)
- บางเคส layout อาจเพี้ยน ต้อง iterate
