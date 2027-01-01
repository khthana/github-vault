---
url: "https://github.com/fabro-sh/fabro"
displayName: "Fabro"
category: "AI-Coding :: Workflows & Orchestration"
tags:
  - "coding-agents"
  - "workflows"
summary: "Graph based AI agent workflow"
addedDate: "2026-04-15"
---

**Fabro** เป็นเครื่องมือ open source (MIT) เขียนด้วย Rust สำหรับควบคุมการทำงานของ AI coding agents ผ่าน workflow ที่กำหนดเป็นกราฟ ให้ agent ทำงานตามขั้นตอน แล้วคนเข้าไปตัดสินใจเฉพาะจุดที่สำคัญ โครงการเรียกตัวเองว่า "dark software factory"

### ความสามารถหลัก
- **Workflow เป็นกราฟ:** เขียนด้วย Graphviz DOT รองรับการแตกแขนง วนซ้ำ ทำงานขนาน และเก็บใน version control ได้
- **Human-in-the-loop:** มีจุดให้คนอนุมัติก่อนทำขั้นต่อไป และปรับทิศทาง agent ระหว่างทำงานได้
- **เลือกโมเดลรายขั้นตอน:** ใช้ stylesheet แบบ CSS ส่งงานง่ายไปโมเดลราคาถูก และงานยากไปโมเดลที่เก่งกว่า
- **Cloud sandboxes:** รัน agent ใน VM ของ Daytona ที่แยกออกจากเครื่องของเรา
- **Git checkpointing:** ทุกขั้นตอน commit ลง Git branch จึงย้อนกลับหรือทำต่อได้
- **API และ Web UI:** มี REST API และหน้าเว็บสำหรับสั่งรันและติดตามผล

### การติดตั้ง
ติดตั้งผ่าน Homebrew หรือสคริปต์จาก fabro.sh แล้วรัน `fabro server start` เพื่อตั้งค่าต่อในเบราว์เซอร์