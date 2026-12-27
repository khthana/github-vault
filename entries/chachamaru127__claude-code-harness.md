---
url: "https://github.com/Chachamaru127/claude-code-harness"
displayName: "claude-code-harness"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "claude-code"
  - "agent-harnesses"
  - "plugins"
  - "guardrails"
  - "code-review"
summary: "plugin สำหรับ Claude Code ที่ออกแบบมาเพื่อแปลง Claude Code จาก AI coding assistant ทั่วไปให้กลายเป็น disciplined development partner ที่ดำเนินการพัฒนาซอฟต์แวร์ตามวงจรอัตโนมัติในรูปแบบ Plan → Work → Review → Release โดยมีกลไก guardrail ทำงานคอยควบคุมทุก tool call ที่ Claude ส่งออกมา"
addedDate: "2026-05-27"
---

## From Claude Code: Coding Tools & Skills (GitHub): Claude Code Harness

###
**Claude Code Harness** คือ **development harness** ที่ออกแบบมาเพื่อเสริมประสิทธิภาพของ Claude Code ให้ทำงานอยู่ภายใต้วงจรพัฒนาซอฟต์แวร์ที่มีโครงสร้างและตรวจสอบได้ ชื่อเต็มของโปรเจกต์คือ "Claude Code Dedicated Development Harness — Achieving High-Quality Development Through an Autonomous Plan→Work→Review Cycle" ซึ่งสะท้อนแนวคิดหลักได้ชัดเจน กล่าวคือ การแปลง Claude Code จาก coding assistant ทั่วไปให้กลายเป็น **disciplined development partner** ที่สามารถดำเนินงานได้ครบวงจรตั้งแต่การวางแผนไปจนถึงการ release
โปรเจกต์นี้พัฒนาโดย **Chachamaru127** นักพัฒนาชาวญี่ปุ่น โดย repository มี 1,177 commits นับถึงปัจจุบัน มี star มากกว่า 1,100 และ fork กว่า 111 ราย ซึ่งแสดงให้เห็นถึงการได้รับการยอมรับอย่างมีนัยสำคัญในชุมชน Claude Code เวอร์ชันล่าสุดคือ **v4.11.3** และโปรเจกต์ได้ออก release มาแล้วกว่า 160 รายการ สะท้อนถึง development velocity ที่สูงมาก ใบอนุญาตเป็น **MIT License** ซึ่งอนุญาตให้ใช้งาน แก้ไข และนำไปใช้เชิงพาณิชย์ได้อย่างเสรี

---

### สถาปัตยกรรมและเทคโนโลยีที่ใช้

สถาปัตยกรรมของ Harness มีการเปลี่ยนแปลงครั้งสำคัญในเวอร์ชัน **v4.0 "Hokage"** ซึ่งแทนที่ engine เดิมที่ใช้ bash ร่วมกับ Node.js ด้วย **Go-native binary** ทั้งหมด ผลลัพธ์คือ latency ของ hook ลดลงอย่างมีนัยสำคัญ โดย `PreToolUse` hook ที่เคยใช้เวลา 40–60ms เหลือเพียง 10ms และ `SessionStart` ที่เคยใช้ 500–800ms เหลือเพียง 10–30ms ซึ่งส่งผลให้การตอบสนองของ Claude ในระหว่าง session รวดเร็วและลื่นไหลมากขึ้น
โครงสร้างไดเรกทอรีหลักประกอบด้วยส่วนสำคัญดังนี้
ไดเรกทอรี `go/` เป็นหัวใจของระบบ ประกอบด้วย `cmd/harness/` สำหรับ CLI entry point ที่รองรับคำสั่ง `sync`, `doctor`, และ `validate` รวมถึง `internal/` ที่เก็บ logic ของ guardrail engine, hookhandler, state management, lifecycle management, และ breezing subsystem และ `pkg/` ที่เก็บ public API สำหรับ config และ hookproto
ไดเรกทอรี `skills/` เก็บ **5 verb skills** ซึ่งเป็น skill หลักของระบบ ส่วน `agents/` เก็บ agent 3 ตัวคือ worker, reviewer, และ scaffolder ขณะที่ `hooks/` เก็บ configuration ของ Claude Code hooks ในรูปแบบ `hooks.json` ส่วนไดเรกทอรี `bin/` เก็บ compiled binary สำหรับแพลตฟอร์ม darwin-arm64, darwin-amd64 และ linux-amd64 รวมถึง Windows executable
ภาษาหลักที่ใช้ในโปรเจกต์คือ Shell (43.5%), Go (32.2%), JavaScript (14.2%), TypeScript (8.5%) และ Python (1.6%) ซึ่งสะท้อนให้เห็นว่า core engine เขียนด้วย Go แต่ส่วน integration และ skill scripting ยังคงใช้ shell และ JavaScript

