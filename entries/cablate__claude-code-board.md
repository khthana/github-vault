---
url: "https://github.com/cablate/Claude-Code-Board"
displayName: "Claude Code Board"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "session-management"
  - "web-ui"
summary: "web-based management interface ที่พัฒนาขึ้นเพื่อใช้งานร่วมกับ Claude Code CLI"
addedDate: "2026-05-19"
---

**Claude Code Board** คือระบบ web-based management interface ที่พัฒนาขึ้นเพื่อใช้งานร่วมกับ **Claude Code CLI** ซึ่งเป็น command-line tool สำหรับ agentic coding ของ Anthropic แนวคิดหลักของโปรเจกต์นี้คือการแก้ไขข้อจำกัดในการทำงานกับ CLI โดยตรง กล่าวคือเมื่อนักพัฒนาต้องจัดการ session การเขียนโค้ดหลายรายการพร้อมกัน การค้นหา terminal window ที่ถูกต้อง และการสลับ context ระหว่างโปรเจกต์ต่าง ๆ กลายเป็นปัญหาในเชิงประสิทธิภาพ Claude Code Board จึงถูกออกแบบมาเพื่อรองรับการทำงานแบบ **multi-session concurrent** ผ่าน web interface ที่มี visual dashboard ครบครัน
โปรเจกต์นี้พัฒนาโดย **cablate** นักพัฒนาที่มีพื้นหลังจากไต้หวัน (สังเกตได้จากการมี README ภาษาจีนตัวเต็ม) และเผยแพร่ในลิขสิทธิ์ MIT โดยปัจจุบัน repository มียอด star อยู่ที่ 146 และ fork 19 ราย อย่างไรก็ตาม ผู้พัฒนาได้ประกาศอย่างชัดเจนว่า**โปรเจกต์นี้หยุดการพัฒนาแล้ว (archived)** และไม่จะมีการอัปเดต bug fix หรือ feature ใหม่อีกต่อไป แต่เปิดให้ fork และนำไปพัฒนาต่อได้อย่างเสรี
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โครงสร้างของระบบแบ่งออกเป็น **full-stack application** ที่ประกอบด้วยสองส่วนหลักได้แก่ `frontend` และ `backend` ซึ่งทำงานแยกกันบน port ที่แตกต่างกัน
**Frontend** ถูกพัฒนาด้วย **React** และ **TypeScript** โดยใช้ Vite เป็น build tool ทำให้ได้ development experience ที่รวดเร็ว interface ทำงานบน `http://localhost:5173` และสื่อสารกับ backend ผ่านทั้ง REST API และ **WebSocket** เพื่อรองรับการแสดงผล response แบบ real-time
**Backend** ถูกพัฒนาด้วย **Node.js** และ **TypeScript** เช่นกัน ทำหน้าที่เป็น API server ที่รับฟัง request บน `http://localhost:3001` ระบบจัดเก็บข้อมูลผ่าน **SQLite** (ตามที่ระบุใน environment variable ว่า `DATABASE_PATH=./database/claude_code_board.db`) ซึ่งเป็นทางเลือกที่เหมาะสมสำหรับแอปพลิเคชันระดับ local เนื่องจากไม่ต้องการ database server แยกต่างหาก
ภาษาหลักที่ใช้ใน codebase คือ **TypeScript ถึง 94.1%** รองลงมาคือ **Gherkin 3.2%** (สำหรับ BDD testing ผ่าน Cucumber.js), **CSS 1.9%**, JavaScript และ HTML ตามลำดับ การมีไฟล์ `cucumber.js` ในโปรเจกต์บ่งชี้ว่ามีการเขียน **acceptance test** ในรูปแบบ Behavior-Driven Development อยู่ด้วย
การสื่อสารระหว่าง frontend และ backend ที่สำคัญที่สุดคือการใช้ **WebSocket** สำหรับ streaming output จาก Claude Code CLI กลับมาแสดงผลแบบ real-time ซึ่งสอดคล้องกับลักษณะการทำงานของ LLM ที่ generate text ทีละ token
### ฟีเจอร์หลัก
**Multi-Session Management** เป็นแกนกลางของระบบ ผู้ใช้สามารถสร้างและบริหาร Claude Code session ได้หลายรายการพร้อมกัน พร้อม status tracking แบบอัตโนมัติที่ระบุสถานะ idle, processing, completed, และ error รวมถึงความสามารถในการกลับมาต่อ session เดิมโดยที่ context ยังคงอยู่ครบถ้วน
**Agent Integration** เป็นฟีเจอร์ที่มีความลึกทางด้าน workflow โดยระบบจะโหลด **Claude Sub-agents** จาก directory `~/.claude/agents/` ซึ่งแต่ละ agent จะถูกนิยามเป็นไฟล์ Markdown ที่มี instruction เฉพาะ เช่น code-reviewer, debugger, architect, documenter เป็นต้น เมื่อผู้ใช้เลือก agent สำหรับ session ระบบจะ inject instruction ของ agent นั้นเข้าไปใน message แบบ dynamic ซึ่งช่วยลดการสูญเสีย token จากการ include prompt แบบ static ตลอดเวลา
**Workflow Stages** คือการกำหนด pre-configured development phases เช่น Code Review, Bug Fixing, Feature Development, และ Documentation แต่ละ stage สามารถเชื่อมโยงกับ agent เฉพาะ พร้อม custom system prompt และ suggested task templates ซึ่งช่วยให้นักพัฒนาสามารถสลับระหว่าง AI specialization ได้อย่างเป็นระบบ
**Work Items และ Project Organization** ช่วยให้สามารถจัด group session ต่าง ๆ เข้าใต้ project task เดียวกัน มีระบบ tagging และ classification พร้อมการตรวจจับ workspace path อัตโนมัติ
**Real-time Notifications** บน Windows รองรับ **Windows Toast Notifications** เพื่อแจ้งเตือนเมื่อ session เสร็จสิ้น ซึ่งเป็นประโยชน์มากเมื่อรัน task ที่ใช้เวลานานหลายรายการพร้อมกัน
### การติดตั้งและข้อกำหนดของระบบ
โปรเจกต์นี้**รองรับเฉพาะ Windows 10/11 เท่านั้น** (ตามที่ระบุในเอกสาร) และต้องการ **Node.js เวอร์ชัน 18.0.0 ขึ้นไป** รวมถึง **Claude Code CLI** ที่ต้องติดตั้ง globally ก่อนด้วยคำสั่ง `npm install -g @anthropic-ai/claude-code`
ขั้นตอนการติดตั้งเริ่มจากการ clone repository แล้วรัน `npm install` แยกกันใน root directory, `backend/` และ `frontend/` ทั้งสามตำแหน่ง จากนั้นสามารถใช้ไฟล์ `start.bat` เพื่อเปิดทั้ง backend และ frontend พร้อมกันในคลิกเดียว หรือรันแยกด้วย `npm run dev:backend` และ `npm run dev:frontend` ในสอง terminal configuration ผ่านไฟล์ `.env` ซึ่งมี `.env.example` ให้เป็น template
### บริบทใน Ecosystem และข้อจำกัดด้านความปลอดภัย
Claude Code Board อยู่ใน ecosystem ของเครื่องมือ third-party ที่สร้างขึ้นรอบ **Claude Code CLI** ซึ่งเป็นกลุ่ม tools ที่เรียกรวมกันว่า "Claude Code wrappers" หรือ "Claude Code GUI" โดย Claude Code Board เลือกแนวทางแบบ **Kanban-style web board** ต่างจากบางโปรเจกต์ที่เลือกทำเป็น desktop application หรือ VS Code extension
ประเด็นที่สำคัญมากและผู้พัฒนาระบุไว้อย่างชัดเจนคือ **ข้อจำกัดด้านความปลอดภัย** ระบบนี้ออกแบบมาเพื่อใช้งานบนเครื่องส่วนตัวเท่านั้น ไม่มี encryption สำหรับ data transmission, ไม่มีระบบ authentication ที่แข็งแกร่ง, ไม่มี input validation หรือการป้องกัน web vulnerabilities ทั่วไป และ database กับ file system เข้าถึงได้โดยตรง การนำโปรเจกต์นี้ไป deploy บน public server หรือ shared network จึงมีความเสี่ยงด้านความปลอดภัยสูงมาก ผู้ที่ต้องการใช้งานในบริบทนั้นจำเป็นต้องพัฒนา security layer เพิ่มเติมอย่างจริงจังก่อน
สำหรับนักพัฒนาที่สนใจนำไปต่อยอด เนื่องจากโปรเจกต์ถูก archived ภายใต้ MIT License และมีโครงสร้าง codebase ที่เป็น TypeScript ทั้งหมด จึงเป็นฐานที่ดีสำหรับการ fork และพัฒนาต่อ โดยเฉพาะในแง่การเพิ่ม cross-platform support (Linux/macOS), ระบบ authentication, และการรองรับ Claude agent protocol ในเวอร์ชันที่ใหม่กว่า
