---
url: "https://github.com/edenspiekermann/Skills/tree/main/skills/audit-design-system"
displayName: "Skill audit-design-system"
category: "Design & UI/UX"
tags:
  - "figma"
  - "design-systems"
  - "agent-skills"
summary: "skill สำหรับ ตรวจสอบ Figma design"
addedDate: "2026-05-25"
---

Skill นี้ชื่อ **`audit-design-system`** มาจาก repo ของบริษัท Edenspiekermann (design agency) ครับ เป็น skill สำหรับ **ตรวจสอบ Figma design ว่าใช้ Design System ถูกต้องหรือไม่**

---

### ทำอะไร?

พูดง่าย ๆ คือ: **"ส่ง Figma URL มา แล้ว Claude จะวิเคราะห์ว่าออกแบบ drift จาก Design System ไปแค่ไหน"**
โดยเฉพาะจะหาสิ่งเหล่านี้:
**สิ่งที่ flag ว่าผิด (What to Flag)**
- UI primitive เช่น button, card, avatar ที่ไม่ได้ใช้ Component จาก library แต่สร้าง frame เองแบบ ad-hoc
- Node ที่ซ้ำกันหลายอัน แต่ไม่ได้ collapse เป็น reusable component
- ค่า hard-coded (เช่น hex color, spacing) แทนที่จะใช้ **Design Token / Variable**
- Navigation หรือ pattern สำคัญที่ build จาก custom frame แทน system component
- Component ที่มีการ override ค่าผิดจาก variant ที่กำหนดไว้

---

### Workflow ของมัน

1. รับ Figma URL หรือ `fileKey + nodeId`
2. เรียก Figma MCP tools เช่น `get_design_context`, `get_screenshot`, `get_variable_defs`
3. วิเคราะห์ว่า node ไหน "ไม่ได้ใช้ system" จริง ๆ (ไม่ใช่แค่ดูด้วยตาว่าสวยไหม)
4. ถ้าเจอ custom primitive ที่ควรใช้ component จาก library — จะ `search_design_system` เพื่อแนะนำ replacement
5. ออก report เป็น **Markdown** (สำหรับ human) หรือ **JSON** (สำหรับ machine/Codex)

---

### Output ที่ได้

มี 2 แบบ:
<table header-row="true">
<tr>
<td>แบบ</td>
<td>ใช้เมื่อ</td>
</tr>
<tr>
<td>Markdown report</td>
<td>ใช้ใน Claude Code CLI, chat ทั่วไป</td>
</tr>
<tr>
<td>JSON</td>
<td>ใช้ใน Codex Desktop หรือ automated pipeline</td>
</tr>
</table>
Priority ของ finding แบ่งเป็น 4 ระดับ: 🔴 Critical → 🟠 High → 🟡 Medium → ⚪ Low

---

### สรุป

Skill นี้เหมาะสำหรับทีม design หรือ developer ที่ทำงานกับ **Figma + Design System** และต้องการให้ AI ช่วย **audit อัตโนมัติ** ว่า design ที่ส่งมาใช้ component/token ถูกต้องตาม system หรือมีการ drift ไปไหนบ้าง — แทนที่จะต้องนั่ง review เอง