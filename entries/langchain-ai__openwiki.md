---
url: "https://github.com/langchain-ai/openwiki"
displayName: "OpenWiki"
category: "AI-Coding :: Codebase & Context"
tags:
  - "llm-wiki"
  - "coding-agents"
  - "mcp-servers"
  - "cli"
  - "code-documentation"
summary: "CLI ที่ให้ AI agent สร้างและดูแล wiki แบบ Markdown จาก codebase พร้อมผูกข้อเท็จจริงกับหลักฐานใน source code เพื่อให้ coding agent ค้นและอ่านเป็น context ได้ และมีโหมดสำหรับคลังความรู้ส่วนบุคคล"
addedDate: "2026-12-29"
---

**OpenWiki** เป็น CLI สำหรับสร้างและดูแล wiki ของ codebase ในรูปแบบไฟล์ Markdown ที่เชื่อมโยงกัน โดยให้ AI agent สำรวจ repository แล้วเขียนเอกสารขึ้นจาก source code และ test จุดประสงค์หลักคือให้ coding agent ใช้ wiki นี้ทำความเข้าใจ repository ตอบคำถาม และค้นหา context ข้ามโปรเจกต์ที่เกี่ยวข้องกัน ขณะที่คนอ่านเอกสารชุดเดียวกันได้โดยตรงหรือสำรวจเป็น graph แบบ interactive นอกจากเอกสารของ repository แล้ว ยังมีโหมดสำหรับสร้างคลังความรู้ส่วนบุคคลจากแหล่งข้อมูลภายนอก

## ผู้พัฒนา

โปรเจกต์เผยแพร่โดยบัญชี GitHub **langchain-ai** ภายใต้ MIT License

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

OpenWiki ทำงานบน **Node.js** และแยกงานค้นคว้าและเขียนเอกสารออกจากงานควบคุมความสอดคล้องของ wiki การเรียกใช้มีสองแบบ แบบแรกทำงานผ่าน **coding agent** ที่มีอยู่แล้ว โดยใช้ model session ของ agent นั้นและสื่อสารกันผ่าน MCP แบบที่สองทำงานผ่าน **CLI โดยตรง** ซึ่งใช้ documentation agent ที่สร้างด้วย **Deep Agents** และเลือก model provider ได้เอง กลไกสำคัญมีดังนี้

- **Grounded Claims** บันทึกข้อเท็จจริงในแต่ละหน้าพร้อมตำแหน่งและเวอร์ชันของหลักฐานใน source code เมื่อหลักฐานเปลี่ยนหรือหายไป ระบบจะระบุได้ว่าข้อเท็จจริงใดต้องยืนยัน เขียนใหม่ หรือยกเลิก ข้อมูลส่วนนี้เก็บใน `.claims/` ข้างไฟล์ Markdown
- **Page queue** แบ่งการสร้าง wiki เป็นงานรายหน้าและบันทึกความคืบหน้าเมื่อแต่ละหน้าเสร็จสมบูรณ์ งานที่ถูกขัดจังหวะจึงทำต่อจากเดิมได้
- **Open Knowledge Format (OKF)** เป็นรูปแบบของผลลัพธ์ แต่ละหน้ามี YAML front matter ที่ระบุที่มาและสถานะการตรวจสอบ ทำให้นำ wiki ไปใช้กับเครื่องมืออื่นที่รองรับ OKF ได้

## ฟีเจอร์หลัก

**การอัปเดตตามการเปลี่ยนแปลง** การอัปเดตพิจารณาจากการเปลี่ยนแปลงใน repository และหลักฐานของ Claims เดิม หากไม่มีสิ่งใดต้องแก้ไข ระบบจะข้ามการเรียก model และไม่แตะเนื้อหา wiki มีตัวอย่าง CI สำหรับ GitHub Actions, GitLab CI และ Bitbucket Pipelines ที่อัปเดตตามกำหนดเวลาและเปิด pull request เมื่อ wiki เปลี่ยน

**การค้นหาผ่าน MCP** `openwiki_search` คืนผลลัพธ์แบบย่อที่จัดอันดับแล้ว ส่วน `openwiki_read` ดึงเนื้อหาเต็มของหัวข้อที่เลือก เครื่องมือทั้งสองทำงานในเครื่อง อ่านได้อย่างเดียว และไม่เรียก model เพิ่ม

**Workspace** คำสั่ง `openwiki link` จัดกลุ่ม wiki ของหลาย repository ที่ประกอบกันเป็นบริการเดียว เพื่อให้ agent ค้นหาข้ามทั้งกลุ่มได้ โดยแต่ละ repository ยังเก็บ wiki ของตนเอง

