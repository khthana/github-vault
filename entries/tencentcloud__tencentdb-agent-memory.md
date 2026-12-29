---
url: "https://github.com/TencentCloud/TencentDB-Agent-Memory"
displayName: "TencentDB Agent Memory"
category: "Knowledge & Memory"
tags:
  - "agent-memory"
  - "multi-agent"
  - "llm-wiki"
  - "code-intelligence"
  - "hybrid-search"
  - "self-hosted"
summary: "ระบบ memory ระดับทีมสำหรับ AI agent ที่แปลงบทสนทนา เอกสาร และ source code เป็น Chat Memory, Skill, Wiki และ CodeGraph เพื่อให้ agent หลายตัวใช้ร่วมกันข้าม framework พร้อมกำหนดสิทธิ์การเข้าถึง"
addedDate: "2026-12-29"
---

**TencentDB Agent Memory** คือระบบ **memory ระดับทีม** สำหรับ AI agent ที่แปลงบทสนทนา เอกสาร และ source code ให้เป็นสินทรัพย์ความจำซึ่งนำกลับมาใช้ซ้ำได้ แบ่งเป็นสี่ชนิด ได้แก่ Chat Memory, Skill, Wiki และ CodeGraph จุดประสงค์คือลดงานซ้ำที่เกิดจากการอธิบายบริบทเดิมให้ agent ใหม่ทุก session โดยให้ agent หลายตัวและสมาชิกในทีมใช้ความรู้ชุดเดียวกันข้าม framework ได้ ภายใต้การกำหนดสิทธิ์ที่มนุษย์เป็นผู้ควบคุม

## ผู้พัฒนา

โปรเจกต์เผยแพร่ภายใต้บัญชี GitHub **TencentCloud** โดยระบุเจ้าของลิขสิทธิ์เป็น **TencentDB Agent Memory Team** และใช้สัญญาอนุญาต **MIT** นอกจากรุ่นที่ติดตั้งเองแล้ว ยังมีบริการแบบ hosted ในชื่อ Tencent Cloud Agent Memory

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

ชุดติดตั้งหลักประกอบด้วยสาม service คือ `memory-core`, `memory-hub` และ `proxy` โดย agent เชื่อมต่อผ่าน **Proxy** ด้วยการเปลี่ยน base URL และกำหนด User Key ทำให้ client ส่วนใหญ่ไม่ต้องใช้ plugin, hook หรือ MCP server ส่วน **Memory Hub** เป็นแผงควบคุมสำหรับจัดการทีม agent และสินทรัพย์ความจำ

บทสนทนาถูกเก็บเป็นข้อมูลดิบก่อน แล้วกลั่นด้วย pipeline แบบ asynchronous เป็นสี่ระดับ

- **L0 Conversation:** บทสนทนาดิบ ใช้ตรวจสอบถ้อยคำ เวลา และที่มา
- **L1 Atom:** ข้อเท็จจริง ความชอบ ข้อจำกัด และเหตุการณ์ที่สกัดจากบทสนทนา
- **L2 Scenario:** กลุ่มความรู้ที่จัดตามโปรเจกต์หรือสถานการณ์
- **L3 Core / Persona:** ข้อมูลระยะยาวและรูปแบบที่คงที่ของผู้ใช้และทีม

การค้นคืนทำเป็นลำดับชั้นเช่นกัน ในกรณีทั่วไประบบใช้ L2 และ L3 เพื่อให้บริบทเบื้องต้น เมื่อต้องการข้อเท็จจริงเฉพาะจึงค้นลงไปที่ L1 และ L0 ด้วย **BM25** ร่วมกับ **vector retrieval** และ **RRF** ผลลัพธ์ถูกจำกัดด้วยจำนวนรายการ จำนวนอักขระ และเวลา เพื่อไม่ให้ความจำกินพื้นที่ context window มากเกินไป

## ฟีเจอร์หลัก

**Chat Memory** เก็บความชอบ ข้อเท็จจริง การตัดสินใจ และประวัติการโต้ตอบ โดย session binding และสิทธิ์เป็นตัวกำหนดว่า agent เข้าถึงความจำส่วนใดได้

**Skill** สกัดขั้นตอนการทำงานที่ใช้ซ้ำได้จากบทสนทนาและ tool call แต่ละ Skill มีเวอร์ชัน ไฟล์ประกอบ ขอบเขตการเรียกใช้ ขั้นตอน และกฎการตรวจสอบ สามารถแก้ไขและ export จากแผงควบคุมได้

