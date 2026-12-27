---
url: "https://github.com/andrepimenta/claude-code-chat"
displayName: "claude-code-chat"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "vscode-extensions"
  - "checkpoints"
summary: "VS Code Extension ที่พัฒนาขึ้นเพื่อทำหน้าที่เป็น graphical chat interface สำหรับ Claude Code"
addedDate: "2026-05-19"
---

**claude-code-chat** คือ VS Code Extension ที่พัฒนาขึ้นเพื่อทำหน้าที่เป็น **graphical chat interface** สำหรับ Claude Code โดยเฉพาะ แทนที่การโต้ตอบผ่าน terminal command-line แบบดั้งเดิม โปรเจกต์นี้สร้างโดย **Andre Pimenta** และเผยแพร่เป็น open source บน GitHub พร้อมกับเปิดให้ดาวน์โหลดผ่าน VS Code Marketplace ในชื่อ `andrepimenta.claude-code-chat` ณ ปัจจุบัน repository มี star สะสมกว่า 1,000 และมี fork มากกว่า 150 ราย สะท้อนถึงการได้รับความสนใจจาก developer community อย่างมีนัยสำคัญ ที่น่าสนใจคือตัว extension นี้ถูกอ้างว่า **พัฒนาขึ้นโดย Claude Code เอง** กล่าวคือ Anthropic's agentic coding tool ถูกนำมาใช้เป็นเครื่องมือหลักในกระบวนการพัฒนา ทำให้โปรเจกต์นี้เป็นตัวอย่าง self-referential ของ AI-assisted development

### ผู้พัฒนาและบริบทการเกิดขึ้น

โปรเจกต์นี้เกิดขึ้นในบริบทของการเติบโตอย่างรวดเร็วของ **Claude Code** ซึ่งเป็น agentic coding CLI ที่ Anthropic เปิดตัวในต้นปี 2025 แม้ Claude Code จะมีความสามารถสูงในการแก้ไขโค้ด จัดการไฟล์ และรันคำสั่ง shell แต่ interface หลักของมันยังคงเป็น terminal ซึ่งสร้างอุปสรรคด้าน usability สำหรับ developer บางกลุ่ม Andre Pimenta จึงพัฒนา extension นี้ขึ้นเพื่อเติมเต็มช่องว่างดังกล่าว โดยนำประสบการณ์การใช้งาน Claude Code มาอยู่ภายใน VS Code environment แบบครบถ้วน release ล่าสุดคือ **version 2.0.6** ออกในเดือนเมษายน 2026 ซึ่งนำเสนอฟีเจอร์ที่เพิ่มขึ้นอย่างมีนัยสำคัญจาก v1.x

### สถาปัตยกรรมและเทคโนโลยีที่ใช้

Extension นี้เขียนด้วย **TypeScript** และ **JavaScript** เป็นหลัก (สัดส่วนประมาณ 36.7% และ 63.1% ตามลำดับ) โดยรันบน VS Code Extension API ซึ่งเป็น standard framework สำหรับการขยายความสามารถของ editor ในด้าน UI นั้นใช้รูปแบบ **WebviewPanel** ของ VS Code ซึ่งช่วยให้ render HTML/CSS/JavaScript ภายในพื้นที่ของ editor ได้ ทำให้สามารถสร้าง chat interface ที่มี visual richness สูงโดยไม่จำกัดอยู่กับ native VS Code component เพียงอย่างเดียว
การสื่อสารกับ **Claude Code CLI** เกิดขึ้นผ่านการ spawn process ภายใน extension โดย extension จะเรียกใช้ `claude` CLI ที่ติดตั้งอยู่บนระบบโดยตรง ส่งผ่าน input และรับ streaming output กลับมาแสดงผลใน Webview แบบ real-time นับว่าโปรเจกต์นี้ทำหน้าที่เป็น **thin UI wrapper** เหนือ Claude Code SDK มากกว่าที่จะเป็น client ที่ติดต่อ Anthropic API โดยตรง
สำหรับ sub-module ชื่อ `claude-code-chat-permissions-mcp` นั้นเป็น **MCP (Model Context Protocol) server** ที่พัฒนาขึ้นเพื่อจัดการระบบ permissions โดยเฉพาะ ทำให้ Claude Code สามารถถามความยินยอมผู้ใช้ผ่าน dialog box แทนที่จะรันคำสั่งอัตโนมัติโดยไม่แจ้งเตือน นี่คือตัวอย่างของการใช้ MCP เพื่อขยาย behavior ของ Claude Code ในระดับ infrastructure

### ฟีเจอร์หลัก

