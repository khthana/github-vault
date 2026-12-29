---
url: "https://github.com/collabs-inc/collab-canvas"
displayName: "Collab Canvas"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "codex"
  - "coding-agents"
  - "desktop-apps"
  - "ide"
  - "local-first"
summary: "แอป desktop สำหรับทำงานร่วมกับ AI agent โดยจัดวาง terminal, โน้ต, โค้ด และรูปภาพเป็น tile บน infinite canvas เดียวกัน รองรับ macOS, Windows และ Linux และเก็บข้อมูลไว้ในเครื่อง"
addedDate: "2026-12-29"
---

**Collab Canvas** หรือชื่อที่ใช้ใน README ว่า **Collaborator** เป็นแอปพลิเคชัน desktop สำหรับ **agentic development** ซึ่งรวม terminal, ไฟล์บริบท และโค้ดไว้บน **infinite canvas** ผืนเดียว มีจุดประสงค์เพื่อให้ AI agent ที่กำลังทำงานกับไฟล์ที่เกี่ยวข้องอยู่เคียงข้างกันในหน้าต่างเดียว โดยไม่ต้องสลับบริบทหรือค้นหาแท็บ แอปรองรับ macOS, Windows และ Linux ทำงานกับไฟล์ในเครื่องเป็นหลัก และไม่ต้องมีบัญชีผู้ใช้

## ผู้พัฒนา

โปรเจกต์เผยแพร่ภายใต้บัญชี GitHub **collabs-inc** โดย README ระบุว่าแอปยังอยู่ใน**ระยะเริ่มต้น**และอยู่ระหว่างการพัฒนาอย่างต่อเนื่อง

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

แอปสร้างบน **Electron** ด้วยสถาปัตยกรรมแบบ multi-webview ใช้ **React** เป็น UI framework, **Tailwind CSS** สำหรับการจัดรูปแบบ และ **electron-vite** เป็น build tool ที่รองรับ hot reload องค์ประกอบอื่นแบ่งตามหน้าที่ดังนี้

- **xterm.js** จำลอง terminal โดยมี **node-pty** ทำงานเป็น sidecar แบบ persistent อยู่เบื้องหลัง
- **Monaco Editor** ใช้แก้ไขโค้ดพร้อม syntax highlighting
- **BlockNote / TipTap** ใช้แก้ไข Markdown แบบ rich text
- **D3** ใช้แสดงกราฟแบบ force-directed
- **sharp** ใช้ประมวลผลภาพ และ **KaTeX** ใช้แสดงสูตรคณิตศาสตร์ใน Markdown

สถานะทั้งหมดของแอปเก็บเป็นไฟล์ JSON ใน `~/.collaborator/` โดย `canvas-state.json` เก็บตำแหน่ง ขนาด และลำดับชั้นของ tile รวมถึงมุมมองของ canvas ส่วน `config.json` เก็บรายการ workspace และสถานะของหน้าต่าง การเปลี่ยนแปลงบน canvas จะถูกบันทึกหลังผ่านไป 500 มิลลิวินาที และบันทึกทันทีเมื่อสร้างหรือปิด tile

แม้ข้อมูลจะเก็บไว้ในเครื่อง แอปมีการเก็บ **usage analytics** แบบไม่ระบุตัวตนผ่าน **PostHog**

## ฟีเจอร์หลัก

หน้าต่างของแอปแบ่งเป็นสองส่วน คือ **Navigator** ซึ่งเป็นแถบด้านซ้ายสำหรับ file tree และการสลับ workspace กับพื้นที่หลักซึ่งเป็นที่อยู่ของ canvas และ viewer

**Canvas** เลื่อนได้ไม่จำกัดและซูมได้ในช่วง 33% ถึง 100% โดยตำแหน่งและขนาดของ tile จะยึดตาม grid เสมอ tile มีสี่ประเภท

