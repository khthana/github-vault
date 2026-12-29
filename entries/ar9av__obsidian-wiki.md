---
url: "https://github.com/Ar9av/obsidian-wiki"
displayName: "obsidian-wiki"
category: "Knowledge & Memory"
tags:
  - "llm-wiki"
  - "obsidian"
  - "agent-skills"
  - "agent-memory"
  - "knowledge-graphs"
  - "mcp-servers"
summary: "framework แบบ skill-based ที่ให้ AI agent สร้างและดูแล wiki ความรู้ส่วนบุคคลเป็นไฟล์ Markdown ใน Obsidian vault พร้อมใช้เป็น memory ข้าม session ของ agent"
addedDate: "2026-12-29"
---

**obsidian-wiki** เป็น framework สำหรับให้ AI agent สร้างและดูแลคลังความรู้ส่วนบุคคลในรูปแบบ wiki บน Obsidian vault และใช้คลังเดียวกันนั้นเป็น memory ของ agent ข้าม session โปรเจกต์แก้ปัญหาที่ความรู้จากการทำงานกับ agent กระจัดกระจายอยู่ใน chat log และค้นกลับมาใช้ได้ยาก โดยนำแนวคิด **LLM Wiki** ของ Andrej Karpathy มาใช้ คือให้ LLM เรียบเรียงความรู้ครั้งเดียวเป็นไฟล์ Markdown ที่เชื่อมโยงกันและปรับปรุงให้ทันสมัยอยู่เสมอ แทนการถามคำถามเดิมซ้ำหรือรัน RAG ใหม่ทุกครั้ง

## ผู้พัฒนา

โปรเจกต์เผยแพร่โดยบัญชี GitHub **Ar9av** ภายใต้ MIT License และเปิดรับ contribution ทั้ง skill ใหม่และคำแปล README โดยผู้พัฒนาระบุว่าโปรเจกต์ยังอยู่ในระยะเริ่มต้น

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

แกนหลักของโปรเจกต์คือชุด **skill** ซึ่งเป็นไฟล์ Markdown ที่ agent อ่านและปฏิบัติตามโดยตรง จึงไม่ต้องมี runtime หรือ API key เพิ่มเติม ไดเรกทอรี `skills/` ชุดเดียวถูก symlink ไปยัง agent แต่ละตัว รองรับ Claude Code, Cursor, Codex, Windsurf, Gemini CLI และ agent อื่นอีกหลายตัว ส่วน **Python CLI** เป็นองค์ประกอบเสริม

ความรู้ทั้งหมดเก็บเป็น Markdown ธรรมดาในโฟลเดอร์ของผู้ใช้ โดยไม่ใช้ embedding model หรือ vector store กลไกสำคัญมีดังนี้

- **Manifest** บันทึกแหล่งข้อมูลที่นำเข้าแล้ว ทำให้การ ingest ครั้งถัดไปประมวลผลเฉพาะส่วนที่เปลี่ยนแปลง
- **การระบุที่มาของข้อความ** แยกข้อมูลที่สกัดจากแหล่ง (`extracted`) ออกจากข้อมูลที่อนุมาน (`^[inferred]`) และข้อมูลที่กำกวม (`^[ambiguous]`)
- **การอ่านแบบลำดับชั้น** อ่านชื่อ, tag และ summary ก่อนเนื้อหาเต็ม เพื่อควบคุมต้นทุนของการ query เมื่อ vault ใหญ่ขึ้น
- **Writer กลาง** ใช้ lock และการเขียนแบบ atomic กับไฟล์ส่วนกลาง เช่น `index.md`, `log.md` และ `hot.md` เพื่อไม่ให้ agent ที่ทำงานขนานกันเขียนทับกัน

## ฟีเจอร์หลัก

**การนำเข้าความรู้** รองรับเอกสาร, PDF, chat export, บันทึกการประชุม, ภาพหน้าจอ และ URL ผ่าน `/wiki-ingest` ส่วน `/wiki-update` สรุปความรู้จาก repository ที่กำลังทำงานอยู่ `/wiki-capture` บันทึกบทสนทนาปัจจุบัน และ `/wiki-history-ingest` ดึงความรู้จากประวัติ session ของ agent ความรู้ใหม่จะถูกรวมเข้ากับหน้าที่มีอยู่ และข้อมูลที่ขัดแย้งกันจะถูกระบุไว้

