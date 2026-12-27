---
url: "https://github.com/NicholasSpisak/second-brain"
displayName: "Second Brain"
category: "Claude :: Knowledge & Memory"
tags:
  - "llm-wiki"
  - "obsidian"
  - "knowledge-management"
  - "agent-skills"
summary: "LLM-Maintained Personal Knowledge Base"
addedDate: "2026-05-19"
---

**Second Brain** เป็น personal knowledge base ที่ได้รับการดูแลและจัดการโดย LLM (Large Language Model) โดยอัตโนมัติ เป้าหมายหลักของโปรเจกต์คือการแปลงวัตถุดิบความรู้ในรูปแบบต่าง ๆ ไม่ว่าจะเป็นบทความ, paper, notes, หรือ transcripts ให้กลายเป็น wiki ที่มีโครงสร้างชัดเจน มีการเชื่อมโยงแนวคิดระหว่างกัน และสามารถสืบค้นได้ผ่าน Obsidian ซึ่งเป็น markdown editor ยอดนิยม แนวคิดเบื้องหลังโปรเจกต์นี้มาจาก **LLM Wiki pattern** ที่ Andrej Karpathy นักวิจัย AI ชื่อดัง (อดีต Director of AI ที่ Tesla และผู้ร่วมก่อตั้ง OpenAI) ได้เผยแพร่ผ่าน Twitter และ GitHub Gist โดยแก่นของแนวคิดคือ ผู้ใช้ไม่จำเป็นต้องจัดระเบียบข้อมูลด้วยตัวเอง แต่มอบหมายบทบาท "บรรณารักษ์" ให้กับ LLM แทน
ผู้พัฒนาโปรเจกต์นี้คือ **Nicholas Spisak** ซึ่งเผยแพร่ในรูปแบบ open source บน GitHub โดยเน้นให้เป็น implementation ที่พร้อมใช้งานจาก blueprint ของ Karpathy และรองรับ AI coding agent หลายตัวในเวลาเดียวกัน

---

### สถาปัตยกรรมและเทคโนโลยีที่ใช้

โปรเจกต์นี้ไม่ได้ใช้ traditional software stack แบบ client-server แต่ออกแบบบน **agent-native architecture** คือทุกอย่างทำงานผ่าน AI coding agent ที่ผู้ใช้มีอยู่แล้ว เช่น Claude Code, OpenAI Codex, Cursor หรือ Gemini CLI ตัว agent ทำหน้าที่อ่านและเขียนไฟล์ markdown โดยตรง โดยไม่มี backend หรือ database แยกต่างหาก
ชั้นเทคโนโลยีหลักประกอบด้วยสามส่วน ส่วนแรกคือ **Obsidian** ซึ่งทำหน้าที่เป็น frontend หรือ knowledge browser — มันอ่าน folder ของไฟล์ `.md` และแสดงผลเป็น wiki พร้อม backlink graph ส่วนที่สองคือ **AI coding agent** ซึ่งทำหน้าที่ประมวลผลและเขียน wiki pages ส่วนที่สามคือ **Agent Config File** ซึ่งเป็นไฟล์ที่บอก LLM ว่าต้องประพฤติตัวอย่างไรในฐานะบรรณารักษ์ โดยชื่อไฟล์จะแตกต่างกันตาม agent ที่ใช้ เช่น `CLAUDE.md` สำหรับ Claude Code, `AGENTS.md` สำหรับ Codex, หรือ `GEMINI.md` สำหรับ Gemini CLI
**Agent Skills** เป็นกลไกหลักที่โปรเจกต์นี้ใช้แจกจ่าย logic โดย skill คือชุด prompt และ workflow ที่ถูก package ไว้ และสามารถติดตั้งเข้าไปใน agent ใด ๆ ที่รองรับมาตรฐาน Agent Skills open standard ได้ทันที การกระจาย skill ทำผ่าน npm โดยใช้คำสั่ง `npx skills add` ซึ่งทำให้ไม่มีโค้ด application ให้ compile หรือ deploy แต่อย่างใด — ทุกอย่างเป็น shell script และ markdown

