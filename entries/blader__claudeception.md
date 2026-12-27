---
url: "https://github.com/blader/Claudeception"
displayName: "Claudeception"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "agent-skills"
  - "agent-memory"
  - "hooks"
summary: "skill สำหรับ Claude Code แก้ปัญหา การ \"ลืม\""
addedDate: "2026-05-19"
---

**Claudeception** คือ skill สำหรับ Claude Code ที่ออกแบบมาเพื่อแก้ปัญหาพื้นฐานของ agentic AI coding assistants ทุกตัว นั่นคือการ "ลืม" ความรู้เมื่อสิ้นสุดแต่ละ session เมื่อ Claude Code ค้นพบวิธีแก้ไขบั๊ก, workaround สำหรับข้อจำกัดของ library, หรือ pattern เฉพาะของโปรเจกต์ สิ่งเหล่านี้จะหายไปทันทีที่ session ปิดลง Claudeception แก้ปัญหานี้ด้วยการให้ Claude Code บันทึกความรู้ที่ค้นพบลงเป็น skill ใหม่อย่างอัตโนมัติ เพื่อให้สามารถเรียกใช้ได้ในอนาคต
โปรเจกต์นี้ fork มาจาก `AlexMikhalev/claude-code-continuous-learning-skill` และได้รับการพัฒนาต่อโดย **blader** (บัญชี GitHub) จนมี star มากกว่า 2,300 ดาว ณ ปัจจุบัน ซึ่งสะท้อนการตอบรับที่แข็งแกร่งจากชุมชน developer ที่ใช้ Claude Code
### แรงบันดาลใจเชิงวิชาการ
แนวคิดหลักของ Claudeception มีรากฐานมาจากงานวิจัยด้าน skill libraries สำหรับ AI agents งานวิจัย **Voyager** (Wang et al., 2023) พิสูจน์ว่า game-playing agent สามารถสะสม skill library ที่นำกลับมาใช้ได้เมื่อเวลาผ่านไป ทำให้ไม่ต้องเรียนรู้สิ่งเดิมซ้ำ งาน **CASCADE** (2024) ยิ่งก้าวไปอีกขั้นด้วยการนำเสนอแนวคิด "meta-skills" หรือ skill ที่ใช้สำหรับเรียนรู้วิธีสร้าง skill ใหม่ ซึ่งเป็นหลักการตรงกับที่ Claudeception นำมาปรับใช้ นอกจากนี้ งาน **Reflexion** (Shinn et al., 2023) แสดงให้เห็นว่า self-reflection ช่วยให้ agent ทำงานได้ดีขึ้น ซึ่งตรงกับ Retrospective Mode ของโปรเจกต์นี้
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
**Claude Code Skills System** คือ native mechanism ที่ Anthropic สร้างไว้ให้ภายใน Claude Code โดย Claude Code จะโหลด skill ทุกตัวตอน startup โดยอ่านเฉพาะ name และ description ก่อน (\~100 tokens ต่อ skill) จากนั้นใช้ **semantic matching** เทียบ context การทำงานปัจจุบันกับ description เหล่านั้น เพื่อตัดสินใจว่าจะ load เนื้อหา skill ใดขึ้นมาเต็มๆ
Claudeception ใช้ประโยชน์จากข้อเท็จจริงที่ว่า skills system นี้ไม่ได้เป็นแบบ read-only แต่ **สามารถเขียนข้อมูลลงได้เช่นกัน** ดังนั้น เมื่อ skill ตรวจพบความรู้ที่สมควรเก็บบันทึก มันจะสร้างไฟล์ skill ใหม่ในรูปแบบ **Markdown พร้อม YAML frontmatter** และบันทึกลงใน skills directory ทำให้ Claude Code สามารถ retrieve ความรู้นั้นได้อัตโนมัติในอนาคต
โปรเจกต์ทั้งหมดเขียนด้วย **Shell script** (100%) โดยโครงสร้างไฟล์สำคัญประกอบด้วย `SKILL.md` ซึ่งเป็น instruction file หลักที่สั่งให้ Claude รู้ว่าตนมีบทบาทเป็น Claudeception, `.claude/` ซึ่งเก็บ hooks configuration, `scripts/claudeception-activator.sh` ซึ่งเป็น shell script สำหรับ inject reminder เข้าทุก prompt, `examples/` ที่มีตัวอย่าง skill ที่ถูกสร้างจากการใช้งานจริง และ `resources/skill-template.md` ที่เป็น template มาตรฐาน
### กลไกการทำงานหลัก
**การ trigger แบบอัตโนมัติ** เกิดขึ้นผ่าน **UserPromptSubmit hook** ที่ Claude Code รองรับ hook นี้จะรัน `claudeception-activator.sh` ทุกครั้งที่ผู้ใช้ส่ง prompt ทำให้ Claude ตรวจสอบอยู่เสมอว่าการทำงานใน session นั้นมีความรู้ที่ควรบันทึกหรือไม่ โดยไม่ต้องรอให้ผู้ใช้สั่งเอง
**การ trigger แบบ explicit** ทำได้สองทาง คือผ่าน slash command `/claudeception` เพื่อสรุปความรู้ที่ได้จาก session ทั้งหมด หรือผ่านคำสั่งภาษาธรรมชาติ เช่น "save what we just learned as a skill"
**Extraction Process** มีขั้นตอนที่ซับซ้อน ประกอบด้วยการค้นหา skill ที่มีอยู่แล้วก่อนสร้างใหม่ เพื่อตัดสินว่าควร update skill เดิม (พร้อม versioning) หรือสร้างใหม่, การวิเคราะห์ว่าความรู้นั้น "non-obvious" และ "reusable" จริงหรือไม่, การค้นหาเว็บสำหรับ best practices ล่าสุดในกรณีที่เกี่ยวข้องกับ technology เฉพาะทาง, และสุดท้ายคือการสร้างไฟล์ skill พร้อม description ที่ออกแบบมาให้ semantic matching ดึงมาใช้ได้อย่างแม่นยำ
### รูปแบบข้อมูลของ Skill
Skill แต่ละชิ้นเป็นไฟล์ Markdown ที่มี **YAML frontmatter** ระบุ metadata เช่น name (kebab-case), description ที่อธิบาย trigger conditions อย่างละเอียด, version (semantic versioning), และ allowed-tools ที่ระบุว่า skill สามารถใช้ tool ใดได้บ้าง เนื้อหาหลักแบ่งเป็น sections ที่กำหนดมาตรฐาน ได้แก่ Problem, Context/Trigger Conditions, Solution, Verification, Example, Notes และ References
ส่วนที่ออกแบบมาอย่างพิถีพิถันที่สุดคือ **description field** เพราะนี่คือสิ่งที่ semantic matching ใช้ในการตัดสินใจว่าจะ load skill นี้หรือไม่ description ที่ดีต้องระบุ error message จริง, framework name, และ trigger condition ที่เฉพาะเจาะจง เช่น "Fix for `PrismaClientKnownRequestError`: Too many database connections in serverless environments" แทนที่จะเขียนกว้างๆ ว่า "Helps with database problems"
### ฟีเจอร์ด้าน Quality Control
Claudeception มีกลไก **Quality Gates** เพื่อป้องกัน over-extraction โดยจะสร้าง skill ก็ต่อเมื่อความรู้นั้นผ่านเกณฑ์ครบทั้งหมด ได้แก่ ความ reusability (ใช้ได้กับงานในอนาคต ไม่ใช่เฉพาะกรณีเดียว), non-triviality (ต้องค้นพบจากการลองผิดลองถูก ไม่ใช่แค่อ่านเอกสาร), specificity (มี trigger conditions ที่ชัดเจน), และ verification (วิธีแก้ต้องทำงานได้จริงแล้ว) นอกจากนี้ยังมี **Skill Lifecycle** ที่กำหนดให้ skill วิวัฒนาการได้ตั้งแต่ creation, refinement, deprecation จนถึง archival
### วิธีติดตั้ง
การติดตั้งแบ่งเป็น 2 ระดับตามขอบเขตการใช้งาน สำหรับ **user-level** (ใช้งานได้ทุกโปรเจกต์) ให้ clone repository ไปที่ `~/.claude/skills/claudeception/` จากนั้น copy `claudeception-activator.sh` ไปยัง `~/.claude/hooks/` และกำหนด permission `chmod +x` แล้วเพิ่ม hook configuration ใน `~/.claude/settings.json` ให้ชี้ไปยัง script ดังกล่าวภายใต้ key `UserPromptSubmit`
สำหรับ **project-level** (ใช้งานเฉพาะโปรเจกต์นั้น) กระบวนการเหมือนกันแต่ path เปลี่ยนเป็น `.claude/` ภายใน directory ของโปรเจกต์แทน skill ที่สร้างขึ้นจะถูกบันทึกใน `.claude/skills/[skill-name]/SKILL.md` (project-specific) หรือ `~/.claude/skills/[skill-name]/SKILL.md` (user-wide)
### บริบทใน Ecosystem
Claudeception ดำรงอยู่ในจุดตัดระหว่างสองกระแสสำคัญของวงการ AI ปัจจุบัน กระแสแรกคือ **agentic AI coding tools** ที่ Claude Code เป็นตัวแทน ซึ่งเปลี่ยนจาก code completion ธรรมดาเป็น autonomous agent ที่แก้ปัญหาได้ด้วยตนเอง กระแสที่สองคือ **continual learning for AI agents** ซึ่งเป็นพื้นที่วิจัยที่กำลังเติบโต
ชื่อ "Claudeception" เป็น portmanteau ระหว่าง Claude และ Inception สะท้อนแนวคิดที่ว่า Claude Code ใช้ Claude เพื่อสร้าง skill สำหรับ Claude อีกทอดหนึ่ง ซึ่งสอดคล้องกับแนวคิด "meta-skill" จาก CASCADE อย่างสมบูรณ์ โปรเจกต์นี้จึงเป็นหนึ่งในตัวอย่างที่เป็นรูปธรรมที่สุดของการนำแนวคิด **self-improving AI agent** ออกมาจากงานวิจัยสู่การใช้งานจริงในระดับ developer tools ยุคปัจจุบัน
