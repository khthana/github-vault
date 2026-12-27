---
url: "https://github.com/icueth/devspace-ide-for-claude-code"
displayName: "DevSpace"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "macos"
  - "desktop-apps"
  - "ide"
summary: "macOS app for Dev Workflow"
addedDate: "2026-05-19"
---

**DevSpace** เป็น native macOS application สำหรับนักพัฒนาซอฟต์แวร์ที่ออกแบบมาเพื่อรวม workflow การเขียนโค้ดประจำวันทั้งหมดไว้ในหน้าต่างเดียว โดยมี **Claude Code CLI** เป็นแกนกลางของระบบ แนวคิดหลักของโปรเจกต์นี้คือการขจัดการสลับหน้าต่างระหว่างเครื่องมือต่าง ๆ ด้วยการนำ file tree, code editor, terminal, git interface และ Claude Code agent ทั้งหมดมาอยู่ภายใต้ single-window environment ที่ครบวงจร
โปรเจกต์นี้พัฒนาโดย **icueth** (บัญชี GitHub `icueth`) เป็น open-source ภายใต้ MIT License ปัจจุบันอยู่ที่เวอร์ชัน 0.3.27 โดยมีการอัปเดตอย่างต่อเนื่อง repository ถูกสร้างขึ้นเมื่อวันที่ 27 เมษายน 2026 และมีการ commit ล่าสุดในวันที่ 4 พฤษภาคม 2026 แสดงให้เห็นว่าเป็นโปรเจกต์ที่ active development อย่างเข้มข้น
### สถาปัตยกรรมและ Technology Stack
DevSpace ถูกสร้างในรูปแบบ **Electron application** ซึ่งหมายความว่าแอปพลิเคชันทำงานบนพื้นฐานของ Chromium engine และ Node.js runtime ภายใต้ shell ของ native macOS app โดยใช้ **electron-vite** เป็น build tool หลักและ **electron-builder** สำหรับการ package และสร้าง installer
ฝั่ง frontend ใช้ **React 19** ร่วมกับ **TypeScript 5.9** และ **TailwindCSS 3** เพื่อ render UI ทั้งหมด ส่วน component library ใช้ **Radix UI** ซึ่งให้ primitive headless components ที่ accessible โดยค่าเริ่มต้น State management ทั้งแอปถูกจัดการผ่าน **zustand** ซึ่งเป็น lightweight state library สำหรับ React
**CodeMirror 6** ทำหน้าที่เป็น code editor engine ภายในแอป รองรับ syntax highlighting สำหรับภาษาโปรแกรมมิ่งหลายสิบภาษา ได้แก่ JavaScript, TypeScript, Python, Go, Rust, SQL, YAML, CSS, HTML และอื่น ๆ นอกจากนี้ยังมี **@codemirror/merge** สำหรับ diff view และ **@codemirror/search** สำหรับ search functionality
ในส่วนของ terminal emulation ใช้ **xterm.js** คู่กับ **node-pty** เพื่อสร้าง Pseudo Terminal (PTY) ที่ทำงานเป็น native process บน macOS โดย xterm.js มี addon หลายตัวที่ bundle มาด้วย ได้แก่ `@xterm/addon-canvas` สำหรับ canvas-based rendering, `@xterm/addon-unicode11` สำหรับรองรับ Unicode 11 character width และ `@xterm/addon-fit` สำหรับปรับ terminal size ให้ fit กับ container
สิ่งที่สำคัญที่สุดในสถาปัตยกรรมของ DevSpace คือการใช้ **tmux** เป็น session layer ด้านล่างของ terminal ทุกอัน ซึ่งทำให้ process ที่รันอยู่ใน terminal รวมถึง Claude Code agent ยังคงทำงานต่อเนื่องแม้ว่า Electron window จะถูกปิดหรือ reload — แนวคิดนี้คล้ายกับ remote server development ที่ใช้ tmux เพื่อ detach session
โครงสร้าง source code แบ่งออกเป็นสามส่วนหลักตาม Electron architecture ได้แก่ `main/` (Electron main process สำหรับ IPC, PTY pool, tmux, services), `preload/` (context bridge ระหว่าง main กับ renderer), และ `renderer/` (React application ทั้งหมด) โดยมี `shared/` สำหรับ types และ IPC channel names ที่ใช้ร่วมกัน
### ฟีเจอร์หลัก
**Claude Code CLI Dock** เป็นหัวใจของแอป แต่ละ project จะมี tmux session ของตัวเองที่ผูกกับ Claude Code process ทำให้ context ของ agent ไม่หายไปเมื่อมีการสลับ project หรือปิดแอป
**Agent Team Mode** เป็นฟีเจอร์ที่โดดเด่นที่สุด — ผู้ใช้สามารถรัน multi-agent crew พร้อมกันภายใน single window โดยแต่ละ agent (lead, developers, reviewer, QA) จะทำงานใน tmux pane แยกกัน มีการ color-code และ status indicator บอกสถานะของแต่ละ agent แนวคิดนี้ขยาย Claude Code จาก single-agent interaction ไปสู่การทำงานแบบ multi-agent orchestration ในลักษณะ agent team ที่มีบทบาทเฉพาะ
**Project-aware Workspace** ทำงานโดยให้ผู้ใช้เลือก parent folder แล้ว DevSpace จะ auto-detect project ทั้งหมดภายในโดยอ่านจาก signals เช่น `.git`, `package.json`, `go.mod` ซึ่งทำให้ระบบทำงานได้กับ polyglot monorepo หรือ workspace ที่มีหลาย project
**Codeflow Tab** (เพิ่มในเวอร์ชัน 0.3.18) เป็นฟีเจอร์ที่สั่งให้ Claude Code อ่านโค้ดทั้ง project แล้วสร้างไฟล์เอกสารสถาปัตยกรรมอัตโนมัติ ได้แก่ `codebase.md` และ `flow-*.md` ภายใน `.claude/codeflow/` โดยระบบยังมี incremental analysis ผ่าน FileWatcher ที่จะเปลี่ยน tab เป็น "Out of date" เมื่อโค้ดมีการเปลี่ยนแปลง
**Integrated Git** รองรับ branch picker, status panel และ staged/unstaged diff โดยใช้ library **simple-git** และ **chokidar** สำหรับ file watching เพื่อ sync state แบบ real-time
**การรองรับภาษาไทยใน Terminal** (เพิ่มในเวอร์ชัน 0.3.17) เป็นฟีเจอร์ที่น่าสนใจ — DevSpace bundle font **JetBrains Mono** และ **Sarabun** มาพร้อมกับ Unicode 11 width tables เพื่อให้ตัวอักษรไทยรวมถึง combining marks และสระนำ (เ ไ ใ แ) แสดงผลได้อย่างถูกต้องใน terminal ซึ่งเป็นปัญหาที่ terminal emulator ทั่วไปมักแสดงผลผิดพลาด
### ข้อกำหนดและการติดตั้ง
DevSpace รองรับเฉพาะ **macOS 12 (Monterey) ขึ้นไป** และ **Apple Silicon (arm64)** เท่านั้น — build สำหรับ Intel Mac ยังไม่มีในเวอร์ชันปัจจุบัน ก่อนใช้งานต้องติดตั้ง dependency หลักสองรายการ ได้แก่ **Claude Code CLI** และ **tmux** โดย tmux เป็นตัวเลือกที่แนะนำอย่างยิ่ง เนื่องจากหากไม่มี tmux session จะไม่ persistent
การติดตั้งทำได้โดยดาวน์โหลดไฟล์ `.dmg` จาก Releases แล้ว drag ไปยัง `/Applications` เนื่องจากแอปยังไม่ผ่านกระบวนการ **notarization** ของ Apple ผู้ใช้จึงต้องเปิด System Settings → Privacy & Security แล้วคลิก "Open Anyway" ในครั้งแรก หรือใช้คำสั่ง `xattr -dr com.apple.quarantine` เพื่อ strip quarantine attribute
สำหรับผู้ที่ต้องการ build จาก source สามารถใช้ **pnpm** ซึ่งเป็น package manager หลักของโปรเจกต์ คำสั่ง `pnpm dev` จะเปิด hot-reload development mode และ `pnpm dist:mac:arm64` จะสร้าง DMG installer
### บริบทใน Ecosystem ที่เกี่ยวข้อง
DevSpace เป็นส่วนหนึ่งของ ecosystem ขนาดใหญ่ที่เติบโตขึ้นรอบ Claude Code ซึ่งปัจจุบันมี community tools มากกว่า 600 รายการ แนวทางของ DevSpace แตกต่างจาก integration แบบอื่นที่ทำงานเป็น extension ของ IDE ที่มีอยู่แล้ว (เช่น VS Code extension หรือ JetBrains plugin) เพราะ DevSpace เลือกสร้าง environment ใหม่ทั้งหมดที่ออกแบบมาเฉพาะสำหรับ Claude Code workflow
จุดที่ DevSpace มีความแตกต่างชัดเจนที่สุดคือ **Agent Team Mode** ซึ่งเป็นการนำ multi-agent orchestration มาสู่ GUI desktop app แทนที่จะให้ผู้ใช้จัดการผ่าน terminal หลาย session ด้วยตัวเอง แนวคิดนี้สอดคล้องกับทิศทางของวงการที่มองว่า agentic development ในอนาคตจะเกี่ยวข้องกับการประสานงานของหลาย agent พร้อมกัน ไม่ใช่แค่ agent เดียว