---

### ฟีเจอร์หลัก

### The 5 Verb Workflow

แนวคิดศูนย์กลางของ Harness คือ **5 Verb Workflow** ซึ่งจัดกระบวนการพัฒนาทั้งหมดให้อยู่ในคำกริยา 5 คำ ได้แก่ `setup`, `plan`, `work`, `review`, และ `release` โดยแต่ละ verb สอดคล้องกับ slash command ของ Claude Code
`/harness-setup` ทำหน้าที่ bootstrap ไฟล์ project, rules, และ command surfaces ทั้งหมดก่อนเริ่มงาน จากนั้น `/harness-plan` รับ requirement ในรูปภาษาธรรมชาติและสร้างไฟล์ `Plans.md` ที่ระบุ acceptance criteria อย่างชัดเจน ขั้นตอน `/harness-work` รับ plan ที่อนุมัติแล้วไปดำเนินการ implement โดยรองรับทั้ง sequential และ parallel execution ด้วย flag `--parallel N` เมื่อ implementation เสร็จ `/harness-review` จะวิเคราะห์โค้ดจาก 4 มุมมองพร้อมกัน ได้แก่ Security, Performance, Quality, และ Accessibility สุดท้าย `/harness-release` จัดการกระบวนการ release ครบวงจรตั้งแต่การสร้าง CHANGELOG, tag, ไปจนถึง GitHub Release

### Go-Native Guardrail Engine

Harness ใช้ **guardrail engine** ที่เขียนด้วย Go ซึ่งประกอบด้วยกฎ 13 ข้อ (R01–R13) ที่ทำงานด้วย response time ต่ำกว่า 10ms กฎเหล่านี้ป้องกันการกระทำที่อาจเป็นอันตรายต่อ codebase โดยอัตโนมัติ เช่น R01 ปิดกั้นคำสั่ง `sudo`, R02 ป้องกันการเขียนทับไฟล์ `.git/` และ `.env` หรือไฟล์ที่มี secret, R06 ปิดกั้น `git push --force`, R10 ปิดกั้น flag `--no-verify` และ `--no-gpg-sign` ที่ใช้ข้ามขั้นตอน validation รวมถึง R11 และ R12 ที่ควบคุมการ reset และ push ตรงไปยัง branch หลักโดยตรง

### Breezing — Parallel Agent Teams

ฟีเจอร์ **Breezing** ทำให้ Harness สามารถจัดตั้ง **agent team** ที่ทำงานแบบ parallel ได้ โดย Phase 0 คือ Planning Discussion จะให้ Planner agent วิเคราะห์คุณภาพของ task และ Critic agent ตั้งคำถามท้าทาย plan ก่อนที่ผู้ใช้จะ approve แล้วจึงเข้าสู่ขั้นตอน implementation จริง งานที่มากกว่า 8 tasks จะถูกแบ่งออกเป็น batch โดยอัตโนมัติ

### Session Memory ผ่าน harness-mem

Harness รองรับการเชื่อมต่อกับ **harness-mem** ซึ่งเป็น companion plugin สำหรับเก็บ session memory ข้ามการทำงาน แม้ไม่ได้ติดตั้ง harness-mem ระบบก็ยังบันทึก event ลงไฟล์ local `.claude/state/memory-bridge-events.jsonl` เมื่อติดตั้งแล้ว event จะถูกส่งไปยัง memory server เพื่อให้ค้นหาและดึงข้อมูลข้ามเซสชันได้

### Advisor Strategy

Harness นำแนวคิด **advisor-style execution** มาใช้ในกระบวนการ long-running task โดย executor จะดำเนินการต่อเนื่องและขอคำปรึกษาจาก Advisor agent เฉพาะเมื่อเจอ decision ที่มีความเสี่ยงสูง, เมื่อเกิด failure ซ้ำ, หรือเมื่อตรวจพบว่า task ไม่มีความคืบหน้า (plateau) ทั้งนี้ final verdict ยังคงเป็นของ Reviewer agent เสมอ

---

### ความเข้ากันได้และข้อกำหนดระบบ

