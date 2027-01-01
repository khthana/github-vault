---
url: "https://github.com/darkamenosa/codex-imagen"
displayName: "codex-imagen"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "openclaw"
  - "image-generation"
  - "codex"
  - "agent-skills"
summary: "OpenClaw skill มีจุดประสงค์หลักในการสร้างภาพจาก text prompt โดยอาศัย Codex app-server ที่ทำงานอยู่บนเครื่องของผู้ใช้งานเอง"
addedDate: "2026-05-13"
---

**codex-imagen** คือ **OpenClaw skill** และ helper CLI ที่เขียนด้วย JavaScript (ES module รูปแบบ `.mjs`) มีจุดประสงค์หลักในการสร้างภาพจาก text prompt โดยอาศัย **Codex app-server** ที่ทำงานอยู่บนเครื่องของผู้ใช้งานเอง จุดที่โดดเด่นที่สุดของโปรเจกต์นี้คือ ไม่จำเป็นต้องมี `OPENAI_API_KEY` แยกต่างหาก เนื่องจากระบบจะยืมสิทธิ์การยืนยันตัวตน (authentication session) จาก Codex หรือ ChatGPT ที่ผู้ใช้ล็อกอินไว้แล้วในเครื่องโดยตรง เวอร์ชันปัจจุบันอยู่ที่ v0.1.3 เผยแพร่ในเดือนเมษายน 2026 ภายใต้ MIT License
ผู้พัฒนาคือ **darkamenosa** นักพัฒนาซอฟต์แวร์อิสระบน GitHub โดยโปรเจกต์นี้มีผู้มีส่วนร่วมเพียงคนเดียว มีขนาดเล็กกะทัดรัด และยังอยู่ในสถานะ experimental
---
### บริบทใน Ecosystem — OpenClaw และ Codex
เพื่อให้เข้าใจโปรเจกต์นี้ได้อย่างถ่องแท้ จำเป็นต้องทำความเข้าใจ ecosystem สองชั้นที่มันสังกัดอยู่
**OpenClaw** คือ open-source autonomous AI agent framework ที่เปิดตัวในปลายปี 2025 (เดิมชื่อ Clawdbot และ Moltbot) สถาปัตยกรรมของ OpenClaw ประกอบด้วยเจ็ดองค์ประกอบหลัก ได้แก่ Channel System, Gateway, Plug-ins & Skills System, Agent Runtime, Memory & Knowledge System, LLM Provider, และ Local Execution environment กลไกสำคัญที่เชื่อมต่อ OpenClaw กับความสามารถภายนอกคือ **Skill System** skill คือ self-contained folder ที่รวม instructions, executable scripts, และ reference materials ไว้ด้วยกัน — เปรียบได้กับ "npm package" หรือ "app" สำหรับ AI agent แทนที่จะให้ AI รับแค่ text prompt, skill ช่วยให้ agent สามารถ search the web, run code, query databases, deploy infrastructure, fine-tune models, send emails, และ automate workflows ได้จริง [arxiv](https://arxiv.org/pdf/2603.27517)[DataCamp](https://www.datacamp.com/blog/top-agent-skills)
**Codex** ในบริบทนี้ไม่ใช่ Codex รุ่นเก่าที่เป็น code completion API แต่หมายถึง **OpenAI Codex agent** ซึ่งเป็น coding agent ที่ทำงานผ่าน ChatGPT subscription OpenClaw รันงาน embedded agent turns บนโมเดล OpenAI ผ่าน native Codex app-server runtime ตามค่าเริ่มต้น ในขณะที่ direct OpenAI API-key auth ยังคงใช้งานได้สำหรับ non-agent surface เช่น images, embeddings, speech, และ realtime โดย **Codex app-server** คือ local process ที่ OpenClaw หรือ script ภายนอกสามารถเรียกใช้ผ่าน JSON-RPC เพื่อส่ง turn เข้าไปในระบบ agent ของ Codex [GitHub](https://github.com/openclaw/openclaw/blob/main/docs/providers/openai.md)
---
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
codex-imagen ทำงานในลักษณะ **CLI wrapper** ที่ห่อหุ้มการสื่อสารกับ Codex app-server ผ่านสคริปต์หลักชื่อ `codex-imagen.mjs` ซึ่งเป็น ES module บน Node.js กระบวนการทำงานภายในดำเนินไปตามลำดับดังนี้ คือ สคริปต์จะ spawn กระบวนการ `codex app-server` ขึ้นมา จากนั้นส่ง turn ที่มี imagegen instruction เข้าไปผ่าน **JSON-RPC** รอรับผลลัพธ์ที่เป็นข้อมูลภาพในรูปแบบ base64 แล้ว decode และบันทึกเป็นไฟล์ PNG ลงในไดเรกทอรีที่กำหนด
ด้านโครงสร้างไฟล์ภายใน repository มีองค์ประกอบหลักสองส่วนคือ `SKILL.md` ซึ่งเป็น instruction file ที่ OpenClaw agent โหลดเข้าสู่ context window เมื่อ skill ถูก activate และ `scripts/codex-imagen.mjs` ซึ่งเป็นตัวประมวลผลจริง skill ที่โหลดโดยระบบจะได้รับสิทธิ์ trust ในระดับ operator ซึ่งหมายความว่า Agent Runtime จะปฏิบัติต่อ SKILL.md ในฐานะ trusted instruction source [GitHub](https://github.com/openclaw/openclaw/blob/main/docs/tools/skills.md)
ระบบออกแบบ **binary detection** อย่างละเอียด โดยมีลำดับการค้นหา Codex binary ถึงเก้าระดับ ตั้งแต่ argument บน CLI, environment variables หลายตัว, Codex Desktop บน macOS (`/Applications/Codex.app/Contents/Resources/codex`), PATH ทั่วไป, npm global prefix, ไดเรกทอรีมาตรฐานบน Linux/macOS/Windows ไปจนถึงชื่อ binary ที่ขึ้นกับ platform เช่น `codex-x86_64-unknown-linux-musl`
**output directory** ก็มีลำดับ fallback เช่นเดียวกัน โดยพิจารณาตามลำดับจาก flag `--out-dir`, environment variable `CODEX_IMAGEN_OUT_DIR`, `OPENCLAW_OUTPUT_DIR`, ไดเรกทอรีย่อยภายใน `OPENCLAW_AGENT_DIR` และ `OPENCLAW_STATE_DIR` และสุดท้ายคือ `./codex-imagen-output` ในไดเรกทอรีปัจจุบัน ซึ่งสะท้อนให้เห็นว่าโปรเจกต์ออกแบบมาให้ทำงานได้ทั้งในฐานะ standalone CLI และในฐานะส่วนประกอบย่อยของ OpenClaw workflow
---
### ฟีเจอร์หลัก
ฟีเจอร์พื้นฐานคือการ **สร้างภาพจาก text prompt** โดย output ที่ได้ในโหมดปกติจะเป็น path ของไฟล์ภาพหนึ่งบรรทัดต่อหนึ่งภาพบน stdout ซึ่งออกแบบมาให้ script อื่นนำไปประมวลผลต่อได้ทันที
โหมด `--json` ให้ข้อมูล machine-readable ที่ครบถ้วนกว่า ประกอบด้วย `imageCount`, array `images[]` ที่มีทั้ง `decodedPath` และ `revisedPrompt`, turn/thread IDs, timeout state, และ app-server metadata ซึ่งเหมาะสำหรับการนำไปใช้ใน automated pipeline
การ **สร้างภาพหลายภาพพร้อมกัน** ทำได้โดยระบุจำนวนในตัว prompt โดยตรง โดยไม่จำเป็นต้องใช้ flag พิเศษ สคริปต์จะเก็บทุก `imageGeneration` item ที่ได้รับก่อนที่ turn จะ complete หรือ timeout
โหมด `--smoke` ใช้สำหรับตรวจสอบก่อนใช้งานจริง ว่า Codex app-server และ imagegen skill พร้อมใช้งานหรือไม่ และโหมด `--debug` จะบันทึก **JSON-RPC trace** ที่ถูก redact ลงในไฟล์ `.jsonl` เพื่อการ troubleshoot
ระบบมีการจัดการ **timeout** อย่างชัดเจนผ่าน `--timeout-ms` พร้อม exit code ที่แยกแยะสถานะต่าง ๆ อย่างละเอียด โดย exit code `0` หมายถึงสำเร็จ, `1` คือ generation ล้มเหลว, `2` คือ CLI usage ผิด, `4` คือ timeout แต่มีภาพอย่างน้อยหนึ่งภาพบันทึกได้, และ `124` คือ timeout โดยไม่ได้ภาพเลย
---
### การติดตั้งและการใช้งาน
**ข้อกำหนดเบื้องต้น** มีสามประการหลักคือ Node.js เวอร์ชัน 18 ขึ้นไป, การติดตั้ง Codex ที่ใช้งานได้ (`codex app-server`), และ Codex/ChatGPT authentication บนเครื่อง
บน macOS ระบบจะ auto-detect Codex Desktop โดยอัตโนมัติ ส่วน Linux และ Windows จำเป็นต้องติดตั้ง Codex CLI ผ่าน npm ด้วยคำสั่ง `npm install -g @openai/codex` จากนั้น clone repository นี้และรันสคริปต์ผ่าน Node โดยตรง
การนำไปใช้ใน **OpenClaw** ทำได้โดยชี้ไดเรกทอรีของ repository นี้เป็น OpenClaw skill directory ซึ่ง OpenClaw จะโหลด `SKILL.md` เข้าสู่ context window ของ agent และเรียก `scripts/codex-imagen.mjs` เมื่อ agent ตัดสินใจว่าต้องสร้างภาพ
---
### ตำแหน่งในระบบนิเวศที่กว้างขึ้น
codex-imagen อยู่ในจุดตัดของสามแนวโน้มที่กำลังขยายตัวในวงการ agentic AI คือ (1) การใช้ **local-first authentication** แทนการส่ง API key ซึ่งลดความเสี่ยงด้านความปลอดภัย, (2) รูปแบบ **skill-based agent extension** ที่ทำให้ agent สามารถขยายความสามารถได้โดยไม่ต้อง hardcode, และ (3) การใช้ประโยชน์จาก **app-server pattern** ที่ทำให้ระบบ agent ที่ซับซ้อนสามารถถูก orchestrate ผ่าน script ภายนอกได้
ใน ecosystem ของ OpenClaw มี skill ที่ถูก catalog ไว้แล้วกว่า 5,400 รายการในรูปแบบ awesome list codex-imagen เป็นหนึ่งในนั้น โดยเติมเต็มช่องว่างด้าน multimodal output ให้กับ agent ที่ขึ้นอยู่กับ Codex เป็นหลัก ทำให้ agent สามารถสร้าง artifact ในรูปแบบภาพได้โดยตรงภายใน workflow โดยไม่ต้องออกจากบริบทของ Codex authentication [GitHub](https://github.com/VoltAgent/awesome-openclaw-skills)
