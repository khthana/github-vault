---
url: "https://github.com/Imbad0202/academic-research-skills"
displayName: "Academic Research Skills for Claude Code"
category: "Claude :: Research"
tags:
  - "claude-code"
  - "agent-skills"
  - "academic-writing"
  - "research-papers"
  - "multi-agent"
summary: "ชุด skill สำหรับ Claude Code ที่ออกแบบมาเพื่อรองรับกระบวนการวิจัยเชิงวิชาการอย่างครบวงจร"
addedDate: "2026-05-19"
---

## From Claude Code: Coding Tools & Skills (GitHub): Academic Research Skills for Claude Code

**Academic Research Skills for Claude Code** คือชุด skill สำหรับ Claude Code ที่ออกแบบมาเพื่อรองรับกระบวนการวิจัยทางวิชาการแบบครบวงจร ตั้งแต่การค้นคว้าเอกสาร (research) ไปจนถึงการเผยแพร่ผลงาน (publication) ผ่าน pipeline ที่ประกอบด้วย 10 ขั้นตอน โดยใช้สถาปัตยกรรม multi-agent ซึ่ง Claude Code จะทำหน้าที่เป็น orchestrator ประสานงานระหว่าง agent ย่อยต่าง ๆ ให้ทำงานร่วมกันอย่างเป็นระบบ
โปรเจกต์นี้พัฒนาโดย **Cheng-I Wu (吳政宜)** โดยมี Claude เป็น contributor ร่วม สะท้อนให้เห็นรูปแบบการพัฒนา software ในยุค AI-assisted development ที่ LLM มีส่วนร่วมในการเขียน code และ documentation โดยตรง ณ ปัจจุบันโปรเจกต์อยู่ในเวอร์ชัน v2.6.x และเผยแพร่ภายใต้ license **CC-BY-NC 4.0** (ใช้ได้ฟรีแต่ไม่อนุญาตให้นำไปใช้เชิงพาณิชย์)
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์นี้ไม่ใช่ application ในแบบดั้งเดิม แต่เป็น **skill collection** ที่ทำงานบน Claude Code ซึ่งเป็น CLI tool แบบ agentic ของ Anthropic แต่ละ skill ถูกกำหนดผ่านไฟล์ `SKILL.md` ที่มี YAML frontmatter ระบุ metadata และ Markdown body อธิบาย behavior ของ agent ทั้งหมด เมื่อ Claude Code อ่านไฟล์เหล่านี้จาก directory `.claude/skills/` ระบบจะ route คำสั่งของผู้ใช้ไปยัง skill ที่เหมาะสมโดยอัตโนมัติผ่านกลไก intent-based activation
**stack ที่เกี่ยวข้อง** ได้แก่ Claude Opus 4.6 ซึ่งเป็น model ที่แนะนำ (เนื่องจาก pipeline เต็มรูปแบบอาจใช้ token มากกว่า 200K input + 100K output ต่อครั้ง), LaTeX ผ่าน **tectonic** สำหรับ compile ไฟล์ PDF, **XeCJK** สำหรับรองรับภาษาจีน, document class `apa7` สำหรับ formatting มาตรฐาน APA 7.0, และ matplotlib/ggplot2 สำหรับ statistical visualization โดยสามารถ export output ได้ทั้ง Markdown, DOCX, LaTeX และ PDF
ฟีเจอร์ **Agent Teams** (experimental) ช่วยให้ Claude Code สร้าง subagent หลายตัวทำงานแบบ parallel ได้ ซึ่งสำคัญมากสำหรับ pipeline ขนาดใหญ่ที่มี agent จำนวนมาก
### โครงสร้างของ Skill หลัก 4 ส่วน
### Deep Research (v2.3)
เป็น skill สำหรับการค้นคว้าเอกสาร ประกอบด้วย **13 agent** ที่รับผิดชอบแต่ละบทบาท เช่น Research Question Agent ซึ่งใช้กรอบ FINER ในการตั้งโจทย์วิจัย, Source Verification Agent ที่ตรวจสอบคุณภาพแหล่งข้อมูลและตรวจจับ predatory journal, Risk of Bias Agent ที่ใช้มาตรฐาน RoB 2 และ ROBINS-I, Meta-Analysis Agent ที่คำนวณ effect size และ heterogeneity สำหรับงาน systematic review, รวมถึง Devil's Advocate Agent ที่คอยท้าทาย assumption ใน 3 จุดตรวจสอบ skill นี้รองรับ 7 modes ได้แก่ full, quick, systematic-review (PRISMA), socratic, fact-check, lit-review และ paper-review
### Academic Paper (v2.4)
เป็น skill สำหรับการเขียนบทความวิชาการ ประกอบด้วย **12 agent** ครอบคลุมตั้งแต่ Intake Agent ที่สัมภาษณ์ผู้ใช้เพื่อกำหนด configuration ไปจนถึง Formatter Agent ที่แปลงบทความเป็น LaTeX ด้วย document class `apa7`, Visualization Agent ที่สร้างกราฟ 9 ประเภทตามมาตรฐาน APA 7.0 และ Revision Coach Agent ที่แปลง reviewer comments ที่เป็น unstructured text ให้กลายเป็น Revision Roadmap ที่ actionable รองรับ citation format หลัก 5 รูปแบบ ได้แก่ APA 7.0, Chicago, MLA, IEEE และ Vancouver
### Academic Paper Reviewer (v1.4)
เป็น skill สำหรับการประเมินคุณภาพบทความ ใช้ **7 agent** จำลองกระบวนการ peer review ในวารสารวิชาการ ประกอบด้วย Editor-in-Chief, Methodology Reviewer, Domain Reviewer, Perspective Reviewer, Devil's Advocate Reviewer และ Editorial Synthesizer ซึ่งทำการสรุปคะแนนด้วย **rubric 0–100** พร้อม decision mapping ที่ชัดเจน กล่าวคือคะแนน ≥80 หมายถึง Accept, 65–79 หมายถึง Minor Revision, 50–64 หมายถึง Major Revision และ \<50 หมายถึง Reject
### Academic Pipeline (v2.6)
เป็น **orchestrator** หลักที่เชื่อมทั้ง 3 skill ข้างต้นเข้าด้วยกันใน pipeline 10 ขั้นตอน โดยมีจุดเด่นสำคัญคือ **integrity verification** 2 ครั้ง (Stage 2.5 และ Stage 4.5) ซึ่งตรวจสอบ reference, data และ claim ครบ 100% ก่อนและหลังการ review นอกจากนี้ยังมี Socratic revision coaching ที่คอย guide ผู้ใช้ระหว่างขั้นตอน review และ revision และปิดท้าย pipeline ด้วย Stage 6 ที่สร้าง process summary พร้อม Collaboration Quality Evaluation ใน 6 มิติ ได้แก่ Direction Setting, Intellectual Contribution, Quality Gatekeeping, Iteration Discipline, Delegation Efficiency และ Meta-Learning
### ฟีเจอร์ด้าน integrity และความน่าเชื่อถือ
หนึ่งในจุดเด่นที่โดดเด่นของโปรเจกต์คือกลไก **integrity verification** ที่ทำงานใน Phase A–E ครอบคลุมการตรวจสอบ reference ทุกรายการ, ข้อมูลสถิติ, การอ้างสิทธิ์ (claim) และการตรวจสอบซ้ำหลังแก้ไข ตัวอย่างจากไฟล์ showcase ที่แนบในโปรเจกต์แสดงให้เห็นว่าระบบสามารถตรวจพบ **fabricated references 15 รายการ** และ **statistical errors 3 รายการ** ในขั้นตอน pre-review นอกจากนี้ยังมี **Material Passport** สำหรับ tracking provenance เมื่อผู้ใช้เข้า pipeline ที่กลางขั้นตอน (mid-entry) ซึ่งทำให้กระบวนการสามารถ audit ได้ (reproducible + full audit trail)
### การติดตั้งและการใช้งาน
โปรเจกต์รองรับการติดตั้ง 4 วิธี วิธีหลักที่แนะนำคือการ clone repository ลงใน directory `.claude/skills/` ของ project ที่ต้องการ ซึ่งทำให้ Claude Code อ่าน skill ได้โดยอัตโนมัติ วิธีที่สองคือการใช้งานเป็น standalone project โดย clone แล้วรัน `claude` ในโฟลเดอร์นั้นตรง ๆ วิธีที่สามรองรับ **Claude Cowork** (desktop agentic workspace) และวิธีที่สี่รองรับการอัปโหลดไฟล์ `SKILL.md` เข้า Project Knowledge บน claude.ai โดยตรง แม้วิธีหลังจะมีข้อจำกัดในแง่ parallel execution
ข้อกำหนดพื้นฐาน ได้แก่ Claude Code (ติดตั้งผ่าน native installer หรือ npm), Anthropic API key และแนะนำให้ใช้ **Claude Max plan** เนื่องจาก token consumption ของ full pipeline สูงมาก
### บริบทใน Ecosystem
โปรเจกต์นี้อยู่ใน ecosystem ของ **Claude Code skill system** ซึ่ง Anthropic เปิดให้นักพัฒนาสร้าง skill โดยใช้ไฟล์ `SKILL.md` เป็น interface มาตรฐาน ในภาพรวมของเครื่องมือ AI-assisted academic writing ปัจจุบัน โปรเจกต์นี้มีความแตกต่างจากเครื่องมืออย่าง Elicit, Semantic Scholar หรือ Consensus ตรงที่มุ่งเน้น **end-to-end pipeline** ที่ครอบคลุมทั้งกระบวนการจาก research จนถึง PDF output โดยไม่ต้องออกจากสภาพแวดล้อม Claude Code รวมถึงมีกลไก integrity verification ที่ฝังอยู่ใน pipeline แทนที่จะเป็น add-on ภายนอก
ในมุมของ **prompt engineering** โปรเจกต์นี้ถือเป็นตัวอย่างที่ดีของ LLM orchestration pattern กล่าวคือการแบ่ง task ขนาดใหญ่ออกเป็น agent ย่อยที่มีบทบาทชัดเจน มีกลไก handoff schema ระหว่าง agent, adaptive checkpoint system ที่ปรับระดับความละเอียด (FULL / SLIM / MANDATORY) ตามบริบท และ cross-skill mode advisor ที่รองรับ 14 สถานการณ์ ซึ่งทั้งหมดนี้ฝังอยู่ใน Markdown โดยไม่ต้องใช้ code แม้แต่บรรทัดเดียว