**Wiki** แปลงเอกสารเป็นหน้าที่มีโครงสร้างและ link graph รองรับ Markdown, plain text, HTML, Word, Excel, PowerPoint และ PDF โดยได้แนวคิดจาก LLM Wiki ของ Andrej Karpathy

**CodeGraph** จัดทำ index ของ symbol, ไฟล์, ความสัมพันธ์ของการเรียกใช้ และเส้นทางผลกระทบ ทำให้ agent ตรวจสอบ caller/callee และวิเคราะห์ผลกระทบก่อนแก้ไขโค้ดได้ โมดูลนี้ใช้โค้ดจากโปรเจกต์ CodeGraph ของ colbymchenry

**การควบคุมสิทธิ์** ใช้การผูกสินทรัพย์กับ agent ร่วมกับ **ACL** โดย Chat Memory และ Skill ใหม่เป็นแบบส่วนตัวโดยค่าเริ่มต้น ระดับการมองเห็นมีดังนี้

- `private`: อ่านได้เฉพาะเจ้าของ แม้แต่ผู้ดูแลทีมก็อ่านไม่ได้
- `team`: สมาชิกในทีมอ่านได้ เจ้าของและผู้ดูแลจัดการได้
- `restricted`: กำหนดสิทธิ์ราย User, Role หรือ Agent
- `agent`: มอบให้ agent ที่ระบุภายในทีมเดียวกัน

**Cold start** เปิดให้นำเข้า codebase เอกสาร และ session เดิมจาก client ที่รองรับ เพื่อให้ทีม agent ใหม่เริ่มจากความรู้ที่มีอยู่แล้ว

ด้านผลการทดสอบ ผู้พัฒนารายงานว่าคะแนน **PersonaMem** ซึ่งวัดความเข้าใจข้อมูลผู้ใช้หลังการโต้ตอบต่อเนื่อง เพิ่มจาก 48% เป็น 76% เมื่อเปิดใช้ระบบนี้

## การติดตั้งและการใช้งาน

การติดตั้งแบบรวมเริ่มทั้งสาม service ด้วยสคริปต์เดียว โดยต้องกำหนดค่า LLM สองชุดในไฟล์ `.env` ก่อน คือชุดสำหรับ memory และชุดสำหรับ proxy

```bash
git clone https://github.com/TencentCloud/TencentDB-Agent-Memory.git
cd TencentDB-Agent-Memory/deploy/global-images
cp .env.example .env
$EDITOR .env
./start-all.sh
```

เมื่อเริ่มระบบแล้ว แผงควบคุมเปิดได้ที่ `http://localhost:8125` จากนั้นจึงสร้างทีม นำเข้าสินทรัพย์ และผูกสินทรัพย์กับ agent แต่ละตัว ผู้ใช้รุ่นเก่ามีเครื่องมือสำหรับย้ายข้อมูลมายังรุ่นปัจจุบัน

Wiki และ CodeGraph สร้างแบบ asynchronous จึงต้องรอให้สถานะเป็น `ready` ก่อนใช้งาน การเลือก Skill อัตโนมัติใน Proxy ปิดอยู่โดยค่าเริ่มต้น ส่วน storage backend แบบ MongoDB ยังอยู่ในขั้นทดลอง

## บริบทในระบบนิเวศ

ระบบรองรับ Claude Code, Codex, CodeBuddy, WorkBuddy, DeepSeek Harness, OpenClaw, OpenCode, Pi และ [Hermes Agent](https://github.com/nousresearch/hermes-agent) โดย Hermes Agent เกี่ยวข้องในสองฐานะ คือเป็น agent ที่เชื่อมต่อกับระบบได้ และเป็นที่มาของโค้ดบางส่วนในระบบจัดการ Skill

ในกลุ่มระบบความจำสำหรับ agent [Memoria](https://github.com/matrixorigin/Memoria) เน้นการจัดการความจำแบบ Git ทั้ง snapshot, branch, merge และ rollback และเชื่อมต่อผ่าน MCP ส่วน [Cognee](https://github.com/topoteretes/cognee) เน้นการแปลงข้อมูลเป็น knowledge graph โดยผสาน vector search กับ graph database ขณะที่ TencentDB Agent Memory เน้นการแบ่งปันสินทรัพย์ความจำหลายชนิดภายในทีม และเชื่อมต่อกับ agent ผ่าน Proxy เป็นหลัก