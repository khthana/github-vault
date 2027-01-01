---
url: "https://github.com/gsd-build/get-shit-done"
displayName: "GET SHIT DONE"
category: "AI-Coding :: Workflows & Orchestration"
tags:
  - "spec-driven-development"
  - "context-engineering"
  - "claude-code"
  - "subagents"
summary: "meta-prompting, context engineering และ spec-driven development system ที่ออกแบบมาเพื่อทำงานร่วมกับ AI coding assistant โดยเฉพาะ"
addedDate: "2026-05-19"
---

**Get Shit Done (GSD)** เป็น meta-prompting, context engineering และ spec-driven development system ที่ออกแบบมาเพื่อทำงานร่วมกับ AI coding assistant โดยเฉพาะอย่างยิ่ง Claude Code ของ Anthropic คำอธิบายย่อจาก repository ระบุวัตถุประสงค์หลักไว้ชัดเจนว่าเป็น "ระบบน้ำหนักเบาแต่ทรงพลัง" ที่แก้ปัญหาที่เรียกว่า **context rot** ซึ่งหมายถึงการเสื่อมคุณภาพของ output ที่เกิดขึ้นเมื่อ context window ของ LLM ถูกเติมเต็มจนล้น ทำให้ความสอดคล้องและความแม่นยำในการสร้างโค้ดลดลงตามลำดับ โปรเจกต์นี้มี GitHub star สะสมเกิน 58,000 ดาว และมี fork มากกว่า 4,900 ครั้ง นับเป็นหนึ่งใน open source tool ที่ได้รับความสนใจสูงที่สุดในกลุ่ม AI-assisted development workflow ในช่วงปี 2025–2026
### ผู้พัฒนาและที่มา
โปรเจกต์นี้สร้างโดยนักพัฒนาที่ใช้นามแฝงว่า **TÂCHES** ในฐานะ solo developer ที่ต้องการระบบจัดการ workflow ที่ตรงกับความต้องการของตน โดยไม่มีความซับซ้อนแบบ enterprise เช่น sprint ceremonies, story points หรือ Jira workflows TÂCHES อธิบายว่าเครื่องมือเดิมอย่าง BMAD และ Speckit มีความซับซ้อนเกินจำเป็นหรือขาดความเข้าใจภาพรวมของโปรเจกต์ จึงออกแบบ GSD ขึ้นเพื่อให้ "ความซับซ้อนอยู่ในระบบ ไม่ใช่ใน workflow ของผู้ใช้" โปรเจกต์อยู่ภายใต้ MIT License และเผยแพร่ผ่าน npm ในชื่อ package `get-shit-done-cc` version ล่าสุด ณ เดือนพฤษภาคม 2026 คือ v1.38.5
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
ระบบถูกพัฒนาด้วย **JavaScript (68.1%)** และ **TypeScript (31.4%)** เป็นหลัก พร้อมกับ Shell scripts ส่วนน้อย โครงสร้าง repository ประกอบด้วยไดเรกทอรีหลักหลายส่วน ได้แก่ `agents/` สำหรับ subagent definitions, `commands/gsd/` สำหรับ slash commands, `hooks/` สำหรับ lifecycle hooks ที่ compile ด้วย `npm run build:hooks`, `sdk/` สำหรับ GSD SDK CLI และ `scripts/` สำหรับ utility scripts ส่วน `tests/` ใช้ **Vitest** เป็น test runner ตามที่ระบุใน `vitest.config.ts`
หัวใจสำคัญของสถาปัตยกรรมคือรูปแบบ **Multi-Agent Orchestration** ซึ่งใช้ thin orchestrator ในการ spawn specialized subagents แบบขนาน โดยแต่ละ subagent ได้รับ context window ขนาด 200,000 tokens ที่สะอาดในการทำงาน ทำให้ context หลักของ session ไม่ถูกบริโภคโดยงาน heavy lifting ระบบรองรับ **wave-based parallel execution** โดย plans ที่ไม่มี dependency ต่อกันจะรันพร้อมกัน ส่วน plans ที่มี dependency จะรันตามลำดับ wave ที่กำหนด
ด้านการจัดการ context ใช้ **XML prompt formatting** ที่ออกแบบมาเพื่อเพิ่มประสิทธิภาพการประมวลผลของ Claude โดยทุก plan มีโครงสร้าง XML ที่ประกอบด้วย `<task>`, `<name>`, `<files>`, `<action>`, `<verify>` และ `<done>` เพื่อให้คำสั่งมีความแม่นยำและตรวจสอบได้
### ฟีเจอร์หลักและ Workflow
GSD จัดระเบียบ development workflow ออกเป็นขั้นตอนที่ชัดเจน ดังนี้
ขั้นที่หนึ่งคือ **Project Initialization** ผ่าน `/gsd-new-project` ซึ่งสร้างไฟล์ context หลักได้แก่ `PROJECT.md`, `REQUIREMENTS.md`, `ROADMAP.md` และ `STATE.md` โดยมีกระบวนการสัมภาษณ์ผู้ใช้ แล้ว spawn parallel research agents เพื่อวิเคราะห์ domain ก่อนสร้าง roadmap
ขั้นที่สองคือ **Discuss Phase** ผ่าน `/gsd-discuss-phase [N]` ที่ช่วยให้ผู้ใช้กำหนดรายละเอียดการ implement ก่อนการ planning ระบบจะวิเคราะห์ลักษณะของงาน เช่น หากเป็น visual features จะถามเรื่อง layout และ interactions หากเป็น API จะถามเรื่อง response format และ error handling ผลลัพธ์ถูกบันทึกใน `CONTEXT.md` เพื่อส่งต่อให้ทั้ง researcher และ planner ใช้งาน
ขั้นที่สามคือ **Plan Phase** ผ่าน `/gsd-plan-phase [N]` ซึ่ง spawn research agents ขนาน 4 ตัวเพื่อวิเคราะห์ด้าน stack, features, architecture และ pitfalls จากนั้น planner สร้าง 2–3 atomic task plans และ checker ตรวจสอบความถูกต้องในลูปจนกว่าจะผ่าน
ขั้นที่สี่คือ **Execute Phase** ผ่าน `/gsd-execute-phase <N>` ซึ่งรัน plans ในรูปแบบ wave execution พร้อมกัน โดยแต่ละ task ได้รับ **atomic git commit** ทันทีหลัง complete เพื่อให้ประวัติ git สะอาดและตรวจสอบได้
ขั้นที่ห้าคือ **Verify Work** ผ่าน `/gsd-verify-work [N]` ที่ทำ User Acceptance Testing โดย spawn debug agents อัตโนมัติเพื่อวิเคราะห์จุดล้มเหลวและสร้าง fix plans สำหรับ re-execution
นอกจากนี้ยังมีฟีเจอร์เสริมที่น่าสนใจอีกหลายส่วน ได้แก่ **Spiking & Sketching** ผ่าน `/gsd-spike` และ `/gsd-sketch` สำหรับทดสอบความเป็นไปได้และสร้าง HTML mockups ก่อนวางแผน, **Workstreams** สำหรับการทำงานแบบ parallel milestone, **Security hardening** ที่รวม path traversal prevention, prompt injection detection และ PreToolUse prompt guard hook, และ **Minimal install mode** ที่ลด token overhead จาก \~12,000 tokens เหลือ \~700 tokens สำหรับ local LLMs หรือ token-metered APIs
### การจัดการ Context และหลักการทำงาน
ระบบจัดเก็บ context ในรูปแบบ flat-file ใน directory `.planning/` ซึ่งประกอบด้วยไฟล์หลายประเภทที่มีบทบาทเฉพาะ เช่น `STATE.md` สำหรับ cross-session memory, `SUMMARY.md` สำหรับบันทึกสิ่งที่เกิดขึ้น, `threads/` สำหรับ persistent context threads ข้าม session และ `seeds/` สำหรับ forward-looking ideas ที่จะถูก surface ในเวลาที่เหมาะสม การออกแบบนี้ทำให้ Claude มี context ที่ถูกต้องสมบูรณ์ในแต่ละ subagent call โดยไม่ต้องพึ่งพา session memory ของ LLM
**Model Profiles** ช่วยให้ควบคุมการใช้ model ได้ตาม trade-off ระหว่างคุณภาพและต้นทุน โดย profile `quality` ใช้ Claude Opus สำหรับ planning และ execution, profile `balanced` (default) ใช้ Opus สำหรับ planning และ Sonnet สำหรับ execution และ verification, ส่วน profile `budget` ใช้ Sonnet และ Haiku ตามลำดับ
### การติดตั้ง
การติดตั้งทำได้ผ่านคำสั่งเดียว:
`npx get-shit-done-cc@latest`
ระบบรองรับการติดตั้งแบบ interactive หรือ non-interactive โดยสามารถระบุ runtime และ location ผ่าน flags เช่น `--claude --global` หรือ `--cursor --local` รองรับทั้ง global installation (ใช้ได้ทุก project) และ local installation (เฉพาะ project ปัจจุบัน) ทำงานได้บน Mac, Windows และ Linux
สำหรับการติดตั้งจาก source ต้องรัน `npm run build:hooks` ก่อนเพื่อ compile hook sources ลงใน `hooks/dist/` สำหรับ Docker หรือ containerized environments แนะนำให้กำหนด environment variable `CLAUDE_CONFIG_DIR` เพื่อหลีกเลี่ยงปัญหา tilde path expansion
### บริบทใน Ecosystem ที่เกี่ยวข้อง
GSD วางตัวอยู่ในกลุ่ม **AI coding workflow frameworks** ที่เติบโตอย่างรวดเร็วในปี 2025 โดยตอบสนองต่อข้อจำกัดพื้นฐานของ LLM-based coding tools ที่ประสิทธิภาพเสื่อมลงตามการสะสม context จุดแตกต่างจากคู่แข่งอย่าง BMAD และ Speckit คือ GSD ลดความซับซ้อนในระดับ workflow ในขณะที่ซ่อนความซับซ้อนทางเทคนิคไว้ภายในระบบ
ด้าน runtime support โปรเจกต์รองรับ AI coding environments อย่างกว้างขวาง ได้แก่ Claude Code, OpenCode, Gemini CLI, Kilo, Codex, GitHub Copilot, Cursor, Windsurf, Antigravity, Augment, Trae, Qwen Code, Cline และ CodeBuddy ซึ่งแสดงให้เห็นว่า GSD ไม่ได้ผูกติดกับ vendor ใดเป็นพิเศษ แม้จะถูกออกแบบโดยคำนึงถึง Claude เป็นหลัก
ที่น่าสังเกตคือ README กล่าวถึงการกลับมาของผู้ใช้หลัง "Anthropic Terms of Service changes" ซึ่งบ่งชี้ว่าโปรเจกต์เคยผ่านช่วงที่มีความขัดแย้งกับนโยบายการใช้งาน และมีการปรับตัวเพื่อให้สอดคล้องกับข้อกำหนดที่เปลี่ยนแปลงไป ปัจจุบัน GSD ได้รับความไว้วางใจจาก engineers ใน Amazon, Google, Shopify และ Webflow ตามที่ระบุใน README และมีชุมชนผู้ใช้ที่ active บน Discord
