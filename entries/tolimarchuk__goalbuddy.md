---
url: "https://github.com/tolimarchuk/goalbuddy"
displayName: "GoalBuddy"
category: "AI-Coding :: Workflows & Orchestration"
tags:
  - "task-management"
  - "coding-agents"
  - "codex"
  - "workflows"
  - "claude-code"
summary: "ช่วยให้ Codex และ Claude Code ทำงานยาว ๆ ได้ไม่หลุดเป้า ด้วยกระดานงาน หลักฐานผลงาน และขั้นตอนตรวจสอบที่เก็บไว้ใน repo"
addedDate: "2026-05-19"
---

เจอเครื่องมือช่วยจัดการงานยาว ๆ ให้ Codex และ AI coding agents
ปัญหาใหญ่ของ AI ตอนนี้ไม่ใช่ เขียนโค้ดไม่ได้
แต่คือ
- งานเริ่ม drift
- scope บวม
- context หาย
- verify ไม่ครบ
- บอกเสร็จ ทั้งที่ยังไม่จบจริง
GoalBuddy เลยเข้ามาแก้จุดนี้โดยเฉพาะ
มันเปลี่ยนงานใหญ่ ๆ ให้กลายเป็น workflow ที่ควบคุมได้
vague goal → Scout → Judge → Worker → verify
พร้อมสร้าง
- goal.md
- state.yaml
- task board
- receipts
- verification loop
เหมือนมี PM + QA + task manager สำหรับ AI agents ในตัวเดียว
จุดที่น่าสนใจคือมันไม่ได้พยายามทำ AI ให้ฉลาดขึ้น
แต่มันทำ ระบบควบคุมงานของ AI ให้ดีขึ้นแทน
นี่อาจเป็น direction ใหม่ของ AI coding workflow ในอนาคตก็ได้
