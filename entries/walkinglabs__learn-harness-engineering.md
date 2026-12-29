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

**Learn Harness Engineering** คือคอร์สแบบ project-based ว่าด้วย **harness engineering** หรือการออกแบบสภาพแวดล้อมการทำงานรอบ model เพื่อให้ AI coding agent ทำงานใน repository จริงได้อย่างน่าเชื่อถือ เนื้อหาครอบคลุมการจัดการ instruction, state, verification และขอบเขตงาน โดยมีทั้งบทเรียนเชิงแนวคิด โปรเจกต์ลงมือทำ และ template สำหรับนำไปใช้ใน repository อื่น แนวคิดหลักของคอร์สคือ harness ไม่ได้ทำให้ model ฉลาดขึ้น แต่ทำให้ผลลัพธ์ของ model เชื่อถือได้มากขึ้น

## ผู้จัดทำ

คอร์สนี้จัดทำโดย **walkinglabs** ซึ่งมีคอร์สอื่นด้วย ได้แก่ Hands-on Modern RL และ Modern LLM Notebook เนื้อหาสังเคราะห์จากบทความด้าน harness engineering ของ OpenAI และ Anthropic เป็นหลัก ร่วมกับแหล่งอ้างอิงจาก LangChain, Thoughtworks / Martin Fowler และ Cursor โครงการเผยแพร่ภายใต้ **MIT License** และมีเนื้อหาหลายภาษา แต่ไม่มีภาษาไทยในรายการภาษาที่รองรับ

## เนื้อหาและการจัดหมวด

คอร์สอธิบาย harness ผ่านระบบย่อย 5 ส่วน

- **Instructions** กำหนดว่า agent ต้องทำอะไร ตามลำดับใด และต้องอ่านอะไรก่อน โดยใช้ progressive disclosure แทนไฟล์คำสั่งขนาดใหญ่เพียงไฟล์เดียว
- **State** บันทึกสิ่งที่ทำแล้ว กำลังทำ และต้องทำต่อไว้บน disk เพื่อให้ session ถัดไปทำงานต่อได้
- **Verification** ใช้ผลการทดสอบที่รันได้จริงเป็นหลักฐานว่างานเสร็จ
- **Scope** จำกัดให้ agent ทำทีละ feature พร้อม definition of done ที่ชัดเจน
- **Session Lifecycle** กำหนดขั้นตอนเริ่มต้นและปิดท้ายแต่ละ session ให้เริ่มงานใหม่ได้จากสถานะที่สะอาด

เส้นทางการเรียนแบ่งเป็น 8 ช่วงที่ต่อยอดกันและออกแบบให้เรียนตามลำดับ แต่ละช่วงจับคู่บทเรียนกับโปรเจกต์ และใช้เวลาประมาณหนึ่งสัปดาห์หากเรียนแบบ part-time

**Lectures** มี 14 บท แต่ละบทตอบคำถามหลักหนึ่งข้อ เริ่มจากสาเหตุที่ model ที่เก่งยังล้มเหลวกับงานจริง การใช้ repository เป็น single source of truth การรักษาความต่อเนื่องข้าม session การใช้ feature list กำหนดขอบเขตงาน การป้องกันไม่ให้ agent สรุปว่างานเสร็จเร็วเกินไป ไปจนถึง end-to-end testing และ observability สองบทท้ายขยายไปสู่ **loop engineering** ซึ่งออกแบบ loop อัตโนมัติแทนการสั่งงานทีละ prompt และ **graph engineering** ซึ่งจัดระบบเป็น node, edge, shared state และ routing

**Projects** มี 8 โปรเจกต์ที่พัฒนาแอปเดียวกันต่อเนื่อง คือ personal knowledge base แบบ desktop ที่สร้างด้วย Electron, TypeScript และ React แอปนี้นำเข้าและทำ index เอกสาร แล้วตอบคำถามพร้อม citation ได้ ผู้เรียนเริ่มจากการเปรียบเทียบการใช้ prompt อย่างเดียวกับการมีกฎกำกับ แล้วค่อยเพิ่มกลไกจนได้ harness ที่สมบูรณ์ ก่อนต่อยอดเป็น automated loop และ graph ทุกโปรเจกต์ให้ agent ทำงานจริงและเปรียบเทียบผลระหว่าง harness ที่อ่อนกับที่แข็งแรง โดยให้ความสำคัญกับความแตกต่างที่วัดได้ แต่ละโปรเจกต์มีโค้ด starter และ solution โดย solution ของโปรเจกต์หนึ่งเป็นฐานของ starter ในโปรเจกต์ถัดไป

