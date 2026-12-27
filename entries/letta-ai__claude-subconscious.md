---
url: "https://github.com/letta-ai/claude-subconscious"
displayName: "Claude Subconscious"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "plugins"
  - "agent-memory"
  - "letta"
summary: "plugin สำหรับ Claude Code ที่ทำหน้าที่เป็น \"ตัวแทนเบื้องหลัง\" (background agent)"
addedDate: "2026-05-19"
---

**Claude Subconscious** คือ plugin สำหรับ Claude Code ที่ทำหน้าที่เป็น "ตัวแทนเบื้องหลัง" (background agent) ซึ่งทำงานควบคู่กับ session การพัฒนาซอฟต์แวร์ปกติโดยที่ผู้ใช้ไม่ต้องเปลี่ยนวิธีทำงาน แนวคิดหลักของโปรเจกต์นี้คือการแก้ปัญหาพื้นฐานของ Claude Code ที่ว่า **context หายไปทุกครั้งเมื่อปิด session** ทำให้ไม่มีความต่อเนื่องระหว่างวันหรือระหว่างโปรเจกต์ Claude Subconscious จึงทำหน้าที่สังเกต บันทึก และ "กระซิบ" (whisper) ข้อมูลที่เรียนรู้กลับเข้า context ก่อนที่ Claude Code จะประมวลผล prompt แต่ละชุด

---

### ผู้พัฒนาและสถานะโปรเจกต์

โปรเจกต์นี้พัฒนาโดย **Letta AI** บริษัทที่เป็นเจ้าของ framework ชื่อ Letta ซึ่งเชี่ยวชาญด้าน **stateful agent** และ memory-centric AI system โดยเฉพาะ repository นี้มี contributor หลักหลายคน และได้รับความสนใจจาก community อย่างมีนัยสำคัญ (มากกว่า 1,000 stars ภายในระยะเวลาอันสั้น) โดยเผยแพร่ภายใต้ MIT License และมีการออก release อย่างต่อเนื่องถึงเวอร์ชัน 1.5.1 ณ ช่วงต้นปี 2026 โปรเจกต์ถูกจัดประเภทเป็น **experimental** เนื่องจากเป็นการ extend ระบบ Claude Code ซึ่งเป็น closed-source black-box agent

---

### สถาปัตยกรรมและเทคโนโลยีที่ใช้

ภาษาหลักที่ใช้พัฒนาคือ **TypeScript** (85%) ทำงานบน Node.js โดยโปรเจกต์ใช้ **Claude Code Plugin System** ผ่านไฟล์ `Subconscious.af` และโฟลเดอร์ `.claude-plugin` เพื่อลงทะเบียนตัวเองเป็น plugin อย่างเป็นทางการ
หัวใจของสถาปัตยกรรมคือการแยกโปรเซสออกเป็นสองส่วน ได้แก่ **Claude Code** (ตัว agent หลักที่ผู้ใช้คุยด้วย) และ **Letta Agent** (background agent ที่รัน async) โดยทั้งสองฝ่ายสื่อสารผ่าน **Letta Code SDK** ซึ่งเป็น SDK อย่างเป็นทางการของ Letta สำหรับการรันตัวแทนในลักษณะ subordinate หรือ parallel Letta Agent สามารถใช้ tool ได้ 3 ระดับตาม configuration ได้แก่ `read-only` (Read, Grep, Glob, web search), `full` (รวม Bash, Edit, Write, Task), และ `off`
ระบบ memory ของ Letta ใช้แนวคิด **memory blocks** ซึ่งเป็น named memory segment แต่ละก้อนที่ agent สามารถอ่านและเขียนทับได้อย่างอิสระ แทนที่จะใช้ vector store หรือ RAG ทั่วไป memory blocks จึงเปรียบได้กับ working memory ที่มีโครงสร้างชัดเจนและอัปเดตได้แบบ real-time นอกจากนี้ Letta ยังรองรับ **Conversations** ซึ่งเป็นกลไกที่ทำให้ Letta agent หนึ่งตัวสามารถรองรับหลาย session พร้อมกัน (parallel) โดยแชร์ memory เดียวกันทั้งหมด

---

### กลไก Hooks ทั้ง 4 รายการ

plugin ทำงานผ่าน hook system ของ Claude Code ทั้งหมด 4 จุด ได้แก่
**SessionStart** ทำงานเมื่อเริ่ม session ใหม่ โดยสร้างหรือเรียกคืน Letta conversation ที่ตรงกับ session นั้น และแจ้ง Letta agent ให้ทราบถึง project path และ timestamp
**UserPromptSubmit** ทำงานก่อน Claude Code จะประมวลผล prompt ของผู้ใช้ โดย inject ข้อมูลจาก Letta agent เข้า context ผ่าน stdout ซึ่ง Claude Code จะรับเป็น system context โดยอัตโนมัติ ขึ้นอยู่กับ mode ที่ตั้งไว้ว่าจะ inject เฉพาะ message หรือรวม memory blocks ทั้งหมด
**PreToolUse** ทำงานก่อน Claude Code จะเรียกใช้ tool แต่ละครั้ง เพื่อ inject การอัปเดต memory ที่เกิดขึ้นระหว่าง session ผ่าน `additionalContext` หากมีการเปลี่ยนแปลงเกิดขึ้น
**Stop** ทำงานหลัง Claude Code ตอบกลับครบแต่ละรอบ โดยใช้ pattern **async hook** คือ hook หลักทำงานเร็วมาก (parse transcript, เขียนไฟล์ temp, spawn background worker) แล้ว exit ทันที จากนั้น background worker จะทำงานต่อแบบ detached เพื่อส่ง transcript ให้ Letta agent วิเคราะห์และอัปเดต memory โดยไม่ block การทำงานของ Claude Code