Harness ต้องการ **Claude Code v2.1 ขึ้นไป** โดยแนะนำให้ใช้ v2.1.105+ เพื่อรองรับ `PreCompact` hook และ monitors manifest และ v2.1.111+ สำหรับ `xhigh` effort และการรองรับ Opus 4.7 รุ่น model ที่แนะนำคือ **claude-opus-4-7** ซึ่ง Anthropic ออกแบบให้มี literal instruction following semantics และ vision ความละเอียด 2576px รวมถึงรองรับ effort level `xhigh` ที่ให้ feedback คมชัดกว่า
ข้อสำคัญคือตั้งแต่ v4.0 เป็นต้นมา **ไม่ต้องการ Node.js** อีกต่อไป ทำให้กระบวนการ setup ง่ายขึ้นและกำจัดปัญหาเรื่อง Node version compatibility ออกได้ทั้งหมด

---

### การติดตั้ง

การติดตั้ง Harness ทำผ่าน Claude Code plugin system โดยตรง ลำดับขั้นตอนคือเปิด Claude Code ในไดเรกทอรี project จากนั้นรัน `/plugin marketplace add Chachamaru127/claude-code-harness` ตามด้วย `/plugin install claude-code-harness@claude-code-harness-marketplace` และเริ่มต้นใช้งาน project ด้วย `/harness-setup` หลังจากนั้นสามารถเริ่ม workflow ได้ทันทีด้วย `/harness-plan`
สำหรับผู้ที่ต้องการ workflow แบบ fully automated สามารถใช้คำสั่งเดียว `/harness-work all` ซึ่งจะรัน pipeline ครบวงจรตั้งแต่ plan approval → parallel implementation → review → commit โดยอัตโนมัติ แม้โปรเจกต์จะระบุว่าฟีเจอร์นี้ยังอยู่ในสถานะ experimental

---

### บริบทใน Ecosystem

Claude Code Harness อยู่ในกลุ่ม **Claude Code plugin/harness ecosystem** ที่กำลังขยายตัวอย่างรวดเร็ว โปรเจกต์นี้แตกต่างจาก skill pack ทั่วไปตรงที่มีการ **enforce behavior ที่ระดับ runtime** ผ่าน guardrail engine แทนที่จะเป็นเพียงชุด prompt ที่สอนวิธีทำงาน
ในการเปรียบเทียบกับ harness อื่น เช่น Superpowers และ cc-sdd โปรเจกต์นี้อ้างว่าเป็นเพียงระบบเดียวที่ default path ครอบคลุมทั้ง planned, guarded, reviewed, rerunnable และ **remembered across sessions** เมื่อจับคู่กับ harness-mem
นอกจากนี้ Harness ยังรองรับการ integrate กับ ecosystem ภายนอก เช่น **Cursor** ในรูปแบบ 2-agent mode โดยให้ Cursor ทำหน้าที่ PM ขณะที่ Claude Code เป็น implementer ผ่าน `Plans.md` ที่ sync ระหว่างกัน รวมถึงรองรับการ delegate งานไปยัง **OpenAI Codex CLI** สำหรับ implementation บางส่วนได้
โปรเจกต์ยังมีแผน long-term ที่น่าสนใจคือ **Hokage Core Extraction** ซึ่งเป็นความพยายามแยก shared workflow contract ออกจาก Claude-specific adapter เพื่อให้ Go-native runtime สามารถรองรับ AI coding tool อื่น ๆ ได้ในอนาคต แม้ปัจจุบันยังอยู่ในสถานะ Claude-first เท่านั้น โดย readiness gates สำหรับ Codex และ OpenCode ยังไม่ผ่านการตรวจสอบ

## From Claude Code: Coding Tools & Skills (GitHub): claude-code-harness

**claude-code-harness** เป็น plugin สำหรับ Claude Code ที่ออกแบบมาเพื่อแปลง Claude Code จาก AI coding assistant ทั่วไปให้กลายเป็น **disciplined development partner** ที่ดำเนินการพัฒนาซอฟต์แวร์ตามวงจรอัตโนมัติในรูปแบบ Plan → Work → Review → Release โดยมีกลไก guardrail ทำงานคอยควบคุมทุก tool call ที่ Claude ส่งออกมา เป้าหมายหลักของโปรเจกต์นี้คือการเพิ่มความน่าเชื่อถือและความมีวินัยในกระบวนการพัฒนาแบบ agentic โดยไม่ให้ผู้ใช้ต้องจัดการ overhead ด้านกระบวนการด้วยตนเอง
repository นี้ได้รับความนิยมอย่างมีนัยสำคัญ โดย ณ ปัจจุบันมี stars เกิน 1.1k และ forks มากกว่า 111 รายการ และมีการปล่อย release มาแล้วกว่า 160 เวอร์ชัน ซึ่งบ่งชี้ถึงวงจรการพัฒนาที่เข้มข้นและต่อเนื่อง

