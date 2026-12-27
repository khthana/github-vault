---
url: "https://github.com/anthropics/skills"
displayName: "Skills ของ Anthropic"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "anthropic-official"
  - "office-documents"
summary: "ที่เก็บและตัวอย่างอ้างอิงของระบบ Agent Skills สำหรับ Claude"
addedDate: "2026-05-19"
---

`anthropics/skills` คือ **public repository** ที่ Anthropic เผยแพร่บน GitHub เพื่อเป็นที่เก็บและตัวอย่างอ้างอิงของระบบ **Agent Skills** สำหรับ Claude โดยนิยามหลักของ Agent Skills คือ รูปแบบ (format) ที่มีน้ำหนักเบา (lightweight) และเป็น open format สำหรับการขยายขีดความสามารถของ AI agent ด้วยความรู้เฉพาะทางและ workflow ที่กำหนดไว้ล่วงหน้า กล่าวโดยสรุปคือ Skill คือ "ชุดคำสั่งและทรัพยากรที่ agent โหลดขึ้นมาเมื่อต้องการ" แทนที่จะฝังความรู้ทั้งหมดไว้ใน context ตลอดเวลา [Agentskills](https://agentskills.io/home)
ตัว repository นี้มีจุดประสงค์สองประการควบคู่กัน ประการแรกคือเป็น **reference implementation** ที่แสดงให้เห็นว่า Claude ใช้ระบบ skills อย่างไรใน production จริง และประการที่สองคือเป็น **ตัวอย่างสำหรับนักพัฒนา** ที่ต้องการสร้าง skill ของตนเอง โดย ครอบคลุมตั้งแต่งาน creative (ศิลปะ ดนตรี การออกแบบ) ไปจนถึงงาน technical (การทดสอบ web app, การสร้าง MCP server) และ enterprise workflow (การสื่อสาร, branding) [github](https://github.com/anthropics/skills)
### ผู้พัฒนาและบริบทการเปิดตัว
โปรเจกต์นี้พัฒนาโดย **Anthropic** โดยตรง และถือเป็นการเปิดตัวเชิงยุทธศาสตร์ที่สำคัญในเดือนธันวาคม 2025 Anthropic ได้ปล่อย Agent Skills specification ในฐานะ open standard และ OpenAI ได้นำ format เดียวกันไปใช้กับ Codex CLI และ ChatGPT นั่นหมายความว่า Anthropic ไม่ได้สร้างระบบ skills ไว้ใช้ภายใน Claude เท่านั้น แต่มีเจตนาชัดเจนในการผลักดันให้เป็น **มาตรฐานอุตสาหกรรม** สำหรับ AI agent ทุกผลิตภัณฑ์ [SkillsMP](https://skillsmp.com/)
Agent Skills format ถูกพัฒนาขึ้นโดย Anthropic เป็นผู้ริเริ่ม เปิดเผยเป็น open standard และได้รับการนำไปใช้โดย agent products จำนวนมากที่เพิ่มขึ้นเรื่อย ๆ โดย standard นี้เปิดรับการมีส่วนร่วมจาก ecosystem ที่กว้างขึ้น ปัจจุบัน repository นี้มียอด star บน GitHub สูงกว่า 117,000 และถูก fork ไปแล้วกว่า 13,400 ครั้ง ซึ่งสะท้อนถึงความสนใจจากชุมชนนักพัฒนาในระดับสูงมาก [Agentskills](https://agentskills.io/home)
### สถาปัตยกรรมและโครงสร้างของ Skill
หน่วยพื้นฐานของระบบนี้คือ **folder** ที่มีโครงสร้างดังนี้
`my-skill/<br>├── SKILL.md       # Required: metadata + instructions<br>├── scripts/       # Optional: executable code<br>├── references/    # Optional: documentation<br>├── assets/        # Optional: templates, resources`
ไฟล์หลักที่จำเป็นคือ `SKILL.md` ซึ่งเป็น entrypoint ของ skill โดยไฟล์นี้ต้องเริ่มต้นด้วย YAML frontmatter ตามด้วย Markdown ปกติ โครงสร้างขั้นต่ำของ `SKILL.md` ประกอบด้วย field สองฟิลด์ใน frontmatter ได้แก่ `name` ซึ่งเป็น identifier ของ skill และ `description` ซึ่งอธิบายว่า skill นั้นทำอะไรและควรเรียกใช้เมื่อใด ตามด้วยเนื้อหา Markdown ที่เป็นคำสั่งและแนวทางสำหรับ agent [GitHub](https://github.com/anthropics/skills/blob/main/spec/skill-authoring.md)
กลไกสำคัญที่ทำให้ระบบนี้มีประสิทธิภาพคือ **progressive disclosure** ซึ่งแบ่งการทำงานออกเป็นสามขั้น ได้แก่ **Discovery** ที่ agent โหลดเฉพาะ name และ description ของ skill ทั้งหมดไว้ใน context, **Activation** ที่ agent อ่านไฟล์ `SKILL.md` เต็มฉบับเข้า context เมื่อพบว่า task ตรงกับ skill นั้น และ **Execution** ที่ agent ดำเนินการตามคำสั่ง รวมถึงอาจรัน script หรือโหลดไฟล์เพิ่มเติมตามความจำเป็น การโหลดคำสั่งเต็มรูปแบบเกิดขึ้นเฉพาะเมื่อ task นั้นต้องการจริง ทำให้ agent สามารถมี skill จำนวนมากในมืออยู่ตลอดเวลา โดยใช้ context footprint เพียงเล็กน้อย [Agentskills](https://agentskills.io/home)
### หมวดหมู่ Skill ใน Repository
`anthropics/skills` จัดระเบียบเนื้อหาหลักออกเป็นสามส่วน ได้แก่ `./skills` ซึ่งเป็น skill ตัวอย่างทั้งหมด, `./spec` ซึ่งเป็น Agent Skills specification, และ `./template` ซึ่งเป็น skill template สำหรับเริ่มต้น
ใน `./skills` ประกอบด้วย skill ที่น่าสนใจหลายประเภท โดย **Document Skills** ที่ได้แก่ `docx`, `pdf`, `pptx`, และ `xlsx` นั้นมีความพิเศษอย่างยิ่ง เนื่องจาก skills เหล่านี้เป็น source code ที่ขับเคลื่อนความสามารถด้านการสร้างเอกสารของ Claude ใน production จริง ซึ่งเปิดเผยเป็น source-available (ไม่ใช่ open source) เพื่อให้นักพัฒนาใช้เป็นแนวทางอ้างอิงสำหรับ skill ที่ซับซ้อนและนำมาใช้งานจริงในแอปพลิเคชัน AI [github](https://github.com/anthropics/skills)
นอกจากนั้นยังมี **`mcp-builder`** ซึ่งเป็น skill สำหรับช่วย agent สร้าง MCP server ใหม่ โดยมีแนวทางครอบคลุมตั้งแต่การเลือก transport (Streamable HTTP หรือ stdio), การออกแบบ tool naming ให้ agent ค้นหาได้ง่าย และการเขียน error messages ที่นำทาง agent ไปสู่การแก้ไขได้ รวมถึง **`skill-creator`** ซึ่งเป็น meta-skill สำหรับช่วย agent สร้าง skill ใหม่อย่างมีคุณภาพ รวมถึงระบบ evaluation โดย กลไก triggering หลักอยู่ที่ description field ใน frontmatter ของ SKILL.md ซึ่งกำหนดว่า Claude จะเรียกใช้ skill นั้นหรือไม่ [GitHub](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md)
### การติดตั้งและการใช้งาน
สามารถเข้าถึง skills จาก repository นี้ได้ผ่านสามช่องทางหลัก
**ผ่าน Claude Code** สามารถลงทะเบียน repository เป็น Plugin marketplace ได้ด้วยคำสั่ง `/plugin marketplace add anthropics/skills` จากนั้นติดตั้ง skill set ที่ต้องการ เช่น `document-skills` หรือ `example-skills` ผ่านเมนู Browse and install plugins หรือติดตั้งโดยตรงผ่าน `/plugin install document-skills@anthropic-agent-skills`
**ผ่าน Claude.ai** skill ตัวอย่างทั้งหมดใน repository นี้พร้อมใช้งานสำหรับผู้ใช้ plan แบบชำระเงินอยู่แล้ว และสามารถ upload custom skill ของตนเองได้ตามต้องการ
**ผ่าน Claude API** นักพัฒนาสามารถใช้ pre-built skills ของ Anthropic และ upload custom skills ผ่าน API ได้โดยตรง
### บริบทใน Ecosystem และความสำคัญ
สิ่งที่ทำให้โปรเจกต์นี้มีความสำคัญเกินกว่าการเป็นแค่ตัวอย่างคือการวางตำแหน่งเป็น **open standard** ที่ออกแบบมาให้ทำงานข้าม AI agent ได้หลายตัว Agent Skills เป็น open standard ที่ทำงานร่วมกับ AI agent หลายตัว รวมถึง GitHub Copilot ใน VS Code, GitHub Copilot CLI, และ GitHub Copilot cloud agent นอกจากนี้ Microsoft VS Code ยังรองรับ format นี้โดยตรงในระบบ Agent Customizations ส่วน OpenAI ก็นำรูปแบบ `SKILL.md` เดียวกันไปใช้กับ Codex CLI [Visual Studio Code](https://code.visualstudio.com/docs/copilot/customization/agent-skills)
ผลลัพธ์ที่เกิดขึ้นคือนักพัฒนาที่สร้าง skill ในรูปแบบนี้ครั้งเดียวสามารถนำไปใช้กับ AI agent ได้หลายผลิตภัณฑ์โดยไม่ต้องเขียนซ้ำ ซึ่งเป็นแนวทางเดียวกับที่ **MCP (Model Context Protocol)** ทำในแง่ของ tool integration แต่ Agent Skills เน้นที่ **procedural knowledge** และ **workflow packaging** มากกว่าการเชื่อมต่อกับ external service
Skills แก้ปัญหาที่ agent มักขาด context ที่จำเป็นสำหรับงานจริง โดยการบรรจุ procedural knowledge และ context เฉพาะขององค์กร ทีม หรือผู้ใช้ ลงใน folder ที่พกพาได้และบริหารจัดการผ่าน version control ซึ่ง agent โหลดขึ้นมาตามความต้องการ นี่คือจุดเปลี่ยนสำคัญจากแนวคิด prompt engineering แบบเดิม ไปสู่การจัดการความรู้เชิงโครงสร้างที่ทำซ้ำได้ ตรวจสอบได้ และแบ่งปันกันได้ในระดับองค์กร [Agentskills](https://agentskills.io/home)
