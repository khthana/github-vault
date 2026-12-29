---
url: "https://github.com/matrixorigin/Memoria"
displayName: "Memoria"
category: "Knowledge & Memory"
tags:
  - "agent-memory"
  - "mcp-servers"
  - "coding-agents"
  - "hybrid-search"
  - "self-hosted"
  - "version-control"
summary: "ชั้น persistent memory สำหรับ AI agent ที่จัดการความจำแบบ Git ทั้ง snapshot, branch, merge และ rollback ค้นคืนด้วย hybrid search และเชื่อมต่อกับ agent ผ่าน MCP"
addedDate: "2026-12-29"
---

**Memoria** คือชั้น **persistent memory** สำหรับ AI agent ที่นำแนวคิด version control แบบ Git มาใช้กับความจำแทน source code ระบบเก็บข้อเท็จจริง ความชอบของผู้ใช้ และการตัดสินใจไว้ใช้ข้าม session โดยการเปลี่ยนแปลงความจำทุกครั้งติดตาม ตรวจสอบ และย้อนกลับได้ผ่าน snapshot, branch, merge และ rollback จุดประสงค์คือให้ agent มีบริบทระยะยาวที่สอดคล้องกัน และให้การแก้ไขความจำทำได้อย่างปลอดภัย

## ผู้พัฒนา

Memoria พัฒนาโดย **MatrixOrigin** ภายใต้สัญญาอนุญาต **Apache-2.0** และเป็นส่วนประกอบด้านความจำของ **Astra** ซึ่งเป็นระบบสำหรับรัน agent ขององค์กรเดียวกัน แต่ใช้แยกกับ agent อื่นได้ แนวคิด **Git-for-Data** ที่เป็นรากฐานอธิบายไว้ในบทความ "Version Control System for Data with MatrixOne" บน arXiv

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

ข้อมูลและการค้นหาทำงานบน **MatrixOne** ซึ่งเป็นฐานข้อมูลของ MatrixOrigin กลไก **Copy-on-Write** ของฐานข้อมูลนี้ทำให้สร้าง snapshot และ branch ได้โดยไม่ต้องคัดลอกข้อมูล (zero-copy) ส่วน agent สื่อสารกับ Memoria ผ่าน **MCP** แบบ stdio โดยมีรูปแบบการทำงานสองแบบ

- **Cloud / Remote:** Memoria CLI ทำหน้าที่เป็น MCP bridge และส่งคำขอไปยัง API server ของ Memoria Cloud ผ่าน HTTP/REST
- **Self-Hosted / Embedded:** Memoria MCP Server รวมส่วนจัดเก็บ ส่วนค้นคืน และส่วน Git-for-Data ไว้ด้วยกัน แล้วเชื่อมต่อกับ MatrixOne ผ่าน SQL

## ฟีเจอร์หลัก

**Version control สำหรับความจำ** เปิดให้ agent สร้าง branch เพื่อทดลองแนวทางใหม่โดยไม่กระทบความจำหลัก ดูความแตกต่างด้วย `memory_diff` แล้วจึง merge กลับหรือลบทิ้ง หากความจำผิดพลาดก็ย้อนกลับไปยัง snapshot ก่อนหน้าได้ การเปลี่ยนแปลงแต่ละครั้งมี snapshot และ **provenance** สำหรับตรวจสอบที่มา

**Hybrid retrieval** ผสาน vector search กับ full-text search เพื่อค้นความจำจากความหมาย ไม่จำกัดเฉพาะคำที่ตรงกัน

**Self-governance** ตรวจหาความจำที่ขัดแย้งกัน กักกันรายการที่มีความเชื่อมั่นต่ำ และสังเคราะห์ข้อสรุปจากความจำที่สะสมไว้ ผ่านเครื่องมือ `memory_consolidate`, `memory_governance` และ `memory_reflect`

**ประเภทของความจำ** แบ่งตามลักษณะการใช้งานดังนี้