### **ผู้พัฒนาและที่มา**

โปรเจกต์นี้สร้างและดูแลโดย **Chachamaru127** ซึ่งเป็น developer ชาวญี่ปุ่น (README มีฉบับภาษาญี่ปุ่นควบคู่กัน และ LICENSE ก็มีทั้งภาษาอังกฤษและญี่ปุ่น) โดยได้รับแรงบันดาลใจด้านการออกแบบ hierarchical skill จาก AI Masao และ pattern การป้องกัน test tampering จาก Beagle

### **สถาปัตยกรรมและเทคโนโลยีที่ใช้**

ตั้งแต่เวอร์ชัน v4.0 ที่ใช้ชื่อรหัสว่า **"Hokage"** โปรเจกต์ได้เปลี่ยนสถาปัตยกรรมภายในจาก bash + Node.js มาเป็น **Go-native binary** ทั้งหมด ส่งผลให้ hook overhead ลดลงอย่างมีนัยสำคัญ โดย `PreToolUse` hook ลดเวลาจาก 40–60ms เหลือเพียง 10ms และ `SessionStart` ลดจาก 500–800ms เหลือ 10–30ms นอกจากนี้ยังไม่ต้องพึ่งพา Node.js อีกต่อไป
โครงสร้างของ repository แบ่งออกเป็นชั้นที่ชัดเจน ได้แก่ `go/` ซึ่งเป็นแกนหลักของ guardrail engine และ hookhandler เขียนด้วยภาษา Go, `skills/` สำหรับ verb skills ทั้ง 5 ตัว, `agents/` สำหรับ agent ทั้ง 3 ตัว (worker, reviewer, scaffolder), `hooks/` สำหรับการกำหนดค่า Claude Code hooks และ `bin/` ซึ่งบรรจุ compiled binary สำหรับ darwin-arm64, darwin-amd64 และ linux-amd64 รวมถึง Windows
ด้านภาษาที่ใช้ภายในโปรเจกต์ ประกอบด้วย Shell (43.5%), Go (32.2%), JavaScript (14.2%), TypeScript (8.5%) และ Python (1.6%) ซึ่งสะท้อนให้เห็นว่าตัว runtime engine หลักเป็น Go ในขณะที่ส่วน skill logic และ script ต่าง ๆ ยังอาศัย shell เป็นหลัก

### **ฟีเจอร์หลัก**

### **The 5 Verb Workflow**

แนวคิดสำคัญของโปรเจกต์คือการรวมกระบวนการพัฒนาไว้ใน **5 verb commands** ได้แก่
**`/harness-setup`** ทำหน้าที่ bootstrap ไฟล์ project, rules และ command surfaces เพื่อให้กระบวนการที่เหลือทำงานบนฐานเดียวกัน
**`/harness-plan`** รับ requirement จากผู้ใช้และสร้างไฟล์ `Plans.md` ที่มี acceptance criteria ชัดเจน
**`/harness-work`** ดำเนินการ implementation โดยรองรับ parallel workers หลายตัวพร้อมกัน แต่ละ worker จะรัน preflight self-check และรอ review verdict อิสระก่อนสิ้นสุดงาน รองรับ option `--parallel N` สำหรับกำหนดจำนวน worker พร้อมกัน
**`/harness-review`** ตรวจสอบโค้ดจาก 4 มุมมองพร้อมกัน ได้แก่ Security (ช่องโหว่, injection, auth), Performance (bottleneck, memory, scaling), Quality (patterns, naming, maintainability) และ Accessibility (WCAG compliance)
**`/harness-release`** จัดการขั้นตอน packaging ขั้นสุดท้ายโดยสร้าง CHANGELOG, tag และ release handoff
นอกจากนี้ยังมีคำสั่ง `/harness-work all` ซึ่งรัน full loop ทั้ง Plan → Parallel Implementation → Review → Commit ในคำสั่งเดียวหลังจากผู้ใช้ approve plan

### **Go-Native Guardrail Engine**

หัวใจสำคัญของโปรเจกต์คือ **guardrail engine** ที่ประกอบด้วย 13 declarative rules (R01–R13) ซึ่งทำงานด้วย response time ต่ำกว่า 10ms rule เหล่านี้ครอบคลุมการปิดกั้น `sudo` commands, การป้องกัน write ไปยัง `.git/`, `.env` และ secrets, การถาม confirm ก่อน `rm -rf`, การปฏิเสธ `git push --force`, การป้องกัน commit ที่ข้าม verification flag อย่าง `--no-verify` และการควบคุม direct push ไปยัง branch `main`/`master`

