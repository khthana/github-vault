---
url: "https://github.com/pbakaus/impeccable"
displayName: "Impeccable"
category: "Design & UI/UX"
tags:
  - "ui-design"
  - "agent-skills"
  - "coding-agents"
  - "slash-commands"
  - "hooks"
  - "static-analysis"
summary: "Agent skill ด้านการออกแบบ UI สำหรับ coding agent ใช้ปรับแก้หน้าเว็บด้วยคำสั่งเฉพาะทาง รีวิวด้วย critique และ audit และตรวจจับ AI slop ด้วย detector แบบ deterministic ที่รันใน agent, CI หรือ browser ได้"
addedDate: "2026-12-30"
---

**Impeccable** คือ **agent skill** ด้านการออกแบบ UI สำหรับ AI coding agent เช่น Claude Code, Codex CLI, GitHub Copilot และ Gemini CLI ใช้สั่งปรับแก้งานออกแบบด้วยคำสั่งเฉพาะทาง สร้างหน้าใหม่ รีวิวคุณภาพ และตรวจจับ **AI slop** หรือลักษณะซ้ำ ๆ ที่ agent มักสร้างเมื่อไม่มีแนวทางกำกับ เช่น gradient ม่วงไปน้ำเงิน การใช้ฟอนต์ Inter กับทุกอย่าง และ card ซ้อน card โดยมี **detector** ที่ทำงานได้เองโดยไม่ต้องใช้ LLM

## ผู้พัฒนา

โปรเจกต์สร้างโดย **Paul Bakaus** (บัญชี GitHub `pbakaus`) เผยแพร่ภายใต้ **Apache 2.0** และมีจุดเริ่มต้นจาก skill **frontend-design** ของ Anthropic

## หลักการทำงาน

การทำงานเริ่มจาก **ไฟล์ context** ของโปรเจกต์ คำสั่ง `/impeccable init` จะอ่านโค้ด ถามเฉพาะสิ่งที่อนุมานเองไม่ได้ เช่น กลุ่มผู้ใช้ หน้าที่ของผลิตภัณฑ์ และข้อจำกัด แล้วเขียนเป็น **`PRODUCT.md`** ซึ่งคำสั่งอื่นจะอ่านทุกครั้ง ส่วน `/impeccable document` บันทึกระบบภาพที่มีอยู่ลงใน **`DESIGN.md`** เพื่อให้การแก้ไขครั้งต่อไปสอดคล้องกับแบรนด์

จากนั้นสั่งงานด้วยชื่อคำสั่งตามด้วยเป้าหมาย เช่น `/impeccable polish settings` หรือบรรยายสิ่งที่ต้องการเป็นข้อความปกติ แต่ละคำสั่งโหลด playbook ที่เขียนขึ้นสำหรับงานนั้นโดยเฉพาะ คำสั่งแบ่งเป็นกลุ่มดังนี้

- **ปรับทิศทาง** ได้แก่ `bolder`, `quieter`, `distill`, `colorize`, `typeset`, `layout`, `animate`, `delight` และ `overdrive`
- **รีวิว** ได้แก่ `critique` ซึ่งให้คะแนนตาม usability heuristics และจัดลำดับสิ่งที่ควรแก้ กับ `audit` ซึ่งตรวจ accessibility, performance, theming และ responsive โดยจัดระดับปัญหาตั้งแต่ P0 ถึง P3
- **เก็บงาน** ได้แก่ `polish`, `harden`, `clarify`, `adapt`, `optimize` และ `onboard`
- **ลองแบบบนหน้าจริง** ได้แก่ `live` และ `generate`
- **วางแผนและตั้งค่า** ได้แก่ `shape`, `init`, `document` และ `extract`

**Live mode** เปิด dev server ที่รันอยู่พร้อม overlay สำหรับเลือก element แล้วสลับดู variant ในหน้าเดิม เมื่อยอมรับแบบใด ระบบจะเขียนกลับลง source รองรับ Vite, Next, SvelteKit, Astro, Nuxt และ HTML ธรรมดา โหมดนี้ใช้กับ checkout ในเครื่องเท่านั้น และการ apply ข้อความที่แก้จะรัน script `impeccable:manual-edit-validate` ใน `package.json` หากมี เอกสารจึงแนะนำให้ตรวจ script นี้ก่อนใช้กับ repository ที่ไม่คุ้นเคย

**Detector** ใช้กฎแบบ deterministic ตรวจทั้งลักษณะของ AI slop และปัญหาคุณภาพ เช่น padding ที่แคบเกินไปและการข้ามระดับ heading โดยไม่ต้องใช้ API key เรียกใช้ได้สามทาง

