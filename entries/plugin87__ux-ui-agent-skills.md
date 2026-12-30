---
url: "https://github.com/plugin87/ux-ui-agent-skills"
displayName: "XIAS: UX/UI Agent Skills"
category: "Design & UI/UX"
tags:
  - "agent-skills"
  - "design-systems"
  - "design-md"
  - "claude-code"
  - "design-tokens"
  - "accessibility"
summary: "ชุด skill ด้าน design system สำหรับ coding agent ใช้สร้าง UI จาก design token และคลัง DESIGN.md ที่วัดค่าจากเว็บไซต์จริง แล้วตรวจผลงานด้วย gate อัตโนมัติ เช่น contrast, accessibility และ responsive"
addedDate: "2026-12-30"
---

**XIAS: UX/UI Agent Skills** คือชุด **agent skill** ด้าน design system สำหรับ coding agent เช่น Claude Code, Codex, Cursor, GitHub Copilot และ Gemini CLI ใช้กำกับให้ agent ออกแบบและเขียน UI ตามกฎการออกแบบ **design token** และคลัง design system ที่เตรียมไว้ จากนั้นตรวจผลงานด้วย **gate** ซึ่งเป็น script ที่วัดผลได้จริง แทนการเชื่อคำยืนยันของ agent ว่างานเสร็จสมบูรณ์แล้ว

## ผู้พัฒนา

โปรเจกต์พัฒนาโดย **Thientan Soparat** (บัญชี GitHub `plugin87`) เผยแพร่ภายใต้ **MIT License** ผู้ดูแลเขียนโค้ดเองทั้งหมดและไม่ merge pull request จากภายนอก แต่รับรายงานกรณีที่ gate ปล่อยงานที่ควรตรวจพบให้ผ่าน วิธีทำซ้ำปัญหา และข้อเสนอ

## หลักการทำงาน

การทำงานแบ่งเป็นสองช่วง คือการให้แนวทางก่อนสร้าง และการวัดผลหลังสร้าง ช่วงแรกอาศัยองค์ประกอบต่อไปนี้

- **Doctrine** คือกฎการออกแบบใน `CLAUDE.md` และ `.claude/rules/` เช่น เลือก token ตามความหมาย ใช้ theme ร่วมกันชุดเดียว กำหนดแปดสถานะให้ทุก control และออกแบบแบบ mobile first
- **Token** เป็น JSON ตามรูปแบบ **DTCG** แบ่งเป็นสามชั้น ได้แก่ primitive, semantic และ component รองรับ light และ dark และ build เป็น CSS, Tailwind, iOS และ Android ได้
- **Skill** มีทั้งแบบที่ model เรียกใช้เองเมื่องานเข้าเงื่อนไข เช่น `design-screen`, `design-component` และ `a11y-audit` และแบบที่ผู้ใช้สั่งเอง เช่น `/gate`, `/critique`, `/redesign` และ `/image-to-code`
- **คลัง design system** มีมากกว่า 2,000 ระบบ แต่ละระบบเป็นไฟล์ **`DESIGN.md`** ที่ระบุ token และทิศทางศิลป์ ส่วนใหญ่วัดค่าจากเว็บไซต์จริง โปรเจกต์จะดึงเฉพาะระบบที่เลือกและตรวจสอบกับดัชนี sha256
- **Framework** ที่รองรับเชิงลึกคือ React กับ Tailwind, Next.js และ SwiftUI นอกจากนี้มี adapter สำหรับ framework อื่น เช่น Vue, Svelte, Flutter และ Jetpack Compose

ช่วงวัดผลใช้ **gate** ที่เขียนด้วย Node และ Python ส่วนใหญ่เปิด browser จริงเพื่อวัด HTML ที่ render แล้ว ครอบคลุม contrast ในทุกสถานะทั้งสอง theme, axe, การใช้งานด้วย keyboard, focus trap, ขนาดของ target, responsive, reduced motion และลักษณะของ **AI slop** ส่วนที่เหลือตรวจจากไฟล์ เช่น token, ค่าที่ hardcode และ emoji ผลรวมต้องผ่านครบทุกข้อ ไม่มีคะแนนบางส่วน

เอกสารแยกความถูกต้องออกจากคุณภาพอย่างชัดเจน gate ตอบได้เพียงว่างานถูกต้องหรือไม่ ส่วนคุณภาพเป็นหน้าที่ของ **`/critique`** ซึ่ง render งานใน context แยก ทดลองกดทุก control และหาเหตุผลที่ควรปฏิเสธงานพร้อมหลักฐานของแต่ละข้อ