### **Advisor Strategy และ Weak-Supervision**

ระบบนำแนวคิด **advisor-style execution** เข้ามา โดย executor จะทำงานต่อเนื่องและขอคำปรึกษาจาก Advisor เฉพาะเมื่อการตัดสินใจนั้นซับซ้อนจริง ๆ เท่านั้น ทั้งนี้มี **weak-supervision layer** ที่บันทึก signal คุณภาพต่าง ๆ เช่น hollow test passes, missing reproduction, weak labels เพื่อให้ Advisor prompt ครั้งต่อไปหลีกเลี่ยง failure pattern ที่เคยเกิดขึ้นแล้ว

### **Advanced Features**

โปรเจกต์รองรับ **Breezing mode** ซึ่งเป็นการรัน task ด้วย autonomous agent teams โดยมี Phase 0 (Planning Discussion) ที่ให้ Planner วิเคราะห์คุณภาพ task และ Critic ท้าทาย plan ก่อนผู้ใช้ approve โดย task ที่มี 8 รายการขึ้นไปจะถูก auto-split เป็น batch ที่จัดการได้
รองรับ **Codex Engine** เพื่อ delegate implementation ไปยัง OpenAI Codex แบบ parallel และ **2-Agent Mode** ที่ใช้ Cursor เป็น PM ร่วมกับ Claude Code เป็น implementer โดยซิงก์ผ่าน `Plans.md`
ส่วน **harness-mem** เป็น companion plugin แยกที่ทำให้ session สามารถจดจำบริบทข้ามงานได้ (cross-session memory) หากไม่ติดตั้ง harness-mem ระบบจะ log events ไว้ใน `.claude/state/memory-bridge-events.jsonl` เป็นทางเลือก

### **การติดตั้ง**

ความต้องการขั้นต่ำคือ **Claude Code v2.1+** โดยแนะนำ v2.1.105 ขึ้นไปสำหรับ `PreCompact` hook และ monitors manifest และ v2.1.111+ หากต้องการ `xhigh` effort level ร่วมกับ Opus 4.7 ไม่มีการพึ่งพา Node.js แต่อย่างใด
กระบวนการติดตั้งทำได้โดยตรงภายใน Claude Code session ดังนี้
bash
`claude<br>/plugin marketplace add Chachamaru127/claude-code-harness<br>/plugin install claude-code-harness@claude-code-harness-marketplace<br>/harness-setup`
หลังจากนั้นเริ่มใช้งานได้ทันทีด้วย `/harness-plan` เวอร์ชัน v4.2 เป็นเวอร์ชันล่าสุด ณ ปัจจุบัน ซึ่งรองรับ Claude Code 2.1.99–2.1.110 และ Opus 4.7 โดยเพิ่มการจัดการ `PreCompact` hook เพื่อป้องกันไม่ให้ automatic compaction ตัด long-running task กลางคัน

### **บริบทใน Ecosystem ที่เกี่ยวข้อง**

โปรเจกต์นี้อยู่ใน ecosystem ของ **Claude Code plugin/harness** ซึ่งขณะนี้มีผู้พัฒนาหลายรายสร้าง harness ที่แตกต่างกัน เช่น Superpowers (obra) และ cc-sdd โดย claude-code-harness อ้างว่าตัวเองเป็น harness เดียวที่ default path ครบทุกด้านทั้ง planned, guarded, reviewed, rerunnable และ cross-session memory ในการใช้งานปกติ
แนวคิด **harness** ในบริบทนี้แตกต่างจาก skill pack ธรรมดา เพราะ skill pack สอนเฉพาะ prompt behavior ในขณะที่ harness บังคับ behavior ใน runtime ผ่าน hook system ของ Claude Code จริง ๆ กล่าวคือการ intercept ทุก tool call ที่ Claude Code ส่งออกก่อนที่จะกระทบ filesystem หรือ shell
โปรเจกต์กำลังอยู่ระหว่างการแยก core runtime ออกมาในชื่อ **Hokage Core** เพื่อรองรับ host อื่น ๆ นอกเหนือจาก Claude Code เช่น Codex CLI และ OpenCode แต่ยังไม่มีการประกาศ spin-off อย่างเป็นทางการจนกว่า readiness gate จะผ่าน ซึ่งบ่งชี้ถึงทิศทางของโปรเจกต์ที่ต้องการขยายไปสู่ multi-host agentic workflow framework ในระยะยาว