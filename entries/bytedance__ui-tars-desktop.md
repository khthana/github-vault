---
url: "https://github.com/bytedance/UI-TARS-desktop"
displayName: "UI-TARS-desktop"
category: "AI-Agent :: Apps & Assistants"
tags:
  - "gui-agents"
  - "multimodal"
  - "desktop-apps"
summary: "ByteDance, Multimodal AI Agent Stack agent ที่สามารถควบคุมและโต้ตอบกับ GUI"
addedDate: "2026-05-02"
---

**UI-TARS-desktop** เป็น open-source repository ที่พัฒนาโดย **ByteDance** บริษัทเทคโนโลยีสัญชาติจีนที่เป็นเจ้าของ TikTok โดยโปรเจกต์นี้ถูกนิยามในเชิงเทคนิคว่าเป็น **Multimodal AI Agent Stack** ที่มีเป้าหมายในการสร้าง agent ที่สามารถควบคุมและโต้ตอบกับ graphical user interface (GUI) ของคอมพิวเตอร์ผ่านภาษาธรรมชาติ ณ ปัจจุบัน repository นี้ครอบคลุมสองโปรเจกต์หลักภายใต้ชื่อรวมว่า **TARS\*** ได้แก่ **Agent TARS** และ **UI-TARS Desktop** โดยมียอด star บน GitHub เกิน 29,000 และ fork กว่า 2,900 ซึ่งสะท้อนถึงความสนใจสูงจากชุมชนนักพัฒนา
---
### บริบทและงานวิจัยที่เกี่ยวข้อง
โปรเจกต์นี้มีรากฐานมาจากงานวิจัยที่ตีพิมพ์บน arXiv ในชื่อ **"UI-TARS: Pioneering Automated GUI Interaction with Native Agents"** (arXiv:2501.12326) ซึ่งนำเสนอแนวทางการสร้าง agent ที่สามารถรับรู้และโต้ตอบกับ GUI ได้อย่าง native โดยไม่อิงกับ accessibility API หรือ DOM tree แบบดั้งเดิม แต่ใช้การรับรู้ภาพเป็นหลัก งานวิจัยชิ้นนี้ส่งผลให้เกิดการพัฒนา model ชุด **UI-TARS** และต่อมา **Seed-1.5-VL** / **Seed-1.6** ที่เผยแพร่ผ่าน Hugging Face และ ModelScope โดย model เหล่านี้ถูก fine-tune มาเฉพาะทางสำหรับงาน GUI grounding และ GUI automation
---
### สองโปรเจกต์หลักภายใน Stack
### Agent TARS
**Agent TARS** เป็น general-purpose multimodal AI agent ที่ออกแบบมาเพื่อรันผ่าน command line interface (CLI) และ Web UI สิ่งที่ทำให้ Agent TARS แตกต่างจาก AI chatbot ทั่วไปคือความสามารถในการ **ควบคุม browser**, **รัน shell command** และ **เชื่อมต่อกับ real-world tools** ผ่านโปรโตคอล **MCP (Model Context Protocol)** ซึ่งเป็นมาตรฐานเปิดที่กำลังได้รับความนิยมในวงการ AI agent
กลยุทธ์ในการควบคุม browser ของ Agent TARS มีสามแบบ ได้แก่ **GUI Agent mode** ที่ใช้ visual grounding ในการระบุตำแหน่ง UI element จากภาพ screenshot, **DOM mode** ที่ parse โครงสร้าง HTML โดยตรง และ **Hybrid mode** ที่ผสมทั้งสองแนวทางตามความเหมาะสมของแต่ละสถานการณ์ ระบบใช้สถาปัตยกรรม **Event Stream** เป็นกลไกขับเคลื่อนภายใน ซึ่งทำหน้าที่เป็นโปรโตคอลกลางสำหรับ Context Engineering และการสร้าง Agent UI ให้แอปพลิเคชันอื่นสามารถ embed ได้
ตัวอย่างการใช้งานที่นำเสนอใน repository ได้แก่ การสั่งให้ agent จองโรงแรมบน booking.com พร้อมกำหนดงบประมาณ การค้นหาและจองตั๋วเครื่องบินบน Priceline รวมถึงการสร้าง chart จากข้อมูลสภาพอากาศโดยใช้ MCP server เสริม
### UI-TARS Desktop
**UI-TARS Desktop** เป็น desktop application ที่ทำหน้าที่เป็น **native GUI agent** สำหรับคอมพิวเตอร์ของผู้ใช้โดยตรง ขับเคลื่อนด้วย model ชุด UI-TARS และ Seed-1.5-VL/1.6 โดยเฉพาะ จุดเด่นคือการประมวลผลเกิดขึ้นได้ทั้งแบบ **local** (รัน model บนเครื่องตนเอง) และแบบ **remote operator** (เชื่อมต่อผ่านเครือข่าย) ซึ่งเวอร์ชัน v0.2.0 ได้เพิ่มฟีเจอร์ **Remote Computer Operator** และ **Remote Browser Operator** ที่ให้ผู้ใช้สามารถควบคุมคอมพิวเตอร์หรือ browser เครื่องอื่นจากระยะไกลโดยไม่ต้องตั้งค่าเพิ่มเติม
---
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
### โครงสร้าง Monorepo
repository ใช้รูปแบบ **monorepo** บริหารจัดการด้วย **pnpm** และ **Turborepo** โครงสร้างไดเรกทอรีหลักประกอบด้วย `apps/ui-tars` สำหรับ desktop application, `packages/` สำหรับ shared library ต่าง ๆ, `multimodal/` สำหรับ module ที่เกี่ยวกับ vision และ multimodal processing, และ `infra/` สำหรับ infrastructure ที่ใช้ร่วมกัน
### Technology Stack
ภาษาหลักที่ใช้คือ **TypeScript** ซึ่งครอบคลุมถึง 89.1% ของ codebase ทั้งหมด desktop application สร้างบน **Electron** เพื่อให้ทำงานข้ามแพลตฟอร์ม (Windows, macOS) ได้อย่าง native ส่วน code quality จัดการด้วย ESLint, Prettier, commitlint และ Husky สำหรับ pre-commit hooks
### Model Integration
ฝั่ง model Agent TARS รองรับ provider หลายราย เช่น **Volcengine** (Doubao), **Anthropic** (Claude) รวมถึง provider อื่น ๆ ที่ compatible กับ OpenAI API format ขณะที่ UI-TARS Desktop ใช้ **UI-TARS-1.5-7B** หรือ **Seed series** เป็นหลัก โดย model เหล่านี้ถูกออกแบบมาเฉพาะสำหรับงาน GUI understanding และ spatial reasoning บนหน้าจอ
### MCP (Model Context Protocol)
หัวใจสำคัญของ architecture คือการนำ **MCP** มาใช้เป็น kernel ของระบบ ทำให้ agent สามารถเรียกใช้ tool ภายนอกได้อย่างยืดหยุ่น เช่น การเชื่อมต่อกับ file system, web search, หรือ third-party service ต่าง ๆ ผ่าน MCP Server ที่ผู้ใช้สามารถ mount เพิ่มเติมได้ตามต้องการ
### UI-TARS SDK
นอกจากสองโปรเจกต์หลักแล้ว repository ยังมี **UI-TARS SDK** ซึ่งเป็น cross-platform toolkit สำหรับนักพัฒนาที่ต้องการสร้าง GUI automation agent ของตนเอง SDK นี้ถูกออกแบบให้ embed ได้ในแอปพลิเคชันอื่น
---
### ฟีเจอร์หลัก
ความสามารถหลักของ stack นี้ครอบคลุมการ **ควบคุมเมาส์และคีย์บอร์ด** อย่างแม่นยำผ่านคำสั่งภาษาธรรมชาติ, **การจับ screenshot และวิเคราะห์ภาพหน้าจอ** ในแบบ real-time, **รองรับหลายแพลตฟอร์ม** ทั้ง Windows, macOS และ browser, **การประมวลผลแบบ local** ที่ไม่ต้องส่งข้อมูลออกสู่ภายนอก (ในโหมด UI-TARS Desktop), และ **real-time feedback** ที่แสดงสถานะการทำงานของ agent ให้ผู้ใช้เห็นได้ตลอดเวลา
Agent TARS CLI เวอร์ชัน v0.3.0 ยังเพิ่ม **streaming support** สำหรับ tool หลายตัวพร้อมกัน, **timing statistics** สำหรับ tool call แต่ละรายการ, **Event Stream Viewer** สำหรับ debug data flow และการรองรับ **AIO agent Sandbox** ซึ่งเป็น isolated execution environment สำหรับ tool ทั้งหมด
---
### การติดตั้งและการเริ่มต้นใช้งาน
### Agent TARS CLI
การติดตั้ง Agent TARS ทำได้ผ่าน npm โดยต้องการ **Node.js เวอร์ชัน 22 ขึ้นไป** สามารถรันได้ทันทีผ่าน `npx @agent-tars/cli@latest` โดยไม่ต้องติดตั้ง หรือติดตั้งแบบ global ด้วย `npm install @agent-tars/cli@latest -g` จากนั้นระบุ model provider และ API key ที่ต้องการใช้ผ่าน argument ของ CLI
### UI-TARS Desktop
สำหรับ desktop application ผู้ใช้สามารถดาวน์โหลด prebuilt binary จาก Releases บน GitHub โดยรองรับทั้ง Windows และ macOS การเชื่อมต่อกับ model ทำได้ทั้งผ่าน **local model** ที่ดาวน์โหลดมารันบนเครื่อง หรือผ่าน **remote operator** ที่เชื่อมต่อกับ inference endpoint ภายนอก
---
### บริบทใน Ecosystem
โปรเจกต์ UI-TARS-desktop อยู่ในกลุ่ม **computer use / GUI agent** ที่กำลังได้รับความสนใจสูงในวงการ AI agent โดยมีคู่แข่งและโปรเจกต์ร่วม ecosystem เช่น **Anthropic Computer Use**, **OpenAI Operator** และ open-source alternatives อย่าง **browser-use**
สิ่งที่ทำให้ TARS\* โดดเด่นในกลุ่มนี้คือ **model ที่ถูก fine-tune มาเฉพาะสำหรับ GUI interaction** (ไม่ใช่ general LLM ทั่วไป), การมีทั้ง **research paper รองรับ** และ **production-ready application**, และการใช้ **MCP เป็น standard ของระบบ** ซึ่งสร้าง interoperability กับ tool ecosystem ที่กำลังเติบโตอย่างรวดเร็ว
โปรเจกต์นี้มีความสัมพันธ์กับ **Midscene** ซึ่งเป็น variant ที่เน้น browser automation โดยเฉพาะ และมีแนวโน้มที่จะขยาย ecosystem ต่อไปผ่านทั้ง SDK, CLI tool และ cloud deployment บนแพลตฟอร์มอย่าง ModelScope ที่เป็นตลาด model ของจีน โดยทั้งหมดอยู่ภายใต้ **Apache License 2.0** ซึ่งอนุญาตให้นำไปใช้ในเชิงพาณิชย์ได้โดยมีข้อกำหนดน้อยที่สุด