## From Claude : Design / Knowledge / Research (Github): Academic Research Skills for Claude Code

**Academic Research Skills for Claude Code** คือชุด skill สำหรับ Claude Code ที่ออกแบบมาเพื่อรองรับกระบวนการวิจัยเชิงวิชาการอย่างครบวงจร ตั้งแต่ขั้นตอนการค้นคว้าวรรณกรรม การเขียนบทความ การตรวจสอบความถูกต้อง การ peer review จนถึงการผลิตเอกสารฉบับสมบูรณ์ โปรเจกต์นี้พัฒนาโดย **Cheng-I Wu (吳政宜)** นักพัฒนาที่ใช้ handle ว่า Imbad0202 บน GitHub โดยมีการระบุว่า Claude เองเป็นหนึ่งในผู้มีส่วนร่วม (contributor) ด้วย ซึ่งสะท้อนให้เห็นถึงแนวคิด human-AI co-development ที่เป็นเอกลักษณ์ของโปรเจกต์นี้ ปัจจุบันอยู่ที่ version 2.6.x โดยมี release ล่าสุดในเดือนมีนาคม 2026 และเผยแพร่ภายใต้ license **CC-BY-NC 4.0**
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์นี้ไม่ใช่ซอฟต์แวร์แบบดั้งเดิม แต่เป็นชุด **SKILL.md** ซึ่งเป็น structured prompt specification ที่ Claude Code อ่านและตีความเพื่อกำหนดพฤติกรรมของตัวเอง แนวคิดหลักคือ **multi-agent pipeline** ที่แต่ละ agent มีบทบาทเฉพาะภายใน skill เดียว เมื่อรวมกันทั้งหมดจะมี agent มากกว่า 40 ตัวกระจายอยู่ใน skill ต่าง ๆ
ในแง่ของ output pipeline รองรับการสร้างเอกสารในรูปแบบ **Markdown, DOCX, และ LaTeX** โดย LaTeX ใช้ document class `apa7` (สำหรับ APA 7.0), รองรับ bilingual ผ่าน **XeCJK**, แก้ปัญหา text justification ด้วย `ragged2e` และ `etoolbox`, และ compile PDF ผ่าน **tectonic** แทน pdflatex แบบดั้งเดิม นอกจากนี้ยังมี **visualization pipeline** ที่ใช้ matplotlib และ ggplot2 สำหรับสร้างแผนภูมิตามมาตรฐาน APA 7.0
### โครงสร้างของ Repository
ภายใน repository แบ่งออกเป็น 4 skill หลักและ 1 ไดเรกทอรีสำหรับ shared resources ดังนี้
**`deep-research/`** คือ skill สำหรับการวิจัยเชิงลึก ประกอบด้วย 13 agents เช่น Research Question Agent ที่ใช้ FINER criteria, Source Verification Agent ที่ตรวจสอบ predatory journal, Risk of Bias Agent ที่ใช้ RoB 2 และ ROBINS-I, Meta-Analysis Agent ที่คำนวณ effect size และ heterogeneity และ Monitoring Agent สำหรับติดตามวรรณกรรมหลัง pipeline สิ้นสุด มีทั้งหมด 7 modes รวมถึง `socratic` mode และ `systematic-review` mode แบบ PRISMA
**`academic-paper/`** คือ skill สำหรับการเขียนบทความวิชาการ ประกอบด้วย 12 agents ครอบคลุมตั้งแต่ Structure Architect สำหรับวางโครงร่าง, Citation Compliance สำหรับแปลง citation format ระหว่าง APA, Chicago, MLA, IEEE และ Vancouver, ไปจนถึง Revision Coach Agent ที่แปลงความคิดเห็นจาก reviewer ที่ไม่มีโครงสร้างให้กลายเป็น Revision Roadmap
**`academic-paper-reviewer/`** คือ skill สำหรับ peer review จำลอง ประกอบด้วย 7 agents โดยมี **Devil's Advocate Reviewer** เป็น agent พิเศษที่ทำหน้าที่ท้าทาย thesis หลักและตรวจหา logical fallacy ใช้ระบบ rubric คะแนน 0–100 และมี decision mapping ที่ชัดเจน: ≥80 คือ Accept, 65–79 คือ Minor Revision, 50–64 คือ Major Revision และ \<50 คือ Reject
**`academic-pipeline/`** คือ orchestrator skill ที่รวม 3 skill ข้างต้นเข้าด้วยกันเป็น **10-stage pipeline** พร้อม adaptive checkpoint system และ integrity verification agent สองรอบ
### ฟีเจอร์หลักที่โดดเด่น
ความโดดเด่นที่สุดของโปรเจกต์นี้คือ **Integrity Verification** ซึ่งทำงานใน stage 2.5 (ก่อน review) และ stage 4.5 (ก่อน finalize) โดย integrity agent ทำการตรวจสอบ 100% ของ reference, ข้อมูลสถิติ, และ claim ทั้งหมดในเอกสาร ตัวอย่างจาก showcase จริงที่แนบใน repository แสดงให้เห็นว่า stage 2.5 สามารถตรวจพบ **fabricated references 15 รายการ และ statistical errors 3 รายการ** ได้ก่อนที่จะส่งเข้า review
ฟีเจอร์ **Socratic Revision Coaching** ถูก inject ระหว่าง review stage และ revision stage โดย Socratic Mentor agent จะนำผู้ใช้ผ่านกระบวนการคิดแบบ guided dialogue แทนที่จะเขียนแก้ให้โดยตรง มี **convergence criteria** 4 สัญญาณที่ใช้ตัดสินว่า Socratic session ควรสิ้นสุด
ระบบ **Material Passport** รองรับ mid-entry provenance tracking หมายความว่าผู้ใช้ที่มีร่างบทความอยู่แล้วสามารถเข้าสู่ pipeline ที่ stage ใดก็ได้โดยไม่ต้องเริ่มจาก stage 1 เสมอไป และระบบจะยังคงรู้จุดกำเนิดของ material นั้น
**Stage 6: Process Summary** เป็น stage สุดท้ายที่สร้าง process record ของการเขียน paper ทั้งหมด พร้อม **Collaboration Quality Evaluation** แบบ 6 มิติ ได้แก่ Direction Setting, Intellectual Contribution, Quality Gatekeeping, Iteration Discipline, Delegation Efficiency และ Meta-Learning โดยแต่ละมิติให้คะแนน 1–100 พร้อม honest feedback และข้อเสนอแนะเพื่อพัฒนา
ด้าน **Intent-Based Mode Activation** ที่เพิ่มใน v2.6.2 ทำให้ระบบตรวจจับ intent ของผู้ใช้แทนการจับ keyword จึงรองรับภาษาใดก็ได้โดยไม่ต้อง modify SKILL.md ส่วน layer แรก (skill activation) ยังคงใช้ bilingual keywords เพื่อเพิ่มความแม่นยำในการ trigger
### การติดตั้งและข้อกำหนด
โปรเจกต์นี้ต้องการ **Claude Code** และ **Anthropic API key** เป็นพื้นฐาน โดย Claude Code ติดตั้งได้ผ่าน native installer (รองรับ macOS, Linux, Windows) หรือผ่าน npm (ต้องการ Node.js 18+) สำหรับการ install skill มีให้เลือก 4 วิธี วิธีที่แนะนำคือ clone repository ลงใน `.claude/skills/` ภายใน project directory หรือ `~/.claude/skills/` สำหรับการใช้งานข้ามโปรเจกต์ทุกโปรเจกต์
นอกจากนี้ยังรองรับการใช้งานผ่าน **Claude Cowork** (Claude Desktop agentic workspace) และผ่าน **claude.ai Projects** ซึ่งไม่ต้องติดตั้ง Claude Code แต่มีข้อจำกัดด้าน file size 200KB ต่อไฟล์และไม่รองรับ parallel multi-agent execution
สำหรับ full pipeline ผู้พัฒนาแนะนำให้ใช้ **Claude Opus 4.6** บน Max plan หรือ configuration ที่มี extended thinking เนื่องจาก end-to-end run ใช้ token ได้มากกว่า 200K input และ 100K output ขึ้นไป นอกจากนี้ยังแนะนำให้เปิดใช้ **Agent Teams** (`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`) เพื่อให้ subagent ทำงานแบบ parallel ได้ และใช้ flag `--dangerously-skip-permissions` เพื่อให้ pipeline ทำงาน autonomous โดยไม่ต้องยืนยัน tool call ทุกครั้ง
### บริบทใน Ecosystem
โปรเจกต์นี้อยู่ใน ecosystem ของ **Claude Code Skills** ซึ่งเป็นแนวทางที่ Anthropic ส่งเสริมให้นักพัฒนาเขียน `SKILL.md` เพื่อสอน Claude Code ว่าควรทำงานอย่างไรสำหรับ task เฉพาะทาง จุดยืนของ academic-research-skills อยู่ในกลุ่ม **domain-specific agentic skill** ที่ขยายความสามารถของ Claude Code ออกไปนอกขอบเขตของ software development ซึ่งเป็นกลุ่ม target ดั้งเดิม ไปสู่ **academic knowledge work**
ในแง่ของ academic AI tool ecosystem โปรเจกต์นี้แตกต่างจาก tool อย่าง Elicit, Consensus หรือ Research Rabbit ตรงที่ไม่ใช่ standalone application แต่เป็น prompt-based orchestration layer ที่ฝังอยู่ใน development environment ของผู้ใช้ ทำให้สามารถ integrate กับ workflow อื่น ๆ ใน codebase เดียวกันได้โดยตรง และผู้ใช้สามารถ modify SKILL.md เพื่อปรับพฤติกรรมได้เต็มที่
