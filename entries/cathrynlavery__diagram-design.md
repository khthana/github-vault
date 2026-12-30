---
url: "https://github.com/cathrynlavery/diagram-design"
displayName: "Diagram Design"
category: "Design & UI/UX"
tags:
  - "diagrams"
  - "agent-skills"
  - "claude-code"
  - "codex"
  - "visualization"
summary: "Agent skill สำหรับสั่งให้ coding agent วาด diagram แนว editorial เป็นไฟล์ HTML + SVG ไฟล์เดียว ปรับสีและฟอนต์ตามแบรนด์ได้ และนำไฟล์ draw.io, Mermaid, Excalidraw หรือ PlantUML มาวาดใหม่ได้"
addedDate: "2026-12-30"
---

**Diagram Design** คือ **agent skill** ที่ทำให้ coding agent เช่น Claude Code, Codex, GitHub Copilot และ Cursor วาด diagram จากคำสั่งภาษาธรรมชาติ ผลลัพธ์เป็นไฟล์ **HTML + SVG แบบ self-contained** ไฟล์เดียวที่เปิดในเบราว์เซอร์ได้ทันที จุดมุ่งหมายคือ diagram สำหรับเผยแพร่ที่มีรูปแบบ **editorial** สม่ำเสมอและเข้ากับสีและฟอนต์ของแบรนด์ แทนภาพกล่องมนทั่วไปที่โมเดลมักสร้างเมื่อไม่มีแนวทางการออกแบบกำกับ

## ผู้พัฒนา

ผู้พัฒนาคือ **Cathryn Lavery** ซึ่งมีบริษัทชื่อ **LittleMight** เป็นผู้เผยแพร่รายการใน plugin directory โปรเจกต์เริ่มจากความต้องการ diagram ที่เข้ากับบล็อกของผู้พัฒนาเอง โดยมองว่าโมเดลเข้าใจเนื้อหาอยู่แล้ว แต่ขาดรสนิยมด้านการออกแบบ จึงเขียนรสนิยมนั้นออกมาเป็นกฎให้ agent ปฏิบัติตาม โปรเจกต์ใช้สัญญาอนุญาตแบบ MIT

## หลักการทำงาน

เมื่อได้รับคำสั่ง agent จะเลือกประเภทของ diagram แจ้งแผน แล้วเขียนไฟล์ `.html` หนึ่งไฟล์ **กฎการออกแบบ** กำหนดให้ใช้สีเน้นเพียงสีเดียวกับจุดสำคัญหนึ่งหรือสองจุด ใช้เส้นบาง 1px ไม่ใช้เงา และวางทุกพิกัดบน **grid ขนาด 4px** โดยถือว่าการตัดองค์ประกอบที่ไม่จำเป็นออกมักให้ผลดีที่สุด

ประเภทที่รองรับมีมากกว่า 50 แบบ แต่ละแบบมีรูปแบบ minimal light, minimal dark และ full-editorial ครอบคลุมงานหลายกลุ่ม เช่น

- **ระบบและซอฟต์แวร์:** architecture, sequence, state machine, ER, UML class, deployment
- **กระบวนการและการวางแผน:** flowchart, swimlane, Gantt, kanban, user journey, story map
- **ข้อมูลและการเปรียบเทียบ:** bar, line, scatter, heatmap, Sankey, treemap, quadrant

ความสามารถหลักนอกเหนือจากการวาดมีดังนี้

