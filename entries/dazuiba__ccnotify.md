---
url: "https://github.com/dazuiba/CCNotify"
displayName: "CCNotify"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "notifications"
  - "hooks"
  - "macos"
summary: "desktop notification"
addedDate: "2026-05-24"
---

**CCNotify** เป็น utility tool ขนาดเบาที่พัฒนาขึ้นเพื่อเสริมการทำงานร่วมกับ **Claude Code** โดยมีวัตถุประสงค์หลักคือการส่ง **desktop notification** บน macOS ในจังหวะสำคัญต่าง ๆ ระหว่างที่ Claude Code กำลังประมวลผลงาน ไม่ว่าจะเป็นช่วงที่ Claude รอรับ input จากผู้ใช้ หรือช่วงที่ task เสร็จสมบูรณ์แล้ว ชื่อโปรเจกต์ย่อมาจาก Claude Code Notify ซึ่งสะท้อนบทบาทของมันได้ตรงไปตรงมา
ผู้พัฒนาใช้ GitHub handle ว่า **dazuiba** และเผยแพร่โปรเจกต์นี้ภายใต้ **MIT License** โปรเจกต์เป็น open-source ขนาดเล็กแต่ได้รับความสนใจในระดับหนึ่ง โดยมีผู้ star ราว 161 รายและถูก fork 16 ครั้ง ณ ช่วงเวลาที่เขียนบทความนี้
### บริบทและที่มา
ปัญหาที่ CCNotify แก้ไขนั้นเกิดจากพฤติกรรมการใช้งาน **Claude Code** ในชีวิตจริง เมื่อนักพัฒนาสั่งให้ Claude Code ดำเนินงาน agentic ที่ใช้เวลานาน เช่น การรัน test suite การ refactor codebase หรือการสร้างไฟล์จำนวนมาก ผู้ใช้มักเปลี่ยนไปทำงานอื่นในระหว่างรอ ทำให้พลาดจังหวะที่ Claude หยุดรอรับ input หรือแจ้งว่างานเสร็จแล้ว CCNotify จึงทำหน้าที่เป็น "ตัวเตือน" ที่ดึงความสนใจของผู้ใช้กลับมาในเวลาที่เหมาะสม
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
CCNotify เขียนด้วย **Python** ทั้งหมด (100% ตาม language breakdown บน GitHub) โดยมีไฟล์หลักเพียงไฟล์เดียวคือ `ccnotify.py` ซึ่งสะท้อนปรัชญาของโปรเจกต์ที่มุ่งให้เรียบง่ายและพึ่งพาตัวเองได้สูง
กลไกการส่ง notification บน macOS อาศัย **terminal-notifier** ซึ่งเป็น command-line tool ของ macOS ที่ขึ้นชื่อเรื่องการส่ง native notification ผ่าน Notification Center ได้โดยไม่ต้องพัฒนา native app โดยติดตั้งผ่าน **Homebrew** (`brew install terminal-notifier`)
การผนวกเข้ากับ Claude Code ทำผ่านระบบ **hooks** ของ Claude Code ซึ่งเป็น event-driven mechanism ที่อนุญาตให้ผู้ใช้ลงทะเบียน external command เพื่อให้ Claude Code เรียกใช้งานโดยอัตโนมัติเมื่อ lifecycle event ต่าง ๆ เกิดขึ้น โดย CCNotify ลงทะเบียน hook สำหรับสาม event ได้แก่ **UserPromptSubmit**, **Stop**, และ **Notification**
สำหรับการจัดเก็บข้อมูล CCNotify ใช้ไฟล์ log ที่เก็บไว้ใน `~/.claude/ccnotify/ccnotify.log` และใช้ **SQLite database** (ไฟล์ `ccnotify.db`) สำหรับจัดเก็บ session data ภายใน local machine เท่านั้น ไม่มีการส่งข้อมูลออกไปภายนอก ซึ่งเป็นจุดที่ผู้พัฒนาระบุไว้ชัดเจนเพื่อสร้างความมั่นใจด้าน privacy
### ฟีเจอร์หลัก
ฟีเจอร์ที่โดดเด่นที่สุดของ CCNotify คือ **clickable notification** กล่าวคือเมื่อผู้ใช้คลิกที่ notification ที่ปรากฏบนหน้าจอ ระบบจะ focus กลับไปยัง **VS Code** window ของ project ที่กำลังทำงานอยู่โดยอัตโนมัติ ช่วยลดขั้นตอนการสลับหน้าต่างด้วยตัวเอง
นอกจากนี้ CCNotify ยังแสดง **task duration** ไว้ใน notification ด้วย โดยบันทึก timestamp เมื่อผู้ใช้ submit prompt ครั้งแรก และคำนวณระยะเวลาที่ผ่านไปเมื่อ task เสร็จสิ้น ทำให้ผู้ใช้เห็นภาพรวมของประสิทธิภาพการทำงานของ Claude ในแต่ละงานได้ง่ายขึ้น
### การติดตั้ง
กระบวนการติดตั้งแบ่งเป็นสามขั้นตอนหลัก ขั้นแรกคือการดาวน์โหลดไฟล์ `ccnotify.py` จาก repository แล้ว symlink ไปยัง directory `~/.claude/ccnotify/` และกำหนด permission ด้วย `chmod a+x` ขั้นที่สองคือการติดตั้ง **terminal-notifier** ผ่าน Homebrew และขั้นที่สามคือการเพิ่ม hook configuration ลงใน `~/.claude/settings.json` ซึ่งเป็นไฟล์ configuration กลางของ Claude Code
มีข้อควรระวังสำคัญที่ผู้พัฒนาระบุไว้คือ ตั้งแต่ Claude Code เวอร์ชัน **v1.0.95** (ออกเมื่อปลายเดือนสิงหาคม 2568) เป็นต้นมา ระบบได้เข้มงวดการ validate ค่าใน `settings.json` มากขึ้น หาก configuration ใด ๆ ใน `settings.json` ไม่ถูกต้องตาม schema ที่กำหนด hooks ทั้งหมดจะถูก disable ทันที ทำให้ CCNotify หยุดทำงานโดยไม่มีข้อผิดพลาดที่ชัดเจน ผู้ใช้จำเป็นต้องตรวจสอบด้วยคำสั่ง debug mode ของ Claude Code เพื่อยืนยันว่า hooks ถูกโหลดขึ้นมาอย่างถูกต้อง
### บริบทในระบบนิเวศ Claude Code
CCNotify เป็นตัวอย่างหนึ่งของ **hooks ecosystem** ที่กำลังขยายตัวรอบ Claude Code ซึ่งเป็น command-line tool สำหรับ agentic coding ของ Anthropic ระบบ hooks ของ Claude Code เปิดให้ผู้ใช้และ third-party developer สร้าง integration ที่ตอบสนองต่อ lifecycle event ของการทำงานได้อย่างยืดหยุ่น CCNotify ถือเป็นโปรเจกต์ที่แก้ปัญหาในชีวิตประจำวันของนักพัฒนาที่ใช้ Claude Code แบบ "fire and forget" คือสั่งงานแล้วปล่อยให้ทำงานในเบื้องหลัง ซึ่งเป็น workflow ที่แพร่หลายมากขึ้นเรื่อย ๆ เมื่อความสามารถ agentic ของ LLM พัฒนาไปถึงระดับที่สามารถดำเนินงานต่อเนื่องได้โดยอัตโนมัติเป็นระยะเวลานาน
โปรเจกต์นี้ยังอยู่ในกลุ่มเดียวกับ utility tool อื่น ๆ เช่น claude-code-templates และ system prompt collections ที่มุ่งเพิ่ม productivity ให้กับนักพัฒนาที่ใช้ Claude Code เป็น primary coding assistant ข้อจำกัดหลักในปัจจุบันคือ CCNotify รองรับเฉพาะ **macOS** เท่านั้น เนื่องจากพึ่งพา terminal-notifier ซึ่งเป็น macOS-only tool ทำให้ผู้ใช้บน Linux หรือ Windows ยังไม่สามารถใช้งานได้โดยตรง
