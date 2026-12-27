---
url: "https://github.com/diet103/claude-code-infrastructure-showcase"
displayName: "Claude Code Infrastructure Showcase"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "agent-skills"
  - "hooks"
  - "subagents"
summary: "รวบรวม infrastructure patterns ซึ่งผ่านการทดสอบในสภาพแวดล้อมการพัฒนาจริง"
addedDate: "2026-05-19"
---

**Claude Code Infrastructure Showcase** เป็น reference library สำหรับ Claude Code ที่รวบรวม infrastructure patterns ซึ่งผ่านการทดสอบในสภาพแวดล้อมการพัฒนาจริง (production-tested) ไว้ในที่เดียว ผู้พัฒนาใช้ชื่อบัญชี GitHub ว่า **diet103** และได้เผยแพร่โปรเจกต์นี้ภายใต้ MIT License โดยไม่มีข้อมูลตัวตนอื่นเปิดเผยสาธารณะ โปรเจกต์นี้ไม่ใช่ application ที่พร้อมใช้งาน หากแต่เป็น **curated reference library** ที่ออกแบบมาให้นักพัฒนานำส่วนประกอบต่าง ๆ ไปประยุกต์ใช้กับโปรเจกต์ของตนเอง โดยมีจุดกำเนิดมาจากประสบการณ์ใช้งาน Claude Code จริงนาน 6 เดือนในการบริหารจัดการ TypeScript microservices project ขนาดใหญ่ที่มีโค้ดมากกว่า 50,000 บรรทัดและมีถึง 6 microservices ในระบบ production
### ปัญหาหลักที่โปรเจกต์นี้แก้ไข
ปัญหาสำคัญที่ผู้พัฒนาพบเจอในการใช้ Claude Code คือ **skills ไม่ทำงานโดยอัตโนมัติ** กล่าวคือนักพัฒนาต้องจดจำและเรียกใช้ skills ด้วยตนเองในแต่ละครั้ง ซึ่งทำให้เกิดความไม่สม่ำเสมอในกระบวนการพัฒนา นอกจากนี้ยังมีปัญหาด้าน **context limit** ที่ทำให้ skills ขนาดใหญ่ไม่สามารถโหลดได้อย่างมีประสิทธิภาพ และปัญหา **context reset** ที่ทำให้บริบทของโปรเจกต์สูญหายทุกครั้งที่เริ่ม session ใหม่
### สถาปัตยกรรมและโครงสร้างหลัก
โปรเจกต์จัดระเบียบทุกอย่างภายใต้ไดเรกทอรี `.claude/` ซึ่งเป็น convention มาตรฐานของ Claude Code และแบ่งออกเป็น 4 ส่วนหลักได้แก่ `skills/`, `hooks/`, `agents/` และ `commands/` ส่วน `dev/` เป็นไดเรกทอรีเสริมที่เก็บ dev documentation ตามรูปแบบที่โปรเจกต์แนะนำ
**ภาษาที่ใช้** ในโปรเจกต์ประกอบด้วย Shell (60.1%) และ JavaScript (39.9%) ซึ่งสะท้อนให้เห็นว่า hooks ส่วนใหญ่ถูกเขียนเป็น shell script ในขณะที่ส่วน skill activation logic ใช้ JavaScript
### ฟีเจอร์หลักทั้ง 4 ส่วน
### Skills และ Modular Pattern (500-Line Rule)
**Skills** คือชุดคำแนะนำและ context ที่ Claude Code โหลดเพื่อช่วยในการพัฒนา โปรเจกต์นี้มี 5 skills สำเร็จรูปได้แก่ `backend-dev-guidelines` สำหรับ Node.js/Express/TypeScript, `frontend-dev-guidelines` สำหรับ React/TypeScript/MUI v7, `skill-developer` เป็น meta-skill สำหรับสร้าง skills ใหม่, `route-tester` สำหรับทดสอบ authenticated API routes และ `error-tracking` สำหรับ Sentry integration
กลยุทธ์สำคัญที่โปรเจกต์นำเสนอคือ **500-Line Rule** ซึ่งบังคับให้แต่ละ skill มีขนาดไม่เกิน 500 บรรทัดต่อไฟล์ เพื่อหลีกเลี่ยงการกิน context window มากเกินไป โดยใช้รูปแบบโครงสร้างแบบ modular ที่แยกเนื้อหาออกเป็น resource files หลายไฟล์ (แต่ละไฟล์ไม่เกิน 500 บรรทัด) ภายใต้โฟลเดอร์ `resources/` แนวคิดนี้เรียกว่า **Progressive Disclosure** คือ Claude โหลดเฉพาะ main SKILL.md ก่อน แล้วค่อยโหลด resource files เพิ่มเติมตามความจำเป็น ซึ่ง `backend-dev-guidelines` มีถึง 12 resource files และ `frontend-dev-guidelines` มี 11 resource files
### Hooks และกลไก Auto-Activation
**Hooks** คือกลไกหัวใจสำคัญที่สุดของโปรเจกต์ โดยมี 6 hooks แบ่งเป็น essential และ optional ที่ประกอบด้วย hooks ประเภท **UserPromptSubmit** ซึ่งทำงานทุกครั้งที่ผู้ใช้ส่ง prompt, **PostToolUse** ที่ทำงานหลังจาก tool ทุกตัวทำงานเสร็จ และ **Stop** hooks ที่ทำงานเมื่อ Claude หยุดตอบสนอง
**skill-activation-prompt** (UserPromptSubmit) และ **post-tool-use-tracker** (PostToolUse) เป็น 2 hooks ที่ถือว่า essential และพร้อมใช้งานโดยไม่ต้องปรับแต่งเพิ่ม กลไกทำงานโดย hook จะวิเคราะห์ prompt ของผู้ใช้ ตรวจสอบ file context ปัจจุบัน จากนั้นเปรียบเทียบกับ configuration ใน **skill-rules.json** เพื่อ suggest skills ที่เกี่ยวข้องโดยอัตโนมัติ กระบวนการนี้แก้ปัญหา "skills ไม่ activate โดยอัตโนมัติ" ได้โดยตรง
hooks ประเภท optional เช่น `tsc-check.sh` ที่ตรวจสอบ TypeScript compilation errors และ `trigger-build-resolver.sh` นั้นต้องปรับแต่ง heavy customization เนื่องจากอ้างอิง monorepo structure เฉพาะของผู้พัฒนา
### Agents
**Agents** คือ specialized subagents ที่ถูก configure มาให้ทำงานเฉพาะด้าน โปรเจกต์มี 10 agents สำเร็จรูปที่ครอบคลุมงานด้าน code architecture review, refactoring, documentation generation, frontend error debugging, API route testing และ TypeScript error resolution เป็นต้น agents เหล่านี้ออกแบบให้ copy-and-use ได้ทันทีโดยไม่ต้องปรับแต่ง ซึ่งแตกต่างจาก hooks บางตัวที่ต้องการ customization
### Dev Docs Pattern และ Slash Commands
**Dev Docs Pattern** คือแนวทางจัดการเอกสารภายในโปรเจกต์เพื่อแก้ปัญหา context reset โดยแบ่งเอกสารออกเป็น 3 ไฟล์ต่องาน ได้แก่ `[task]-plan.md` สำหรับ strategic plan, `[task]-context.md` สำหรับบันทึก key decisions และ file references และ `[task]-tasks.md` ในรูปแบบ checklist สำหรับติดตามความก้าวหน้า เมื่อเริ่ม context ใหม่ นักพัฒนาเพียงให้ Claude อ่านไฟล์เหล่านี้เพื่อ reconstruct บริบทของงานได้ทันที
**Slash Commands** ทั้ง 3 คำสั่งได้แก่ `/dev-docs`, `/dev-docs-update` และ `/route-research-for-testing` ซึ่งช่วยให้การสร้างและอัปเดตเอกสารเหล่านี้เป็นไปโดยอัตโนมัติ
### การติดตั้งและ Integration
โปรเจกต์แนะนำกระบวนการติดตั้งแบบ phased approach เพื่อลดความซับซ้อน โดยเริ่มจาก **Phase 1** (ใช้เวลาประมาณ 15 นาที) คัดลอก hook 2 ตัวที่ essential ได้แก่ `skill-activation-prompt` และ `post-tool-use-tracker` จากนั้นอัปเดต `settings.json` และติดตั้ง hook dependencies ซึ่ง settings.json ที่แนบมาเป็นเพียง example และต้องปรับส่วน Stop hooks ที่อ้างอิง monorepo structure ออกก่อน **Phase 2** (10 นาที) เลือก skill ที่เกี่ยวข้องกับโปรเจกต์ตัวเองมา 1 skill พร้อมสร้าง `skill-rules.json` **Phase 3** ทดสอบว่า skill activate ได้ถูกต้อง และ **Phase 4** เพิ่ม agents และ slash commands ตามความต้องการ
ตัวอย่าง domain ที่ skills ใช้อ้างอิงเป็น generic blog (Post/Comment/User entities) ซึ่งเป็นเพียง teaching examples ที่ต้องปรับให้ตรงกับ business domain ของโปรเจกต์จริง
### บริบทในระบบนิเวศ (Ecosystem)
โปรเจกต์นี้อยู่ในระบบนิเวศของ **Claude Code** ซึ่งเป็น agentic coding tool ของ Anthropic ที่ทำงานผ่าน command line โดยมีกลไก hooks, skills และ agents เป็นส่วนขยายที่ผู้ใช้กำหนดเองได้ showcase นี้จึงเป็นหนึ่งในความพยายามของ community ที่จะสร้าง best practice layer สำหรับ Claude Code ก่อนที่ Anthropic จะมีเอกสารอย่างเป็นทางการในระดับนี้
ความนิยมของโปรเจกต์สะท้อนจากตัวเลข **9,000 stars** และ **1,200 forks** บน GitHub ซึ่งสูงมากสำหรับ repository ที่เพิ่งสร้างขึ้นมาไม่นาน สาเหตุส่วนหนึ่งมาจากการที่ผู้พัฒนาโพสต์แชร์ประสบการณ์บน Reddit ก่อนในหัวข้อ "Claude Code is a Beast – Tips from 6 Months of Hardcore Use" ซึ่งได้รับความสนใจอย่างกว้างขวางและนำไปสู่การสร้าง showcase นี้ตามคำร้องขอของ community
โดยรวมแล้ว **Claude Code Infrastructure Showcase** เป็นโปรเจกต์ที่มีคุณค่าสูงสำหรับทีมพัฒนาที่ใช้ Claude Code ในการทำงานจริง โดยเฉพาะอย่างยิ่งในโปรเจกต์ขนาดกลางถึงใหญ่ที่ต้องการความสม่ำเสมอและประสิทธิภาพในการทำงานร่วมกับ AI assistant
