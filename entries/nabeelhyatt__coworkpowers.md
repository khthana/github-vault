---
url: "https://github.com/nabeelhyatt/coworkpowers"
displayName: "CoworkPowers"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "claude-cowork"
  - "plugins"
  - "knowledge-work"
summary: "Claude Code Plugin สำหรับงานเชิงความรู้ที่เรียนรู้สะสมได้"
addedDate: "2026-05-19"
---

**CoworkPowers** คือ **Claude Code plugin** ที่ออกแบบมาเพื่อเสริมสมรรถนะในการทำงานเชิงความรู้ (knowledge work) โดยเฉพาะ ได้แก่ การร่างการสื่อสาร การตัดสินใจเชิงกลยุทธ์ การเตรียมการประชุม และการวิเคราะห์สถานการณ์ต่าง ๆ แก่น core ของโปรเจกต์ไม่ได้อยู่ที่การทำงานครั้งเดียว แต่อยู่ที่แนวคิด **"compound learning"** กล่าวคือ ผลลัพธ์จากงานแต่ละชิ้นจะถูกสกัดเป็น insight และจัดเก็บกลับเข้าระบบ เพื่อให้การทำงานชิ้นถัดไปที่มีลักษณะคล้ายกันทำได้รวดเร็วขึ้น ถูกต้องขึ้น และใช้ทรัพยากรน้อยลง ชื่อโปรเจกต์อ้างอิงถึง **Cowork** ซึ่งเป็น desktop tool ของ Anthropic สำหรับผู้ใช้ที่ไม่ใช่นักพัฒนา และสามารถใช้งานผ่านทั้ง Claude Code และ Cowork ได้พร้อมกัน
### ผู้พัฒนา
โปรเจกต์นี้พัฒนาโดย **Nabeel Hyatt** ซึ่งเป็นบุคคลในแวดวง venture capital และ product strategy โดยได้รับแรงบันดาลใจจากสองโปรเจกต์หลัก ได้แก่ **Superpowers for Claude** (obra/superpowers) ที่นำเสนอ pattern เรื่อง Hard Gates และ Red Flags ในการทำงานของ agent และ **Compound Engineering Plugin** (EveryInc/compound-engineering-plugin) ที่วางปรัชญาการสะสมความรู้ (compounding knowledge) ไว้เป็นรากฐาน โปรเจกต์นี้เผยแพร่ภายใต้ **MIT License** และมีขนาดเล็ก (9 commits, 1 star ณ เวลาที่วิเคราะห์)
### สถาปัตยกรรมและเทคโนโลยี
CoworkPowers ทำงานบน **Claude Code plugin system** โดยโครงสร้างไฟล์หลักประกอบด้วยสามส่วน ได้แก่ `.claude-plugin/plugin.json` ซึ่งเป็น plugin manifest, โฟลเดอร์ `skills/` ที่บรรจุ skill definition แต่ละตัวในรูปแบบ `SKILL.md`, และโฟลเดอร์ `agents/` ที่บรรจุนิยามของ specialized agent มากกว่า 20 ตัว
สถาปัตยกรรมหลักวางอยู่บนหลักการ **parallel multi-agent execution** กล่าวคือแทนที่จะให้ agent ทำงานแบบ sequential การ research และการ review จะเปิด agent หลายตัวพร้อมกันเพื่อลดเวลาการรอ การจัดเก็บความรู้สะสมใช้ **Markdown files with YAML frontmatter** เก็บใน directory `.context/learnings/` โดยแต่ละ insight ถูกแยกเป็นไฟล์เดี่ยว (one-insight-per-file) เพื่อให้ค้นหาได้แม่นยำผ่าน grep แทนที่จะเก็บรวมในเอกสารขนาดใหญ่ซึ่งค้นหาได้ยาก
### Workflow หลักทั้งสี่ขั้นตอน (The Compound Loop)
ระบบแบ่งงานออกเป็นสี่ phase ที่เชื่อมกันเป็นวงจร
**Phase 1: Research** (`/coworkpowers:workflow-research`) เปิด parallel agents สี่ตัว ได้แก่ **context-gatherer**, **stakeholder-mapper**, **constraint-analyzer**, และ **precedent-researcher** โดยระบบจะจำแนก "stakes level" ของงานก่อน งานธรรมดาอย่างอีเมลภายในจะได้รับ agent ชุดเล็ก ส่วนงานสำคัญอย่าง board presentation จะได้รับ agent ชุดเต็ม ขั้นตอนนี้ยังค้นหา past learnings ที่เกี่ยวข้องจากคลัง `.context/learnings/` ก่อนเริ่ม research ใหม่เสมอ
**Phase 2: Work** (`/coworkpowers:workflow-work`) เลือก agent ที่เหมาะสมกับประเภทงาน ได้แก่ **executive-writer** สำหรับงานสื่อสาร, **analyst** สำหรับงานข้อมูล, **decision-architect** สำหรับการตัดสินใจเชิงกลยุทธ์ (มี decision framework มากกว่า 40 รายการ), **meeting-orchestrator** สำหรับเตรียมการประชุม, และ **coach** สำหรับความท้าทายด้านภาวะผู้นำ
**Phase 3: Review** (`/coworkpowers:workflow-review`) ใช้หลัก **progressive loading** โดยงาน low-stakes จะผ่านเพียง clarity check ส่วนงาน high-stakes จะเปิด reviewer สูงสุดแปดตัวพร้อมกัน ได้แก่ **clarity-reviewer**, **tone-calibrator**, **completeness-auditor**, **sensitivity-scanner**, **devil's-advocate**, **risk-assessor**, **strategic-alignment-checker**, และ **actionability-validator** แต่ละ reviewer ส่งกลับ findings พร้อม severity tag สามระดับ คือ **Critical**, **Important**, และ **Minor**
**Phase 4: Compound** (`/coworkpowers:workflow-compound`) เป็น phase ที่สร้างความแตกต่างจาก workflow ทั่วไป หลังงานเสร็จ agent จะสกัดความรู้ออกเป็นสี่ประเภท ได้แก่ **Patterns** (รูปแบบที่ได้ผล), **Templates** (โครงสร้างที่บันทึกไว้ใช้ซ้ำ), **Preferences** (สไตล์ที่ผู้ใช้ชอบ), และ **Failures** (สิ่งที่ผิดพลาดและสาเหตุ)
### รูปแบบการจัดเก็บ Insight
ไฟล์ insight แต่ละไฟล์ใช้ **YAML frontmatter** ระบุ metadata ได้แก่ `type` (pattern/template/preference/failure/insight), `date`, `category`, `task`, `outcome`, และ `tags` โครงสร้าง directory แบ่งตามประเภทงาน เช่น `communication/`, `decision/`, และ `meeting/` พร้อม `INDEX.md` ที่เป็น searchable index รวมของ insight ทั้งหมด แนวคิดนี้ให้ระบบ grep หา insight ที่ตรงประเด็นได้โดยตรง แทนที่จะต้องวิเคราะห์ context จากเอกสารขนาดใหญ่
### การติดตั้ง
สำหรับ **Claude Code** ทำได้สองวิธี คือติดตั้งจาก Marketplace ผ่านคำสั่ง `/plugin install coworkpowers@coworkpowers` หรือ clone repository มาทดสอบในเครื่องด้วย `claude --plugin-dir ./coworkpowers` สำหรับ **Cowork (Claude Desktop)** ให้ download ไฟล์ `coworkpowers.zip` จาก repository แล้ว upload ผ่านเมนู Settings \> Plugins \> Upload Local Plugin
ระบบ support การเชื่อมต่อกับ **MCP (Model Context Protocol) tools** ได้แก่ email, calendar, meeting notes, และ CRM ผ่าน CONNECTORS.md แต่ไม่บังคับ plugin ทำงานได้ด้วย web search และ local files เพียงอย่างเดียว
### บริบทในระบบนิเวศ (Ecosystem Context)
CoworkPowers วางตัวอยู่ในแนวโน้มใหม่ของ **Claude Code plugin ecosystem** ที่กำลังขยายตัวในทิศทางของ knowledge work automation มากกว่า software development เพียงอย่างเดียว จุดที่แตกต่างจาก plugin ทั่วไปคือการวางระบบ **feedback loop** ที่ทำให้ AI เรียนรู้สะสมตาม pattern ของผู้ใช้คนนั้นโดยเฉพาะ แทนที่จะ reset ทุกครั้งที่เริ่ม session ใหม่
ปรัชญานี้สอดคล้องกับการอภิปรายในชุมชน agentic AI ที่ต้องการให้ agent มี **persistent memory** และ **self-improvement loop** โดยไม่ต้องพึ่งพาการ fine-tune model โดยตรง การใช้ plain Markdown files เป็น knowledge store เป็นทางเลือกที่ inspect ได้ง่าย แก้ไขได้ด้วยมือ และไม่ผูกติดกับ database หรือ external service ใด ๆ ทำให้เป็น pattern ที่นักพัฒนาอาจนำไปปรับใช้ใน agent framework อื่น ๆ ได้เช่นกัน