---

### Memory Blocks และการเรียนรู้

Letta agent ที่ bundled มาพร้อมโปรเจกต์นี้ (เรียกว่า "Subconscious" agent) มาพร้อม **memory blocks 8 ชุด** ได้แก่ `core_directives` (บทบาทและพฤติกรรม), `guidance` (คำแนะนำสำหรับ session ถัดไป), `user_preferences` (coding style และ tool ที่ผู้ใช้ชอบ), `project_context` (สถาปัตยกรรมและ decision ของโปรเจกต์), `session_patterns` (พฤติกรรมซ้ำและ pattern ที่ตรวจพบ), `pending_items` (งานค้างและ TODO), `self_improvement` (แนวทางในการพัฒนา memory architecture ของตัวเอง), และ `tool_guidelines` (วิธีใช้ tool ต่างๆ) โดย agent ออกแบบมาให้ "สังเกตการณ์" ไม่ใช่ "สั่งการ" สไตล์การสื่อสารถูกกำหนดให้กระชับ ใช้สำนวน "I noticed..." แทน "You should..."

---

### Modes การทำงาน

ระบบรองรับ 3 modes ผ่าน environment variable `LETTA_MODE` ได้แก่ **whisper** (default) ที่ inject เฉพาะ message จาก Subconscious agent เมื่อมีสิ่งที่ต้องบอก, **full** ที่ inject memory blocks ทั้งหมดใน prompt แรกและ diff ใน prompt ถัดๆ ไป, และ **off** ที่ปิดการทำงานทั้งหมดชั่วคราว ที่น่าสนใจคือโปรเจกต์ระบุชัดเจนว่า **ไม่เขียนอะไรลงไฟล์ CLAUDE.md** ทุก content inject ผ่าน stdout เท่านั้น ซึ่งหลีกเลี่ยงการปนเปื้อน source code ของโปรเจกต์

---

### การติดตั้งและ Configuration

การติดตั้งผ่าน plugin marketplace ของ Claude Code ทำได้ด้วยคำสั่ง `/plugin marketplace add letta-ai/claude-subconscious` และ `/plugin install` ส่วนการติดตั้งจาก source ใช้ `git clone` แล้วรัน `npm install` ก่อน enable ผ่านคำสั่ง `/plugin enable` ภายใน Claude Code
สิ่งที่ต้องกำหนดเพียงอย่างเดียวในการเริ่มต้นคือ `LETTA_API_KEY` ที่ได้จาก Letta Cloud โดย plugin จะ auto-import Subconscious agent จากไฟล์ `Subconscious.af` ที่ bundled มา และบันทึก agent ID ไว้ที่ `~/.letta/claude-subconscious/config.json` สำหรับการใช้งานครั้งถัดไปโดยอัตโนมัติ ผู้ใช้ยังสามารถชี้ไปยัง Letta server แบบ self-hosted ได้ผ่าน `LETTA_BASE_URL` และ override model ได้ผ่าน `LETTA_MODEL` ซึ่งรองรับ provider หลายราย เช่น `anthropic/claude-sonnet-4-5`, `openai/gpt-4.1-mini` และ `google_ai/gemini-2.5-flash`
สำหรับ multi-project setup **Letta agent ตัวเดียวใช้ได้กับทุก project** โดย memory blocks ถูกแชร์ร่วมกัน ส่วนการ map ระหว่าง Claude Code session ID กับ Letta conversation ID จะถูก track แยกกันในแต่ละ project directory ภายใต้ `.letta/claude/`

---

### บริบทใน Ecosystem

Claude Subconscious อยู่ในจุดตัดของสองแนวคิดสำคัญที่กำลังพัฒนาในวงการ AI agent ได้แก่ **stateful long-term memory สำหรับ coding agent** และ **multi-agent orchestration แบบ background/foreground** โปรเจกต์นี้เปรียบได้กับการนำ Letta ซึ่งเป็น framework ที่เชี่ยวชาญด้าน memory management มา bridge กับ Claude Code ซึ่งเชี่ยวชาญด้าน agentic coding แต่ขาด persistent memory
ผู้พัฒนา Letta ยังระบุเองว่า หากต้องการ coding agent ที่ memory-first และ fully open-source ควรใช้ **Letta Code** แทน โดย Claude Subconscious เหมาะสำหรับผู้ที่ต้องการคง Claude Code เป็น frontend agent แต่อยากเพิ่ม memory และ context-awareness เข้าไปโดยไม่เปลี่ยน workflow ประเด็นทางเทคนิคที่โดดเด่นที่สุดของโปรเจกต์นี้คือการออกแบบ **non-blocking async hook** สำหรับ Stop event ซึ่งเป็นวิธีแก้ปัญหาที่สง่างามในการ integrate background processing เข้ากับระบบ CLI agent ที่ไม่ได้ออกแบบมารองรับ multi-agent นatively