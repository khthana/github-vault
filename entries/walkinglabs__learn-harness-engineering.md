---
url: "https://github.com/walkinglabs/learn-harness-engineering"
displayName: "Learn Harness Engineering"
category: "AI-Coding :: Learning & Resources"
tags:
  - "agent-harnesses"
  - "coding-agents"
  - "course"
  - "templates"
  - "agent-skills"
summary: "คอร์สแบบ project-based สำหรับเรียนรู้ harness engineering คือการสร้าง environment, state management, verification และกลไกควบคุมรอบ AI coding agent เพื่อให้ทำงานจริงได้อย่างน่าเชื่อถือ พร้อม template ที่นำไปใช้ได้ทันที"
addedDate: "2026-12-29"
---

**Learn Harness Engineering** คือคอร์สแบบ project-based ว่าด้วย **harness engineering** หรือการออกแบบสภาพแวดล้อมรอบ model เพื่อให้ AI coding agent ทำงานใน repository จริงได้อย่างน่าเชื่อถือและต่อเนื่องหลาย session คอร์สประกอบด้วยบทเรียนเชิงแนวคิด โปรเจกต์ลงมือทำ และ template ที่นำไปใช้กับ repository อื่นได้ แนวคิดหลักคือ harness ไม่ได้ทำให้ model ฉลาดขึ้น แต่ทำให้ผลลัพธ์ของ model เชื่อถือได้มากขึ้น

## ผู้จัดทำ

คอร์สนี้จัดทำโดย **walkinglabs** ซึ่งมีคอร์สอื่นด้วย ได้แก่ Hands-on Modern RL และ Modern LLM Notebook เนื้อหาสังเคราะห์จากบทความด้าน harness engineering ของ OpenAI และ Anthropic เป็นหลัก ร่วมกับแหล่งอ้างอิงจาก LangChain, Thoughtworks / Martin Fowler และ Cursor โครงการเผยแพร่ภายใต้ **MIT License** และแปลไว้หลายภาษา แต่ไม่มีภาษาไทย

## เนื้อหาและการจัดหมวด

คอร์สตั้งต้นจากปัญหาที่ model ที่เก่งยังทำงานวิศวกรรมจริงไม่สำเร็จ เช่น ข้ามขั้นตอน ทำให้ test พัง หรือสรุปว่างานเสร็จทั้งที่ยังใช้งานไม่ได้ README อ้างการทดลองของ Anthropic ที่ใช้ model และ prompt เดียวกันสร้างเครื่องมือทำเกม 2D โดยแบบที่มี harness เต็มรูปแบบได้ผลงานที่ใช้งานได้จริง ส่วนแบบที่ไม่มีได้ผลงานที่ใช้ไม่ได้ แต่แบบแรกใช้เวลาและค่าใช้จ่ายสูงกว่ามาก

### ระบบย่อยของ harness

- **Instructions** กำหนดว่า agent ต้องทำอะไร ตามลำดับใด และต้องอ่านอะไรก่อน โดยใช้ progressive disclosure แทนไฟล์คำสั่งขนาดใหญ่ไฟล์เดียว
- **State** บันทึกสิ่งที่ทำแล้ว กำลังทำ และต้องทำต่อไว้บน disk เพื่อให้ session ถัดไปทำงานต่อได้
- **Verification** ใช้ผลการทดสอบที่รันได้จริงเป็นหลักฐานว่างานเสร็จ
- **Scope** จำกัดให้ agent ทำทีละ feature พร้อม definition of done ที่ชัดเจน
- **Session Lifecycle** กำหนดขั้นตอนเริ่มต้นและปิดท้าย เพื่อให้ session ถัดไปเริ่มจากสถานะที่สะอาด

### เส้นทางการเรียน

บทเรียนแต่ละบทตอบคำถามหลักหนึ่งข้อ และจับคู่กับโปรเจกต์ใน 8 ช่วงที่ออกแบบให้เรียนตามลำดับ แต่ละช่วงใช้เวลาประมาณหนึ่งสัปดาห์หากเรียนแบบ part-time

1. **มองเห็นปัญหา:** ความหมายของ harness และการเปรียบเทียบการใช้ prompt อย่างเดียวกับการมีกฎกำกับ
2. **จัดโครงสร้าง repository:** การใช้ repository เป็น single source of truth และการจัด workspace ให้ agent อ่านได้
3. **เชื่อมต่อ session:** การรักษา context การเตรียมความพร้อมก่อนเริ่มงาน และการทำงานต่อเนื่องหลาย session
4. **Feedback และ scope:** การใช้ feature list กำหนดขอบเขตงาน และการใช้ runtime feedback แก้พฤติกรรมของ agent
5. **Verification:** การป้องกันไม่ให้ agent สรุปว่างานเสร็จเร็วเกินไป และการให้ agent ตรวจงานของตนเองด้วย end-to-end testing
6. **ประกอบเป็น harness ที่สมบูรณ์:** observability การส่งต่องานเมื่อจบ session และโปรเจกต์ capstone
7. **Loop engineering:** การออกแบบ loop อัตโนมัติแทนการสั่งทีละ prompt ได้แก่ goal loop, timer loop และ maker-checker loop
8. **Graph engineering:** การจัดระบบเป็น node, edge, shared state และ routing พร้อมงานแบบขนาน การย้อนกลับ และจุดอนุมัติโดยมนุษย์