- **Design hook** ใน agent ตรวจไฟล์ UI ทุกไฟล์ที่ agent แก้ แล้วส่งผลกลับก่อนจบงาน รองรับเฉพาะบางเครื่องมือ ได้แก่ Claude Code, Grok Build, Codex, GitHub Copilot, Hermes Agent, Pi และ DeepSeek Harness
- **CLI** ผ่าน `npx impeccable detect` สำหรับ terminal และ CI ส่งผลเป็น JSON, GitHub Actions annotations, SARIF หรือ GitLab Code Quality
- **Chrome extension** แสดงผลตรวจเป็น overlay บนหน้าเว็บใดก็ได้

ไฟล์ source อย่าง JSX และ TSX ตรวจได้เฉพาะกฎที่ดูจาก pattern ส่วนกฎที่ต้อง render ก่อน เช่น contrast ต่ำและตัวอักษรเล็กเกินไป ต้องสั่งตรวจผ่าน URL

## ใช้เมื่อใด

Impeccable เหมาะที่สุดกับ **interface ที่มีอยู่แล้ว** โดยชี้ไปที่หน้าหรือ component แล้วปรับทีละรอบ เป้าหมายที่แคบให้ผลดีกว่าการสั่งทั้งหน้า การสร้างหน้าใหม่ทำได้เช่นกัน แต่เอกสารระบุว่าเป็นโหมดที่ยากกว่า สำหรับ landing page ใหม่ หาก agent สร้างภาพได้ จะเลือกได้ว่าจะสร้างภาพต้นแบบก่อนแล้วทำตาม หรือเขียนเป็นโค้ดโดยตรง

งาน **native app** ใช้ได้โดยกำหนด platform ใน `PRODUCT.md` เป็น `ios`, `android` หรือ `adaptive` คำสั่งออกแบบจะอ้างอิง Human Interface Guidelines ของ Apple หรือ Material 3 แทนแนวทางของเว็บ และ `audit` อ่าน source ของ SwiftUI, Compose, React Native หรือ Flutter ได้ ส่วน detector, live mode และ hook ใช้ได้กับเว็บเท่านั้น

## การติดตั้ง

คำสั่งติดตั้งหลักรันจาก root ของโปรเจกต์

```bash
npx impeccable install
```

ตัวติดตั้งจะตรวจหา coding tool ในเครื่อง ให้เลือกติดตั้งเฉพาะโปรเจกต์หรือแบบ global และเสนอให้เปิด design hook หลังติดตั้งต้อง reload เครื่องมือแล้วรัน `/impeccable init` หนึ่งครั้งต่อโปรเจกต์ โดยบน Codex ใช้ `$impeccable` แทน slash command และต้องอนุมัติ hook ใน `/hooks` ก่อน การอัปเดตใช้ `npx impeccable update`

ทางเลือกอื่นคือ plugin marketplace ของ Claude Code, extension ใน VS Code สำหรับ GitHub Copilot, Git submodule สำหรับตรึงรุ่นให้ทั้งทีม และการคัดลอกไฟล์เอง สามวิธีหลังไม่ติดตั้ง hook ให้ **Node** จำเป็นเฉพาะเมื่อใช้ `npx` เพราะตัว skill ใช้ engine binary ที่มาพร้อมกันหรือดาวน์โหลดครั้งเดียว

เอกสารระบุว่า hook ใน Claude Code ทำงาน **นอกการอนุมัติคำสั่งของ model** จึงควรตรวจ hook ที่ติดตั้งก่อนรันแบบไม่มีผู้ดูแล ส่วน **telemetry** แบบไม่ระบุตัวตนจะถามความยินยอมเมื่อเริ่มงานออกแบบใหม่ครั้งแรก ไม่ส่งชื่อโปรเจกต์ ไฟล์ หรือโค้ด และปิดได้ด้วย `npx impeccable telemetry off`

## บริบทในระบบนิเวศ

Skill ด้านการออกแบบสำหรับ coding agent มีแนวทางต่างกัน [Hallmark](https://github.com/Nutlope/hallmark) มุ่งแก้ AI slop เช่นเดียวกัน แต่ใช้คำสั่งเพียงไม่กี่คำ เลือกโครงหน้าจากชุดที่ตั้งชื่อไว้ และให้ AI ตรวจ slop test เองก่อนส่งงาน ขณะที่ Impeccable แยกคำสั่งตามงานย่อยและมี detector ที่ทำงานโดยไม่ใช้ LLM

[Oil UI](https://github.com/oil-oil/oil-ui) เน้นการเปรียบเทียบทิศทางการออกแบบสามแบบเคียงข้างกันและการตรวจจาก screenshot ของ browser จริง ส่วน [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) สร้าง design system จากฐานข้อมูล CSV ของสไตล์ สี และคู่ font ผ่าน search engine ที่เขียนด้วย Python