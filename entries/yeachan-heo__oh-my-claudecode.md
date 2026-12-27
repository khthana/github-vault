---
url: "https://github.com/yeachan-heo/oh-my-claudecode"
displayName: "oh-my-claudecode"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "multi-agent"
  - "agent-skills"
  - "tmux"
summary: "framework สำหรับ multi-agent orchestration ที่ออกแบบมาเพื่อขยายขีดความสามารถของ Claude Code"
addedDate: "2026-05-19"
---

### oh-my-claudecode: Teams-first Multi-agent Orchestration Layer สำหรับ Claude Code
### ภาพรวมของโปรเจกต์
**oh-my-claudecode** (ย่อ: OMC) คือ framework สำหรับ **multi-agent orchestration** ที่ออกแบบมาเพื่อขยายขีดความสามารถของ Claude Code ซึ่งเป็น CLI tool ของ Anthropic สำหรับการเขียนโค้ดด้วย AI โดย OMC ทำหน้าที่เป็น layer ที่ครอบ Claude Code อีกชั้นหนึ่ง ช่วยให้ผู้ใช้สามารถส่งงาน software engineering ขนาดใหญ่และซับซ้อนไปยังกลุ่ม agent จำนวนมากได้โดยอัตโนมัติ โดยไม่ต้องเรียนรู้ว่า Claude Code ทำงานอย่างไรในระดับลึก
<empty-block/>
แนวคิดหลักของโปรเจกต์คือ **"Zero learning curve"** กล่าวคือผู้ใช้เพียงอธิบายงานที่ต้องการด้วยภาษาธรรมชาติ แล้ว OMC จะตัดสินใจเองว่าจะใช้ agent ไหน ใช้ model tier ใด และจัดลำดับขั้นตอนการทำงานอย่างไร ในแง่นี้ OMC ทำหน้าที่คล้าย **intelligent dispatcher** ที่วางแผนและประสานงาน agent ต่าง ๆ ทั้งระบบโดยอัตโนมัติ
ณ เดือนพฤษภาคม 2566 repository นี้มีผู้ติด star บน GitHub กว่า **30,000 ดาว** และมี fork มากกว่า **2,800 ครั้ง** พร้อมกับ release ที่ผ่านมามากกว่า 218 เวอร์ชัน ตั้งแต่จุดเริ่มต้นจนถึง v4.13.0 (ณ เดือนเมษายน 2568) ซึ่งสะท้อนให้เห็นถึงการพัฒนาอย่างเข้มข้นและต่อเนื่อง
### ผู้พัฒนาและชุมชน
ผู้สร้างและ **Lead Maintainer** คือ **Yeachan Heo** (@Yeachan-Heo) นักพัฒนาชาวเกาหลีใต้ ที่ได้รับแรงบันดาลใจจากโปรเจกต์อื่นอย่าง oh-my-opencode, claude-hud, และ Superpowers ทีมพัฒนาประกอบด้วย Core Maintainer, Ambassadors, Document Specialists และ Top Collaborators หลายราย โดย contributor ชั้นนำอย่าง JunghwanNA (65 commits) และ riftzen-bit (52 commits) ล้วนมีส่วนร่วมในการพัฒนาอย่างต่อเนื่อง นอกจากนี้โปรเจกต์ยังมี Discord community, website, และช่องทาง GitHub Sponsors สำหรับผู้ต้องการสนับสนุน
### สถาปัตยกรรมและเทคโนโลยี
### Stack หลัก
โปรเจกต์เขียนด้วย **TypeScript** เป็นหลัก (57.6%) ร่วมกับ **JavaScript** (40.6%) และ published บน npm ภายใต้ชื่อ `oh-my-claude-sisyphus` build toolchain ประกอบด้วย TypeScript compiler (`tsconfig.json`), ESLint (`eslint.config.js`), และ Vitest (`vitest.config.ts`) สำหรับ unit testing
### ระบบสี่ชั้น (Four Interlocking Systems)
สถาปัตยกรรมภายในของ OMC ประกอบด้วยระบบย่อยสี่ระบบที่ทำงานเชื่อมกันเป็นห่วงโซ่:
**1. Hooks** คือระบบที่ฟัง lifecycle events ของ Claude Code เช่น `UserPromptSubmit`, `Stop`, `PreCompact`, `SubagentStart` และอื่น ๆ อีก 11 events ทั้งหมด เมื่อ event เกิดขึ้น hook ที่ลงทะเบียนไว้จะทำงานโดยอัตโนมัติ เช่น hook `keyword-detector` จะตรวจจับ magic keyword ในประโยคของผู้ใช้แล้วส่งสัญญาณให้เปิดใช้งาน skill ที่สอดคล้องกัน ส่วน hook `persistent-mode` จะป้องกันไม่ให้ Claude หยุดทำงานก่อนที่งานจะถูกตรวจสอบว่าเสร็จสมบูรณ์
**2. Skills** คือกลไก **behavior injection** ที่เพิ่มความสามารถให้กับ agent แทนที่จะเปลี่ยน agent ใหม่ทั้งหมด Skills ทำงานเป็น 3 ชั้นซ้อนกัน ได้แก่ Execution Layer, Enhancement Layer, และ Guarantee Layer โดย OMC มี skill รวม 31 รายการ แบ่งเป็น 28 user-invocable และ 3 internal/pipeline skills
**3. Agents** คือหน่วยปฏิบัติการจำนวน **19 specialized agents** จัดเป็น 4 lanes: Build/Analysis Lane, Review Lane, Domain Lane, และ Coordination Lane แต่ละ agent ถูกออกแบบให้รับผิดชอบงานเฉพาะด้าน เช่น `architect` สำหรับออกแบบระบบ, `executor` สำหรับ implement code, `security-reviewer` สำหรับตรวจสอบช่องโหว่, และ `critic` สำหรับวิจารณ์แผนงานอย่างเข้มงวด
**4. State Management** คือระบบบันทึกความคืบหน้าลงใน directory `.omc/` ภายในโปรเจกต์ รวมถึง `notepad.md` ที่ยังคงอยู่หลัง context compaction, `project-memory.json` ที่เก็บความรู้ระดับโปรเจกต์ข้ามเซสชัน, และ per-plan notepads ที่บันทึก learnings, decisions, issues, และ problems แยกตามแต่ละแผนงาน
### Model Routing อัตโนมัติ
OMC ใช้ model สามระดับในการมอบหมายงาน โดย **Haiku** สำหรับงานเร็วและราคาถูก (เช่น `explore`, `writer`), **Sonnet** สำหรับงาน implementation และ debugging (เช่น `executor`, `debugger`), และ **Opus** สำหรับงานที่ต้องการการวิเคราะห์เชิงลึก (เช่น `architect`, `critic`, `code-reviewer`) กลไกนี้ช่วยลดต้นทุน token ลงได้ประมาณ 30–50% ตามที่ผู้พัฒนาระบุ
### ฟีเจอร์หลัก
### Orchestration Modes
OMC มีโหมดการทำงานหลายรูปแบบสำหรับบริบทที่ต่างกัน **Team mode** คือโหมดแนะนำ (canonical) ที่ใช้ staged pipeline 5 ขั้น ได้แก่ `team-plan → team-prd → team-exec → team-verify → team-fix` โดยอาศัย Claude Code native teams ทำงานร่วมกัน **Autopilot** คือโหมด autonomous execution แบบ end-to-end สำหรับ feature ใหม่ด้วย lead agent เดียว ส่วน **Ralph** คือ persistent loop ที่วนซ้ำจนกว่า verifier agent จะยืนยันว่างานเสร็จจริง และ **Ultrawork** คือโหมด maximum parallelism สำหรับงานที่สามารถกระจายออกได้มาก
นอกจากนี้ยังมี **ccg (Claude-Codex-Gemini)** ซึ่งเป็นโหมดพิเศษที่ fan out งานไปยัง Codex CLI และ Gemini CLI พร้อมกัน แล้วให้ Claude synthesize ผลลัพธ์รวม และ **deep-interview** ที่ใช้ Socratic questioning ในการชัดเจนความต้องการก่อนเขียนโค้ด ซึ่งเหมาะสำหรับโปรเจกต์ที่มีความต้องการยังไม่ชัดเจน
### Magic Keywords
ผู้ใช้สามารถเรียก skill ด้วยการพิมพ์ keyword ในประโยคธรรมชาติโดยไม่ต้องจำ command รูปแบบ เช่น การพิมพ์ว่า `"ralph: refactor the auth module"` จะ activate **ralph mode** โดยอัตโนมัติ, `"ultrawork implement OAuth"` จะ activate **ultrawork**, และ `"autopilot build me a todo app"` จะเปิด **autopilot pipeline** ทั้ง 5 ขั้น
### Skill Learning System
OMC มีระบบ **learner** ที่สกัด problem-solving patterns จาก session ที่ผ่านมาแล้วแปลงเป็น custom skill files เก็บไว้ใน `.omc/skills/` (project scope) หรือ `~/.omc/skills/` (user scope) โดย skill เหล่านี้จะถูก inject เข้า context โดยอัตโนมัติเมื่อพบ trigger keyword ที่ตรงกัน กลไกนี้ทำให้ความรู้ที่ agent สะสมมาไม่สูญหาย และสามารถนำมาใช้ซ้ำในโปรเจกต์อื่นหรือใน session ถัดไปได้
### Notification และ Observability
OMC รองรับการส่ง notification เมื่อ session สิ้นสุดผ่าน Telegram, Discord, และ Slack รวมถึง integration กับ **OpenClaw** gateway สำหรับสร้าง automated workflows นอกจากนี้ยังมี **HUD statusline** ที่แสดงสถานะ orchestration แบบ real-time และระบบ session artifacts ใน `.omc/sessions/` สำหรับ post-session inspection รวมถึง replay logs ในรูปแบบ `.jsonl`
### Rate Limit Management
คำสั่ง `omc wait` พร้อม `--start` flag จะเปิด daemon ที่ตรวจสอบ rate limit ของ Anthropic API โดยอัตโนมัติ และ resume session ใน tmux เมื่อ limit รีเซ็ต ซึ่งเหมาะสำหรับงานขนาดใหญ่ที่ใช้เวลานาน
### การติดตั้ง
OMC รองรับสองเส้นทางการติดตั้ง เส้นทางแรกคือผ่าน **Claude Code plugin marketplace** ซึ่งเป็นวิธีที่แนะนำสำหรับผู้ใช้ทั่วไป โดยรันคำสั่ง `/plugin marketplace add https://github.com/Yeachan-Heo/oh-my-claudecode` แล้วตามด้วย `/plugin install oh-my-claudecode` ภายใน Claude Code session
เส้นทางที่สองคือผ่าน **npm CLI** โดยรัน `npm i -g oh-my-claude-sisyphus@latest` สังเกตว่า package name บน npm แตกต่างจากชื่อ repository เนื่องจากเหตุผลด้านการ naming จากนั้นรัน `omc setup` จาก terminal เพื่อตั้งค่าเริ่มต้น
ข้อกำหนดเบื้องต้นได้แก่ Claude Code CLI, subscription แบบ Claude Max/Pro หรือ Anthropic API key, และ **tmux** สำหรับฟีเจอร์ `omc team` และ rate-limit detection บน macOS ใช้ `brew install tmux`, บน Ubuntu ใช้ `sudo apt install tmux` และบน Windows มี **psmux** เป็น native binary ทดแทน สำหรับ multi-AI orchestration ที่รวม Codex หรือ Gemini เข้าไปด้วย จำเป็นต้องติดตั้ง `@google/gemini-cli` และ `@openai/codex` เพิ่มเติม แม้ว่าส่วนนี้จะเป็น optional
### บริบทใน Ecosystem ที่เกี่ยวข้อง
OMC ถือเป็นหนึ่งในโปรเจกต์ที่อยู่บน **Claude Code ecosystem layer** ซึ่งเป็น trend สำคัญในช่วงปี 2568 ที่นักพัฒนาต่างสร้างเครื่องมือ wrap รอบ Claude Code เพื่อเพิ่มความสามารถด้าน multi-agent orchestration โดยโปรเจกต์นี้มีความเชื่อมโยงกับ oh-my-opencode ซึ่งเป็นโปรเจกต์ต้นแบบแนวเดียวกันสำหรับ OpenCode รวมถึงผู้พัฒนายังได้ fork แนวคิดนี้ออกเป็น **oh-my-codex** สำหรับ OpenAI Codex CLI โดยเฉพาะ
ใน ecosystem กว้างขึ้น OMC อยู่ในกลุ่มเดียวกับ agent frameworks เช่น GoA, VoltAgent, และ gstack ที่ต่างพยายามแก้ปัญหาเดียวกัน คือการ orchestrate LLM agents หลายตัวให้ทำงานร่วมกันอย่างมีประสิทธิภาพบน task ระดับ production โดย OMC โดดเด่นตรงที่เน้น **Claude-native integration** ผ่าน hooks, plugin marketplace, และ skill system ที่ออกแบบมาให้ทำงานร่วมกับ Claude Code lifecycle โดยตรง มากกว่าจะเป็น framework ทั่วไปที่ไม่ผูกกับ provider ใดเป็นพิเศษ
จำนวน star ที่สูงถึง 30,000+ ในเวลาค่อนข้างสั้น บ่งชี้ว่า community ของ Claude Code มีความต้องการเครื่องมือที่ช่วยยกระดับ workflow จาก "คุยกับ AI คนเดียว" ไปสู่ "ทีม AI ที่ทำงานประสานกัน" อย่างชัดเจน และ OMC ได้กลายเป็นหนึ่งในตัวเลือกหลักที่ตอบสนองความต้องการนั้น