- **Terminal** เป็น terminal แบบโต้ตอบและเป็นช่องทางหลักในการรัน AI agent สร้างได้โดยดับเบิลคลิกบนพื้นที่ว่าง และเริ่มทำงานใน path ของ workspace ที่เปิดอยู่
- **Note** เป็น editor สำหรับไฟล์ Markdown
- **Code** เป็น editor สำหรับไฟล์ข้อความอื่น พร้อมการตรวจจับภาษา
- **Image** แสดงรูปภาพแบบอ่านอย่างเดียว

tile ของไฟล์เป็น **live view** ที่ผูกกับไฟล์จริงบนดิสก์ เมื่อไฟล์ถูกแก้ไข tile จะโหลดเนื้อหาใหม่ เมื่อเปลี่ยนชื่อไฟล์ tile จะติดตาม path ใหม่ และเมื่อลบไฟล์ tile จะปิดลง ส่วน terminal แต่ละ tile มี **PTY session** ของตนเอง ซึ่งคงอยู่โดยไม่ขึ้นกับ tile บน canvas

**Workspace** มีได้หลายรายการ แต่ละรายการมี file tree แยกจากกัน แต่ใช้ canvas และ viewer ร่วมกัน file tree แสดงได้ทั้งแบบลำดับชั้นและแบบ feed ตามวันที่ รองรับการค้นหา เรียงลำดับ สร้าง เปลี่ยนชื่อ ย้าย และลบไฟล์

**Viewer** แสดงไฟล์ที่เลือกใน Navigator และแก้ไข Markdown กับโค้ดได้โดยตรง สำหรับ Markdown รองรับ frontmatter, ภาพหน้าปก และลิงก์แบบ wiki

## การติดตั้งและการใช้งาน

ตัวติดตั้งสำหรับทั้งสามระบบปฏิบัติการอยู่ในหน้า Releases โดย Windows ใช้ไฟล์ `.exe` ส่วน macOS และ Linux ติดตั้งผ่าน command line ด้วยสคริปต์ `install.sh` ได้ด้วย บน Windows นั้น terminal ใช้ได้ทั้ง **PowerShell** และ distro ใน **WSL2**

การใช้งานเริ่มจากเพิ่มโฟลเดอร์ในเครื่องเป็น workspace ดับเบิลคลิกบน canvas เพื่อสร้าง terminal แล้วเริ่ม agent จากนั้นลากไฟล์จาก Navigator มาวางเป็น tile ข้าง agent ที่กำลังทำงาน

การพัฒนาจาก source ต้องใช้ **Node.js 22** ขึ้นไปและ **Bun** โดยรัน `bun install` ในโฟลเดอร์ `collab-electron` แล้วใช้ `bun run dev` เพื่อเปิดแอปแบบ hot reload, `bun test` เพื่อทดสอบ และ `bun run build` เพื่อ build

## บริบทในระบบนิเวศ

GitHub topics ของโปรเจกต์ระบุทั้ง `claude-code` และ `codex-cli` เครื่องมือที่แก้ปัญหาการสลับหน้าต่างระหว่างทำงานกับ agent เช่นเดียวกัน ได้แก่

- [DevSpace](https://github.com/icueth/devspace-ide-for-claude-code) เป็นแอป Electron ที่รวม file tree, editor และ terminal ไว้ในหน้าต่างเดียวเช่นกัน แต่มี Claude Code CLI เป็นแกนกลาง มี git interface และ Agent Team Mode และรองรับเฉพาะ macOS บน Apple Silicon ขณะที่ Collab Canvas จัดวางงานบน canvas อิสระและรองรับสามระบบปฏิบัติการ
- [Claude Code Board](https://github.com/cablate/Claude-Code-Board) จัดการ Claude Code หลาย session ผ่าน web interface แบบ Kanban และรองรับเฉพาะ Windows ต่างจาก Collab Canvas ซึ่งเป็นแอป desktop ที่รัน agent ผ่าน terminal โดยตรง