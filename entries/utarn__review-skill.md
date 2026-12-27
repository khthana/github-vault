---
url: "https://github.com/utarn/review-skill"
displayName: "review-skill ภาษาไทย"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "code-review"
  - "issue-tracking"
  - "thai"
summary: "skill package สำหรับ AI Coding Agent โดยเฉพาะ ภาษาไทย"
addedDate: "2026-05-27"
---

**review-skill** คือ repository ของ skill package สำหรับ AI Coding Agent โดยเฉพาะ Claude Code ที่พัฒนาขึ้นโดย **utarn** นักพัฒนาชาวไทย ซึ่งปรากฏชัดจากการที่ README มีส่วนภาษาไทยเป็นหลัก เป้าหมายหลักของโปรเจกต์นี้คือการเพิ่มความสามารถเชิงระบบให้แก่ AI Agent ในการทำงานสองด้านที่สำคัญของกระบวนการพัฒนาซอฟต์แวร์ ได้แก่ การตรวจสอบโค้ดเพื่อค้นหา bug ที่เกิดขึ้นจริงที่ runtime และการจัดการ issue จาก tracker ตั้งแต่การรับงานจนถึงการปิด ticket โดยอัตโนมัติ โปรเจกต์นี้เผยแพร่ภายใต้ MIT License และเข้ากันได้กับ skill format มาตรฐานของ framework `skills.sh` ที่พัฒนาโดย Matt Pocock
### ผู้พัฒนาและบริบทของการสร้าง
utarn เป็นนักพัฒนาที่สร้าง review-skill ขึ้นมาเพื่อแก้ปัญหาเฉพาะเจาะจงที่พบในการใช้งาน AI Agent ในวงจรพัฒนาซอฟต์แวร์จริง กล่าวคือ AI Agent มักสร้างโค้ดที่ผ่าน style check แต่มี bug ที่ซ่อนอยู่ในระดับ logic, boundary contract, หรือ async behavior และเมื่อทำงานร่วมกับ issue tracker AI ก็ยังขาด workflow ที่เป็นระบบในการรับงาน สร้าง branch, ทดสอบ, สร้าง PR, และปิด issue ได้แบบครบวงจร review-skill จึงถูกออกแบบให้เป็น skill layer ที่เสริมความสามารถเหล่านี้ให้กับ agent โดยตรง
### สถาปัตยกรรมและโครงสร้างของ Repository
โครงสร้างไฟล์ของ repository แสดงให้เห็นถึงการรองรับสองระบบพร้อมกัน ได้แก่ Claude Code Skill format และ Claude Code Plugin format โดยมีโฟลเดอร์หลักดังนี้
`review-skill/<br>├── .claude-plugin/       # สำหรับ Claude Code Plugin integration<br>│   └── plugin.json<br>├── .claude/              # สำหรับ Claude Code skill configuration<br>├── skills/<br>│   ├── find-mismatch/<br>│   │   ├── SKILL.md          # คำสั่งหลักของ skill<br>│   │   ├── CHECKLIST.md      # รายการตรวจสอบโดยละเอียด<br>│   │   ├── LANGUAGE-SPECIFIC.md  # การตรวจสอบเฉพาะภาษา<br>│   │   └── OUTPUT-FORMAT.md  # รูปแบบการรายงานผล<br>│   └── work-on-issues/<br>│       └── SKILL.md          # คำสั่ง workflow การจัดการ issue<br>└── README.md`
**SKILL.md** ทำหน้าที่เป็นเอกสาร instruction ที่ AI Agent อ่านและปฏิบัติตาม ซึ่งต่างจาก code library ทั่วไปตรงที่ไม่มี source code ที่ต้อง compile แต่เป็นชุด specification ที่เขียนในรูปแบบ Markdown ที่ Agent สามารถตีความและนำไปปฏิบัติได้ทันที
### Skill ที่ 1: find-mismatch
**find-mismatch** เป็น skill ที่ออกแบบมาเพื่อ systematic bug detection โดยมีจุดยืนที่ชัดเจนว่าจะรายงานเฉพาะสิ่งที่ **จะทำให้เกิดข้อผิดพลาดที่ runtime จริง** เท่านั้น และจะไม่รายงานเรื่อง style, naming convention, formatting, performance suggestion, หรือ missing test/documentation ซึ่งถือเป็นการแก้ปัญหา noise ที่มักพบใน code review tool ทั่วไป
กระบวนการทำงานของ find-mismatch ประกอบด้วย 8 หมวดการตรวจสอบที่เรียงตามลำดับความสำคัญ ได้แก่
**Cross-Boundary Contract Mismatches** คือการตรวจสอบความไม่ตรงกันระหว่าง function signature ที่ฝั่งเรียกใช้กับฝั่งรับ เช่น ชื่อ parameter ไม่ตรง, ลำดับ argument สลับกัน, หรือ return type ที่ไม่ตรงตาม expectation ของ caller ซึ่ง bug ประเภทนี้เงียบที่สุดและหาที่สุดในระบบขนาดใหญ่
**Serialization Gaps** คือการตรวจสอบความไม่สอดคล้องในการรับส่งข้อมูลระหว่าง layer เช่น camelCase ในฝั่ง frontend แต่ snake_case ในฝั่ง API, optional field ที่ฝั่งหนึ่งถือว่า required, หรือ encoding ที่ซ้อนกันหลายชั้นโดยไม่ตั้งใจ
**Logic Bugs** ครอบคลุม double counting, off-by-one error, dead code, และ shadowed variable ซึ่งเป็นกลุ่ม bug ที่ส่งผลให้ผลลัพธ์ผิด แต่ระบบยังทำงานต่อได้โดยไม่ crash
**Property & Method Access Errors** ตรวจสอบ null dereference, การเข้าถึง property ของ type ที่ผิด, และ optional chaining ที่ขาดหายไป
**Async & Concurrency Bugs** ครอบคลุม missing await, race condition, และ resource leak ซึ่งพบบ่อยมากใน code ที่ AI สร้าง เนื่องจาก model มักสร้าง async function แต่ลืม await ในบางจุด
**CSS & Styling Mismatches** ตรวจสอบกรณีที่ element render ออกมาแต่ invisible หรือ transparent โดยไม่มี error ใดๆ
**Placeholder & Stub Code** ตรวจหา TODO comment ที่ยังไม่ได้ implement, ตัวแปรที่ถูก assign แต่ไม่ถูกใช้, และ import ที่ไม่มี reference
**Language-Specific Gaps** ตรวจสอบช่องโหว่เฉพาะของ type system ในแต่ละภาษาโปรแกรม เช่น TypeScript, Python, Go เป็นต้น
### Skill ที่ 2: work-on-issues
**work-on-issues** เป็น skill ที่มีความซับซ้อนสูงกว่ามาก โดยครอบคลุม end-to-end workflow ตั้งแต่การ fetch issue จาก GitHub หรือ GitLab ไปจนถึงการ merge PR และปิด ticket โดยอัตโนมัติ
### การตรวจสอบ Tracker และ Workflow หลัก
เมื่อ Agent เรียกใช้ `/work-on-issues` ขั้นตอนแรกคือการตรวจสอบว่า repository ใช้ tracker ใดโดยอ่านจาก `git remote -v` แล้วแยกว่าเป็น `github.com` หรือ `gitlab.com` เพื่อเลือกใช้ CLI tool ที่ถูกต้องระหว่าง `gh` หรือ `glab`
จากนั้น workflow แบ่งออกเป็นสามระยะ ได้แก่
**Phase 1: Fetch & Triage** — ดึงรายการ issue ทั้งหมดในรูปแบบ machine-readable แล้วกรองเฉพาะ "main issues" ที่มี title ขึ้นต้นด้วย `PRD:` หรือ `feat:` เท่านั้น issue ประเภทอื่น เช่น `bug:` หรือ `chore:` จะถูกข้ามในโหมด batch อัตโนมัติ แต่ยังสามารถเลือกทำได้หาก user ระบุเลข issue โดยตรง
**Phase 2: Implement** — Agent สร้าง `git worktree` แยกสำหรับแต่ละ issue ใน path `.claude/worktrees/issue-<number>` พร้อม branch `work-on-issue-<number>` เสมอ และ copy `.env` file เข้าไปใน worktree เพื่อให้ sub agent สามารถรัน test ได้ จากนั้น dispatch **sub agent** แยกสำหรับแต่ละ issue โดยมีจุดเน้นสำคัญว่าจะ process เพียง one main issue at a time เท่านั้น ห้าม parallelize ระหว่าง main issue เด็ดขาด แต่ภายใน main issue เดียว สามารถ parallelize subtask ที่ไม่มี shared file ได้ หลังจาก implement เสร็จ sub agent จะรัน find-mismatch โดยอัตโนมัติบนไฟล์ที่แก้ไขและ fix bug ที่พบทันทีโดยไม่ต้องรอการยืนยัน
**Phase 3: Submit & Close** — สร้าง PR/MR, merge, comment บน issue, อัปเดต label, ปิด issue, และลบ worktree ออก
### ระบบ Dependency Graph และ PRD Auto-Close
work-on-issues มีระบบ dependency tracking ที่ parse `## Blocked by` section ในตัว issue body แล้วสร้าง dependency graph ในหน่วยความจำ เพื่อกำหนดลำดับการทำงานที่ถูกต้อง นอกจากนี้ยังแปลง text reference เป็น native tracker relationship ผ่าน GitLab REST API และ GitHub Sub-Issues API ด้วย
ระบบ **PRD Auto-Close** ทำหน้าที่ตรวจสอบหลังจากปิด sub-issue ว่า PRD (parent issue) ใดมี sub-issue ทั้งหมดปิดแล้วหรือยัง ถ้าครบก็จะปิด PRD issue นั้นโดยอัตโนมัติ
### Iterative Onwards Mode
เมื่อ user เลือก "onwards" mode Agent จะเข้าสู่ outer loop ที่วนซ้ำต่อเนื่อง โดย re-fetch issue list ใหม่หลังจากจบแต่ละ inner loop เพื่อรับ issue ใหม่ที่อาจถูก create ระหว่างที่กำลังทำงาน และจะหยุดก็ต่อเมื่อไม่มี open main issue เหลืออยู่เลยหรือ user สั่งหยุดเท่านั้น
### การติดตั้ง
การติดตั้ง review-skill ใช้คำสั่งเดียวผ่าน `npx`:
bash
`npx skills@latest add utarn/review-skill`
คำสั่งนี้ใช้ CLI tool `skills` ของ `skills.sh` framework ในการดาวน์โหลดและติดตั้ง skill เข้าสู่โปรเจกต์ Claude Code โดยอัตโนมัติ หลังจากติดตั้งแล้ว ผู้ใช้สามารถเรียกใช้ได้ทันทีผ่าน slash command `/find-mismatch` และ `/work-on-issues` ภายใน session ของ Claude Code
### บริบทใน Ecosystem
review-skill ตั้งอยู่บน interface ระหว่างสองโลก ได้แก่ **Claude Code Skill ecosystem** และ **GitHub/GitLab DevOps workflow** โดยรองรับ format ของ `skills.sh` ซึ่งเป็น framework กลางสำหรับ distribute skill ให้กับ AI Agent ต่างๆ ในขณะเดียวกันก็มี `.claude-plugin` directory ที่รองรับการ integrate กับ Claude Code ในรูปแบบ plugin โดยตรง
จุดที่น่าสนใจจากมุมมองการออกแบบคือ review-skill เลือกที่จะไม่เป็น static analyzer หรือ linter ในแบบดั้งเดิม แต่เป็น **instruction set สำหรับ AI** ที่บอกให้ AI ทำการวิเคราะห์โดยใช้ความสามารถด้าน reasoning ของตัวเอง ซึ่งทำให้สามารถตรวจจับ bug ประเภทที่ tool-based approach ไม่สามารถทำได้ เช่น cross-file semantic mismatch หรือ domain-specific logic error ที่ต้องการความเข้าใจบริบทของระบบทั้งหมด
โดยรวมแล้ว review-skill เป็นตัวอย่างที่ดีของแนวทางการพัฒนา **AI-native tooling** ที่ไม่ได้ port tool เดิมมาให้ AI ใช้ แต่ออกแบบใหม่ตั้งแต่ต้นโดยยึด AI Agent เป็นศูนย์กลาง ส่งผลให้ได้ workflow ที่ผสมผสานทั้งการตรวจสอบโค้ดและการจัดการ issue ไว้ในชุดคำสั่งเดียวที่ Agent สามารถดำเนินการได้ตั้งแต่ต้นจนจบโดยมีการแทรกแซงจาก human น้อยที่สุด




