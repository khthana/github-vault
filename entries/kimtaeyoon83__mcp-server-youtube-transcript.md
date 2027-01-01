---
url: "https://github.com/kimtaeyoon83/mcp-server-youtube-transcript"
displayName: "YouTube Transcript Server"
category: "AI-Agent :: MCP & Tools"
tags:
  - "mcp-servers"
  - "youtube"
  - "transcription"
summary: "This is an MCP server that allows you to directly download transcripts of YouTube videos."
addedDate: "2026-04-19"
---

## MCP Server YouTube Transcript คืออะไร
MCP Server YouTube Transcript เป็น MCP server สำหรับดึง transcript (คำบรรยาย/ซับไทเทิล) จากวิดีโอ YouTube โดยตรง พัฒนาโดย kimtaeyoon83 เผยแพร่ภายใต้ MIT License ตัว repository มี Star ประมาณ 271 และ Fork ประมาณ 46 เผยแพร่บน npm ในชื่อ @kimtaeyoon83/mcp-server-youtube-transcript เวอร์ชันปัจจุบันคือ 0.1.1 มีขนาด package เพียง 10 kB
ก่อนจะอธิบายตัว server ควรเข้าใจว่า MCP (Model Context Protocol) คืออะไร MCP เป็นโปรโตคอลมาตรฐานที่ออกแบบมาเพื่อให้ AI models เช่น Claude สามารถเชื่อมต่อกับ tools และแหล่งข้อมูลภายนอกได้ โดย MCP server แต่ละตัวทำหน้าที่เป็นตัวกลางที่เปิดเผย "เครื่องมือ" เฉพาะทางให้ AI เรียกใช้งานได้ ในกรณีนี้ เครื่องมือที่เปิดเผยคือความสามารถในการดึง transcript จาก YouTube ทำให้ AI สามารถอ่านเนื้อหาของวิดีโอได้โดยไม่ต้องดูวิดีโอจริง
---
## Tool ที่ให้บริการ
MCP server ตัวนี้ให้บริการ tool เพียงตัวเดียวคือ get_transcript ซึ่งรับ parameters ดังนี้
**url** (string, จำเป็น) คือ URL ของวิดีโอ YouTube หรือ video ID โดยรองรับรูปแบบ URL หลายแบบ รวมถึง YouTube Shorts
**lang** (string, ไม่บังคับ, ค่าเริ่มต้น "en") คือรหัสภาษาของ transcript ที่ต้องการ เช่น "ko" สำหรับภาษาเกาหลี หรือ "en" สำหรับภาษาอังกฤษ หากภาษาที่ร้องขอไม่มีอยู่ ระบบจะ fallback ไปยังภาษาอื่นที่มีอยู่โดยอัตโนมัติ
**include_timestamps** (boolean, ไม่บังคับ, ค่าเริ่มต้น false) ใช้สำหรับรวม timestamps เข้าไปใน output เช่น "\[0:05\] text" ซึ่งมีประโยชน์เมื่อต้องการอ้างอิงช่วงเวลาเฉพาะในวิดีโอ
**strip_ads** (boolean, ไม่บังคับ, ค่าเริ่มต้น true) ใช้สำหรับกรองเนื้อหาที่เป็น sponsorship, โฆษณา และเนื้อหาส่งเสริมการขายออกจาก transcript โดยอาศัย chapter markers เป็นตัวระบุ ฟีเจอร์นี้เปิดใช้งานเป็นค่าเริ่มต้น
---
## คุณสมบัติทางเทคนิค
จุดเด่นทางเทคนิคของ server ตัวนี้คือการไม่พึ่งพา external dependencies สำหรับการดึง transcript ระบบ fetch transcript ด้วยตัวเอง (zero external dependencies for transcript fetching) ทำให้ package มีขนาดเล็กมาก มี error handling ที่ครอบคลุมสถานการณ์ทั่วไป เช่น วิดีโอไม่มี transcript, URL ไม่ถูกต้อง หรือภาษาที่ร้องขอไม่พร้อมใช้งาน และยังให้ metadata รายละเอียดกลับมาพร้อมกับ response อีกด้วย
สำหรับการ debug ในขั้นตอนพัฒนา เนื่องจาก MCP servers สื่อสารผ่าน stdio ทำให้การ debug ค่อนข้างยาก ผู้พัฒนาจึงแนะนำให้ใช้ MCP Inspector นอกจากนี้ยังมีระบบ evals ที่ใช้ mcp client โหลดไฟล์ index.ts โดยตรง ทำให้ไม่ต้อง rebuild ระหว่างการทดสอบ การรัน evals ทำได้โดยระบุ OPENAI_API_KEY แล้วรัน npx mcp-eval
---
## การติดตั้งและการใช้งาน
มีวิธีติดตั้งหลายช่องทาง ช่องทางแรกคือติดตั้งผ่าน Smithery ซึ่งเป็นเครื่องมือสำหรับติดตั้ง MCP servers ให้ Claude Desktop โดยอัตโนมัติ ช่องทางที่สองคือติดตั้งผ่าน mcp-get ซึ่งเป็น command-line tool สำหรับจัดการ MCP servers ช่องทางที่สามคือตั้งค่าด้วยตัวเองโดยแก้ไข configuration file ของ Claude Desktop เพิ่ม mcpServers entry ที่ระบุ command เป็น npx พร้อม args ชี้ไปที่ package name
เมื่อติดตั้งเสร็จแล้ว AI เช่น Claude จะสามารถเรียก tool get_transcript พร้อมระบุ URL ของวิดีโอ YouTube และภาษาที่ต้องการ ระบบจะส่งกลับ transcript เป็นข้อความเต็ม ทำให้ AI สามารถอ่าน วิเคราะห์ สรุป หรือตอบคำถามเกี่ยวกับเนื้อหาในวิดีโอได้ทันที
---
## ตำแหน่งในระบบนิเวศ MCP
MCP server ตัวนี้ถูกจัดอยู่ในรายการ awesome-mcp-servers ซึ่งเป็น curated list ของ MCP servers ที่มีคุณภาพ จัดอยู่ในหมวด Specialized เนื่องจากทำหน้าที่เฉพาะทางอย่างเดียวคือดึง transcript จาก YouTube ลักษณะการออกแบบแบบนี้สอดคล้องกับปรัชญาของ MCP ที่ต้องการให้แต่ละ server ทำหน้าที่เฉพาะอย่างได้ดี แล้วให้ AI เป็นผู้เลือก orchestrate เครื่องมือเหล่านี้ตามความเหมาะสมของแต่ละงาน