**Visualizer** คำสั่ง `openwiki visualize` แสดง wiki เป็น node graph คู่กับหน้าอ่าน Markdown และส่งออกเป็น static site ได้ ทั้งสองแบบต้องเชื่อมต่ออินเทอร์เน็ตเพราะโหลด library จาก CDN

**Diagram** เอกสารแทรก **Mermaid** diagram ที่อ้างอิงจาก source code และตรวจสอบความถูกต้องหลังการทำงานแต่ละครั้ง

**การกำหนดขอบเขต** `INSTRUCTIONS.md` ใช้ระบุขอบเขตและลำดับความสำคัญของเอกสาร ส่วน `.openwikiignore` กัน path ที่ไม่ต้องการให้อ่าน อย่างไรก็ตาม agent ยังอาจอนุมานถึงส่วนที่ถูกกันไว้จากหลักฐานอื่นได้

**Personal mode** รวบรวมความรู้จากแหล่งข้อมูลอย่าง Notion, Gmail, Slack, X, Hacker News, web search, git repository ในเครื่อง และ MCP server อื่น มาเรียบเรียงเป็น wiki ในเครื่อง ส่วน **LangSmith** connector ใช้กับ wiki ของ repository โดยนำ trace มาเสริมให้เอกสารสะท้อนพฤติกรรมขณะ runtime

## การติดตั้งและการใช้งาน

โปรแกรมต้องใช้ Node.js 22.22.0 ขึ้นไป ตัวอย่างต่อไปนี้ติดตั้ง CLI และเชื่อมต่อกับ Claude Code

```bash
npm install -g openwiki
openwiki integrations install claude
```

คำสั่ง `integrations install` รองรับ Codex, OpenCode, Cursor, GitHub Copilot CLI, Kiro, Antigravity และ agent อื่นด้วย ส่วน Pi ติดตั้งด้วย `pi install npm:openwiki` หลังเปิด coding agent ใหม่ จึงสั่งให้ agent สร้าง OpenWiki ของ repository ได้ ผลลัพธ์จะอยู่ใน `openwiki/` เป็นค่าเริ่มต้น การทำงานผ่าน coding agent รองรับเฉพาะ wiki ของ repository ไม่รวม personal mode

การใช้ CLI โดยตรงเริ่มจากการเลือก provider, credential และ model ในครั้งแรก

```bash
openwiki --init
openwiki --update
openwiki personal --init
```

CLI รองรับ provider หลายราย เช่น OpenAI, Anthropic, Gemini, AWS Bedrock และ OpenRouter รวมถึง endpoint ที่เข้ากันได้กับ OpenAI เช่น Ollama และ LM Studio ในการทำงานแบบนี้ `OPENWIKI_PAGE_CONCURRENCY` กำหนดให้เขียนหลายหน้าพร้อมกันได้

ในโหมด repository ระบบจะดูแลส่วนของตนเองใน `AGENTS.md` และใน `CLAUDE.md` หากมีไฟล์นี้อยู่แล้ว เพื่อแนะนำให้ agent ค้น wiki เมื่อมีคำถามเฉพาะเรื่อง โดยไม่แก้ไขเนื้อหาส่วนอื่นของไฟล์

## บริบทในระบบนิเวศ

OpenWiki อยู่ในกลุ่มเครื่องมือที่เตรียม context ของ codebase ให้ coding agent โดยใช้เอกสารที่คนอ่านได้เป็นสื่อกลาง เครื่องมือที่ใกล้เคียงกันมีดังนี้

- [GitNexus](https://github.com/abhigyanpatwari/GitNexus) แปลง source code เป็น knowledge graph ที่ติดตาม call chain และ dependency เพื่อวิเคราะห์ผลกระทบของการแก้ไข ขณะที่ OpenWiki เรียบเรียงความรู้เป็นเอกสาร Markdown
- [SocratiCode](https://github.com/giancarloerra/SocratiCode) เป็น MCP server ที่ทำ index ของ source code สำหรับ hybrid search และ dependency graph ขณะที่ OpenWiki ให้ agent ค้นจาก wiki ที่เขียนไว้แล้ว
- [obsidian-wiki](https://github.com/Ar9av/obsidian-wiki) ให้ agent ดูแล wiki แบบ Markdown เช่นเดียวกัน แต่เน้นความรู้ส่วนบุคคลใน Obsidian vault จึงใกล้เคียงกับ personal mode ของ OpenWiki