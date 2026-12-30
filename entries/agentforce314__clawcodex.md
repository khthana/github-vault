---
url: "https://github.com/agentforce314/clawcodex"
displayName: "ClawCodex"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "coding-agents"
  - "agent-harnesses"
  - "model-providers"
  - "multi-agent"
  - "cost-control"
summary: "AI coding agent ที่สร้าง Claude Code ขึ้นใหม่ด้วย Python ใช้กับ LLM ได้หลาย provider ผ่าน terminal, web และ desktop พร้อมกลไกลดการใช้ token"
addedDate: "2026-12-30"
---

**ClawCodex** คือ AI coding agent แบบ open-source ที่สร้าง **Claude Code** ขึ้นใหม่ด้วย Python โดย port จาก reference implementation ภาษา TypeScript แล้วเพิ่ม runtime ของ Python เข้าไป ใช้สั่งให้ agent อ่านและแก้ไขไฟล์ รันคำสั่ง และทดสอบโค้ดในโปรเจกต์ จุดที่ต่างจาก Claude Code คือไม่ผูกกับโมเดลตระกูล Claude แต่เลือกใช้ LLM จาก provider ต่าง ๆ ได้ และเน้นการลดจำนวน token กับค่าใช้จ่ายใน session ที่ยาว

## ผู้พัฒนา

โครงการเผยแพร่โดยบัญชี GitHub `agentforce314` ภายใต้ MIT License

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

แกนหลักเป็น **agent loop** ภาษา Python (3.10 ขึ้นไป) ที่เรียก tool วนซ้ำ รองรับ streaming และบันทึก session ไว้ในเครื่อง ส่วนติดต่อผู้ใช้ทุกแบบใช้ agent core, config และ session store ชุดเดียวกัน จึงเริ่ม session จากช่องทางหนึ่งแล้วทำต่อในอีกช่องทางได้

- **TUI**: เขียนด้วย TypeScript และ Ink ทำหน้าที่เป็น client ที่เปิด agent-server ภาษา Python เป็น child process แล้วสื่อสารกันผ่าน pipe แบบ NDJSON
- **Web UI**: เปิดด้วย `clawcodex web` มีมุมมอง Chat และมุมมอง Trajectory ที่แสดง token และเวลาของแต่ละขั้นตอน
- **Desktop**: แอปบน Electron ที่เชื่อมต่อผ่าน REST และ JSON-RPC WebSocket ภายในเครื่อง
- **Headless**: ใช้ `clawcodex -p` สำหรับ script และ CI โดยไม่ต้องมี Node.js

การเชื่อมต่อโมเดลแบ่งเป็น provider ที่มี wire format ของตนเอง เช่น Anthropic, OpenAI, Gemini และ DeepSeek, กลุ่มที่เข้ากันได้กับ OpenAI API และ local server ได้แก่ Ollama, vLLM และ SGLang

## ฟีเจอร์หลัก