**การสืบค้น** `/wiki-query` ตอบคำถามพร้อมอ้างอิงด้วย `[[wikilink]]` ส่วน `/wiki-narrate` และ `/wiki-digest` สร้างบทสรุปตามหัวข้อและตามช่วงเวลา นอกจากนี้ CLI ยังค้นหา session เก่าจากคำอธิบายได้

**การดูแลคุณภาพ** `/wiki-lint` ตรวจลิงก์เสีย หน้าที่ไม่มีการเชื่อมโยง และข้อมูลที่ขัดแย้งกัน `/wiki-dedup` รวมหน้าที่ซ้ำซ้อน และ `/cross-linker` เชื่อมหน้าใหม่เข้ากับ graph

**Memory ข้าม session** session hook ใส่โปรไฟล์เจ้าของ vault งานที่ค้างอยู่ และการเปลี่ยนแปลงล่าสุดเข้าไปใน context เมื่อเริ่ม session และเสนอให้บันทึกความรู้ที่นำกลับมาใช้ได้เมื่อจบ session

**Web viewer** ใช้งาน vault ผ่าน browser ในเครื่องได้โดยไม่ต้องเปิด Obsidian มีส่วนถามตอบ, Inbox, การสั่งงาน skill และการวิเคราะห์ link graph ส่วนถามตอบทำงานผ่าน Claude Code หรือ Anthropic API key โดยส่งเนื้อหาส่วนที่เกี่ยวข้องไปยัง model ที่เลือก และเปิด web search ไว้เป็นค่าเริ่มต้นซึ่งปิดได้

**การเชื่อมต่อและส่งออก** agent อื่นเข้าถึง vault ได้ผ่าน **MCP** ทั้งแบบ stdio และ HTTP และโปรแกรม Python เรียกใช้ผ่าน class `Memory` ได้ ส่วน graph ส่งออกเป็น JSON, GraphML, Neo4j Cypher, Postgres SQL หรือ HTML แบบ interactive

## การติดตั้งและการใช้งาน

การติดตั้งผ่าน `pip` ใช้คำสั่งต่อไปนี้ โดยใช้ `uv tool install` หรือ `pipx install` แทนได้

```bash
pip install obsidian-wiki
obsidian-wiki setup --vault ~/brain
```

จากนั้นเปิดโปรเจกต์ใน agent แล้วสั่งว่า "set up my wiki" คำสั่ง `setup` จะลงทะเบียน session hook และเพิ่มกฎลงใน global instructions ของ agent ในเครื่อง เช่น `~/.claude/CLAUDE.md` ซึ่งข้ามได้ด้วย `--no-hooks` และ `--no-rules`

สำหรับ Claude Code ติดตั้งเป็น plugin ได้โดยไม่ต้องใช้ Python แต่จะได้เฉพาะ skill ไม่รวม session hook และ CLI ส่วน web viewer ต้องติดตั้งแพ็กเกจเสริม `obsidian-wiki[server]` และใช้ Python 3.10 ขึ้นไป

ผู้พัฒนาระบุขอบเขตไว้ว่าโปรเจกต์ไม่ใช่ระบบ sync หรือ backup ไม่ประมวลผลไฟล์เสียงและวิดีโอ และคุณภาพของแต่ละหน้าขึ้นอยู่กับแหล่งข้อมูลต้นทาง

## บริบทในระบบนิเวศ

obsidian-wiki อยู่ในกลุ่มเครื่องมือที่นำแนวคิด LLM Wiki มาใช้จริง ซึ่งมีทางเลือกที่ใกล้เคียงกันดังนี้

- [Second Brain](https://github.com/NicholasSpisak/second-brain) ใช้ Agent Skills กับ Obsidian และไม่ใช้ vector store เช่นเดียวกัน แต่มีขอบเขตกระชับกว่า โดยแบ่งเป็นสี่ operation คือ onboarding, ingest, query และ lint
- [llmwiki](https://github.com/Pratiyush/llm-wiki) เน้นแปลง session transcript ของ coding agent เป็น static site ที่ค้นหาและ deploy ได้ ขณะที่ obsidian-wiki รับแหล่งข้อมูลหลากหลายกว่าและใช้ vault เป็นศูนย์กลาง
- [obsidian-second-brain](https://github.com/eugeniughelbur/obsidian-second-brain) เป็น skill สำหรับ Claude Code ที่เน้น agent ทำงานตามกำหนดเวลาและการค้นคว้าผ่าน API ภายนอก ขณะที่ obsidian-wiki รองรับ agent หลายตัว