- `semantic`: ข้อเท็จจริงและการตัดสินใจของโปรเจกต์
- `profile`: ความชอบของผู้ใช้
- `procedural`: ขั้นตอนการทำงาน
- `working`: บริบทชั่วคราวของงานปัจจุบัน
- `episodic`: บทสรุปของแต่ละ session

**Steering rules** เป็นชุดกฎที่กำหนดว่า agent ควรใช้เครื่องมือความจำเมื่อใดและอย่างไร ครอบคลุมการโหลดบริบทเมื่อเริ่มสนทนา การเก็บกวาดเมื่อจบ การทดลองบน branch และการติดตามเป้าหมายข้ามการสนทนา กฎเหล่านี้ติดตั้งเป็นไฟล์ตามรูปแบบของ agent แต่ละตัว

## การติดตั้งและการใช้งาน

แบบ **Memoria Cloud** ซึ่งผู้พัฒนาแนะนำ ไม่ต้องใช้ Docker หรือฐานข้อมูลในเครื่อง หลังจากสมัครและรับ token แล้ว ให้ติดตั้ง CLI และเลือกโหมด Remote ในขั้นตอนตั้งค่า

```bash
curl -sSL https://raw.githubusercontent.com/matrixorigin/Memoria/main/scripts/install.sh | bash
cd your-project
memoria init -i
```

แบบ **Self-Hosted** ใช้ Docker Compose เพื่อเริ่ม MatrixOne และ API โดยต้องกำหนด `MEMORIA_MASTER_KEY` และ embedding provider ในไฟล์ `.env` ก่อน

```bash
git clone https://github.com/matrixorigin/Memoria.git
cd Memoria
cp .env.example .env
docker compose up -d
```

จากนั้นติดตั้ง CLI ด้วยสคริปต์เดียวกัน แล้วเลือกโหมด Embedded ใน `memoria init -i` ผู้พัฒนาระบุว่าต้องตั้งค่า embedding ให้เสร็จก่อนเริ่ม MCP server ครั้งแรก เพราะ dimension จะถูกกำหนดตายตัวใน schema นอกจากนี้ยังมีตัวเลือก **local embedding** สำหรับกรณีที่ไม่ต้องการส่งข้อมูลออกนอกเครื่อง

เมื่อตั้งค่าเสร็จ ต้อง restart เครื่องมือ AI ที่ใช้งานเพื่อให้มองเห็นเครื่องมือความจำ ส่วนระบบอื่นที่ไม่ใช้ MCP สามารถเรียกผ่าน REST API ซึ่งเปิดได้ด้วยคำสั่ง `memoria serve`

## บริบทในระบบนิเวศ

Memoria รองรับ Kiro, Cursor, Claude Code, Codex, Gemini CLI, OpenClaw และ Hermes รวมถึง agent อื่นที่ใช้ MCP ได้ โดยมี plugin เฉพาะสำหรับ OpenClaw และ Hermes ในกรณีของ [Hermes Agent](https://github.com/nousresearch/hermes-agent) ซึ่งเดิมบันทึกความรู้สำคัญไว้ใน `MEMORY.md` และ `USER.md` นั้น Memoria ทำหน้าที่เป็นระบบความจำภายนอกที่ติดตั้งเพิ่มได้

ในกลุ่มระบบความจำที่เชื่อมต่อผ่าน MCP เช่นเดียวกัน [agentmemory](https://github.com/rohitg00/agentmemory) มี Git snapshots สำหรับ versioning และ rollback แต่เน้นการบันทึกอัตโนมัติผ่าน hooks และไม่พึ่งฐานข้อมูลภายนอก ส่วน [MemPalace](https://github.com/MemPalace/mempalace) เน้นการเก็บบทสนทนาแบบ verbatim และทำงานแบบ local-first ขณะที่ Memoria เน้นการแยก branch, merge และตรวจสอบย้อนหลังโดยอาศัยความสามารถของฐานข้อมูล MatrixOne