**Chat Interface และ Streaming** เป็นแกนกลางของโปรเจกต์ ผู้ใช้สามารถพิมพ์คำถามหรือคำสั่งใน text box และรับ response ที่แสดงผลแบบ real-time streaming พร้อม markdown rendering, syntax highlighting สำหรับ code block และ auto-resizing input ที่ปรับขนาดตามเนื้อหา
**Checkpoint และ Session Management** ถือเป็นฟีเจอร์ที่โดดเด่นของ extension นี้ ระบบจะสร้าง checkpoint โดยอัตโนมัติก่อนที่ Claude Code จะทำการเปลี่ยนแปลงไฟล์ใดๆ โดยอาศัย **Git-based backup system** เบื้องหลัง ผู้ใช้สามารถกด restore เพื่อย้อนสถานะโปรเจกต์กลับไปยังจุดใดก็ได้ในประวัติการสนทนา ซึ่งช่วยลดความเสี่ยงจาก automated code modification ที่อาจไม่เป็นไปตามความต้องการ
**Inline Diff Viewer** ช่วยให้ผู้ใช้เห็นการเปลี่ยนแปลงของไฟล์แบบ side-by-side ภายใน chat interface โดยตรง และมีปุ่มเปิด VS Code native diff editor ด้วย ฟีเจอร์นี้รองรับ syntax highlighting และ smart truncation สำหรับ diff ขนาดใหญ่
**MCP, Skills และ Plugins Marketplace** เป็นฟีเจอร์ที่เพิ่มเข้ามาใน v2.0 โดย extension มี marketplace ในตัวที่รวบรวม MCP servers มากกว่า 30 รายการ เช่น GitHub, Slack, Stripe และ Notion ผู้ใช้สามารถค้นหาและติดตั้ง MCP server ได้โดยตรงจาก interface โดยระบุ scope เป็น project-level (`.mcp.json`) หรือ global-level (`~/.claude.json`)
**Advanced AI Modes** ประกอบด้วย **Plan First Mode** ซึ่งบังคับให้ Claude วางแผนก่อนลงมือแก้ไขโค้ด และ **Thinking Mode** ที่ปรับระดับความลึกของการคิดได้ตั้งแต่ Think, Think Hard, Think Harder จนถึง **Ultrathink** ซึ่งแต่ละระดับสัมพันธ์กับปริมาณ token ที่ใช้
**Permission System** ทำงานร่วมกับ `claude-code-chat-permissions-mcp` เพื่อแสดง dialog แบบ interactive เมื่อ Claude Code ต้องการ execute คำสั่ง shell หรือจัดการไฟล์ ระบบรองรับ "Always Allow" pattern matching สำหรับคำสั่งทั่วไปอย่าง npm, git หรือ docker รวมทั้ง **YOLO Mode** ที่ข้ามขั้นตอน permission ทั้งหมดสำหรับ power user
**Model Selection** รองรับการเลือก Claude model ได้แก่ Opus และ Sonnet รวมถึงรองรับ OpenCredits models กว่า 150 รายการ และยังมี quick button สำหรับเรียกใช้ model จาก provider อื่นอย่าง GPT, Gemini, DeepSeek และ Kimi ได้โดยตรง
**File Context และ Image Attachment** รองรับการพิมพ์ `@` เพื่อ search และอ้างอิงไฟล์ในโปรเจกต์ รวมถึงการแนบรูปภาพด้วย paste หรือ file picker โดยระบบจะแปลง image path ที่ตรวจพบในข้อความเป็น base64 โดยอัตโนมัติ
**Slash Commands** รองรับคำสั่งมากกว่า 23 รายการของ Claude Code เช่น `/agents`, `/cost`, `/config`, `/memory` และ `/review` โดยเรียกใช้ผ่าน modal ที่เปิดด้วยการพิมพ์ `/` ในช่อง input

### การติดตั้งและข้อกำหนด

ระบบมีข้อกำหนดเบื้องต้น 4 ประการ ได้แก่ **VS Code 1.80 ขึ้นไป** (หรือ Cursor), **Claude Code CLI** ที่ติดตั้งและ authenticate แล้ว, **Claude API key หรือ subscription ระดับ Pro/Max**, และ **Node.js 18 ขึ้นไป** วิธีติดตั้งที่ง่ายที่สุดคือผ่าน VS Code Marketplace ด้วยคำสั่ง `ext install claude-code-chat` หรือดาวน์โหลดไฟล์ `.vsix` จาก GitHub Releases แล้วติดตั้งด้วย `code --install-extension` เมื่อติดตั้งแล้ว เรียกใช้งานได้ด้วย `Ctrl+Shift+C` (หรือ `Cmd+Shift+C` บน macOS)
สำหรับ Windows นั้น extension รองรับ **WSL (Windows Subsystem for Linux)** อย่างสมบูรณ์ โดยมีการตั้งค่าใน `settings.json` สำหรับระบุ distro, node path และ claude path ภายใน WSL environment

### บริบทใน Ecosystem

โปรเจกต์นี้อยู่ในกลุ่ม community tooling ที่เกิดขึ้นรอบ Claude Code ecosystem ซึ่งเติบโตอย่างรวดเร็วในช่วงปี 2025-2026 repository นี้มีความสัมพันธ์โดยตรงกับโปรเจกต์อื่นในระบบนิเวศเดียวกัน เช่น `davila7/claude-code-templates` (สำหรับ system prompt templates) และ `shareAI-lab/learn-claude-code` (สำหรับ educational scaffolding) โดยทั้งหมดต่างมุ่งลด friction ในการเข้าถึง Claude Code สำหรับ developer กลุ่มต่างๆ
จุดเด่นที่แตกต่างจาก extension อื่นในกลุ่มเดียวกันคือการผนวก **MCP marketplace** และ **permission management system** เข้ามาเป็นส่วนหนึ่งของ UI แทนที่จะให้ผู้ใช้จัดการผ่าน config file โดยตรง ทำให้ extension นี้เหมาะกับ developer ที่ต้องการประสบการณ์ที่ใกล้เคียงกับ product สำเร็จรูปมากกว่าการใช้ CLI แบบดิบ ในแง่ของ architectural pattern โปรเจกต์นี้ยังเป็นตัวอย่างที่น่าสนใจของการใช้ **MCP server เป็น middleware** สำหรับ mediate interaction ระหว่าง UI layer กับ AI agent layer ซึ่งสะท้อนทิศทางที่ ecosystem ของ agentic AI กำลังมุ่งไป