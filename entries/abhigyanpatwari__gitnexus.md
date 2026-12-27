---
url: "https://github.com/abhigyanpatwari/GitNexus"
displayName: "GitNexus"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "knowledge-graphs"
  - "code-intelligence"
  - "mcp-servers"
summary: "Code Intelligence Engine แบบ open-source ที่ออกแบบมาเพื่อแปลง source code ของ repository ใดก็ตามให้กลายเป็น knowledge graph เชิงโครงสร้าง จากนั้นเปิดเผย graph ดังกล่าวต่อ AI agent ผ่านโปรโตคอล MCP"
addedDate: "2026-05-19"
---

**GitNexus** คือ **Code Intelligence Engine** แบบ open-source ที่ออกแบบมาเพื่อแปลง source code ของ repository ใดก็ตามให้กลายเป็น **knowledge graph** เชิงโครงสร้าง จากนั้นเปิดเผย graph ดังกล่าวต่อ AI agent ผ่านโปรโตคอล MCP (Model Context Protocol) เป้าหมายหลักคือการแก้ปัญหาที่ทำให้ AI coding assistant อย่าง Cursor, Claude Code, หรือ Codex ยังคงผิดพลาดซ้ำๆ นั่นคือ "ไม่รู้ว่าโค้ดส่วนอื่นขึ้นอยู่กับสิ่งที่กำลังแก้ไขอยู่" ส่งผลให้เกิด breaking change โดยไม่ตั้งใจ
ปัจจุบัน repository มียอด star บน GitHub เกิน 33,600 และ fork เกิน 3,800 แสดงถึงการได้รับความสนใจจากชุมชนนักพัฒนาอย่างกว้างขวางในระยะเวลาอันสั้น ซอฟต์แวร์เผยแพร่ภายใต้ **PolyForm Noncommercial License** สำหรับการใช้งานส่วนบุคคล และมีแผน enterprise licensing เพิ่มเติมผ่านบริษัท Akon Labs
### ผู้พัฒนาและบริบทขององค์กร
โปรเจกต์นี้ริเริ่มโดย **Abhigyan Patwari** และปัจจุบันมีผู้ร่วมพัฒนาจำนวนมากจากชุมชน การพัฒนาด้านเชิงพาณิชย์ดำเนินการผ่านบริษัท **Akon Labs** ซึ่งรับผิดชอบ enterprise tier ได้แก่ SaaS deployment, self-hosted deployment, PR review automation, และฟีเจอร์ advanced อื่นๆ โค้ดเบสเขียนด้วย **TypeScript** เป็นหลักถึงเกือบ 98% มีจำนวน commit สะสมกว่า 800 รายการ และมี release มากกว่า 120 เวอร์ชัน โดย release ล่าสุดคือ v1.6.3 (เมษายน 2026)
### สถาปัตยกรรมและ Pipeline การทำงาน
ระบบประกอบด้วยสองโหมดหลักที่ใช้ pipeline การสร้าง knowledge graph ร่วมกัน แต่ต่างกันที่ runtime environment
**โหมด CLI + MCP** ทำงานบน Node.js native โดยใช้ **Tree-sitter** native bindings ในการ parse source code เป็น Abstract Syntax Tree (AST) จากนั้นใช้ **LadybugDB** (embedded graph database ที่มี vector support) สำหรับจัดเก็บ graph อย่างถาวร และใช้ **HuggingFace transformers.js** สำหรับสร้าง embedding (รองรับทั้ง GPU และ CPU) Pipeline การสร้าง index แบ่งออกเป็น 6 ขั้นตอน ได้แก่ (1) **Structure** — วิเคราะห์โครงสร้างไฟล์และโฟลเดอร์, (2) **Parsing** — สกัด function, class, method, และ interface ด้วย Tree-sitter AST, (3) **Resolution** — แก้ไข import, function call, heritage, และ constructor inference ข้ามไฟล์ด้วย logic เฉพาะแต่ละภาษา, (4) **Clustering** — จัดกลุ่ม symbol ที่เกี่ยวข้องกันด้วย **Leiden community detection algorithm**, (5) **Processes** — ติดตาม execution flow จาก entry point ผ่าน call chain, และ (6) **Search** — สร้าง hybrid search index สำหรับ retrieval
**โหมด Web UI** ทำงานทั้งหมดใน browser โดยแทนที่ native bindings ด้วย **WebAssembly (WASM)** ทั้งในส่วนของ Tree-sitter WASM, LadybugDB WASM, และ transformers.js พร้อม WebGPU ส่วน interface ใช้ **React 18, TypeScript, Vite, Tailwind v4** และ visualization ใช้ **Sigma.js** ร่วมกับ **Graphology** เพื่อ render graph ด้วย WebGL Agent ในโหมดนี้ใช้ **LangChain ReAct agent** แทน MCP
### นวัตกรรมหลัก: Precomputed Relational Intelligence
สิ่งที่แยก GitNexus ออกจาก Graph RAG แบบดั้งเดิมคือแนวคิด **precomputed structure** กล่าวคือ แทนที่จะส่ง raw graph edges ให้ LLM แล้วให้ LLM ไปสำรวจเองผ่านหลาย query (ซึ่งอาจใช้ 4–10 ครั้ง), GitNexus **คำนวณโครงสร้างทั้งหมดไว้ล่วงหน้าตอน index** รวมถึง clustering, process tracing, และ confidence scoring ดังนั้น tool เพียง call เดียวจึงสามารถส่งคืน context ที่สมบูรณ์ได้ในคราวเดียว ผลลัพธ์คือ LLM ขนาดเล็กสามารถทำงานได้มีประสิทธิภาพเทียบเท่ากับโมเดลขนาดใหญ่ เนื่องจาก "งานหนัก" ถูก offload ไปไว้ที่ tool แล้ว
### ฟีเจอร์หลักและ Tool ที่เปิดเผยผ่าน MCP
GitNexus เปิดเผย **16 tools** ผ่าน MCP (11 tools ระดับ per-repo และ 5 tools ระดับ group) ที่สำคัญได้แก่
**`impact`** วิเคราะห์ blast radius โดยรับชื่อ symbol และทิศทาง (upstream/downstream) แล้วส่งคืน caller ทั้งหมดพร้อม confidence score และจัดกลุ่มตาม depth เช่น ระดับแรกที่จะ break ทันที, ระดับที่สองที่จะได้รับผลกระทบ เป็นต้น
**`query`** ทำ hybrid search โดยใช้ **BM25 + semantic search + Reciprocal Rank Fusion (RRF)** และจัดผลลัพธ์ตาม process group ทำให้เห็นว่า function ใดอยู่ใน execution flow ไหนบ้าง
**`context`** ให้ภาพรอบด้าน 360 องศาของ symbol หนึ่งๆ ประกอบด้วย incoming calls, outgoing calls, import/export relationships, และการมีส่วนร่วมใน process ต่างๆ
**`detect_changes`** วิเคราะห์ git diff และ map บรรทัดที่เปลี่ยนแปลงไปยัง symbol และ execution process ที่ได้รับผลกระทบ พร้อมระบุ risk level
**`rename`** ดำเนินการเปลี่ยนชื่อ symbol แบบ multi-file โดยใช้ทั้ง graph traversal (high confidence) และ text search (fallback) พร้อม dry-run mode
**`cypher`** เปิดให้ query graph database ด้วยภาษา **Cypher** โดยตรง สำหรับผู้ที่ต้องการสำรวจโครงสร้างเชิงลึกเอง
นอกจาก tools แล้ว ยังมี **MCP Resources** ที่ให้ข้อมูลแบบ read-only เช่น รายการ cluster ทั้งหมดพร้อม cohesion score, execution process ทั้งหมด, และ graph schema สำหรับใช้เขียน Cypher query
### การรองรับภาษาโปรแกรมมิง
GitNexus รองรับ 14 ภาษาโปรแกรมมิง ได้แก่ TypeScript, JavaScript, Python, Java, Kotlin, C#, Go, Rust, PHP, Ruby, Swift, C, C++, และ Dart โดยแต่ละภาษามีระดับความลึกของ analysis ที่แตกต่างกัน TypeScript และ Python ได้รับการรองรับครบถ้วนทุก dimension ตั้งแต่ import resolution, named binding tracking, export detection, heritage analysis, type annotation, constructor inference, config file parsing, framework detection, ไปจนถึง entry point scoring
### Multi-Repo Architecture และ Global Registry
ระบบใช้แนวคิด **global registry** ที่เก็บไว้ที่ `~/.gitnexus/registry.json` ทำให้ MCP server instance เดียวสามารถให้บริการ repository ที่ index แล้วได้หลาย repo พร้อมกัน โดยไม่ต้องกำหนด config ใหม่ในแต่ละโปรเจกต์ Index ของแต่ละ repo ถูกเก็บไว้ใน `.gitnexus/` ภายใน repo นั้นๆ (gitignored) LadybugDB connections เปิดแบบ lazy on first query และถูก evict หลังไม่มีการใช้งานเป็นเวลา 5 นาที โดยรับได้สูงสุด 5 connections พร้อมกัน
นอกจากนี้ยังมี **Bridge Mode** ผ่านคำสั่ง `gitnexus serve` ที่เปิด local HTTP server ให้ Web UI เชื่อมต่อมาใช้ index ที่ build จาก CLI ได้โดยตรง โดยไม่ต้อง upload หรือ index ซ้ำ ทำให้ทั้งสองโหมดไม่ได้แยกออกจากกันโดยสิ้นเชิง
### การติดตั้งและการใช้งาน
การใช้งาน CLI เริ่มต้นด้วยคำสั่งเดียว:
bash
`npx gitnexus analyze`
คำสั่งนี้จะ index codebase ในปัจจุบัน, ติดตั้ง agent skill files, ลงทะเบียน Claude Code hooks, และสร้างไฟล์ context `AGENTS.md` / `CLAUDE.md` โดยอัตโนมัติ จากนั้นรัน `gitnexus setup` เพียงครั้งเดียวเพื่อ detect editor ที่ติดตั้งอยู่และเขียน MCP config ให้โดยอัตโนมัติ รองรับ Claude Code, Cursor, Codex, Windsurf, และ OpenCode
**Claude Code** ได้รับการรองรับระดับสูงสุด โดยมีทั้ง MCP tools, agent skill files ที่ติดตั้งใน `.claude/skills/`, **PreToolUse hooks** ที่เพิ่ม graph context เข้าไปใน search โดยอัตโนมัติ, และ **PostToolUse hooks** ที่ตรวจจับว่า index ล้าสมัยหลังจาก commit แล้วแจ้ง agent ให้ reindex
สำหรับ **Docker** โปรเจกต์มี image สองแบบคือ `gitnexus` (CLI/server) และ `gitnexus-web` (Web UI) ที่สามารถรันด้วย `docker compose up -d` เพียงคำสั่งเดียว image ทั้งสองถูก sign ด้วย **Cosign keyless signing** ผ่าน OIDC identity ของ GitHub Actions workflow และมี SBOM attestation สำหรับการตรวจสอบ supply chain
### บริบทใน Ecosystem ที่เกี่ยวข้อง
GitNexus อยู่ในจุดตัดของสามกระแสสำคัญในระบบนิเวศ AI tooling ปัจจุบัน ได้แก่ **Graph RAG**, **MCP ecosystem**, และ **Agentic coding tools**
ในมิติของ **Graph RAG** GitNexus ขยายความสามารถของ RAG แบบดั้งเดิมด้วยการแทนที่ flat vector retrieval ด้วย knowledge graph ที่เข้าใจ relationship เชิงโครงสร้าง เช่น call graph, inheritance hierarchy, และ module dependency โดยผู้พัฒนาเปรียบเทียบตัวเองกับ **DeepWiki** โดยอธิบายว่า DeepWiki ช่วย "เข้าใจ" โค้ด แต่ GitNexus ช่วย "วิเคราะห์" โค้ด เพราะ knowledge graph ติดตาม relationship ทุกอย่าง ไม่ใช่แค่คำอธิบาย
ในมิติของ **MCP** GitNexus เป็นหนึ่งในตัวอย่างของ MCP server ที่มีความซับซ้อนสูง โดยไม่ได้เพียงแค่ wrapping API ทั่วไป แต่สร้าง intelligence layer ที่มีนัยสำคัญ ผ่านการ precompute relational structure ไว้ล่วงหน้า
ในมิติของ **Agentic coding** GitNexus แก้ปัญหา context window ที่จำกัดของ LLM โดย "ย่อย" ความซับซ้อนของ codebase ขนาดใหญ่ให้เหลือเป็น structured context ที่ agent สามารถใช้ได้ใน call เดียว ทำให้โมเดลขนาดเล็กสามารถทำงานกับ codebase ขนาดใหญ่ได้อย่างน่าเชื่อถือมากขึ้น
<empty-block/>
**ลองนึกภาพดูครับ...**<br> ถ้า AI agent ที่คุณใช้เขียนโค้ดสามารถ "มองเห็น" <br>ทุกความสัมพันธ์ในโปรเจกต์ของคุณ ทุก dependency ทุก call chain ทุก <br>execution flow ก่อนที่มันจะแก้โค้ดแม้แต่บรรทัดเดียว
.
นั่นคือสิ่งที่ GitNexus ทำครับ — และมันกำลังระเบิดบน GitHub ด้วย 33,500 ดาว
.
GitNexus<br> คือ "ระบบประสาทสำหรับ AI agent" ครับ มันสแกน codebase ของคุณแล้วสร้าง <br>knowledge graph ที่จับทุกความสัมพันธ์ ทุก dependency ทุก cluster <br>ทุกเส้นทางการทำงานของโค้ด แล้วเปิดให้ AI agent เข้าถึงข้อมูลเหล่านี้ผ่าน<br> MCP tools
.
ผลลัพธ์คืออะไร? AI <br>agent ของคุณไม่มีทางพลาดโค้ดอีกต่อไปครับ ไม่มี "ลืม dependency" ไม่มี <br>"ไม่รู้ว่าแก้ตรงนี้แล้วพังตรงไหน" อีกแล้ว
.
เขาเปรียบเทียบกับ<br> DeepWiki ไว้น่าสนใจมากครับ DeepWiki ช่วยให้คุณ "เข้าใจ" โค้ด แต่ <br>GitNexus ให้คุณ "วิเคราะห์" มันได้ เพราะ knowledge graph <br>ติดตามทุกความสัมพันธ์ ไม่ใช่แค่คำอธิบาย
.
วิธีใช้มีสองแบบครับ
.
แบบแรก<br> — CLI กับ MCP ซึ่งเป็นแบบที่แนะนำ แค่รัน npx gitnexus analyze <br>จากในโฟลเดอร์โปรเจกต์ มันจะ index ทุกอย่าง ติดตั้ง agent skills สร้าง <br>AGENTS. md ให้อัตโนมัติ แล้วเปิด MCP server ที่มี 16 tools ให้ AI agent <br>ใช้ได้เลย
.
แบบที่สอง — เว็บ UI <br>ที่ gitnexus.vercel. app โยน GitHub repo URL หรือ ZIP file เข้าไป ได้ <br>interactive knowledge graph พร้อม Graph RAG Agent <br>สำหรับถามคำถามเกี่ยวกับโค้ดได้ทันที ทั้งหมดรันใน browser ไม่ต้องมี <br>server
.
สิ่งที่น่าทึ่งคือ <br>GitNexus รองรับ editor เกือบทุกตัวครับ Claude Code ได้ integration <br>ลึกที่สุด มี MCP tools, agent skills, PreToolUse hooks ที่เติมข้อมูลจาก <br>graph ให้อัตโนมัติ และ PostToolUse hooks ที่ตรวจจับว่า index <br>ล้าสมัยหรือยัง นอกจากนี้ยัง support Cursor, Codex, OpenCode ได้หมด
.
สำหรับ<br> team ใหญ่ยังมีฟีเจอร์ repository groups — สร้าง unified graph ข้าม repo<br> ได้ ค้นหา execution flow ข้าม service ได้ จับ contracts และ <br>dependencies ระหว่าง service ต่างๆ ได้ เหมือนมีแผนที่ของทั้ง <br>microservices architecture
.
และสำหรับคนที่ใช้<br> model เล็ก นี่คือข่าวดีครับ GitNexus ทำให้แม้แต่ model ขนาดเล็กก็ได้ <br>architectural clarity เต็มที่ ทำให้แข่งกับ model ใหญ่ได้ เพราะ AI <br>ไม่ต้องเดาอีกต่อไป มันมีข้อมูลทุกอย่างอยู่แล้ว
.
GitNexus<br> มี enterprise version ด้วยครับ ทั้ง SaaS และ self-hosted มาพร้อม PR <br>blast radius analysis อัตโนมัติ, auto-updating code wiki, และ multi-repo<br> support
.
ถ้าคุณเคยหงุดหงิดที่ AI agent แก้โค้ดแล้วพังจุดอื่น GitNexus คือคำตอบครับ
.
