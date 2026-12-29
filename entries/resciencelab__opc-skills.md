---
url: "https://github.com/ReScienceLab/opc-skills"
displayName: "OPC Skills"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "business-skills"
summary: "เตรียมชุด skills สำเร็จรูปที่ออกแบบมาสำหรับกลุ่ม solopreneur"
addedDate: "2026-04-29"
---

### OPC Skills — Agent Skills สำหรับ Solopreneurs
### ภาพรวมและที่มาของโปรเจกต์
**OPC Skills** (One-Person Company Skills) เป็น repository โอเพนซอร์สที่พัฒนาและดูแลโดย **ReScienceLab** ซึ่งเป็นองค์กรวิจัยและพัฒนาที่มุ่งเน้นการสร้างเครื่องมือเสริมศักยภาพสำหรับ AI agent เป้าหมายหลักของโปรเจกต์คือการจัดเตรียมชุด **skills** สำเร็จรูปที่ออกแบบมาสำหรับกลุ่ม solopreneur, indie hacker, และผู้ประกอบการรายเดียว (one-person company) ซึ่งต้องการใช้ AI coding agent เป็นผู้ช่วยดำเนินงานประจำวันในเชิงธุรกิจและเทคนิค โปรเจกต์นี้ได้รับ star มากกว่า 809 ดาวบน GitHub และมียอด fork กว่า 91 ครั้ง ณ ปัจจุบัน
### แนวคิดของ Agent Skills
คำว่า **Skill** ในบริบทนี้หมายถึงโฟลเดอร์ที่รวมคำสั่ง (instructions), สคริปต์, และทรัพยากรต่าง ๆ ที่ AI agent สามารถโหลดขึ้นมาใช้งานแบบ **dynamic** ได้ตามประเภทของงานที่ต้องการ แนวคิดนี้อิงตามมาตรฐาน **Agent Skills** ที่พัฒนาขึ้นโดย Anthropic และเผยแพร่เป็น open standard ผ่านทาง agentskills.io โดยแต่ละ skill จะเป็น self-contained หมายความว่ามีไฟล์ **SKILL.md** เป็นจุดศูนย์กลางที่บรรจุ metadata และคำสั่งสำหรับ agent ไว้ครบถ้วนในตัวเอง
ปัญหาที่ Agent Skills ออกแบบมาแก้ไขคือ AI agent มักขาด **procedural knowledge** และ context เฉพาะทางที่จำเป็นต่อการทำงานได้อย่างน่าเชื่อถือ skills จึงเป็นกลไกให้ agent ขยายขีดความสามารถของตนได้ตามงานที่เผชิญอยู่ โดยไม่ต้อง hard-code ความรู้ดังกล่าวไว้ใน system prompt หลัก
### สถาปัตยกรรมและโครงสร้างของ Repository
โครงสร้างไดเรกทอรีของ opc-skills แบ่งออกเป็นส่วนสำคัญหลายส่วน ได้แก่ โฟลเดอร์ **`skills/`** ซึ่งบรรจุ skill แต่ละตัวในรูปแบบโฟลเดอร์ย่อย, โฟลเดอร์ **`template/`** สำหรับผู้ที่ต้องการสร้าง skill ใหม่, โฟลเดอร์ **`.agents/`** ที่เก็บ configuration ของ agent เฉพาะทาง, โฟลเดอร์ **`.claude-plugin`** และ **`.hal`** ที่เกี่ยวข้องกับ integration กับ Claude Code, ไฟล์ **`skills.json`** ที่ทำหน้าที่เป็น manifest catalog ของ skill ทั้งหมด และโฟลเดอร์ **`website/`** สำหรับเนื้อหาเว็บไซต์ opc.dev
ในแง่ภาษาโปรแกรมที่ใช้ repository นี้ประกอบด้วย **Python** (50.8%), **JavaScript** (43.2%), และ **HTML** (6.0%) ซึ่งสะท้อนให้เห็นว่า skill แต่ละตัวอาจมีสคริปต์แบ็กเอนด์ที่เขียนด้วย Python สำหรับการประมวลผล และ JavaScript สำหรับการเชื่อมต่อกับ API ภายนอก
### Skill ที่รวมอยู่ในโปรเจกต์
OPC Skills มี skill พร้อมใช้งานทั้งสิ้น 10 รายการ แต่ละตัวออกแบบมาเพื่อโดเมนงานที่แตกต่างกัน
**seo-geo** เป็น skill สำหรับทำ SEO และ GEO (Generative Engine Optimization) ซึ่งช่วยปรับปรุงเนื้อหาให้ค้นพบได้ทั้งบน search engine แบบดั้งเดิมและบน AI search engine อย่าง ChatGPT, Perplexity, และ Google **requesthunt** ช่วยค้นหาและวิเคราะห์ความต้องการของตลาดจาก Reddit, Twitter/X, และ GitHub เพื่อ validate ไอเดียผลิตภัณฑ์ **domain-hunter** ค้นหาชื่อโดเมนที่ว่าง เปรียบเทียบราคาระหว่าง registrar ต่าง ๆ และค้นหา promo code ที่ใช้ได้
**logo-creator** และ **banner-creator** เป็น creative skill ที่ช่วยสร้างโลโก้และ banner โดยใช้ AI สำหรับแพลตฟอร์มต่าง ๆ เช่น GitHub, Twitter, และ LinkedIn โดยทั้งสองตัวมี dependency กับ **nanobanana** ซึ่งเป็น skill สำหรับสร้างภาพผ่าน Gemini Pro Image (Nano Banana Pro) **reddit** และ **twitter** เป็น skill สำหรับค้นหาและดึงเนื้อหาจากแพลตฟอร์มดังกล่าวผ่าน public JSON API และ twitterapi.io ตามลำดับ **producthunt** ช่วยค้นหาข้อมูลจาก Product Hunt ทั้งในส่วนของ post, topic, user, และ collection และ **archive** ทำหน้าที่บันทึก session learnings และ debugging solutions ในรูปแบบ indexed markdown
ทั้งนี้มีระบบ **skill dependency** ที่ต้องระวัง เช่น domain-hunter ต้องการ twitter และ reddit ก่อน ส่วน logo-creator และ banner-creator ต้องการ nanobanana เป็นเงื่อนไขเบื้องต้น
### ฟีเจอร์หลักและความสามารถของโปรเจกต์
จุดแข็งของ opc-skills อยู่ที่ความเป็น **cross-tool compatibility** กล่าวคือ skill ชุดเดียวกันสามารถทำงานได้กับ AI coding agent กว่า 16 รายการ ได้แก่ Claude Code, Cursor, Windsurf, Factory Droid, OpenCode, Codex, GitHub Copilot, Gemini CLI, Goose, Kilo Code, Roo Code, Trae และอื่น ๆ โดยผ่านระบบ **npx skills** ซึ่งเป็น universal installer ที่ไม่จำเป็นต้อง configure แยกสำหรับแต่ละ tool
นอกจากนี้ยังรองรับการ integrate กับ **Claude Code Plugin Marketplace** โดยตรง ซึ่งทำให้ผู้ใช้ Claude Code สามารถติดตั้งผ่าน `/plugin` command ได้โดยไม่ต้องผ่าน command line
### การติดตั้งและการใช้งาน
การติดตั้งผ่าน Claude Code Plugin Marketplace ทำได้โดยรัน `/plugin marketplace add ReScienceLab/opc-skills` จากนั้นใช้ `/plugin install` ตามด้วยชื่อ skill ที่ต้องการ สำหรับ AI tool อื่น ๆ ใช้คำสั่ง `npx skills add ReScienceLab/opc-skills` เพื่อติดตั้งทุก skill พร้อมกัน หรือระบุ `--skill <ชื่อ>` เพื่อติดตั้งเฉพาะที่ต้องการ
สำหรับผู้ที่ต้องการสร้าง skill ของตนเอง กระบวนการประกอบด้วยการสร้างโฟลเดอร์ใน `skills/` แล้วเพิ่มไฟล์ `SKILL.md` ที่มี YAML frontmatter อย่างน้อยสองฟิลด์คือ `name` และ `description` โดยอาจเพิ่มสคริปต์และ resource เสริมในโฟลเดอร์เดียวกัน
### บริบทใน Ecosystem ที่เกี่ยวข้อง
OPC Skills ดำรงอยู่ในระบบนิเวศที่กว้างขึ้นของ **Agent Skills standard** ซึ่ง Anthropic พัฒนาและปล่อยเป็น open standard เพื่อให้ agent ทุกยี่ห้อสามารถนำไปรองรับได้โดยไม่ถูกผูกกับ vendor รายใดรายหนึ่ง โปรเจกต์นี้มีบทบาทเป็น **community skill library** ที่สนองตลาด solopreneur โดยเฉพาะ ซึ่งต่างจาก enterprise-grade tool ที่มักเน้น workflow ขนาดใหญ่
แพลตฟอร์ม **skills.sh** ทำหน้าที่เป็น registry กลางสำหรับค้นหาและเรียกดู skill จาก repository ต่าง ๆ ในลักษณะเดียวกับ npm registry สำหรับ JavaScript package ส่วน **opc.dev** เป็นเว็บไซต์หลักสำหรับเอกสารและตัวอย่างการใช้งาน และ **DeepWiki** ทำหน้าที่เป็น AI-powered documentation layer ที่ sync กับ repository โดยอัตโนมัติ ช่วยให้ผู้ใช้ถามคำถามเกี่ยวกับ codebase ได้แบบ interactive
โดยรวมแล้ว opc-skills เป็นตัวอย่างรูปธรรมของแนวทาง **skills-as-code** ที่แยกความรู้เชิงขั้นตอนออกจากตัว model และจัดการผ่านระบบ version control ซึ่งเปิดให้ทั้งการ reuse, version tracking, และ community contribution ในลักษณะเดียวกับ open-source software ทั่วไป