---

### โครงสร้าง Vault และ Filesystem

Vault ซึ่งก็คือ folder ที่ Obsidian จัดการนั้นมีโครงสร้างที่ LLM จะ generate ให้ในขั้นตอน onboarding โครงสร้างดังกล่าวแบ่งออกเป็นสามโซนหลัก
โซนแรกคือ `raw/` ซึ่งทำหน้าที่เป็น inbox ผู้ใช้ drop ไฟล์ต้นฉบับทุกชนิดลงที่นี่โดยไม่ต้องจัดระเบียบใด ๆ โซนที่สองคือ `wiki/` ซึ่ง LLM เป็นผู้สร้างและดูแลทั้งหมด ภายในแบ่งเป็น subdirectory ย่อย ได้แก่ `sources/` สำหรับ summary ของแต่ละแหล่งข้อมูล, `entities/` สำหรับบุคคล องค์กร หรือผลิตภัณฑ์, `concepts/` สำหรับแนวคิดและ framework ต่าง ๆ, และ `synthesis/` สำหรับการวิเคราะห์เปรียบเทียบ นอกจากนี้ยังมี `wiki/index.md` เป็น master catalog และ `wiki/log.md` เป็น chronological record ของ operation ที่เกิดขึ้นทั้งหมด โซนที่สามคือ `output/` สำหรับ report และผลลัพธ์ที่ LLM สร้างตามคำสั่ง
แต่ละ wiki page ใช้รูปแบบ **YAML frontmatter** ระบุ metadata เช่น tags, sources, created, updated และใช้ **wikilink syntax** (`[[page name]]`) เชื่อมโยงระหว่าง page ซึ่ง Obsidian จะแสดงผลเป็น backlink graph โดยอัตโนมัติ

---

### ฟีเจอร์หลักทั้งสี่ Operation

โปรเจกต์กำหนด operation ไว้สี่ประเภทซึ่งถูก package เป็น skill แต่ละตัว
**`/second-brain`**** (Onboarding)** คือ guided wizard ที่ช่วยผู้ใช้ตั้งค่า vault ใหม่ตั้งแต่เริ่มต้น ครอบคลุมการตั้งชื่อ vault, กำหนด domain ความสนใจ, เลือก tooling ที่จะใช้ และ generate agent config file ที่เหมาะสม
**`/second-brain-ingest`**** (Ingest)** คือ operation หลักสำหรับประมวลผลแหล่งข้อมูลดิบ เมื่อเรียกใช้ LLM จะอ่านไฟล์ใน `raw/`, สร้าง summary ใน `wiki/sources/`, สร้างหรืออัปเดต entity และ concept page, เพิ่ม wikilink ระหว่าง page ที่เกี่ยวข้อง และอัปเดต index กับ log โดยแต่ละแหล่งข้อมูลหนึ่งแหล่งอาจส่งผลต่อ wiki page มากถึง 10–15 หน้า
**`/second-brain-query`**** (Query)** ช่วยให้ผู้ใช้ถามคำถามกับ wiki ที่สะสมไว้ โดย LLM จะอ่าน index ค้นหา page ที่เกี่ยวข้อง และสังเคราะห์คำตอบพร้อม wikilink อ้างอิง นอกจากนี้ยังสามารถบันทึกผลลัพธ์ที่มีคุณค่าเป็น synthesis page ได้ ที่น่าสังเกตคือโปรเจกต์ไม่ใช้ RAG infrastructure แบบดั้งเดิม (ไม่มี vector store, ไม่มี embedding pipeline) แต่อาศัยความสามารถในการอ่านไฟล์และ reasoning ของ LLM โดยตรง
**`/second-brain-lint`**** (Lint)** ทำหน้าที่ตรวจสอบ health ของ wiki โดย scan หา broken wikilink, orphan page ที่ไม่มีไฟล์เชื่อมถึง, ความขัดแย้งของข้อมูล, stale claim, และ missing cross-reference จากนั้น report ตาม severity และเสนอวิธีแก้ไข

