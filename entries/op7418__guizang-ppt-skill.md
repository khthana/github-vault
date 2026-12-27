---
url: "https://github.com/op7418/guizang-ppt-skill"
displayName: "guizang-ppt-skill"
category: "Claude :: Design & UI/UX"
tags:
  - "presentations"
  - "agent-skills"
  - "interactive-html"
  - "claude-code"
summary: "สร้าง presentation deck แบบ HTML ไฟล์เดียว ที่มีสไตล์คล้ายนิตยสารฉบับพิมพ์ (editorial magazine) ผ่านการรับ prompt ข้อความจากผู้ใช้แล้วสร้างผลลัพธ์ออกมาเป็น HTML ที่เปิดใช้งานได้โดยตรงในเบราว์เซอร์ โดยไม่ต้องพึ่ง build tool หรือ server ใดๆ"
addedDate: "2026-05-24"
---

**guizang-ppt-skill** คือ **Claude Code Skill** ที่ออกแบบมาเพื่อให้ AI coding agent อย่าง Claude Code, Codex หรือ Cursor สามารถสร้าง **presentation deck แบบ HTML ไฟล์เดียว** ที่มีสไตล์คล้ายนิตยสารฉบับพิมพ์ (editorial magazine) ผ่านการรับ prompt ข้อความจากผู้ใช้แล้วสร้างผลลัพธ์ออกมาเป็น HTML ที่เปิดใช้งานได้โดยตรงในเบราว์เซอร์ โดยไม่ต้องพึ่ง build tool หรือ server ใดๆ
โปรเจกต์นี้พัฒนาโดย **Guizang** (บัญชี GitHub: op7418) ซึ่งเป็นผู้สร้างเนื้อหาและนักพูดสายเทคโนโลยีชาวจีน โดยเนื้อหาและ design principle ในนั้นถูกกลั่นมาจากประสบการณ์จริงในการสร้าง slide deck สำหรับการบรรยายออฟไลน์ เช่น หัวข้อ "One-Person Company: Organizations Folded by AI" และ "A New Way of Working" ข้อผิดพลาดที่พบระหว่างสร้าง deck เหล่านั้นถูกบันทึกไว้ใน `checklist.md` และกลายเป็นส่วนหนึ่งของกระบวนการตรวจสอบคุณภาพภายใน skill นี้
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์นี้ดำเนินงานบน **SKILL.md format** ซึ่งเป็นมาตรฐานที่ Claude Code ใช้อ่านและปฏิบัติตามเป็น structured workflow เมื่อ agent ตรวจพบ keyword ที่เกี่ยวข้อง (เช่น "make me a magazine-style deck") ไฟล์หลักที่ทำหน้าที่เป็นหัวใจของ skill คือ `SKILL.md` ซึ่งบรรจุขั้นตอน หลักการออกแบบ และข้อห้ามต่างๆ ที่ agent ต้องยึดตาม
ผลลัพธ์ที่ skill สร้างออกมาคือ **ไฟล์ HTML เดี่ยว** (single-file HTML) ที่ฝัง CSS, JavaScript และ **WebGL** ไว้ภายในโดยสมบูรณ์ โดย `assets/template.html` ทำหน้าที่เป็น seed file ที่มี CSS custom properties, WebGL fragment shader สำหรับ background ของหน้า hero, และ JavaScript สำหรับ horizontal swipe navigation ฝังอยู่ล่วงหน้า agent เพียงแต่ copy template ดังกล่าวแล้วแทนที่เนื้อหาและปรับค่า CSS variable ของ theme โดยไม่ต้องเขียน boilerplate ใหม่
การนำทาง (navigation) รองรับหลายรูปแบบพร้อมกัน ได้แก่ ปุ่มลูกศร ← →, การ scroll ล้อเมาส์, การ swipe บนอุปกรณ์ touch, จุด navigation ด้านล่าง (bottom dots) และ ESC เพื่อเข้าสู่ index overview
### ฟีเจอร์หลัก
ระบบพิมพ์ (typography system) ของ skill ใช้หลัก **three-tier type** กล่าวคือ serif font สำหรับ headline, sans-serif สำหรับ body text และ monospace สำหรับ metadata ซึ่งให้ความรู้สึกเป็นงานออกแบบที่มีลำดับชั้นชัดเจนแบบนิตยสาร
**Layout ทั้ง 10 แบบ** ครอบคลุมความต้องการของการนำเสนอที่หลากหลาย ได้แก่ cover, act divider, big numbers, lead image + text, image grid, pipeline, hero question, big quote, before/after และ image + text mix แต่ละ layout มี skeleton HTML พร้อม class name ที่สามารถ paste ลงใน template ได้ทันที
**Theme presets ทั้ง 5 ชุด** ได้แก่ Ink Classic (ทั่วไป), Indigo Porcelain (เทคโนโลยี/วิจัย), Forest Ink (สิ่งแวดล้อม/วัฒนธรรม), Kraft Paper (มนุษยนิยม/indie) และ Dune (ศิลปะ/ออกแบบ) การเปลี่ยน theme ทำได้โดยแก้ไข CSS variable เพียง 6 ค่าใน `:root{}` block เนื่องจาก CSS ทั้งหมดอ้างอิงผ่าน `var(--...)` อย่างสม่ำเสมอ การ customize ค่า hex สีเองถูกห้ามโดยเจตนา เพื่อรักษา aesthetic ของ deck ให้สอดคล้องกัน
**Codex Image Flow** เป็น optional workflow ที่ทำงานเฉพาะในสภาพแวดล้อม Codex โดย agent สามารถสร้างภาพด้วย GPT-M 2.0 แล้วแทรกลงใน deck ในอัตราส่วน (ratio) ที่กำหนดไว้ล่วงหน้า เช่น 16:9 สำหรับ main visual และ 16:10 สำหรับ UI scene ภาพที่สร้างต้องไม่มี title, footer, page number หรือ decorative border ภายใน เนื่องจาก design principle ของโปรเจกต์กำหนดให้ภาพเป็น "embedded asset" ไม่ใช่ standalone slide
### Workflow ของ Agent
เมื่อ skill ถูก trigger, agent จะดำเนิน workflow แบบมีโครงสร้าง 7 ขั้น เริ่มจากการถามชุดคำถาม 6 ข้อเพื่อ **clarify intent** (กลุ่มผู้ฟัง, ความยาว, เนื้อหาต้นฉบับ, ความต้องการภาพ, theme, และข้อจำกัดพิเศษ) จากนั้น copy template, เติมเนื้อหาลง layout ที่เลือก, สร้างภาพ (ถ้าต้องการ), ตรวจสอบคุณภาพตาม `checklist.md` โดยมีระดับความสำคัญแบ่งเป็น P0/P1/P2/P3, เปิด preview ในเบราว์เซอร์ และปรับแต่งด้วย inline style ในขั้นสุดท้าย
### โครงสร้างไฟล์
`guizang-ppt-skill/<br>├── SKILL.md              ← workflow, หลักการ, common mistakes<br>├── assets/<br>│   └── template.html     ← seed HTML (CSS + WebGL + swipe JS)<br>└── references/<br>    ├── components.md     ← catalog ของ component<br>    ├── layouts.md        ← skeleton ของ 10 layouts<br>    ├── themes.md         ← 5 theme presets<br>    ├── image-prompts.md  ← prompt สำหรับสร้างภาพด้วย GPT-M 2.0<br>    └── checklist.md      ← checklist คุณภาพ P0–P3`
### การติดตั้ง
รองรับการติดตั้งสามวิธี วิธีแรกคือ one-line install ผ่าน `npx skills add` วิธีที่สองคือส่ง prompt ข้อความสั่งติดตั้งให้ agent ดำเนินการเอง และวิธีที่สามคือ manual clone ผ่าน Git ไปยัง `~/.claude/skills/guizang-ppt-skill/` โดยตรง หลังติดตั้ง Claude Code จะตรวจพบ skill อัตโนมัติผ่าน SKILL.md และพร้อม trigger เมื่อผู้ใช้ระบุ phrase ที่เกี่ยวข้อง
### บริบทใน Ecosystem
โปรเจกต์นี้อยู่ใน ecosystem ของ **Claude Code Skills** ซึ่งเป็นรูปแบบมาตรฐานที่ Anthropic นำเสนอสำหรับการสร้าง reusable workflow ให้กับ AI coding agent โดย skill จะถูกเก็บไว้ใน `~/.claude/skills/` ระดับ global หรือใน project directory และ agent จะอ่าน SKILL.md เพื่อรับ instruction เมื่อ context เหมาะสม รูปแบบนี้แตกต่างจาก plugin หรือ extension ทั่วไปตรงที่ไม่มี binary หรือ runtime พิเศษ — ทุกอย่างเป็นเพียง text file ที่ agent อ่านและตีความเป็นพฤติกรรม
สำหรับการใช้งาน guizang-ppt-skill เหมาะกับ **offline talk, keynote ส่วนตัว, AI product launch และ demo day** โดยเฉพาะงานที่ต้องการ personal voice เข้มข้นและ aesthetic สูง แต่ไม่เหมาะกับ data-heavy table, training deck ที่ต้องการความหนาแน่นของข้อมูล หรือสถานการณ์ที่ต้องให้ผู้ใช้หลายคน collaborative edit พร้อมกัน เนื่องจาก output เป็น static HTML
ณ ปัจจุบัน repository นี้มีผู้ star กว่า **5,700 คน** และ fork กว่า **527 ครั้ง** ซึ่งบ่งชี้ว่าได้รับความสนใจอย่างสูงในชุมชน AI coding agent โดยเฉพาะในกลุ่มที่ต้องการ presentation workflow ที่ควบคุม aesthetic ได้อย่างเข้มงวด
