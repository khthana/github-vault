---
url: "https://github.com/obsidianmd/obsidian-skills"
displayName: "obsidian-skills"
category: "Claude :: Knowledge & Memory"
tags:
  - "obsidian"
  - "agent-skills"
  - "knowledge-management"
summary: "รวบรวม Agent Skills หรือชุดความสามารถเชิงข้อกำหนด (specification-based skill definitions) สำหรับให้ AI agent ทำงานร่วมกับ Obsidian"
addedDate: "2026-05-19"
---

**obsidian-skills** คือ repository ที่รวบรวม **Agent Skills** หรือชุดความสามารถเชิงข้อกำหนด (specification-based skill definitions) สำหรับให้ AI agent ทำงานร่วมกับ **Obsidian** ได้อย่างถูกต้องและลึกซึ้ง โดยผ่านมาตรฐาน **Agent Skills Specification** ซึ่งเป็น open specification ที่ออกแบบให้ skill ชุดเดียวสามารถนำไปใช้ได้กับ agent หลายประเภทโดยไม่ต้องปรับแต่ง
ผู้พัฒนาโปรเจกต์นี้คือ **Steph Ango** ซึ่งดำรงตำแหน่ง CEO ของ Obsidian โดยใช้ชื่อ GitHub ว่า **kepano** ความสำคัญของจุดนี้อยู่ที่การที่ผู้สร้างเครื่องมือ (tool vendor) โดยตรงเป็นผู้ออกแบบ skill package อย่างเป็นทางการ ซึ่งนับเป็นสัญญาณที่บ่งชี้ว่า Agent Skills ecosystem กำลังก้าวจาก general-purpose skills ไปสู่ vertical domain integration อย่างเต็มรูปแบบ [MediumMedium](https://addozhang.medium.com/obsidian-skills-empowering-ai-agents-to-master-obsidian-knowledge-management-8b4f6d844b34)
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
ทุก skill ใน repository นี้ปฏิบัติตาม **Agent Skills Specification** ซึ่งรับประกันว่า skill จะทำงานได้สม่ำเสมอบน agent platform ที่หลากหลาย โดยไม่จำเป็นต้องแก้ไข skill files เพิ่มเติม [DeepWiki](https://deepwiki.com/kepano/obsidian-skills)
โครงสร้างของ repository แบ่งออกเป็นสองส่วนหลัก ได้แก่ ไดเรกทอรี `.claude-plugin/` สำหรับการกำหนดค่า Claude Code plugin และไดเรกทอรี `skills/` ที่เก็บ skill แต่ละตัวไว้ในโฟลเดอร์ย่อย โดยทุก skill ถูกนิยามผ่านไฟล์ **SKILL.md** ซึ่งทำหน้าที่เป็น interface layer ระหว่าง AI agent กับไฟล์ใน Obsidian vault [DeepWiki](https://deepwiki.com/kepano/obsidian-skills)
รูปแบบของ SKILL.md นั้นไม่ใช่ code แต่เป็น **Markdown-driven specification** กล่าวคือเป็น specification เชิง markdown ที่สอน Claude Code หรือ agent ที่รองรับ ให้เข้าใจและดำเนินการกับ context เฉพาะของ Obsidian ได้ ไม่ว่าจะเป็นการตีความ file type ต่าง ๆ การ automate workflow ที่ผูกกับ note หรือการสร้าง output ที่สอดคล้องกับ convention ของผู้ใช้ [SourceForge](https://sourceforge.net/projects/obsidian-skills.mirror/)
### Skills หลักที่มีใน Repository
โปรเจกต์นี้ประกอบด้วย 5 skills ดังนี้
**obsidian-markdown** เป็น skill ที่ครอบคลุมมากที่สุด ใช้เมื่อทำงานกับไฟล์ `.md` ใน Obsidian โดยครอบคลุม syntax เฉพาะของ Obsidian เช่น wikilinks, embeds, callouts, properties และ comments Obsidian ขยาย CommonMark และ GFM ด้วย wikilinks, embeds, callouts, properties, comments และ syntax อื่น ๆ ซึ่ง skill นี้จะ document เฉพาะส่วนที่เป็น Obsidian extension โดยสมมติว่า agent มีความรู้เรื่อง standard Markdown อยู่แล้ว ตัวอย่างเช่น การใช้ `[[Note Name]]` สำหรับ internal wikilink การฝัง content ด้วย `![[...]]` และการสร้าง callout box ในรูปแบบ `> [!note]` [GitHubGitHub](https://github.com/kepano/obsidian-skills/blob/main/skills/obsidian-markdown/SKILL.md)
**obsidian-bases** รองรับการสร้างและแก้ไขไฟล์ Obsidian Bases (`.base`) ซึ่งเป็น YAML-based files ที่นิยาม dynamic views ของ notes ใน vault ไฟล์ Base สามารถประกอบด้วย multiple views, global filters, formulas, property configurations และ custom summaries โดยมี view type หลายแบบเช่น table, cards, list และ map รวมถึงรองรับการเขียน formula เพื่อคำนวณค่าต่าง ๆ ข้ามไฟล์ [GitHub](https://github.com/kepano/obsidian-skills/blob/main/skills/obsidian-bases/SKILL.md)
**json-canvas** เป็น skill สำหรับทำงานกับไฟล์ `.canvas` ซึ่งปฏิบัติตาม **JSON Canvas open format** โดยรองรับการสร้าง nodes, edges, groups และ connections บน visual canvas
**obsidian-cli** ช่วยให้ agent สามารถโต้ตอบกับ Obsidian vault ผ่าน **Obsidian CLI** ได้โดยตรงเช่น การ create note ด้วยคำสั่ง `obsidian create name="My Note" content="Hello world"` และการอ้างอิงไฟล์ด้วย parameter `file=` หรือ `path=` [GitHub](https://github.com/kepano/obsidian-skills/blob/main/skills/obsidian-cli/SKILL.md)
**defuddle** เป็น skill พิเศษที่ทำหน้าที่สกัด clean Markdown จากหน้าเว็บ เพื่อลด token usage ก่อนนำข้อมูลส่งให้ agent ประมวลผล
### การติดตั้ง
repository รองรับ 3 แนวทางการติดตั้ง สำหรับ **Claude Code** ให้นำเนื้อหาของ repository วางไว้ในโฟลเดอร์ `/.claude` ที่ root ของ Obsidian vault สำหรับ **Codex CLI** ให้คัดลอกโฟลเดอร์ `skills/` ไปไว้ที่ path `~/.codex/skills` และสำหรับ **OpenCode** ให้ clone repository ทั้งหมดลงใน `~/.opencode/skills/obsidian-skills/` โดย OpenCode จะ auto-discover ไฟล์ SKILL.md ทั้งหมดโดยอัตโนมัติ ไม่ต้องแก้ไข config file ใด ๆ เพียงรีสตาร์ท OpenCode นอกจากนี้ยังรองรับการติดตั้งผ่าน marketplace plugin command และ `npx skills add` ซึ่งเป็นวิธีที่สะดวกที่สุด [github](https://github.com/kepano/obsidian-skills)
### บริบทใน Ecosystem ที่เกี่ยวข้อง
โปรเจกต์นี้มีนัยสำคัญเชิง ecosystem หลายประการ ประการแรก มันเป็นตัวอย่างของ **vertical domain skill package** กล่าวคือ skill ที่ถูกออกแบบเฉพาะสำหรับเครื่องมือหนึ่งโดยเฉพาะ แทนที่จะเป็น general-purpose skill ประการที่สอง โปรเจกต์นี้รับประกัน compatibility กับ agent platform ที่ implement Agent Skills Specification ซึ่งในปัจจุบันรวมถึง Claude Code และ Codex CLI [DeepWiki](https://deepwiki.com/kepano/obsidian-skills)
ในแง่ของ Obsidian ecosystem เอง skill ชุดนี้เปิดโอกาสให้ agentic workflow เข้ามาช่วยจัดการ knowledge base ได้อย่างเป็นระบบ เช่นการสร้าง base view สำหรับไฟล์ Markdown ทุกไฟล์ที่มี category เป็น "article" เรียงตาม creation date โดย AI สามารถระบุและ activate Obsidian Bases skill ได้เองโดยอัตโนมัติ แล้วสร้างไฟล์ `.base` ที่ถูกต้องตาม Base format specifications โดยที่ผู้ใช้ไม่จำเป็นต้องเขียน syntax เองแต่อย่างใด [Medium](https://addozhang.medium.com/obsidian-skills-empowering-ai-agents-to-master-obsidian-knowledge-management-8b4f6d844b34)
จำนวน **27.3k stars** และ **1.8k forks** บน GitHub สะท้อนให้เห็นถึงความสนใจของชุมชน developer ที่กำลังมองหาแนวทาง integrate AI agent เข้ากับ knowledge management workflow ในเชิงปฏิบัติ
