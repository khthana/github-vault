---
url: "https://github.com/garrytan/gstack"
displayName: "gstack"
category: "AI-Coding :: Workflows & Orchestration"
tags:
  - "claude-code"
  - "agent-skills"
  - "slash-commands"
  - "workflows"
summary: "Claude Code ให้กลายเป็น virtual engineering team ที่สมบูรณ์"
addedDate: "2026-05-19"
---

**gstack** เป็น open-source software factory หรือชุดเครื่องมือที่ทำหน้าที่แปลง Claude Code ให้กลายเป็น virtual engineering team ที่สมบูรณ์ โดยรวมทีมผู้เชี่ยวชาญสมมติไว้ในชุดคำสั่งเดียวกัน ครอบคลุมบทบาทตั้งแต่ CEO, Designer, Engineering Manager, Release Engineer, QA Lead, Technical Writer ไปจนถึง Chief Security Officer โปรเจกต์นี้เผยแพร่ภายใต้ MIT License โดยไม่มีค่าใช้จ่ายและไม่มี premium tier
### ผู้พัฒนาและที่มา
ผู้พัฒนาคือ **Garry Tan** ซึ่งดำรงตำแหน่ง President & CEO ของ Y Combinator โดยมีประสบการณ์ในวงการ startup มาอย่างยาวนาน ทั้งในฐานะหนึ่งในวิศวกรและนักออกแบบคนแรกๆ ของ Palantir, ผู้ร่วมก่อตั้ง Posterous (ซึ่งถูกซื้อโดย Twitter) และผู้พัฒนา Bookface ซึ่งเป็น internal social network ของ YC
แรงจูงใจในการสร้าง gstack มาจากคำกล่าวของ **Andrej Karpathy** ในปี 2026 ที่ระบุว่าตนเองแทบไม่ได้พิมพ์โค้ดด้วยมือเลยตั้งแต่เดือนธันวาคม 2025 Tan จึงต้องการพิสูจน์และเปิดเผยว่า "คนคนเดียวจะ ship ได้เทียบเท่าทีม 20 คนได้อย่างไร" โดย metric ที่เขาอ้างอิงระบุว่าผลผลิตในเชิง logical code change ของปี 2026 อยู่ที่ระดับสูงกว่าปี 2013 ถึง 810 เท่า
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
กลไกหลักของ gstack คือ **slash commands** ซึ่งเป็นไฟล์ Markdown แต่ละไฟล์ที่เขียน system prompt และ workflow คำสั่งต่างๆ ลงไปอย่างละเอียด แต่ละ skill จะอ่าน context จาก skill ก่อนหน้าและส่งต่อ output ไปยัง skill ถัดไปโดยอัตโนมัติ สร้างเป็นกระบวนการแบบ pipeline ที่ต่อเนื่อง
ในแง่ของ stack เทคนิค โปรเจกต์ใช้ภาษาหลักเป็น **TypeScript** (74.4%), Go Template (15.4%), Shell Script (6.6%) และ JavaScript (2.3%) โดยพึ่งพา **Bun** เป็น runtime และ package manager หลัก ร่วมกับ **Playwright** สำหรับ browser automation ส่วน browser ที่ถูก launch ผ่านคำสั่ง `/open-gstack-browser` นั้นเป็น Chromium ที่ถูก configure ให้มี anti-bot stealth layer และ sidebar extension สำหรับรับคำสั่งภาษาธรรมชาติ
ระบบ **continuous checkpoint** ทำงานโดย auto-commit โค้ดระหว่าง session ด้วย prefix `WIP:` พร้อม structured metadata เพื่อให้ `/context-restore` สามารถ reconstruct session state ได้หลัง crash หรือ context switch โดย `/ship` จะ filter-squash commit เหล่านี้ก่อนสร้าง pull request เพื่อให้ git bisect ยังใช้งานได้ปกติ
ในส่วน **GBrain** ซึ่งเป็น companion project แยกต่างหาก ทำหน้าที่เป็น persistent knowledge base สำหรับ AI agent รองรับทั้ง PGLite แบบ local และ Supabase แบบ cloud โดยเชื่อมกับ Claude Code ผ่าน MCP (Model Context Protocol)
### ฟีเจอร์หลักและ Skill ที่สำคัญ
กระบวนการทำงานของ gstack ถูกออกแบบตามวงจร sprint คือ **Think → Plan → Build → Review → Test → Ship → Reflect** โดยแต่ละ skill รับผิดชอบในแต่ละขั้นตอนดังนี้
**ขั้นคิดและวางแผน:** `/office-hours` ทำหน้าที่ตั้งคำถาม 6 ข้อแบบ forcing questions เพื่อท้าทาย framing ของผู้ใช้ก่อนที่จะเขียนโค้ด ผลลัพธ์คือ design document ที่ skill อื่นๆ จะอ่านต่อโดยอัตโนมัติ `/plan-ceo-review` วิเคราะห์ความเป็นไปได้เชิงกลยุทธ์ใน 4 mode และ `/plan-eng-review` วาด ASCII diagrams สำหรับ data flow, state machines และ error paths
**ขั้น design:** `/design-shotgun` สร้าง mockup 4-6 แบบผ่าน GPT Image แล้วเปิด comparison board ใน browser ให้เลือก พร้อมระบบ taste memory ที่เรียนรู้ความชอบของผู้ใช้ข้ามไป session ต่างๆ จากนั้น `/design-html` แปลง mockup ที่เลือกเป็น production-quality HTML โดยใช้ Pretext สำหรับ computed layout เพื่อให้รองรับการ resize อย่างถูกต้อง
**ขั้น review และ QA:** `/review` ทำ code review เชิงลึกและ auto-fix ปัญหาที่ชัดเจน `/qa` เปิด browser จริงเพื่อทดสอบแบบ end-to-end และสร้าง regression test สำหรับทุก bug ที่พบ `/cso` ทำ security audit ตาม OWASP Top 10 และ STRIDE threat model
**ขั้น ship:** `/ship` sync, รัน test, audit coverage และเปิด pull request โดยสามารถ bootstrap test framework ได้ตั้งแต่ต้นหากโปรเจกต์ยังไม่มี จากนั้น `/land-and-deploy` merge PR รอ CI และ verify production health ในคำสั่งเดียว
**Security layer ของ browser agent:** gstack ติดตั้ง layered defense สำหรับป้องกัน prompt injection โดยใช้ ML classifier ขนาด 22MB ที่ scan หน้าเว็บ local บวกกับ Claude Haiku สำหรับตรวจสอบ transcript shape รวมถึง canary token ใน system prompt เพื่อตรวจจับ session exfiltration
### การติดตั้ง
ขั้นตอนการติดตั้ง gstack ต้องการ dependencies สามรายการคือ **Claude Code**, **Git** และ **Bun** v1.0 ขึ้นไป (Windows ต้องการ Node.js เพิ่มเติม) การติดตั้งทำโดยวาง prompt ลงใน Claude Code โดยตรง:
`git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git \<br>  ~/.claude/skills/gstack && cd ~/.claude/skills/gstack && ./setup`
Claude Code จะ clone repository ไปที่ `~/.claude/skills/gstack/` แล้วรัน setup script ที่สร้าง symlink ของ skill แต่ละตัวและ update `CLAUDE.md` โดยอัตโนมัติ สำหรับโหมด **team** ซึ่งให้ทุกคนในทีม auto-update gstack ร่วมกัน จะเพิ่ม flag `--team` และ commit การเปลี่ยนแปลงลงใน repository
นอกจาก Claude Code แล้ว gstack ยังรองรับ AI coding agent อื่นอีก 10 ตัวผ่าน `--host` flag ได้แก่ OpenAI Codex CLI, Cursor, Factory Droid, Kiro, Hermes และอื่นๆ โดยแต่ละ agent จะติดตั้ง skill ไว้ใน directory ที่ต่างกัน
### บริบทใน Ecosystem ที่เกี่ยวข้อง
gstack อยู่ในศูนย์กลางของ ecosystem ของเครื่องมือ **AI-assisted software development** ที่กำลังขยายตัวอย่างรวดเร็วในปี 2025-2026 โดยมีความสัมพันธ์กับหลายองค์ประกอบ
**Claude Code** คือ foundation ที่ gstack สร้างขึ้นมาบนนั้น โดยใช้ slash command system ของ Claude Code เป็นกลไกหลักในการ invoke skill ต่างๆ
**OpenClaw** ซึ่งเป็นโปรเจกต์ที่ได้รับการกล่าวถึงใน README (247K GitHub stars) ทำหน้าที่ spawn Claude Code sessions ผ่าน ACP (Agent Communication Protocol) และ gstack ถูก integrate เข้าไปโดยตรงผ่าน native skills บน ClawHub
**Conductor** (conductor.build) เป็นเครื่องมือที่ช่วยให้รัน Claude Code หลาย session พร้อมกันแบบ parallel โดย Tan ระบุว่าตนเองรัน 10-15 parallel sprint ในเวลาเดียวกันเป็นเรื่องปกติ ซึ่งนี่คือกลไกสำคัญที่ทำให้ productivity เพิ่มขึ้นแบบก้าวกระโดด
**GBrain** เป็น persistent knowledge layer ที่แยกออกมาเป็น repository ต่างหากโดย Tan เช่นกัน ทำหน้าที่เก็บ memory ข้าม session และข้ามเครื่อง โดย gstack มี `/setup-gbrain` สำหรับ onboarding และ `gstack-brain-init` สำหรับ sync state ส่วนตัวไปยัง private repository
โดยภาพรวม gstack ตั้งอยู่บนแนวคิดว่า **workflow ที่มีโครงสร้างชัดเจนคือกุญแจสำคัญของการใช้ AI อย่างมีประสิทธิผล** ไม่ใช่การพึ่งพา model ที่ดีกว่าเพียงอย่างเดียว ซึ่งสอดคล้องกับ Andrej Karpathy's AI coding rules ที่ gstack อ้างถึงอย่างชัดเจน กล่าวคือ `/office-hours` บังคับให้ตั้งสมมติฐานก่อนเขียนโค้ด, `/review` จับ unnecessary complexity, และ `/ship` แปลง task ให้กลายเป็น verifiable goal ที่มี test รองรับ
