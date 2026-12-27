---
url: "https://github.com/Piebald-AI/claude-code-system-prompts"
displayName: "Claude Code System Prompts"
category: "AI-Coding :: Learning & Resources"
tags:
  - "claude-code"
  - "system-prompts"
  - "prompt-engineering"
summary: "รวบรวมและเผยแพร่ system prompt ทั้งหมดของ Claude Code"
addedDate: "2026-05-19"
---

**claude-code-system-prompts** คือ repository สาธารณะที่รวบรวมและเผยแพร่ system prompt ทั้งหมดของ **Claude Code** ซึ่งเป็น command-line tool สำหรับ agentic coding ที่พัฒนาโดย Anthropic โดย repository นี้มีจุดประสงค์เพื่อให้ชุมชนนักพัฒนาสามารถศึกษา ตรวจสอบ และทำความเข้าใจกลไกภายในที่ Claude Code ใช้ในการสั่งงาน AI model ได้อย่างโปร่งใส ณ ปัจจุบัน repository มี **6.4k stars** และ **878 forks** บน GitHub ซึ่งสะท้อนถึงความสนใจจากชุมชนในระดับสูง
### ผู้พัฒนาและที่มา
repository นี้ดูแลโดย **Piebald-AI** ซึ่งเป็น organization บน GitHub ที่อยู่เบื้องหลังผลิตภัณฑ์ชื่อ **Piebald** ซึ่งตนเองนิยามว่าเป็น "ultimate agentic AI developer experience" สำหรับนักพัฒนา Piebald-AI ไม่ใช่ Anthropic โดยตรง แต่เป็นบุคคลภายนอกที่ทำ reverse engineering เพื่อดึง system prompt จาก source code ที่ compiled ของ Claude Code package บน npm มีผู้ร่วมพัฒนาหลักอยู่ 4 คน และมีการ commit รวมกันกว่า **289 commits** ครอบคลุมประวัติการเปลี่ยนแปลงตั้งแต่ Claude Code v2.0.14 เป็นต้นมา
### บริบทและปัญหาที่โปรเจกต์นี้แก้ไข
สิ่งที่ทำให้โปรเจกต์นี้มีคุณค่าโดดเด่นคือข้อเท็จจริงที่ว่า **Claude Code ไม่ได้ใช้ system prompt เพียงชุดเดียว** แต่ประกอบด้วย prompt หลากหลายชุดที่ถูกเลือกใช้แบบมีเงื่อนไข (conditionally injected) ขึ้นอยู่กับ environment, configuration, และ context ของการทำงาน ทั้งหมดนี้ถูกฝังอยู่ใน JavaScript file ขนาดใหญ่ที่ผ่านการ minification มาแล้ว ทำให้ยากต่อการอ่านโดยตรง Piebald-AI จึงพัฒนาสคริปต์อัตโนมัติเพื่อ extract prompt เหล่านี้ออกมาจาก npm package ของ Claude Code โดยตรง ผลลัพธ์ที่ได้จึงเป็น prompt ที่ **รับประกันความแม่นยำ 100%** เนื่องจากดึงจาก source เดิมที่ Claude Code ใช้งานจริง
### โครงสร้างและสถาปัตยกรรมของ Repository
เนื้อหาภายใน repository แบ่งออกเป็นหมวดหมู่หลักดังนี้
**Agent Prompts** ครอบคลุม system prompt สำหรับ sub-agent ประเภทต่าง ๆ ที่ Claude Code ใช้ในการประมวลผลแบบ multi-agent ได้แก่ Explore sub-agent ที่ทำหน้าที่สำรวจ codebase, Plan sub-agent ที่วางแผนการดำเนินงานขั้นสูง, และ Task sub-agent ที่รับผิดชอบการดำเนินงานเฉพาะด้าน นอกจากนี้ยังรวม prompt สำหรับ utility agents เช่น conversation compaction, CLAUDE.md generation, memory consolidation, และ security monitoring อีกด้วย
**System Prompts** คือส่วนหลักของ system prompt ที่แยกออกเป็น fragment ย่อย ๆ แต่ละชิ้นควบคุมพฤติกรรมเฉพาะด้าน เช่น การจัดการ output format, การใช้งาน tool, การหลีกเลี่ยง over-engineering, กฎด้าน security, และพฤติกรรมในโหมดพิเศษต่าง ๆ เช่น **Plan mode**, **Auto mode**, **Minimal mode**, และ **Learning mode**
**System Reminders** คือชุดข้อความแจ้งเตือนประมาณ 40 รายการที่ถูก inject เข้าสู่บริบทการสนทนาแบบ dynamic ตามเหตุการณ์ที่เกิดขึ้น เช่น การแจ้งเตือนเมื่อไฟล์ถูกแก้ไขจากภายนอก, การแจ้งสถานะ token usage, หรือการแจ้งเมื่อ hook ทำงานสำเร็จหรือล้มเหลว
**Tool Descriptions** ครอบคลุม description ของ builtin tool ทั้งหมด เช่น `Bash`, `Edit`, `Write`, `ReadFile`, `Glob`, `Grep`, `WebFetch`, `WebSearch`, `TodoWrite`, `TaskCreate` และ tool ด้าน agent coordination อย่าง `TeammateTool` และ `SendMessageTool` ที่น่าสังเกตคือ tool description ของ `Bash` เพียง tool เดียวถูกแยกออกเป็น fragment ย่อยจำนวนมาก เพื่อควบคุมพฤติกรรมในบริบทต่าง ๆ เช่น sandbox mode, git operations, parallel commands, และ sleep behavior
**Data** คือ template และ reference documentation ที่ embed ไว้ภายใน Claude Code ครอบคลุม SDK reference สำหรับหลายภาษา ได้แก่ Python, TypeScript, Go, Java, C#, PHP, Ruby รวมถึง API reference สำหรับ streaming, tool use, Files API, Message Batches API และ Claude model catalog
**Skills** คือ prompt สำหรับ slash command และ workflow เฉพาะทาง เช่น `/init`, `/loop`, `/stuck`, `/security-review`, `/pr-comments`, `/batch` และ skill สำหรับ verification workflow
### ฟีเจอร์และคุณค่าหลักของโปรเจกต์
ประเด็นที่โดดเด่นที่สุดคือ **CHANGELOG.md** ที่ติดตามการเปลี่ยนแปลงของ system prompt ตลอด **131 versions** ตั้งแต่ Claude Code v2.0.14 ซึ่งช่วยให้นักวิจัยและนักพัฒนาสามารถวิเคราะห์วิวัฒนาการของการออกแบบ prompt ได้อย่างละเอียด นอกจากนั้น repository มีการระบุ **token count** ของแต่ละ prompt ซึ่งมีประโยชน์ในการวิเคราะห์ต้นทุนและประสิทธิภาพของ context window
โปรเจกต์นี้ยังมาพร้อมกับเครื่องมือประกอบชื่อ **tweakcc** ซึ่งเป็น tool แยกต่างหากที่ช่วยให้ผู้ใช้สามารถ patch system prompt ใน Claude Code installation ของตนเองได้ รองรับทั้ง npm-based และ native binary version โดย tweakcc มีฟีเจอร์ diffing และ conflict management สำหรับจัดการกรณีที่ผู้ใช้และ Anthropic มีการแก้ไข prompt เดียวกันพร้อมกัน
### การอัปเดตและวงรอบการเผยแพร่
Piebald-AI ระบุว่า repository นี้ได้รับการอัปเดต **ภายในไม่กี่นาทีหลังจาก Claude Code ออก release ใหม่** โดยอาศัยระบบ automated extraction ที่ดึง prompt จาก npm package โดยตรง ทุกครั้งที่มี release ใหม่ จะมีการสร้าง GitHub Release พร้อมสรุปการเปลี่ยนแปลง และมีการประกาศผ่านช่อง X (Twitter) ของ @PiebaldAI เวอร์ชันล่าสุด ณ วันที่ระบุในเอกสารคือ **Claude Code v2.1.81** (20 มีนาคม 2026)
### บริบทใน Ecosystem
โปรเจกต์นี้อยู่ในบริบทของกระแส **prompt transparency** ที่เกิดขึ้นในชุมชน AI อย่างกว้างขวาง โดยเป็นส่วนหนึ่งของ collection ที่ถูก list ใน **Awesome Claude Code** ซึ่งเป็น curated list ของ resource ที่เกี่ยวข้องกับ Claude Code จากผู้ใช้งานทั่วไป ในแง่เทคนิค การที่ Anthropic ออกแบบ Claude Code ให้ใช้ prompt แบบ modular และ conditionally-injected แทนที่จะเป็น monolithic prompt เดียว สะท้อนถึงแนวทาง **prompt engineering at scale** ที่ซับซ้อนและมีประสิทธิภาพ การมี repository นี้ช่วยให้ชุมชนนักวิจัย, prompt engineer, และนักพัฒนาที่ต้องการสร้าง agentic coding tool ของตนเองสามารถศึกษาแนวทางการออกแบบในระดับ production ที่ผ่านการพัฒนาจริงได้โดยตรง
ในส่วนของ **licensing** repository นี้เผยแพร่ภายใต้ **MIT license** อย่างไรก็ตาม เนื้อหา system prompt ที่ extract มาจาก Claude Code นั้นเป็นทรัพย์สินทางปัญญาของ Anthropic ผู้ที่นำไปใช้จึงควรพิจารณาประเด็นดังกล่าวในบริบทของการนำไปใช้งานเชิงพาณิชย์อย่างระมัดระวัง
