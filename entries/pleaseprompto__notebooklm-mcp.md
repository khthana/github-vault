---
url: "https://github.com/PleasePrompto/notebooklm-mcp"
displayName: "notebooklm-mcp"
category: "AI-Agent :: MCP & Tools"
tags:
  - "notebooklm"
  - "mcp-servers"
summary: "open-source project ที่พัฒนาขึ้นเพื่อเชื่อม Google NotebookLM เข้ากับ AI agent"
addedDate: "2026-05-02"
---

### notebooklm-mcp คืออะไร
**notebooklm-mcp** เป็น open-source project ที่พัฒนาขึ้นเพื่อเชื่อม **Google NotebookLM** เข้ากับ AI agent ที่ทำงานผ่าน command-line interface เช่น Claude Code, OpenAI Codex, หรือ Cursor โดยอาศัยมาตรฐาน **Model Context Protocol (MCP)** เป็นชั้นกลางในการสื่อสาร โปรเจกต์นี้ได้รับการพัฒนาโดย **PleasePrompto** ซึ่งเป็น GitHub account ที่เปิดเผยตัวตนในนามปากกา และมีผู้ร่วมพัฒนาอีกหนึ่งคน project นี้เผยแพร่ภายใต้ **MIT License** และได้รับความสนใจอย่างรวดเร็วในชุมชน โดยมีผู้ให้ star มากกว่า 800 รายและ fork กว่า 100 ราย นับตั้งแต่เปิดตัวในปลายปี 2025
---
### ปัญหาที่โปรเจกต์นี้แก้ไข
ปัญหาหลักที่ notebooklm-mcp มุ่งแก้ไขคือ **ปัญหาการ hallucination** ใน workflow ของ AI coding agent เมื่อ agent อย่าง Claude Code ได้รับคำสั่งให้ค้นหาข้อมูลจาก documentation ภายในเครื่อง กระบวนการดังกล่าวจะก่อให้เกิด token consumption ปริมาณมาก เนื่องจาก agent ต้องอ่านไฟล์จำนวนมากซ้ำในแต่ละ query นอกจากนี้การค้นหาผ่าน keyword matching ยังขาดความสามารถในการ synthesize ความสัมพันธ์ระหว่างเอกสาร และเมื่อ agent ไม่พบข้อมูลที่ต้องการก็มีแนวโน้มสูงที่จะสร้าง API specification หรือ function call ที่ไม่มีอยู่จริง ปัญหานี้รุนแรงโดยเฉพาะในกรณีที่ทำงานกับ library ใหม่ หรือ internal API ที่ยังไม่มีอยู่ใน training data ของ model
---
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์นี้เขียนด้วย **TypeScript** ทั้งหมด (94.5% ของ codebase) และได้รับการเผยแพร่เป็น **npm package** ในชื่อ `notebooklm-mcp` สถาปัตยกรรมภายในดำเนินการผ่าน pipeline ดังนี้
ฝั่ง agent (Claude, Codex, Cursor) จะส่ง query มายัง **MCP Server** ที่ทำงานอยู่บนเครื่องผู้ใช้ จากนั้น MCP Server จะควบคุม **Chrome browser** ผ่านกลไก browser automation เพื่อนำ query ไปส่งให้ NotebookLM โดยตรง NotebookLM จะประมวลผลด้วย **Gemini 2.5** ซึ่งทำหน้าที่ synthesize คำตอบจาก knowledge base ที่ผู้ใช้อัปโหลดไว้ล่วงหน้า จากนั้นคำตอบจะถูกส่งกลับมาผ่าน MCP layer คืนให้ agent นำไปใช้ต่อ
กระบวนการ browser automation นี้มีการจำลองพฤติกรรมมนุษย์ เช่น **realistic typing speed**, **natural delay**, และ **mouse movement** เพื่อลดความเสี่ยงในการถูก Google ตรวจจับว่าเป็น bot traffic
---
### Model Context Protocol (MCP) ในบริบทนี้
**MCP** หรือ Model Context Protocol คือมาตรฐาน open protocol ที่ Anthropic เป็นผู้กำหนดขึ้น เพื่อให้ AI model สามารถเชื่อมต่อกับ external tools และ data source ผ่าน interface ที่เป็นมาตรฐานกลาง notebooklm-mcp ทำหน้าที่เป็น MCP Server ซึ่งหมายความว่า AI client ใดก็ตามที่รองรับ MCP สามารถเรียกใช้ความสามารถของ NotebookLM ได้ทันที โดยไม่ต้องเขียน integration code เพิ่มเติมสำหรับแต่ละ platform
---
### ฟีเจอร์หลัก
**Zero Hallucination Guarantee** คือจุดขายสำคัญที่สุดของระบบนี้ NotebookLM ถูกออกแบบมาให้ตอบเฉพาะข้อมูลที่มีอยู่ใน source ที่อัปโหลดเท่านั้น หาก agent ถามเรื่องที่ไม่มีใน knowledge base ระบบจะปฏิเสธการตอบแทนที่จะสร้างข้อมูลขึ้นมาเอง พฤติกรรมนี้แตกต่างจาก LLM ทั่วไปอย่างมีนัยสำคัญ
**Autonomous Multi-turn Research** ทำให้ agent สามารถตั้งคำถามต่อเนื่องหลายรอบกับ NotebookLM ได้โดยอัตโนมัติ โดยคำถามแต่ละข้อจะสร้างขึ้นจากคำตอบก่อนหน้า ทำให้ agent สามารถสร้างความเข้าใจเชิงลึกก่อนที่จะเริ่มเขียน code
**Smart Library Management** ช่วยให้ผู้ใช้สามารถบันทึก NotebookLM link พร้อม tag และ description ลงใน local library ได้ เมื่อ agent ได้รับ task มันจะเลือก notebook ที่เกี่ยวข้องที่สุดโดยอัตโนมัติโดยไม่ต้องให้ผู้ใช้ระบุทุกครั้ง
**Cross-client Sharing** หมายความว่า library ที่ตั้งค่าไว้ครั้งเดียวจะสามารถใช้งานร่วมกันได้ทั้งใน Claude Code, Codex, Cursor หรือ MCP client อื่นๆ โดยไม่ต้องตั้งค่าซ้ำ
**Tool Profiles** เป็นกลไกที่ช่วยควบคุม context token ที่ใช้ไป โดยแบ่งออกเป็น 3 ระดับ ได้แก่ **minimal** (5 tools สำหรับ query-only), **standard** (10 tools รวม library management), และ **full** (16 tools รวมความสามารถด้านการจัดการ session ทั้งหมด) ผู้ใช้สามารถตั้งค่าผ่าน CLI หรือ environment variable ได้
---
### การติดตั้งและการใช้งานเบื้องต้น
การติดตั้งนั้นออกแบบมาให้ใช้งานได้ทันทีโดยไม่ต้องตั้งค่าซับซ้อน สำหรับ Claude Code ใช้คำสั่ง:
`claude mcp add notebooklm npx notebooklm-mcp@latest`
สำหรับ Cursor ให้เพิ่ม configuration ลงในไฟล์ `~/.cursor/mcp.json` และสำหรับ VS Code ก็สามารถเพิ่มผ่าน command line flag ได้เช่นกัน เมื่อติดตั้งแล้ว ขั้นตอนแรกคือการ authenticate โดยผู้ใช้สั่งให้ agent เปิด Chrome เพื่อ login Google Account ระบบจะเก็บ **persistent session** ไว้ ทำให้ไม่ต้อง login ซ้ำในการใช้งานครั้งต่อไป
หลังจาก authenticate แล้ว ผู้ใช้สร้าง notebook ใน NotebookLM เอง อัปโหลด document (รองรับ PDF, Google Docs, Markdown, website, YouTube video) จากนั้น share notebook และนำ link มาให้ agent ซึ่งหลังจากนั้น agent จะสามารถค้นคว้าจาก knowledge base นั้นได้โดยตรง
---
### การเปรียบเทียบกับแนวทางอื่น
เมื่อเปรียบเทียบกับ **Local RAG** ซึ่งต้องลงทุนเวลาหลายชั่วโมงในการตั้งค่า embedding pipeline, vector database, และ chunking strategy notebooklm-mcp ไม่จำเป็นต้องมี infrastructure เหล่านี้เลย เนื่องจาก Google จัดการ preprocessing ทั้งหมดบน cloud ข้อเสียเปรียบหลักคือข้อมูลต้องถูกส่งขึ้น Google server และมีการพึ่งพา third-party service นอกจากนี้ยังมี rate limit ในระดับ free tier ซึ่งต้องบริหารจัดการหากมีการใช้งานหนัก
---
### บริบทในระบบนิเวศ AI Agent
notebooklm-mcp อยู่ในจุดตัดระหว่าง 3 แนวโน้มสำคัญในระบบนิเวศ AI ปัจจุบัน ได้แก่ การแพร่กระจายของ **MCP standard** ในฐานะ protocol กลางสำหรับ tool integration, การเติบโตของ **AI coding agent** ที่ทำงานแบบ agentic loop, และการก้าวขึ้นมาของ **grounded knowledge system** ที่เน้นความน่าเชื่อถือของข้อมูล โปรเจกต์นี้แสดงให้เห็นรูปแบบ **AI-to-AI collaboration** ในทางปฏิบัติ กล่าวคือ AI agent (Claude) ทำหน้าที่เป็น orchestrator ที่สอบถาม AI อีกตัวหนึ่ง (Gemini ใน NotebookLM) เพื่อรับ grounded knowledge ก่อนที่จะดำเนินการต่อ แนวคิดนี้สอดคล้องกับทิศทางที่ชุมชน AI กำลังมุ่งไปสู่ระบบที่ประกอบด้วย specialized agent หลายตัวทำงานร่วมกัน แทนที่จะใช้ monolithic model ตัวเดียวทำทุกอย่าง