---

### การติดตั้งและการเริ่มต้นใช้งาน

ขั้นตอนการติดตั้งเริ่มจากคำสั่งเดียวในระดับ Node.js package:
bash
`npx skills add NicholasSpisak/second-brain`
คำสั่งนี้จะ inject skill ทั้งสี่เข้าไปใน AI agent ที่ผู้ใช้มีอยู่ จากนั้นผู้ใช้เปิด Obsidian และ mount folder ที่ wizard สร้างขึ้น ขั้นตอนถัดไปคือติดตั้ง **Obsidian Web Clipper** ซึ่งเป็น Chrome extension สำหรับ clip บทความเว็บให้เป็น markdown ไปเก็บใน `raw/` folder โดยตรง จากนั้นระบบก็พร้อมรับวัตถุดิบและเริ่มกระบวนการ ingest ได้ทันที
สำหรับ optional tools ที่โปรเจกต์แนะนำเพิ่มเติม ได้แก่ **summarize** สำหรับสรุป link และสื่อต่าง ๆ จาก CLI, **qmd** ซึ่งเป็น local search engine สำหรับ markdown ที่ใช้ hybrid BM25/vector search พร้อม LLM re-ranking บน device และไม่ส่งข้อมูลออกไปภายนอก และ **agent-browser** สำหรับ browser automation เมื่อ agent ต้องการค้นหาข้อมูลเพิ่มเติมจากเว็บ

---

### Multi-Agent Support และความ Agent-Agnostic

จุดเด่นสำคัญของโปรเจกต์นี้คือการออกแบบให้ **agent-agnostic** กล่าวคือ wiki ทั้งหมดเป็นเพียงไฟล์ markdown ที่อยู่ใน folder ธรรมดา ไม่ผูกติดกับ agent ใด agent หนึ่ง ผู้ใช้สามารถ setup vault โดยใช้ Claude Code แล้วสลับไปใช้ Cursor หรือ Gemini CLI ในภายหลังได้โดยไม่ต้อง rebuild vault ใหม่ เพราะทุก agent อ่าน agent config file ตามรูปแบบเดิม นอกจากนี้ยังเปิดความเป็นไปได้ให้ agent หลายตัวทำงานบน vault เดียวกันพร้อมกันได้ เนื่องจากทุกตัวทำงานตาม rule ชุดเดียวกัน

---

### บริบทใน Ecosystem ที่เกี่ยวข้อง

โปรเจกต์นี้อยู่ใน intersection ของสามกระแสหลักในระบบนิเวศ AI ปัจจุบัน กระแสแรกคือ **Personal Knowledge Management (PKM)** ซึ่ง Obsidian เป็นตัวแทนหลัก กระแสที่สองคือ **Agentic AI** ซึ่งหมายถึง LLM ที่สามารถกระทำการโดยอัตโนมัติผ่านการอ่านเขียนไฟล์และ tool use และกระแสที่สามคือ **Agent Skills / Prompt Engineering** ในฐานะ distribution mechanism สำหรับ agentic behavior
เมื่อเปรียบเทียบกับ RAG-based knowledge system แบบดั้งเดิม Second Brain เลือก approach ที่เรียบง่ายและ portable กว่าโดยตัดชั้น vector database และ embedding pipeline ออกไปทั้งหมด ทำให้ผลลัพธ์ทุกอย่างอยู่ในรูปแบบ human-readable และ portable ข้ามเครื่องได้ทันที อย่างไรก็ตาม ข้อจำกัดคือ performance การค้นหาบน wiki ขนาดใหญ่อาจถูก bottleneck โดย context window ของ LLM และ latency ในการอ่านไฟล์ ซึ่ง tool อย่าง qmd ถูกแนะนำมาเพื่อแก้ปัญหาดังกล่าวโดยเฉพาะ