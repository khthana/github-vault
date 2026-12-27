---
url: "https://github.com/daxaur/openpaw"
displayName: "OpenPaw"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "personal-assistants"
  - "agent-skills"
  - "smart-home"
summary: "Personal Assistant Wizard ที่ถูกออกแบบมาเพื่อขยายขีดความสามารถของ Claude Code"
addedDate: "2026-05-19"
---

**OpenPaw** คือ **Personal Assistant Wizard** ที่ถูกออกแบบมาเพื่อขยายขีดความสามารถของ **Claude Code** จากเครื่องมือเขียนโค้ดทั่วไปให้กลายเป็น AI personal assistant แบบครบวงจร โดยมีแนวคิดหลักคือการรวม skills ที่ครอบคลุมการใช้งานในชีวิตประจำวัน ได้แก่ การจัดการ email, calendar, smart home, media, และการพัฒนาซอฟต์แวร์ เข้าไว้ในสภาพแวดล้อม Claude Code ด้วยคำสั่งเพียงคำสั่งเดียว
โปรเจกต์นี้เผยแพร่ภายใต้ **MIT License** และ publish ไว้บน npm registry ในชื่อ package `pawmode` ปัจจุบันอยู่ที่ version 1.4.0 ซึ่ง release ในเดือนมีนาคม 2026 repository มีจำนวน 27 stars และ 1 fork ซึ่งบ่งชี้ว่าเป็นโปรเจกต์ที่ยังอยู่ในช่วงเริ่มต้นของการเติบโตภายใน community
### ผู้พัฒนา
ผู้พัฒนาหลักคือ **daxaur** (Dax) นักพัฒนา independent ที่ใช้ GitHub account `@daxaur` สิ่งที่น่าสังเกตคือ list of contributors ในหน้า repository ระบุ `@claude` (หมายถึง Claude Code ของ Anthropic) เป็น contributor ร่วม ซึ่งสะท้อนแนวทาง **vibe coding** หรือการพัฒนาซอฟต์แวร์โดยอาศัย AI เป็น co-author หลัก แนวทางนี้ยังสะท้อนอยู่ใน topic tag ของ repository ที่มีคำว่า `vibecoding` ระบุไว้อย่างชัดเจน
### สถาปัตยกรรมและเทคโนโลยี
โปรเจกต์พัฒนาด้วย **TypeScript** 100% โดยใช้ **tsdown** เป็น build tool สำหรับ bundling และ **Biome** เป็น linter/formatter แทนที่ ESLint และ Prettier แบบดั้งเดิม โครงสร้าง directory หลักประกอบด้วย `src/` สำหรับ source code หลัก, `skills/` สำหรับ skill definitions แต่ละตัว, และ `docs/` สำหรับเอกสารประกอบ
สถาปัตยกรรมของ OpenPaw ทำงานบนหลักการ **zero-daemon, zero-cloud** กล่าวคือ CLI tool นี้ทำหน้าที่ **setup wizard** ที่รันครั้งเดียวแล้วเขียน configuration ลงในระบบ ไม่มี background process ทำงานอยู่ตลอดเวลา ทุกอย่างประมวลผลผ่าน Claude Code subscription ที่ผู้ใช้มีอยู่แล้ว กลไกสำคัญที่ทำให้ Claude รับรู้ identity และ skills ที่ติดตั้งไว้คือการเขียนข้อมูลลงใน **`~/.claude/CLAUDE.md`** ซึ่งเป็น global memory file ของ Claude Code ที่ถูกโหลดทุกครั้งที่เปิด session
สำหรับ **Telegram Bridge** ซึ่งเป็น feature สำคัญ โปรเจกต์ใช้ Telegram Bot API เพื่อเชื่อมต่อ mobile interface เข้ากับ Claude Code session ทำให้ผู้ใช้สั่งงาน assistant จากสมาร์ทโฟนได้โดยตรง ส่วน **Task Dashboard** เป็น local kanban board ที่ serve ผ่าน local HTTP server รองรับ 3 themes ได้แก่ Paw, Midnight, และ Neon
### ระบบ Skills
OpenPaw จัดการ skill ทั้งหมด **38 skills** ใน **8 หมวดหมู่** แต่ละ skill เป็นหน่วยอิสระที่กำหนดด้วย `SKILL.md` พร้อม YAML frontmatter และ tool definition ใน `src/catalog/index.ts` ในขณะที่ส่วนใหญ่พึ่งพา **CLI tools ภายนอก** เพื่อทำงานจริง ซึ่ง wizard จะติดตั้งผ่าน Homebrew, npm, หรือ pip อัตโนมัติ ตัวอย่างเช่น skill `c-music` ใช้ `spogo` สำหรับควบคุม Spotify, `c-lights` ใช้ `openhue-cli` สำหรับ Philips Hue, `c-browser` ใช้ Playwright สำหรับ headless browsing, และ `c-files` ใช้ `rclone` สำหรับ cloud storage ที่รองรับกว่า 70 providers
หมวดหมู่ skills ครอบคลุม **Productivity** (Apple Notes, Obsidian, Notion, Todoist), **Communication** (Gmail/IMAP, Google Calendar, iMessage, WhatsApp, Slack, Telegram), **Media** (Spotify, YouTube via yt-dlp, video editing ด้วย Remotion, screen capture, TTS), **Smart Home** (Philips Hue, Sonos, Bluetooth), **Browser & Automation** (Playwright, cron jobs, scheduled tasks), **System & Files** (macOS system control ด้วย m-cli, cloud sync ด้วย rclone, password manager ด้วย 1Password/Bitwarden), **Research & Utilities** (weather, URL/PDF summarization, package tracking), และ **Developer** (GitHub CLI, Linear, Jira)
### ฟีเจอร์หลัก
**Identity System** คือ feature ที่กำหนด persona ให้กับ Claude Code โดยผู้ใช้สามารถตั้งชื่อ กำหนด personality และ tone ของ assistant ผ่านคำสั่ง `openpaw soul` ซึ่ง wizard จะเขียนข้อมูลนี้ลง `CLAUDE.md` ทำให้ identity คงอยู่ข้ามทุก session
**Smart Scheduling** มีกลไก cost control ที่กำหนด **per-run cost cap** และ **daily cost cap** ซึ่งเป็น safety mechanism สำคัญสำหรับ autonomous task execution โดยรูปแบบการใช้งานคือ `openpaw schedule add "weekdays 8am" --run "check email"` ซึ่ง OpenPaw จะแปลงเป็น cron job หรือ launchctl service บน macOS โดยอัตโนมัติ
**Preset System** ช่วยให้ผู้ใช้ไม่ต้องเลือก skill ทีละตัว โดย preset ที่มีให้ ได้แก่ Everything (ทั้ง 38 skills), Essentials, Productivity, Developer, Creative, และ Smart Home โดย preset สามารถรันแบบ non-interactive ผ่าน flag `--yes` ซึ่งเหมาะสำหรับ automated setup หรือ scripting environment
### การติดตั้งและการใช้งาน
การเริ่มต้นใช้งานที่ง่ายที่สุดคือรันผ่าน `npx` โดยไม่จำเป็นต้องติดตั้ง package ล่วงหน้า
`npx pawmode`
Wizard จะ walk through การเลือก skills, interface (terminal, Telegram, หรือทั้งคู่), การตั้งค่า dashboard, และการ authenticate กับ services ต่างๆ สำหรับผู้ที่ต้องการ non-interactive mode:
`npx pawmode --preset essentials<br>npx pawmode --preset developer --yes`
ข้อกำหนดพื้นฐานคือต้องมี **Node.js** (version ตาม package metadata), **Claude Code** ที่ติดตั้งและ authenticate แล้ว, และ **Homebrew** บน macOS สำหรับการติดตั้ง CLI dependencies โดยอัตโนมัติ
### บริบทใน Ecosystem
OpenPaw อยู่ใน ecosystem ของ **Claude Code extension tools** ซึ่งเป็นกลุ่มโปรเจกต์ที่ขยายขีดความสามารถของ Claude Code ออกไปจาก coding use case พื้นฐาน โครงสร้างของ skill ใน OpenPaw มีลักษณะคล้ายกับ concept ของ MCP (Model Context Protocol) ตรงที่แต่ละ skill มี definition ของตัวเองและ plug เข้ากับ core runtime แต่ OpenPaw เลือกใช้ **CLI-based approach** แทนที่ MCP server protocol เพื่อลดความซับซ้อนในการ setup
ความแตกต่างสำคัญจาก personal assistant solutions อื่นๆ เช่น Home Assistant หรือ n8n คือ OpenPaw ไม่มี server infrastructure เป็นของตัวเอง แต่ใช้ Claude Code เป็น **inference layer** และ CLI tools ที่มีอยู่แล้วเป็น **execution layer** ซึ่งหมายความว่าผู้ใช้ต้องมี Claude Code subscription อยู่ก่อน และ OpenPaw เป็นเพียง configuration layer ที่ห่อหุ้มการตั้งค่าที่ซับซ้อนให้ทำได้ในคำสั่งเดียว
โปรเจกต์นี้ target ผู้ใช้ macOS โดยเฉพาะ เนื่องจาก skills จำนวนมากพึ่งพา Homebrew, Apple ecosystem (Notes, Reminders, Contacts, iMessage), และ launchctl ของ macOS ซึ่งจำกัด portability ไปยัง Linux หรือ Windows ได้อย่างมีนัยสำคัญ