- **Tool system**: ครอบคลุมการจัดการไฟล์ Bash การค้นเว็บ LSP, git worktree และการจัดการงาน
- **Skills**: สร้าง slash command จากไฟล์ `SKILL.md` ซึ่งกำหนด argument และจำกัด tool ที่ใช้ได้
- **Multi-agent teams**: `TeamCreate` ให้ session หลักเป็น leader ของ teammate ที่คงอยู่ระหว่างงาน ส่งข้อความหากัน และรับงานจาก task board ร่วมตามลำดับ dependency โดยมี supervisor ตัวเดียวติดตามและหยุด agent ทุกตัว ทีมทำงานใน process เดียวกัน มีได้หนึ่งทีมต่อ workspace และไม่มีการกู้คืนอัตโนมัติเมื่อระบบล่ม
- **`/eco`**: ย่อผลลัพธ์ของ Bash ด้วย filter แบบ deterministic ก่อนส่งให้โมเดล โดยเก็บผลลัพธ์เต็มไว้บนดิสก์ ผู้พัฒนาวัดกับผลลัพธ์จริง 27 รายการแล้วลด token ได้ 80% แต่เมื่อคำนวณตามแบบจำลอง session 30 นาทีของ RTK ซึ่งเป็นต้นแบบของ filter ตัวเลขอยู่ที่ 19%
- **DeepSeek prefix cache**: รักษาส่วนต้นของ request ให้เหมือนเดิมทุก byte เพื่อให้ prompt cache ครอบคลุม system prompt, tools และประวัติการสนทนา
- **`--nano`**: โหมด harness ขนาดเล็กที่มี 6 tools และใช้ payload คงที่ราว 2K token เทียบกับราว 17K ในโหมดปกติ
- **Fusion models**: จับคู่โมเดลที่รับเฉพาะข้อความกับ vision model เพื่อให้ทำงานกับรูปภาพได้
- **`/loop`**: ตั้งเวลาให้ prompt ทำงานซ้ำภายใน session

ด้านการประเมินผล ผู้พัฒนารายงานว่าแก้โจทย์ **Terminal-Bench 2.1** ได้ 72 จาก 89 ข้อ (80.9%) เมื่อใช้ Claude Opus 5 โดยระบุว่าเป็นการรันครั้งเดียว จึงควรอ่านเป็นแนวโน้มมากกว่าผลจัดอันดับ

ตารางสถานะใน README ระบุว่า **MCP** runtime, ระบบ permission และ context building ยังพัฒนาไม่เสร็จสมบูรณ์

## การติดตั้งและการใช้งาน

ติดตั้งจาก PyPI ได้ด้วย `pipx install clawcodex-cli` หรือ `uv tool install clawcodex-cli` และมี install script สำหรับ macOS, Linux, WSL และ Windows จากนั้นใช้ `clawcodex login` เพื่อตั้งค่า provider และ API key แล้วเรียก `clawcodex` ในโฟลเดอร์ของโปรเจกต์ TUI ต้องใช้ Node.js 18 ขึ้นไป ส่วน Windows ต้องมี Git for Windows เพราะ shell tool รันคำสั่งผ่าน Git Bash

โหมด interactive เริ่มต้นที่ระดับ **Full Access** ซึ่งแก้ไขไฟล์และรันคำสั่งได้โดยไม่ถามก่อน ปรับระดับได้ด้วย `/permissions` ส่วนโหมด headless ไม่ได้เปิดสิทธิ์เต็มเป็นค่าเริ่มต้น

นอกจาก API key ยังเข้าสู่ระบบด้วย subscription ของ Claude Pro/Max หรือ ChatGPT ได้ แต่ README เตือนว่า Anthropic ไม่ได้รองรับการใช้ subscription ผ่าน client ภายนอกอย่างเป็นทางการ และการเชื่อมต่อทั้งสองแบบอาจหยุดทำงานได้

## บริบทในระบบนิเวศ

ClawCodex อยู่ในกลุ่ม coding agent ที่ทำงานผ่าน terminal เช่นเดียวกับโครงการต่อไปนี้

- [Claw Code](https://github.com/ultraworkers/claw-code) อ้างอิงการออกแบบของ Claude Code เช่นกัน แต่เป็น clean-room implementation ที่เริ่มจาก Python แล้วขยายไปสู่ Rust ขณะที่ ClawCodex เป็นการ port จาก TypeScript มาเป็น Python
- [jcode](https://github.com/1jehuang/jcode) เป็น harness ภาษา Rust ที่เน้นการใช้ RAM ต่ำ การเริ่มทำงานเร็ว และการทำงานหลาย session พร้อมกัน
- [OpenCode](https://github.com/AIGeniusInstitute/opencode) ไม่ผูกกับ provider รายใดเช่นเดียวกัน และแยกการทำงานเป็น Plan Mode กับ Build Mode