---
url: "https://github.com/d-kimuson/claude-code-viewer"
displayName: "Claude Code Viewer"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "session-management"
  - "web-ui"
  - "remote-access"
summary: "web-based client แบบ full-featured สำหรับ Claude Code"
addedDate: "2026-05-19"
---

**Claude Code Viewer** (ชื่อย่อ **CCV**) คือ web-based client แบบ full-featured สำหรับ **Claude Code** ซึ่งเป็น agentic coding tool ของ Anthropic ที่ทำงานผ่าน command-line โดย CCV ทำหน้าที่เป็น graphical front-end ที่ให้ผู้ใช้สามารถจัดการ session ของ Claude Code ได้ทั้งหมดผ่านเว็บเบราว์เซอร์ ตั้งแต่การเริ่มต้น conversation ใหม่ การ resume session ที่มีอยู่ การ monitor งานที่กำลังรันอยู่แบบ real-time ไปจนถึงการเรียกดูประวัติการสนทนาทั้งหมด ปรัชญาหลักของโปรเจกต์นี้สรุปได้เป็นสามแกน คือ **Zero data loss**, **Effective organization** และ **Remote-friendly design** ซึ่งสะท้อนถึงการออกแบบที่มุ่งเน้นไม่ให้สูญเสียข้อมูลการสนทนาแม้แต่รายละเอียดเล็กน้อย และรองรับการใช้งานจากระยะไกลเป็นอันดับแรก
### ผู้พัฒนาและบริบทของโปรเจกต์
โปรเจกต์นี้สร้างและดูแลโดย **d-kimuson** นักพัฒนาชาวญี่ปุ่นที่ใช้ GitHub เป็นแพลตฟอร์มหลัก ณ ปัจจุบันมีผู้ติดตาม (star) จำนวน **947 ราย** และมี fork ถึง **106 ราย** ซึ่งบ่งชี้ถึงการยอมรับในชุมชนในระดับที่น่าสนใจ มี contributor รวม 18 คนรวมถึง bot ของ Claude Code เองที่ปรากฏเป็น contributor โดยตรง ซึ่งสะท้อนว่าตัวโปรเจกต์นี้ถูกพัฒนาบางส่วนด้วย Claude Code นั่นเอง repository ออก release มาแล้ว 46 ครั้ง โดย version ล่าสุดคือ **v0.6.0** เผยแพร่ในเดือนกุมภาพันธ์ 2026 โปรเจกต์เผยแพร่ภายใต้ **MIT License** และจัดจำหน่ายผ่าน npm package ในชื่อ `@kimuson/claude-code-viewer`
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์ใช้ **TypeScript** เป็น primary language ถึง 99.1% ของ codebase ทั้งหมด ซึ่งบ่งบอกถึงความมุ่งมั่นด้าน type safety ตลอดทั้งระบบ เครื่องมือ build หลักคือ **Vite** พร้อมการทดสอบผ่าน **Vitest** และมี **Biome** ทำหน้าที่เป็น linter และ formatter แทนที่ ESLint/Prettier แบบดั้งเดิม package manager ที่เลือกใช้คือ **pnpm** ในรูปแบบ workspace
สถาปัตยกรรมแบ่งออกเป็นฝั่ง client-server อย่างชัดเจน โดย server จะเปิด **REST API** สำหรับการจัดการ project และ session ใช้ **Server-Sent Events (SSE)** สำหรับ real-time streaming ของ log และใช้ **WebSocket** สำหรับ terminal panel ที่ฝังอยู่ภายใน UI ฝั่ง client สร้างด้วย **React** ร่วมกับ component library ที่กำหนดผ่าน `components.json` (ซึ่งบ่งชี้ถึงการใช้ shadcn/ui หรือระบบที่คล้ายกัน)
**แหล่งข้อมูลหลัก** ของระบบคือ JSONL files ที่ Claude Code จัดเก็บไว้ในพาธ `~/.claude/projects/<project>/<session-id>.jsonl` ระบบจะอ่านไฟล์เหล่านี้โดยตรงและทำ schema validation ด้วย **Zod** เพื่อให้แน่ใจว่าโครงสร้างข้อมูลครบถ้วนและถูกต้อง นอกจากนี้ยังรองรับ **Docker** deployment ผ่าน Dockerfile และ `docker-compose.yml` ที่มาพร้อมกับ repository และมี **i18n** ผ่าน Lingui (ดูได้จากไฟล์ `lingui.config.ts`)
### ฟีเจอร์หลัก
ฟีเจอร์ด้านการจัดการ session ประกอบด้วยการเปิดดู chat log แบบ real-time ผ่านเว็บ UI โดยรองรับทั้ง live session และ historical log การค้นหาแบบ full-text search ด้วย **fuzzy matching** และ prefix search ทั้งในระดับ project เดียวและข้ามทุก project โดยเปิดใช้งานด้วย shortcut `⌘K` หรือ `Ctrl+K` และระบบยังมีความสามารถในการเริ่ม session ใหม่ resume session จาก log ที่มีอยู่ และ continue session โดยไม่มีการ reassign session ID
ฟีเจอร์ด้าน **Git integration** ถือเป็นจุดเด่นที่ทำให้ CCV แตกต่างจาก web client อื่น โดยมี built-in **Git Diff Viewer** ที่ให้ review การเปลี่ยนแปลงทั้งหมด พร้อม commit และ push โดยตรงจากหน้าเว็บ รวมถึง **Branch Switcher** สำหรับสลับ branch พร้อม search และ status indicator
ระบบยังมี **Message Scheduler** ที่รองรับ cron expression สำหรับ recurring task และ datetime สำหรับ one-time execution พร้อม concurrency control สำหรับงานที่วนซ้ำ ฟีเจอร์ **File Upload & Preview** รองรับ image (PNG, JPEG, GIF, WebP), PDF และ text file พร้อม preview component แต่ละประเภท และ **Browser Preview** ที่แสดง web application โดยตรงใน UI ผ่าน resizable panel
ส่วน **Terminal Panel** ด้านล่างช่วยให้รัน shell command ได้โดยไม่ต้องออกจาก UI ขณะที่ **MCP Server Viewer** แสดงการตั้งค่า MCP server ที่กำหนดไว้ใน session sidebar **Todo Viewer** ดึงรายการ `TodoWrite` ล่าสุดจาก session มาแสดงในรูปแบบ collapsible checklist และ **Files & Tools Inspector** สรุปไฟล์ที่ถูกแก้ไขและ tool invocation พร้อม filter
### การติดตั้งและใช้งาน
วิธีที่ง่ายที่สุดคือการรันผ่าน npm โดยไม่ต้องติดตั้ง:
bash
`npx @kimuson/claude-code-viewer@latest --port 3400`
หรือติดตั้งแบบ global:
bash
`npm install -g @kimuson/claude-code-viewer<br>claude-code-viewer --port 3400`
สำหรับการ deploy ผ่าน Docker สามารถใช้ `docker compose up --build` ได้ทันที โดยมี environment variable หลักที่ต้องกำหนดคือ `CCV_PASSWORD` สำหรับ authentication, `PORT`, `HOSTNAME`, `CCV_CC_EXECUTABLE_PATH` สำหรับ path ไปยัง Claude Code executable และ `ANTHROPIC_API_KEY` สำหรับ session ที่ต้องการ API key โดยตรง
ข้อกำหนดด้านระบบคือ **Node.js เวอร์ชัน 20.19.0 ขึ้นไป** และรองรับเฉพาะ **macOS และ Linux** เท่านั้น (ไม่รองรับ Windows) สำหรับ Claude Code ต้องใช้ **เวอร์ชัน 1.0.50 ขึ้นไป** และฟีเจอร์ Tool Approval ต้องใช้ **เวอร์ชัน 1.0.82 ขึ้นไป**
### บริบทใน Ecosystem
CCV อยู่ในกลุ่มเดียวกับ community-built web client สำหรับ Claude Code หลายโปรเจกต์ เช่น `claude-code-webui`, `cui` และ `claudecodeui` แต่ตำแหน่งของ CCV แตกต่างอย่างมีนัยสำคัญ กล่าวคือโปรเจกต์อื่นมักมุ่งเน้นการเป็น general-purpose web client ในขณะที่ CCV ออกแบบมาโดยเฉพาะในฐานะ **session log viewer** ที่มีกลไก zero information loss ผ่าน Zod schema validation อย่างเข้มงวด และมี Git workflow แบบครบวงจรที่เหมาะกับ remote development
เมื่อเปรียบเทียบกับ **Claude Code on the Web** ซึ่งเป็นโซลูชันทางการของ Anthropic ที่รัน Claude Code บน cloud VM ของ Anthropic เอง CCV มีข้อได้เปรียบในสถานการณ์ที่ต้องการ local environment ที่มีการตั้งค่าล่วงหน้า (เช่น database, service dependencies ขนาดใหญ่) หรือ monorepo project ที่มีหลาย `CLAUDE.md` ใน directory ต่างๆ ผู้ที่ต้องการ self-hosted infrastructure ที่ควบคุมได้เต็มรูปแบบจะได้ประโยชน์จาก CCV มากกว่า solution แบบ cloud-based ของทางการ โดยเฉพาะอย่างยิ่งในบริบทที่ต้องพัฒนาจากระยะไกลผ่านอุปกรณ์ mobile ซึ่ง CCV มี responsive UI และ notification ผ่านเสียงรองรับไว้แล้ว