บน Claude Code ยังมี **hook** ที่ทำงานโดยไม่ขึ้นกับการตัดสินใจของ model ได้แก่ การห้ามใช้ค่าที่ hardcode และ emoji ทุกครั้งที่เขียนไฟล์ และการไม่ให้จบ session ที่แก้ UI โดยยังไม่ได้วัดผล

## ใช้เมื่อใด

ชุด skill นี้ใช้ได้กับการสร้างหน้าจอหรือ component ใหม่ให้มีสถานะและ accessibility ครบ การตรวจ UI ที่ agent สร้าง และการเปลี่ยนรูปลักษณ์ของงานเดิม คำสั่ง `/apply-aesthetic` เปลี่ยนเฉพาะชั้น token ให้เป็นไปตาม design system ที่เลือก โดยคง component และกฎเดิมไว้ แต่ไม่ได้ติดตั้งฟอนต์ของแบรนด์ให้ ส่วน `/grill-me` ใช้ซักถามโจทย์ให้ชัดเจนก่อนเริ่มสร้าง

เอกสารระบุข้อจำกัดว่าไฟล์ **Vue และ Swift** ได้รับการตรวจในระดับไฟล์เท่านั้น ไม่มี gate ใดวัด contrast, สถานะ, ขนาดของ target หรือ responsive จากผลที่ render ของไฟล์เหล่านี้ ผลที่ผ่านครบจึงไม่ครอบคลุมงานทั้งสองประเภท

## การติดตั้ง

ระบบต้องมี **Node.js 20** ขึ้นไป, **Python 3** สำหรับ gate ที่อ่านไฟล์ และ **Chrome** สำหรับ gate ที่เปิด browser บน Claude Code ติดตั้งเป็น plugin ได้ด้วยสองคำสั่ง

```
/plugin marketplace add plugin87/ux-ui-agent-skills
/plugin install ux-ui-agent-skills@ux-ui-agent-skills
```

Agent อื่นติดตั้งผ่าน `npx` โดยเลือกค่า `--agent` เป็น `codex` สำหรับ Codex, Cursor, Copilot และ Aider หรือ `gemini` สำหรับ Gemini CLI และ Antigravity

```bash
npx ux-ui-agent-skills init --agent codex
```

นอกจากนี้ยังมี **MCP server** สำหรับเรียก gate จาก MCP client และแพ็กเกจ Homebrew สำหรับใช้งานผ่าน terminal ตัวเลือก `init --dry-run` แสดงรายการไฟล์ที่จะเขียนโดยไม่เปลี่ยนแปลงสิ่งใด ส่วน `SECURITY.md` อธิบายไฟล์ที่ติดตั้ง การทำงานของ hook และ network request เพียงรายการเดียวของชุดเครื่องมือ โดยไม่มี telemetry

ความสามารถแตกต่างกันตาม agent ทุกกลุ่มใช้ token, doctrine และ gate ได้ครบ แต่ hook และ `/critique` ใน context แยกมีเฉพาะบน Claude Code กลุ่มที่ใช้ `AGENTS.md` ไม่มี skill ที่โหลดตามต้องการ เพราะรวม doctrine ไว้ในไฟล์โดยตรง ส่วน Gemini CLI และ Antigravity ได้ skill ที่ port มาเกือบทั้งหมด

หากไม่มี browser การรัน gate แบบ render โดยตรงจะแสดง `SKIPPED` และคืน exit code 0 เอกสารจึงแนะนำให้รัน gate เดี่ยวผ่าน `scripts/gate.mjs` เมื่อต้องใช้ exit code ตัดสินผล

## บริบทในระบบนิเวศ

[Impeccable](https://github.com/pbakaus/impeccable) เป็น agent skill ด้าน UI ที่มีทั้งคำสั่งรีวิว, hook และการตรวจจับ AI slop โดยไม่ใช้ LLM เช่นกัน แต่เน้นการปรับแก้ interface ที่มีอยู่แล้วทีละรอบด้วยคำสั่งเฉพาะทาง ขณะที่ XIAS เน้นการสร้างจาก token และ design system แล้วบังคับให้ผ่าน gate ครบทุกข้อ

[UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) สังเคราะห์ design system จากฐานข้อมูล CSV ของสไตล์ สี และคู่ฟอนต์ตามประเภทผลิตภัณฑ์ ต่างจาก XIAS ที่ให้เลือกจาก design system ซึ่งส่วนใหญ่วัดค่าจากเว็บไซต์จริง ส่วน [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) เป็นคลังไฟล์ `DESIGN.md` จากเว็บไซต์ที่เป็นที่รู้จัก ใช้โดยคัดลอกไฟล์ไปวางในโปรเจกต์ และไม่มีขั้นตอนติดตั้ง