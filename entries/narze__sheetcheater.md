---
url: "https://github.com/narze/sheetcheater"
displayName: "SheetCheater"
category: "Education"
tags:
  - "cheatsheets"
  - "interactive-html"
summary: "แปลง Markdown ที่มีโครงสร้างเฉพาะให้กลายเป็น cheatsheet รูปแบบ HTML ที่พิมพ์ได้ในขนาดกระดาษ A4"
addedDate: "2026-05-09"
---

**SheetCheater** คือเครื่องมือสำหรับแปลง Markdown ที่มีโครงสร้างเฉพาะให้กลายเป็น cheatsheet รูปแบบ HTML ที่พิมพ์ได้ในขนาดกระดาษ A4 โดยอัตโนมัติ แนวคิดหลักของโปรเจกต์คือการให้ผู้ใช้เขียนเนื้อหาในรูปแบบ Markdown ที่คุ้นเคย แล้วระบบจะแปลงข้อมูลนั้นออกมาเป็น layout แบบ 3 คอลัมน์ที่จัดวางองค์ประกอบด้วย card และ tag pill สีพาสเทลโดยอัตโนมัติ ผลลัพธ์สุดท้ายคือ cheatsheet ที่พร้อมสั่งพิมพ์หรือ export เป็น PDF ผ่าน browser print dialog ได้ทันที โปรเจกต์นี้พัฒนาโดย **narze** นักพัฒนาชาวไทยที่มีผลงาน open-source หลายโปรเจกต์ และเผยแพร่ภายใต้สัญญาอนุญาต MIT
### ผู้พัฒนาและบริบทการสร้าง
narze เป็น developer ชาวไทยที่เป็นที่รู้จักในวงการ open-source ของไทย โปรเจกต์ SheetCheater ถูกสร้างขึ้นเพื่อแก้ปัญหาการจัดทำ cheatsheet ที่มักต้องใช้เครื่องมือ design เช่น Figma หรือ Word ซึ่งมีความยุ่งยากในการอัปเดตเนื้อหา การใช้ Markdown เป็น source of truth ทำให้กระบวนการปรับปรุงข้อมูลง่ายและรวดเร็วกว่าการแก้ไขไฟล์กราฟิก โปรเจกต์มี star ทั้งสิ้น 4 ดาวบน GitHub และยังอยู่ในระยะการพัฒนาต้น โดยไม่มี fork ใดๆ จากภายนอก
### สถาปัตยกรรมและ Technology Stack
โปรเจกต์นี้สร้างด้วย **TypeScript** เป็นภาษาหลัก และใช้ **Bun** เป็นทั้ง runtime และ package manager แทนที่ Node.js และ npm ตามลำดับ ซึ่งมีข้อได้เปรียบตรงที่ Bun รองรับการรัน TypeScript โดยตรงโดยไม่ต้องมีขั้นตอน transpile เพิ่มเติม
**Toolchain** ที่ใช้คือ **Vite+** ซึ่งเป็น wrapper รอบ Vite ที่รวม Rolldown (bundler รุ่นใหม่ที่เขียนด้วย Rust), Vitest (testing framework), Oxlint (linter), และ Oxfmt (formatter) ไว้ในชุดเดียวกัน การ style ทำผ่าน **Tailwind CSS v4** โดยใช้ plugin `@tailwindcss/vite` และการ parse Markdown ใช้ library **markdown-it**
โครงสร้างของ codebase แบ่งออกเป็น pipeline ที่ชัดเจนสามขั้นตอน ได้แก่ **`parser.ts`** ซึ่งรับ Markdown string เข้ามาแล้วแปลงเป็น JSON structure ตามลำดับชั้นที่กำหนด, **`renderer.ts`** ซึ่งรับ JSON นั้นแล้วสร้างเป็น HTML พร้อม Tailwind classes, และ **`main.ts`** กับ **`cli.ts`** ซึ่งทำหน้าที่เป็น entry point ของแต่ละ mode การใช้งาน composition ของ source code ตามสัดส่วน HTML 70.2%, TypeScript 23.9%, CSS 4.7% และ JavaScript 1.2%
### Markdown Convention และการจัดโครงสร้างเนื้อหา
สิ่งที่ทำให้ SheetCheater แตกต่างจาก Markdown renderer ทั่วไปคือการบังคับใช้ **convention ที่เข้มงวด** ในการกำหนดโครงสร้างเอกสาร ระบบอ่าน heading ตามลำดับชั้นดังนี้: `# Title` ใช้สำหรับ heading หลักของ cheatsheet ทั้งหน้า, `## Section Name` ใช้กำหนด column แนวตั้ง (รองรับสูงสุด 3 column), และ `### Card Title` ใช้สร้าง card ที่มีกรอบล้อมรอบภายใน column นั้นๆ
นอกจาก heading แล้ว ระบบยังรองรับ **tag syntax** ในรูปแบบ `#tag-name` (lowercase kebab-case) ที่เขียนแทรกในบรรทัดทั้งใน card title และ list item ซึ่ง tag เหล่านี้จะถูกแปลงเป็น **pill badge** สีพาสเทลโดยอัตโนมัติ โดยสีจะถูกกำหนดจาก hash ของชื่อ tag นั้นๆ ทำให้ tag เดียวกันได้สีเดิมเสมอทุกครั้งที่ render
### ฟีเจอร์หลักและโหมดการใช้งาน
SheetCheater รองรับการใช้งานสองโหมด โหมดแรกคือ **Web App** ที่เข้าถึงได้ที่ `sheetcheater.narze.live` โดยไม่ต้องติดตั้งอะไร มี split-pane editor ที่แสดง preview แบบ real-time ด้วย debounce 100ms, รองรับ drag-and-drop ไฟล์ `.md`, บันทึก draft อัตโนมัติผ่าน `localStorage` เพื่อให้เนื้อหาคงอยู่เมื่อ refresh หน้า และมีระบบ **overflow warning** ที่แจ้งเตือนเมื่อเนื้อหาเกินขนาด A4 หนึ่งหน้า
โหมดที่สองคือ **CLI** ที่รันผ่าน `npx sheetcheater input.md output.html` โดยไม่ต้องติดตั้งแบบ global ผลลัพธ์ที่ได้คือไฟล์ HTML แบบ self-contained ที่ embed Tailwind CSS ผ่าน CDN ทำให้เปิดได้ใน browser ใดก็ตามโดยไม่มี dependency เพิ่มเติม
### การติดตั้งและการพัฒนา
สำหรับผู้ที่ต้องการรัน development server หรือมีส่วนร่วมกับโปรเจกต์ กระบวนการติดตั้งเริ่มจากการมี Bun ติดตั้งในระบบ จากนั้นดำเนินการดังนี้
bash
`# ติดตั้ง dependencies<br>bun install<br><br># เริ่ม development server<br>bun run dev<br><br># Build สำหรับ production<br>bun run build<br><br># รัน CLI โดยตรง<br>bun run src/cli.ts input.md output.html`
คำสั่ง `vp check` จะรัน format, lint, และ type-check พร้อมกัน ส่วน `bun run build:cli` จะ compile CLI ลงใน `dist/` เพื่อเตรียม publish ขึ้น npm
### มิติ Agentic AI ที่น่าสนใจ
จุดที่โดดเด่นเป็นพิเศษในบริบทปัจจุบันคือการที่โปรเจกต์มีโฟลเดอร์ **`.agents/skills/sheetcheater-markdown/SKILL.md`** ซึ่งเป็น skill definition สำหรับ LLM agents โดยตรง แนวคิดนี้สอดคล้องกับ ecosystem ของ agentic coding tools เช่น Claude Code ที่อ่านไฟล์ SKILL.md เพื่อทำความเข้าใจ convention ของโปรเจกต์ก่อนสร้างหรือแก้ไข Markdown ไฟล์ ซึ่งหมายความว่า SheetCheater ออกแบบมาโดยคำนึงถึงการทำงานร่วมกับ AI coding agents ตั้งแต่ต้น ไม่ใช่เพิ่มเติมภายหลัง ประกอบกับ **`AGENTS.md`** ที่ root ซึ่งให้คำอธิบาย stack, commands, และข้อควรระวังสำหรับ agent โดยเฉพาะ
### บริบทใน Ecosystem ที่เกี่ยวข้อง
SheetCheater อยู่ในกลุ่มเครื่องมือที่เรียกว่า **documentation tooling** และ **developer productivity** ซึ่งนิยมใช้ Markdown เป็น source format แนวทางของโปรเจกต์นี้ใกล้เคียงกับ concept ของ **docs-as-code** โดยการเก็บ cheatsheet ไว้ใน `.md` file ทำให้บริหารจัดการด้วย version control ได้ เปรียบเทียบกับเครื่องมืออย่าง Obsidian หรือ Notion ที่มี feature หลากหลายกว่า แต่ SheetCheater มุ่งเน้นที่ผลลัพธ์เป็น **printable A4 PDF** โดยเฉพาะ ทำให้มี use case ที่ชัดเจนและแตกต่างออกไป ในด้าน technology stack การเลือกใช้ Bun และ Vite+ สะท้อนทิศทางของ modern JavaScript toolchain ที่เริ่มหันมาพึ่งพาเครื่องมือที่เขียนด้วยภาษา compiled (Rust, Zig) เพื่อประสิทธิภาพที่สูงขึ้นแทน Node.js ดั้งเดิม