**Resource Library** รวม template และ checklist เช่น `AGENTS.md`, `feature_list.json`, `init.sh` และ `claude-progress.md` ซึ่งนำไปวางใน repository ที่มีอยู่ได้โดยไม่ต้องเรียนครบทุกบท แม้ชื่อไฟล์สุดท้ายจะมีคำว่า claude แต่ใช้กับ coding agent อื่นได้

**Frontier Harness Design Breakdowns** วิเคราะห์การออกแบบ harness ของ Pi, Claude Code, Codex และ DeepSeek ผ่าน 5 ด้าน คือ instructions, tools, environment, state และ feedback ซึ่งไม่ตรงกับระบบย่อย 5 ส่วนข้างต้นทั้งหมด

นอกจากบทเรียนแล้ว repository ยังมีเครื่องมือประกอบ 2 รายการ ได้แก่ **harness-creator** ซึ่งเป็น agent skill สำหรับสร้างโครง harness ให้โปรเจกต์ และ **audit-harness.sh** ซึ่งเป็น shell script สำหรับตรวจ repository ตามระบบย่อยทั้ง 5 ส่วนโดยไม่ต้องใช้ Node.js

เนื้อหาอ่านได้จากเว็บไซต์เอกสารของโครงการ หรือเปิดในเครื่องผ่าน VitePress ด้วย `npm install` และ `npm run docs:dev` ส่วนคำสั่ง `npm run pdf:build` ใช้สร้างฉบับ PDF

## เหมาะกับใคร

คอร์สนี้เหมาะกับวิศวกรที่ใช้ coding agent อยู่แล้วและต้องการผลลัพธ์ที่เสถียรขึ้น นักวิจัยหรือผู้สร้างระบบที่ต้องการเข้าใจการออกแบบ harness อย่างเป็นระบบ และ tech lead ที่ต้องการเข้าใจผลของสภาพแวดล้อมต่อประสิทธิภาพของ agent

ผู้เรียนควรคุ้นเคยกับ terminal และ git อ่านและเขียนโค้ดได้อย่างน้อยหนึ่ง stack และมีพื้นฐานการ debug การทำโปรเจกต์ต้องใช้ Claude Code, Codex หรือ coding agent อื่นที่แก้ไขไฟล์ รันคำสั่ง และทำงานหลายขั้นตอนได้ หากไม่มีเครื่องมือเหล่านี้ก็ยังอ่านบทเรียนได้ แต่ทำโปรเจกต์ตามที่ออกแบบไว้ไม่ได้

ผู้จัดทำระบุว่าคอร์สไม่เหมาะกับผู้ที่มองหาบทนำ AI แบบ zero-code ผู้ที่สนใจเฉพาะการเขียน prompt หรือผู้ที่ไม่พร้อมให้ agent ทำงานใน repository จริง

## บริบทในระบบนิเวศ

README ระบุว่าคอร์สได้รับแรงบันดาลใจจาก [Learn Claude Code](https://github.com/shareAI-lab/learn-claude-code) ทั้งสองโครงการสอน harness engineering แต่เน้นคนละด้าน Learn Claude Code สอนสร้าง agent harness ขึ้นเองจาก agent loop พื้นฐานด้วย Python ส่วน Learn Harness Engineering เน้นจัดสภาพแวดล้อมใน repository ให้ coding agent ที่มีอยู่แล้วทำงานได้น่าเชื่อถือขึ้น

ไฟล์คำสั่งหลักใน template ของคอร์สคือ `AGENTS.md` ซึ่งตรงกับมาตรฐานที่โครงการ [AGENTS.md](https://github.com/agentsmd/agents.md) กำหนดไว้สำหรับอธิบายโปรเจกต์ให้ AI coding agent เข้าใจ โครงการดังกล่าวกำหนดแนวทางของตัวไฟล์ ส่วนคอร์สนี้ใช้ไฟล์เป็นองค์ประกอบหนึ่งของ harness ร่วมกับ state, verification และ session lifecycle