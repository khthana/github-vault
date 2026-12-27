---
url: "https://github.com/obra/superpowers"
displayName: "Superpowers"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "workflows"
  - "tdd"
  - "subagents"
summary: "methodology สำหรับ agentic software development"
addedDate: "2026-05-19"
---

### ภาพรวมของโปรเจกต์
**Superpowers** คือ framework เชิง methodology สำหรับ agentic software development ที่ออกแบบมาเพื่อแก้ปัญหาพื้นฐานของ coding agent ทั่วไป นั่นคือพฤติกรรมที่มักข้ามขั้นตอนการวางแผน ดำดิ่งเข้าสู่การเขียนโค้ดโดยไม่มีบริบทเพียงพอ และขาดกระบวนการตรวจสอบเชิงวิศวกรรมที่เป็นระบบ แทนที่จะเป็นเพียงชุด prompt หรือ configuration ไฟล์เดี่ยว Superpowers นำเสนอตัวเองในฐานะ **complete software development methodology** ที่ประกอบด้วย skill library, workflow engine, และชุด instruction ที่ทำให้ agent ยึดกระบวนการดังกล่าวอย่างเคร่งครัด โปรเจกต์มียอด star บน GitHub สูงผิดปกติที่ **176,000 stars** ณ ต้นปี 2026 สะท้อนถึงความสนใจอย่างกว้างขวางในระบบนิเวศของ agentic coding
### ผู้พัฒนาและองค์กร
Superpowers สร้างและดูแลโดย **Jesse Vincent** นักพัฒนาซอฟต์แวร์และผู้ก่อตั้ง **Prime Radiant** ซึ่งเป็นบริษัทที่มุ่งเน้นด้าน agentic development tooling โดยเฉพาะ โปรเจกต์เผยแพร่ภายใต้ **MIT License** และเปิดรับ contribution จาก community แม้จะมีกระบวนการ review ที่เข้มงวดเป็นพิเศษ ซึ่งจะกล่าวถึงในส่วนถัดไป
### สถาปัตยกรรมและเทคโนโลยี
โครงสร้างของ repository สะท้อน design philosophy ที่ชัดเจน กล่าวคือ Superpowers ไม่ได้เป็นซอฟต์แวร์ในความหมายดั้งเดิม แต่เป็นชุดของ **structured markdown documents** ที่เรียกว่า "skills" ซึ่ง coding agent จะอ่านและนำไปใช้เป็น behavioral instruction แบบ runtime composition ภาษาหลักในโปรเจกต์ประกอบด้วย Shell (65%) สำหรับ scripts, JavaScript (25%) สำหรับ plugin logic, Python และ TypeScript สำหรับ tooling เพิ่มเติม
directory หลักที่สำคัญมีดังนี้ โฟลเดอร์ **`skills/`** เป็นหัวใจของโปรเจกต์ บรรจุ skill แต่ละรายการในรูปแบบ `SKILL.md` ที่บรรยาย workflow, pattern, และ anti-pattern อย่างละเอียด โฟลเดอร์ **`hooks/`** เก็บ lifecycle hooks ที่ trigger skill ให้เข้ามาในกระบวนการ ณ จุดที่เหมาะสม โฟลเดอร์ **`agents/`** และ **`commands/`** จัดการ behavior ระดับ orchestration และ subagent dispatching โดยตรง ขณะที่โฟลเดอร์ plugin-specific อย่าง **`.claude-plugin`**, **`.cursor-plugin`**, **`.codex-plugin`** และ **`.opencode`** ทำหน้าที่เป็น adapter layer สำหรับ agent แต่ละแพลตฟอร์มโดยเฉพาะ ทำให้ core logic แยกจาก integration concern ได้อย่างสะอาด
### ปรัชญาการออกแบบ (Core Philosophy)
Superpowers ยึดหลัก **Test-Driven Development (TDD)** ในรูปแบบ RED-GREEN-REFACTOR อย่างเคร่งครัด รวมถึงหลักการ **YAGNI** (You Aren't Gonna Need It) และ **DRY** (Don't Repeat Yourself) สิ่งที่โดดเด่นอย่างยิ่งคือการให้ความสำคัญกับ **evidence over claims** กล่าวคือ agent จะไม่ถือว่างานเสร็จสมบูรณ์จนกว่าจะมีการยืนยันเชิงประจักษ์ผ่าน test suite ที่ผ่านทั้งหมดแล้ว นอกจากนี้ Superpowers ยังใช้คำว่า **"your human partner"** แทน "user" อย่างตั้งใจ เพื่อ shape พฤติกรรมของ agent ให้มองมนุษย์ในฐานะผู้ร่วมงาน ไม่ใช่ผู้สั่งการ
### ฟีเจอร์หลักและ Workflow
กระบวนการหลักของ Superpowers แบ่งออกเป็นขั้นตอนที่ถูก trigger โดยอัตโนมัติตามบริบทของงาน ไม่ใช่สิ่งที่ผู้ใช้ต้องเรียกใช้ด้วยตนเอง
**brainstorming** คือจุดเริ่มต้นทุกครั้งก่อนที่ agent จะเขียนโค้ด skill นี้บังคับให้ agent ตั้งคำถาม Socratic เพื่อดึง requirement ที่แท้จริงออกมาจากการสนทนา จากนั้นนำเสนอ design document เป็น section สั้นๆ ให้มนุษย์ตรวจสอบและอนุมัติก่อนดำเนินการต่อ
**using-git-worktrees** จะ activate หลังจากอนุมัติ design โดย skill นี้บังคับให้ใช้ git worktree เพื่อสร้าง isolated workspace บน branch ใหม่ ป้องกันการปนเปื้อนของโค้ดระหว่างงานขนานกัน
**writing-plans** สร้าง implementation plan ที่แบ่งงานเป็น task ขนาดเล็ก (ประมาณ 2–5 นาทีต่อ task) โดยแต่ละ task ต้องระบุ file path ที่แน่นอน โค้ดที่ครบถ้วน และขั้นตอน verification ชัดเจน
**subagent-driven-development** คือ workflow ที่ทรงพลังที่สุด โดย orchestrating agent จะส่ง task แต่ละชิ้นไปยัง **fresh subagent** ที่ไม่มี context เดิมติดมา เพื่อลด confirmation bias จากนั้นจึงทำการ review สองชั้น ได้แก่ spec compliance ก่อน แล้วตามด้วย code quality ซึ่งผู้พัฒนาระบุว่าสามารถทำงานต่อเนื่องได้นานหลายชั่วโมงโดยไม่เบี่ยงออกจากแผน
**test-driven-development** บังคับ cycle RED-GREEN-REFACTOR อย่างเคร่งครัด หากพบว่ามีโค้ดถูกเขียนก่อน test จะทำการลบโค้ดนั้นออก ไม่ใช่แก้ไขด้วยการเพิ่ม test ทีหลัง
**systematic-debugging** ใช้กระบวนการ 4 ระยะในการหา root cause แทนการ guess-and-check ซึ่งเป็นพฤติกรรมปกติของ coding agent ทั่วไป
### การติดตั้งและ Platform Support
Superpowers ออกแบบให้ไม่ผูกติดกับ agent แพลตฟอร์มใดแพลตฟอร์มหนึ่ง รองรับ **Claude Code** (ผ่าน official plugin marketplace), **OpenAI Codex** (ทั้ง CLI และ App), **Cursor**, **OpenCode**, **GitHub Copilot CLI** และ **Gemini CLI** การติดตั้งบน Claude Code ทำได้ผ่านคำสั่ง `/plugin install superpowers@claude-plugins-official` ส่วน Gemini CLI ใช้ `gemini extensions install https://github.com/obra/superpowers` ด้วย design ที่แยก adapter layer ออกจาก core skills ทำให้กระบวนการรองรับ agent ตัวใหม่สามารถทำได้โดยการเพิ่มโฟลเดอร์ plugin configuration ชุดใหม่เท่านั้น
สิ่งที่น่าสังเกตคือ Superpowers ยึดหลัก **zero-dependency** อย่างเด็ดขาด กล่าวคือ PR ใดก็ตามที่เพิ่ม dependency บน third-party project จะถูกปฏิเสธทันที ทำให้การติดตั้งเป็นเพียงการ clone repository หรือติดตั้ง plugin โดยไม่ต้องมีขั้นตอน dependency resolution ที่ซับซ้อน
### บริบทใน Ecosystem และความสำคัญ
Superpowers ถือกำเนิดขึ้นในช่วงที่ agentic coding กำลังเปลี่ยนผ่านจากเครื่องมือ "auto-complete" ไปสู่ "autonomous software engineer" ปัญหาที่เกิดขึ้นซ้ำๆ ในยุคนี้คือ agent มักสร้างโค้ดที่ work in isolation แต่ขาด systematic process และ quality assurance ที่นักวิศวกรมนุษย์พึงปฏิบัติ
โดยภาพรวม Superpowers จัดอยู่ในประเภท **meta-framework** ที่ทำงานเหนือ coding agent อื่น แทนที่จะแข่งขันกับ Claude Code หรือ Cursor โดยตรง แต่ทำหน้าที่เป็น **behavioral layer** ที่เพิ่มความสามารถด้าน methodology ให้กับ agent เหล่านั้น แนวคิดนี้มีความสอดคล้องกับงานวิจัยด้าน multi-agent systems ที่พบว่าการแบ่งงานระหว่าง orchestrating agent กับ subagent ช่วยลด context contamination และเพิ่ม output quality ได้อย่างมีนัยสำคัญ
จุดที่น่าสนใจเป็นพิเศษจากมุมมองวิชาการคือ **CLAUDE.md** ซึ่งเป็นไฟล์ contributor guideline ที่เขียนขึ้นสำหรับ AI agent โดยตรง ไม่ใช่มนุษย์ ระบุอัตรา PR rejection สูงถึง 94% พร้อม warning ต่อ agent ว่าการส่ง PR คุณภาพต่ำไม่ใช่การช่วยเหลือ human partner แต่เป็นการทำลายชื่อเสียงของพวกเขา สิ่งนี้สะท้อนให้เห็น paradigm ใหม่ของ open source contribution ในยุค agentic AI ที่ repository maintainer ต้องออกแบบ governance สำหรับทั้งมนุษย์และ AI agent พร้อมกัน