- **Brand onboarding:** อ่านสีและฟอนต์จากเว็บไซต์ที่ระบุ จับคู่กับบทบาท เช่น `paper`, `ink` และ `accent` ตรวจ contrast ตาม WCAG AA แล้วเสนอให้ยืนยันก่อนบันทึกลง style guide หากมีหลายแบรนด์ สามารถเก็บเป็น **profile** แยกตามโปรเจกต์ได้
- **Import:** วาดไฟล์จาก draw.io, Mermaid, Excalidraw และ PlantUML ขึ้นใหม่ โดยเลือก format, ขนาด, ระดับรายละเอียด และกลุ่มผู้อ่านได้ ทุกครั้งจะมี **fidelity ledger** แจ้งว่ามีสิ่งใดถูกรวมหรือตัดออก สำหรับ PlantUML รองรับเฉพาะ sequence และ class diagram
- **Export:** ส่งออกเป็น SVG หรือ PNG โดย PNG ต้องติดตั้ง **Playwright** และ Chromium
- **การตรวจสอบใน CI:** มี GitHub Action สำหรับตรวจ diagram ที่เก็บใน repository และแจ้งตำแหน่งที่มีปัญหา เช่น ข้อความล้นกรอบ
- **Motion และ interactive document:** เลือกใช้ภาพเคลื่อนไหว หรือเอกสาร architecture ที่ไล่ดูการเชื่อมต่อระหว่าง service ได้ ส่วนค่าเริ่มต้นเป็นภาพนิ่งที่ไม่มี script

## ใช้เมื่อใด

Diagram Design เหมาะกับ diagram ที่จะนำไปเผยแพร่ เช่น ในบทความ สไลด์ หรือ social card และเหมาะกับการปรับ diagram เดิมให้มีรูปแบบเดียวกับแบรนด์

README ระบุข้อจำกัดไว้ว่าคุณภาพขึ้นอยู่กับโมเดลที่ใช้ และ prompt เดียวกันอาจได้การจัดวางต่างกันในแต่ละครั้ง ผลลัพธ์ไม่ใช่ source format ที่ออกแบบมาให้แก้ไขต่อ จึงไม่มีข้อความสำหรับเปรียบเทียบใน pull request และไม่มี canvas ให้ลากวาง สำหรับเอกสารใน Git ที่เปลี่ยนบ่อย ผู้พัฒนาแนะนำว่า **Mermaid** ยังเหมาะสมกว่า

ค่าเริ่มต้นของ diagram จะโหลดฟอนต์จาก Google Fonts หากไม่ต้องการให้ไฟล์เรียกเครือข่าย สามารถเลือกใช้ **system fonts** แทนได้

## การติดตั้ง

สำหรับ host ที่รองรับ Agent Skills ติดตั้งด้วยคำสั่งเดียว

```bash
npx skills add cathrynlavery/diagram-design
```

สำหรับ Claude Code การติดตั้งผ่าน plugin marketplace จะได้ slash command และช่องทางรับอัปเดตด้วย

```text
/plugin marketplace add cathrynlavery/diagram-design
/plugin install diagram-design@diagram-design
```

Claude desktop app ติดตั้งได้โดยเพิ่ม repository เป็น marketplace หรืออัปโหลดไฟล์ ZIP นอกจากนี้ README ยังมีขั้นตอนเฉพาะสำหรับ Codex, GitHub Copilot, Factory Droid, Qoder, Pi, Kiro และ OpenCode หากติดตั้งแล้วมีปัญหา คำสั่ง **doctor** จะตรวจสภาพแวดล้อมแบบ read-only และแจ้งสิ่งที่ควรทำต่อ

## บริบทในระบบนิเวศ

Diagram Design อยู่ระหว่างเครื่องมือแบบ **text-to-diagram** เช่น Mermaid และ PlantUML กับเครื่องมือวาดด้วยมือ เช่น draw.io และ Excalidraw โดยผู้ใช้บรรยายสิ่งที่ต้องการ แล้วให้ agent เป็นผู้จัดวาง

ทางเลือกที่ใกล้เคียงคือ [beautiful-mermaid](https://github.com/lukilabs/beautiful-mermaid) ซึ่งมุ่งแก้ข้อจำกัดด้านความสวยงามของ diagram เช่นกัน แต่เป็น library ภาษา TypeScript ที่ render **Mermaid syntax** เป็น SVG หรือ ASCII/Unicode ด้วย layout engine และ theme สำเร็จรูป จึงเหมาะกับการฝังในโปรแกรมหรือ terminal และยังคงต้นฉบับเป็นข้อความ ส่วน Diagram Design ให้ agent จัดวางแต่ละภาพตามกฎการออกแบบ และรองรับประเภทของ diagram ที่หลากหลายกว่า