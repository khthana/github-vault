---
url: "https://github.com/addyosmani/agent-skills"
displayName: "Agent Skills"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "workflows"
  - "tdd"
  - "code-review"
summary: "repository สาธารณะที่รวบรวม production-grade engineering skills"
addedDate: "2026-05-19"
---

**Agent Skills** คือ repository สาธารณะที่รวบรวม **production-grade engineering skills** สำหรับ AI coding agent โดยเฉพาะ แนวคิดหลักของโปรเจกต์นี้คือการนำกระบวนการทำงานของวิศวกรซอฟต์แวร์ระดับ senior มาเข้ารหัสในรูปแบบ Markdown instruction ที่ AI agent สามารถอ่าน ตีความ และนำไปปฏิบัติได้อย่างสม่ำเสมอในทุกขั้นตอนของ software development lifecycle ปัญหาที่โปรเจกต์นี้ต้องการแก้ไขคือพฤติกรรมของ AI coding agent ที่มักเลือกเส้นทางที่สั้นที่สุด ซึ่งหมายถึงการข้ามขั้นตอนสำคัญอย่าง spec writing, testing, security review และ code review อันเป็นพฤติกรรมที่ยอมรับไม่ได้ในระดับ production
### ผู้พัฒนา
โปรเจกต์นี้สร้างและดูแลโดย **Addy Osmani** วิศวกรอาวุโสจาก Google ผู้เชี่ยวชาญด้าน web performance, developer tooling และ JavaScript engineering เขาเป็นที่รู้จักในฐานะผู้เขียนหนังสือ "Learning JavaScript Design Patterns" และเป็นผู้ผลักดัน best practice หลายอย่างในวงการ web development repository นี้มีสถิติที่บ่งชี้ถึงความสนใจของชุมชนอย่างมีนัยสำคัญ ด้วยจำนวน star มากกว่า 24,000 และ fork มากกว่า 3,000 ภายในระยะเวลาสั้น ซึ่งสะท้อนถึงความต้องการ standardized workflow สำหรับ AI coding agent ในระดับที่กว้างขวาง
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
จุดที่น่าสนใจทางสถาปัตยกรรมของ Agent Skills คือการที่โปรเจกต์ไม่ได้พึ่งพา programming language หรือ framework ใดเป็นพิเศษ แต่ใช้ **plain Markdown** เป็นสื่อกลาง ทำให้สามารถทำงานร่วมกับ AI coding agent ใดก็ได้ที่รับ system prompt หรือ instruction file ได้ โครงสร้างไฟล์หลักใช้รูปแบบ **`SKILL.md`**** per directory** ซึ่งแต่ละ skill จะอยู่ในโฟลเดอร์ของตนเองภายใต้ `skills/`
ทุก `SKILL.md` มี **anatomy** ที่เป็นมาตรฐาน ประกอบด้วย frontmatter ที่ระบุชื่อและ description สำหรับ auto-triggering, ส่วน Overview อธิบายว่า skill ทำอะไร, ส่วน When to Use กำหนด triggering condition, ส่วน Process ที่เป็น step-by-step workflow พร้อม exit criteria, ส่วน **Anti-rationalization table** ที่ระบุ "ข้อแก้ตัว" ที่ agent มักอ้างเพื่อข้ามขั้นตอน พร้อม counter-argument, ส่วน Red Flags สำหรับตรวจจับสัญญาณอันตราย และส่วน Verification ที่กำหนด evidence requirement ก่อนที่จะถือว่า skill สำเร็จ
แนวคิดการออกแบบสำคัญคือ **progressive disclosure** กล่าวคือ `SKILL.md` ทำหน้าที่เป็น entry point และ supporting reference จะถูก load เฉพาะเมื่อจำเป็น เพื่อลด token usage ให้เหมาะสมกับ context window ของ LLM
### ฟีเจอร์หลักและโครงสร้าง Skill
โปรเจกต์ประกอบด้วย **20 core skills** ที่จัดกลุ่มตาม software development lifecycle 6 ระยะ ได้แก่ Define, Plan, Build, Verify, Review และ Ship โดยแต่ละระยะมี skill ดังนี้
ใน **Define phase** มี `idea-refine` สำหรับกระบวนการ divergent/convergent thinking เพื่อเปลี่ยนความคิดคลุมเครือให้เป็น concrete proposal และ `spec-driven-development` สำหรับการเขียน PRD ครอบคลุม objective, commands, project structure, code style, testing strategy และ boundaries ก่อนที่จะเขียนโค้ดแม้แต่บรรทัดเดียว ใน **Plan phase** มี `planning-and-task-breakdown` สำหรับแตก spec ออกเป็น task ขนาดเล็กที่มี acceptance criteria ชัดเจน
ใน **Build phase** มี skill สำคัญ 5 รายการ ได้แก่ `incremental-implementation` ที่ใช้หลัก thin vertical slice คือ implement-test-verify-commit ทีละชิ้น, `test-driven-development` ที่บังคับใช้แนวทาง Red-Green-Refactor และ test pyramid แบบ 80/15/5, `context-engineering` สำหรับการจัดการข้อมูลที่ป้อนให้ agent ในแต่ละ session, `source-driven-development` ที่บังคับให้อ้างอิง official documentation ก่อนตัดสินใจเลือก framework และ `frontend-ui-engineering` พร้อม `api-and-interface-design`
ใน **Verify phase** มี `browser-testing-with-devtools` ที่ใช้ **Chrome DevTools MCP** สำหรับตรวจสอบ runtime data ในเบราว์เซอร์จริง และ `debugging-and-error-recovery` ที่กำหนด five-step triage: reproduce → localize → reduce → fix → guard ใน **Review phase** มี skill ครอบคลุม code review, code simplification, security hardening ตามมาตรฐาน OWASP Top 10 และ performance optimization ที่ยึดหลัก Core Web Vitals ใน **Ship phase** มี skill ครอบคลุม git workflow, CI/CD, deprecation, documentation และ production launch
นอกจาก skill หลักยังมี **3 agent personas** ที่เป็น pre-configured specialist ได้แก่ `code-reviewer` ในฐานะ Senior Staff Engineer, `test-engineer` ในฐานะ QA Specialist และ `security-auditor` ในฐานะ Security Engineer รวมถึง **4 reference checklists** สำหรับ testing patterns, security, performance และ accessibility
### Slash Commands และ Auto-triggering
ระบบ **slash commands** เป็นกลไกหลักที่ผู้ใช้โต้ตอบกับ skill โดยมี 7 commands ที่ map ตรงกับ development lifecycle ได้แก่ `/spec`, `/plan`, `/build`, `/test`, `/review`, `/code-simplify` และ `/ship` แต่ละ command จะ activate skill ที่เกี่ยวข้องโดยอัตโนมัติ ยิ่งไปกว่านั้น skill ยังสามารถ trigger ได้เองตามบริบท เช่น การออกแบบ API จะ trigger `api-and-interface-design` และการสร้าง UI จะ trigger `frontend-ui-engineering` โดยที่ผู้ใช้ไม่ต้องระบุเอง
**Engineering philosophy** ที่ฝังอยู่ใน skill มาจากหนังสือ Software Engineering at Google และ Google Engineering Practices Guide ทำให้แนวคิดอย่าง **Hyrum's Law** ปรากฏใน API design skill, **Beyonce Rule** และ test pyramid ปรากฏใน testing skill, **Chesterton's Fence** ปรากฏใน code simplification skill และ trunk-based development พร้อม Shift Left principle ปรากฏใน git และ CI/CD skill
### การติดตั้งและการใช้งาน
Agent Skills รองรับ AI coding tool หลายตัว สำหรับ **Claude Code** ซึ่งเป็น recommended platform สามารถติดตั้งผ่าน plugin marketplace ได้ด้วยคำสั่ง:
`/plugin marketplace add addyosmani/agent-skills<br>/plugin install agent-skills@addy-agent-skills`
หรือใช้ local install ด้วย:
`git clone https://github.com/addyosmani/agent-skills.git<br>claude --plugin-dir /path/to/agent-skills`
สำหรับ **Cursor** สามารถคัดลอก `SKILL.md` ใดก็ได้ไปวางใน `.cursor/rules/` สำหรับ **Gemini CLI** ใช้คำสั่ง `gemini skills install` พร้อม path ไปยัง skills directory สำหรับ **Windsurf** เพิ่ม skill content เข้าไปใน rules configuration และสำหรับ **GitHub Copilot** ใช้ agent definitions จาก `agents/` เป็น Copilot personas โดยรวม skill content ใส่ใน `.github/copilot-instructions.md` รวมถึงรองรับ **OpenCode** และ **Kiro IDE** ด้วย
### บริบทในระบบนิเวศ
Agent Skills เป็นส่วนหนึ่งของกระแสที่กำลังเติบโตอย่างรวดเร็วในแวดวง **agentic AI development** ซึ่งนักพัฒนาและนักวิจัยพยายามหาคำตอบว่าจะทำให้ AI coding agent ทำงานอย่างมีวินัยและคาดเดาได้อย่างไร โปรเจกต์นี้มีความสัมพันธ์โดยตรงกับ **Claude Code ecosystem** โดยเป็นหนึ่งในสองโปรเจกต์แรกๆ ที่ได้รับการรองรับผ่านระบบ plugin marketplace ของ Claude Code อย่างเต็มรูปแบบ
แนวทางที่ Agent Skills ใช้ มีความแตกต่างจาก agent framework ประเภทอื่นอย่างชัดเจน กล่าวคือ แทนที่จะสร้าง orchestration layer หรือ multi-agent pipeline ที่ซับซ้อน โปรเจกต์นี้มุ่งแก้ไขปัญหาที่ระดับ **cognitive instruction** ด้วยการกำหนด workflow ที่ชัดเจนและ verifiable พร้อมกลไก anti-rationalization เพื่อป้องกันไม่ให้ agent ข้ามขั้นตอน แนวทางนี้ตั้งอยู่บนหลักการว่า AI agent ที่ดีที่สุดไม่ใช่ agent ที่ชาญฉลาดที่สุด แต่คือ agent ที่ **สม่ำเสมอที่สุด** ในการปฏิบัติตามกระบวนการที่พิสูจน์แล้วว่าให้ผลลัพธ์ระดับ production
