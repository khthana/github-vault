---
url: "https://github.com/ChromeDevTools/chrome-devtools-mcp"
displayName: "Chrome DevTools MCP"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "mcp-servers"
  - "browser-automation"
  - "debugging"
  - "web-performance"
summary: "เป็น MCP server ที่ทำหน้าที่เป็นสะพานเชื่อมระหว่าง AI coding agent กับ Google Chrome browser โดยเปิดให้ agent สามารถควบคุม ตรวจสอบ และวิเคราะห์ browser ได้"
addedDate: "2026-05-22"
---

### Chrome DevTools MCP — ภาพรวมโครงการ
**chrome-devtools-mcp** เป็น MCP server (Model Context Protocol server) ที่ทำหน้าที่เป็นสะพานเชื่อมระหว่าง AI coding agent กับ Google Chrome browser โดยเปิดให้ agent สามารถควบคุม ตรวจสอบ และวิเคราะห์ browser ได้ในระดับที่ใกล้เคียงกับที่นักพัฒนาทำผ่าน Chrome DevTools ด้วยมือ โครงการนี้มี star บน GitHub กว่า 31,600 และ fork มากกว่า 1,900 ซึ่งสะท้อนถึงการยอมรับอย่างกว้างขวางในชุมชนนักพัฒนา
### ผู้พัฒนาและสถานะของโครงการ
โครงการนี้อยู่ภายใต้ organization **ChromeDevTools** บน GitHub ซึ่งเป็น organization ทางการของทีม Chrome DevTools ของ Google หมายความว่าโครงการนี้ไม่ใช่ third-party project แต่เป็นผลงานที่ Google สนับสนุนโดยตรง มี contributor กว่า 69 คน และ release มากกว่า 42 ครั้ง โดย release ล่าสุด (v0.20.3) ออกในเดือนมีนาคม 2026 แสดงว่าโครงการมีการพัฒนาอย่างต่อเนื่อง codebase หลักเขียนด้วย **TypeScript** ในสัดส่วน 95.2% และเผยแพร่ภายใต้สัญญาอนุญาต Apache-2.0
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
แก่นกลางของโครงการคือ **Model Context Protocol (MCP)** ซึ่งเป็น open standard สำหรับเชื่อมต่อ AI model กับเครื่องมือและแหล่งข้อมูลภายนอก server นี้ทำหน้าที่รับ request จาก MCP client (ซึ่งคือ AI coding agent ต่าง ๆ) แล้วแปลงเป็นคำสั่งสำหรับควบคุม Chrome browser ในทางปฏิบัติ
ชั้นการควบคุม browser พึ่งพา **Puppeteer** ซึ่งเป็น Node.js library ที่ใช้ Chrome DevTools Protocol (CDP) เป็นกลไกหลัก Puppeteer ทำให้ agent สามารถสั่ง click, fill form, navigate page และ wait for condition ได้อย่างน่าเชื่อถือ โดยอัตโนมัติ นอกจากนี้ยังผนวก **Lighthouse** เข้ามาเป็น audit engine สำหรับการวิเคราะห์คุณภาพ และเชื่อมต่อกับ **Chrome User Experience Report (CrUX) API** ของ Google เพื่อดึงข้อมูล field performance จากผู้ใช้จริงมาประกอบการวิเคราะห์ด้วย
การสื่อสารระหว่าง server กับ Chrome ทำได้สองรูปแบบ คือ server เปิด Chrome instance ใหม่โดยอัตโนมัติ หรือเชื่อมต่อกับ Chrome ที่รันอยู่แล้วผ่าน **remote debugging port** (CDP over WebSocket) ซึ่งเหมาะสำหรับกรณีที่ต้องการรักษา session state หรือทำงานในสภาพแวดล้อม sandboxed
### ฟีเจอร์หลักและชุด tools
โครงการแบ่ง tools ออกเป็น 6 หมวดหลัก หมวด **Input automation** ประกอบด้วย 9 tools ครอบคลุมการ click, drag, fill form, hover, กด keyboard shortcut และอัปโหลดไฟล์ หมวด **Navigation automation** มี 6 tools สำหรับเปิด ปิด สลับ และ navigate page รวมถึง wait_for ที่รอจนกว่าเงื่อนไขที่กำหนดจะเป็นจริง
หมวด **Performance** นับเป็นจุดเด่นที่แตกต่างจาก browser automation ทั่วไป ประกอบด้วย tools สำหรับบันทึก performance trace, วิเคราะห์ insight จาก trace, และถ่าย memory snapshot ซึ่งช่วยให้ agent สามารถระบุ bottleneck ด้านประสิทธิภาพได้โดยไม่ต้องให้นักพัฒนาเปิด DevTools เอง หมวด **Network** ช่วยในการดึงรายการ network request และรายละเอียดของ request แต่ละรายการ หมวด **Debugging** รวม tools อย่าง evaluate_script (รัน JavaScript ใน page context), list_console_messages (พร้อม source-mapped stack trace), take_screenshot และ lighthouse_audit นอกจากนี้ยังมีหมวด **Emulation** สำหรับจำลองอุปกรณ์และปรับขนาด viewport
สำหรับกรณีการใช้งานพื้นฐาน มี **slim mode** ที่เปิดเผยเพียง 3 tools คือ navigate, evaluate_script และ take_screenshot ซึ่งช่วยลด attack surface และ overhead ลงได้มาก
### การติดตั้งและการกำหนดค่า
การใช้งานเบื้องต้นทำได้โดยเพิ่ม configuration ลงใน MCP client โดยไม่ต้องติดตั้งก่อน เนื่องจากใช้ `npx` ดึง package มาใช้งานทันที โดยกำหนด command เป็น `npx` และ args เป็น `["-y", "chrome-devtools-mcp@latest"]` ข้อกำหนดเบื้องต้นคือ **Node.js** เวอร์ชัน 20.19 ขึ้นไป และ **Google Chrome** เวอร์ชัน stable ปัจจุบัน
โครงการรองรับ MCP client หลากหลาย ได้แก่ Claude Code, VS Code Copilot, Cursor, Gemini CLI, Cline, Windsurf, JetBrains AI Assistant และอื่น ๆ อีกหลายตัว ซึ่งแต่ละ client มีวิธีการ configure ที่ระบุไว้ในเอกสารของโครงการ สำหรับ Claude Code โดยเฉพาะ รองรับการติดตั้งทั้งในฐานะ MCP server ล้วน ๆ และในฐานะ **Plugin** ซึ่งจะนำ Skills มาด้วยเพื่อเพิ่มขีดความสามารถของ agent ในการตีความผลลัพธ์
ตัวเลือกการกำหนดค่าที่สำคัญได้แก่ `--headless` สำหรับรันโดยไม่มี UI, `--isolated` สำหรับใช้ temporary profile ที่ลบทิ้งหลังใช้, `--autoConnect` (ต้องการ Chrome 144+) สำหรับเชื่อมต่อกับ Chrome ที่รันอยู่แล้วโดยอัตโนมัติ และ `--browserUrl` สำหรับระบุ remote debugging endpoint โดยตรง
### บริบทใน Ecosystem
โครงการนี้อยู่ในจุดตัดของกระแสสำคัญสองกระแส คือ **agentic AI development** และ **browser automation** การที่ Google เลือกสร้าง MCP server แทนที่จะเป็น proprietary API สะท้อนถึงทิศทางของอุตสาหกรรมที่มุ่งสู่ interoperability ระหว่าง AI tools เดิมทีนักพัฒนาต้องสลับไปมาระหว่าง coding agent และ browser DevTools เพื่อ debug หรือวิเคราะห์ performance แต่ chrome-devtools-mcp ทำให้ขั้นตอนนี้กลายเป็นส่วนหนึ่งของ agentic loop โดยตรง
ในแง่ความแตกต่างจาก Playwright MCP หรือ Puppeteer MCP ทั่วไป จุดเด่นของโครงการนี้อยู่ที่ **depth ของ DevTools integration** โดยเฉพาะ performance tracing และ Lighthouse audit ซึ่งเป็นความสามารถที่เกินขอบเขตของ browser automation ธรรมดา และเหมาะสำหรับ workflow ที่ต้องการให้ AI agent วนลูปการ code, render, measure และ optimize ได้โดยอัตโนมัติ
