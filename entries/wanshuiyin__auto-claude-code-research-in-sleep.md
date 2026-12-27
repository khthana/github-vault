---
url: "https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep"
displayName: "Auto-claude-code-research-in-sleep"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "research-automation"
  - "agent-skills"
  - "codex"
summary: "ให้ Claude Code ดำเนินกระบวนการวิจัยทางวิทยาศาสตร์แบบวนซ้ำ (iterative loop) โดยไม่ต้องมีมนุษย์คอยกำกับดูแลตลอดเวลา"
addedDate: "2026-05-19"
---

**Auto-claude-code-research-in-sleep** เป็น repository สาธารณะบน GitHub ที่พัฒนาโดย wanshuiyin นักวิจัยที่เผยแพร่งานในรูปแบบ open-source พร้อม blog post ภาษาจีน ซึ่งบ่งชี้ว่าผู้พัฒนามีพื้นหลังในชุมชน ML ของจีน โครงการนี้นำเสนอแนวคิดของ **autonomous ML research workflow** โดยมีเป้าหมายหลักคือการให้ Claude Code ดำเนินกระบวนการวิจัยทางวิทยาศาสตร์แบบวนซ้ำ (iterative loop) โดยไม่ต้องมีมนุษย์คอยกำกับดูแลตลอดเวลา ชื่อโครงการสะท้อนแนวคิดนี้ได้ชัดเจน: นักวิจัยสั่งรันระบบก่อนนอน แล้วตื่นขึ้นมาพบว่าบทความวิจัยได้รับการประเมิน ระบุจุดอ่อน รันการทดลองเพิ่มเติม และปรับปรุง narrative เรียบร้อยแล้ว
### ผู้พัฒนาและบริบทการพัฒนา
ผู้พัฒนาใช้ handle ว่า **wanshuiyin** และเผยแพร่ blog post ที่เกี่ยวข้องบนแพลตฟอร์มสื่อสังคมออนไลน์ของจีน (Xiaohongshu) โดยบทความหนึ่งมีหัวข้อว่า "Claude Code สองเดือนสู่ NeurIPS" ซึ่งแสดงให้เห็นว่าโครงการนี้ไม่ใช่เพียงการทดลองทางเทคนิค แต่เกิดจากการนำไปใช้งานจริงในกระบวนการส่งบทความไปยังการประชุมวิชาการระดับนานาชาติ repository มี 33 stars และ 5 forks นับตั้งแต่เผยแพร่ ซึ่งถือว่ามีการตอบรับที่น่าสนใจสำหรับโปรเจกต์เฉพาะทางเช่นนี้
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
หัวใจของสถาปัตยกรรมคือหลักการ **separation of concerns** ระหว่างสองบทบาท ได้แก่ "ผู้ดำเนินการ" และ "ผู้ประเมิน" โดย **Claude Code** ทำหน้าที่เป็น execution engine หลัก คือรับผิดชอบการอ่าน context ของโปรเจกต์ เขียนโค้ด รันสคริปต์การทดลอง และเชื่อมต่อกับ GPU server ผ่าน SSH ในขณะที่ **Codex MCP** ซึ่งเป็น LLM ภายนอก (จาก OpenAI) ทำหน้าที่เป็น critical reviewer ที่ให้คะแนนและระบุจุดอ่อนของบทความโดยเป็นอิสระจาก Claude เหตุผลที่ต้องใช้สองโมเดลที่แตกต่างกันคือเพื่อหลีกเลี่ยงปัญหา **self-grading bias** กล่าวคือ หากให้โมเดลเดียวกันทั้งแก้ไขและประเมินงานตัวเอง ผลการประเมินย่อมไม่น่าเชื่อถือ การแยกบทบาทนี้จึงสร้าง **genuine feedback loop** ที่มีความน่าเชื่อถือมากกว่า
**MCP (Model Context Protocol)** ซึ่งเป็น protocol มาตรฐานที่ Anthropic กำหนดขึ้นสำหรับการเชื่อมต่อ tool ภายนอกกับ Claude ถูกนำมาใช้เพื่อ bridge ระหว่าง Claude Code กับ Codex CLI โดย Codex ถูก register เป็น MCP server ชื่อ `codex` ผ่านคำสั่ง `claude mcp add` ทำให้ Claude Code เรียกใช้ความสามารถของ Codex ได้โดยตรงภายใน workflow
**Custom Skills** เป็นกลไกหลักของโปรเจกต์นี้ โดย Claude Code รองรับการสร้าง skill แบบ custom ซึ่งโดยพื้นฐานแล้วคือไฟล์ Markdown ที่เก็บไว้ใน `~/.claude/skills/` และสามารถเรียกใช้ได้ด้วยคำสั่งขึ้นต้นด้วย `/` ความเรียบง่ายในการขยายขีดความสามารถนี้คือจุดเด่นที่ทำให้โปรเจกต์นี้สามารถ customized ได้ง่าย
### Skill หลักและฟีเจอร์
โครงการประกอบด้วย skill ทั้งหมด 5 รายการที่ออกแบบมาให้ทำงานร่วมกันเป็น workflow
**`auto-review-loop`** คือ skill สำคัญที่สุด ทำหน้าที่ควบคุม loop หลักทั้งหมด โดยกำหนดจำนวนรอบสูงสุดไว้ที่ **MAX_ROUNDS = 4** และหยุดทำงานเองเมื่อคะแนนถึง threshold ที่กำหนด ภายใน loop แต่ละรอบจะเรียก `research-review` เพื่อรับ feedback จาก Codex จากนั้น Claude จะ implement การแก้ไข รัน experiment และ monitor ผลลัพธ์ก่อนเข้าสู่รอบถัดไป
**`research-review`** ทำหน้าที่ส่งบทความหรือ idea ไปให้ Codex (ซึ่งใช้ reasoning model ระดับสูง) วิเคราะห์เชิงลึก โดยผลลัพธ์ที่ได้คือคะแนนและรายการจุดอ่อนพร้อมคำแนะนำ
**`research-lit`** ทำหน้าที่ค้นหาและวิเคราะห์บทความวิจัยที่เกี่ยวข้องจากแหล่งเช่น arXiv และ Google Scholar เพื่อสรุป state of the art และระบุ research gap โดย skill นี้ไม่ต้องการ Codex MCP
**`analyze-results`** และ **`monitor-experiment`** ทำหน้าที่รองรับ execution workflow ได้แก่ การแปลผลลัพธ์ของการทดลองให้เป็น insight และการตรวจสอบสถานะของ GPU experiment ที่กำลังรันอยู่บน remote server
### กลไกความปลอดภัยใน Autonomous Loop
เนื่องจากระบบรันโดยไม่มีมนุษย์ดูแล ผู้พัฒนาจึงออกแบบ safety constraints หลายชั้น ได้แก่ การจำกัด MAX_ROUNDS ไว้ที่ 4 รอบเพื่อป้องกัน infinite loop, การข้าม experiment ที่ใช้ GPU เกิน 4 ชั่วโมงเพื่อหลีกเลี่ยงค่าใช้จ่ายหรือ resource lock ที่ไม่จำเป็น, หลักการ **"prefer reframing over new experiments"** ซึ่งให้ความสำคัญกับการปรับ narrative ก่อนเสมอหากสามารถแก้ไขจุดอ่อนได้โดยไม่ต้องรัน experiment เพิ่ม และที่สำคัญคือกฎที่ระบุไว้ชัดเจนว่า "Do NOT hide weaknesses to game a positive score" เพื่อรับประกันความน่าเชื่อถือของกระบวนการประเมิน
### ผลการทดลองจริง
ใน README ผู้พัฒนารายงานผล overnight run จริง 4 รอบบนบทความ ML โดยคะแนนเริ่มต้นอยู่ที่ 5.0/10 (borderline reject) และสิ้นสุดที่ 7.5/10 ซึ่งประเมินว่าพร้อมส่งตีพิมพ์ ตลอด 4 รอบนั้นระบบรัน GPU experiment มากกว่า 20 ครั้ง ปรับ narrative framing ของบทความ และยกเลิก claim ที่พิสูจน์ไม่ได้ทั้งหมด โดยไม่มีมนุษย์เข้ามาเกี่ยวข้อง ตัวอย่างเช่นใน Round 2 เมื่อ claim หลักไม่สามารถ reproduce ได้ ระบบก็ตัดสินใจ pivot narrative แทนที่จะยืนยัน claim เดิม และใน Round 3 เมื่อ large seed study ทำลาย claim หลัก ระบบก็ยอมรับและปรับกลยุทธ์ตามข้อมูล
### การติดตั้งและการใช้งาน
ขั้นตอนพื้นฐานเริ่มจากการติดตั้ง Claude Code และ Codex CLI จากนั้น register Codex เป็น MCP server ผ่านคำสั่ง
bash
`npm install -g @openai/codex<br>claude mcp add codex -s user -- codex mcp-server`
หลังจากนั้น clone repository และคัดลอก skill ไปยัง directory `~/.claude/skills/` ซึ่งเป็นตำแหน่งมาตรฐานของ Claude Code สำหรับ custom skill
bash
`git clone https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep.git<br>cp -r skills/* ~/.claude/skills/`
สำหรับ overnight run ที่ไม่ต้องการการยืนยันจากผู้ใช้ สามารถกำหนด permission ล่วงหน้าใน `.claude/settings.local.json` เพื่ออนุญาต tool ที่จำเป็นทั้งหมดรวมถึง `mcp__codex__codex`, `Write`, `Edit` และ `Skill(auto-review-loop)` ซึ่งทำให้ loop ทำงานได้อย่างต่อเนื่องโดยไม่ติด permission prompt
### บริบทใน Ecosystem
โครงการนี้อยู่ในจุดตัดของ agentic AI tooling ecosystem สองกลุ่มใหญ่ กลุ่มแรกคือ **Claude Code ecosystem** ซึ่ง Anthropic ออกแบบให้เป็น command-line agentic coding tool ที่ขยายได้ผ่าน skill และ MCP ส่วนกลุ่มที่สองคือชุมชน **autonomous research agent** ที่กำลังเติบโตอย่างรวดเร็วในวงการ ML ซึ่งมีความพยายามนำ LLM มาทำหน้าที่ดำเนินกระบวนการวิจัยโดยอัตโนมัติ
จุดแตกต่างที่น่าสนใจของโครงการนี้เมื่อเทียบกับ autonomous research agent อื่น เช่น AI Scientist คือการเน้นที่ **human-grounded workflow** มากกว่า fully autonomous research โดยยังคงให้นักวิจัยเป็นผู้กำหนดทิศทางและ prompt เริ่มต้น ส่วนระบบทำหน้าที่เร่งกระบวนการ iteration ซึ่งตรงกับรูปแบบการทำงานจริงของนักวิจัยที่ต้องรอผล experiment หลายชั่วโมง โครงการนี้จึงตอบโจทย์เชิงปฏิบัติได้ตรงกว่าการพยายามแทนที่กระบวนการวิจัยทั้งหมด