โปรเจกต์ทั้งหมดใช้แอปเดียวกัน คือ personal knowledge base แบบ desktop ที่สร้างด้วย Electron, TypeScript และ React ซึ่งนำเข้าและทำ index เอกสาร แล้วตอบคำถามพร้อม citation ได้ แต่ละโปรเจกต์มีโค้ด starter และ solution โดย solution ของโปรเจกต์หนึ่งเป็นฐานของโปรเจกต์ถัดไป และเปรียบเทียบผลระหว่าง harness ที่อ่อนกับที่แข็งแรงด้วยความแตกต่างที่วัดได้

### ส่วนประกอบอื่น

- **Resource Library** รวม template และ checklist เช่น `AGENTS.md` (หรือ `CLAUDE.md` เมื่อใช้ Claude Code), `feature_list.json`, `init.sh` และ `claude-progress.md` ซึ่งนำไปใช้ได้โดยไม่ต้องเรียนครบทุกบท ไฟล์สุดท้ายใช้กับ coding agent อื่นได้แม้ชื่อจะมีคำว่า claude
- **Frontier Harness Design Breakdowns** วิเคราะห์การออกแบบ harness ของ Pi, Claude Code, Codex และ DeepSeek
- **harness-creator** เป็น agent skill สำหรับสร้างโครง harness ให้โปรเจกต์
- **audit-harness.sh** เป็น shell script สำหรับตรวจ repository ตามระบบย่อยทั้ง 5 ส่วน โดยไม่ต้องใช้ Node.js

เนื้อหาอ่านได้จากเว็บไซต์เอกสารของโครงการ หรือเปิดในเครื่องผ่าน VitePress ด้วย `npm install` และ `npm run docs:dev` ส่วน `npm run pdf:build` ใช้สร้างฉบับ PDF

## เหมาะกับใคร

คอร์สนี้เหมาะกับวิศวกรที่ใช้ coding agent อยู่แล้วและต้องการผลลัพธ์ที่เสถียรขึ้น นักวิจัยหรือผู้สร้างระบบที่ต้องการเข้าใจการออกแบบ harness อย่างเป็นระบบ และ tech lead ที่ต้องการเข้าใจผลของสภาพแวดล้อมต่อประสิทธิภาพของ agent

ผู้เรียนควรคุ้นเคยกับ terminal และ git อ่านและเขียนโค้ดได้อย่างน้อยหนึ่ง stack และมีพื้นฐานการ debug การทำโปรเจกต์ต้องใช้ Claude Code, Codex หรือ coding agent อื่นที่แก้ไขไฟล์ รันคำสั่ง และทำงานหลายขั้นตอนได้ หากไม่มีก็ยังอ่านบทเรียนได้ แต่ทำโปรเจกต์ตามที่ออกแบบไว้ไม่ได้

ผู้จัดทำระบุว่าคอร์สไม่เหมาะกับผู้ที่มองหาบทนำ AI แบบ zero-code ผู้ที่สนใจเฉพาะการเขียน prompt หรือผู้ที่ไม่พร้อมให้ agent ทำงานใน repository จริง

## บริบทในระบบนิเวศ

README ระบุว่าคอร์สได้รับแรงบันดาลใจจาก [Learn Claude Code](https://github.com/shareAI-lab/learn-claude-code) ทั้งสองโครงการสอน harness engineering แต่เน้นคนละด้าน Learn Claude Code สอนสร้าง agent harness ขึ้นเองจาก agent loop พื้นฐานด้วย Python ส่วน Learn Harness Engineering เน้นจัดสภาพแวดล้อมใน repository ให้ coding agent ที่มีอยู่แล้วทำงานได้น่าเชื่อถือขึ้น

ไฟล์คำสั่งหลักใน template ของคอร์สใช้ชื่อ `AGENTS.md` ตรงกับมาตรฐานของโครงการ [AGENTS.md](https://github.com/agentsmd/agents.md) ซึ่งกำหนดไฟล์สำหรับอธิบายโปรเจกต์ให้ AI coding agent เข้าใจ โครงการดังกล่าวกำหนดแนวทางของตัวไฟล์ ส่วนคอร์สนี้ใช้ไฟล์เป็นองค์ประกอบหนึ่งของ harness ร่วมกับ state, verification และ session lifecycle