---
url: "https://github.com/giancarloerra/SocratiCode"
displayName: "SocratiCode"
category: "AI-Coding :: Codebase & Context"
tags:
  - "mcp-servers"
  - "code-intelligence"
  - "code-search"
  - "hybrid-search"
summary: "MCP server ที่ออกแบบมาเพื่อให้ AI assistant มีความเข้าใจเชิงลึกเกี่ยวกับ codebase ขนาดใหญ่ได้ในทันที"
addedDate: "2026-05-19"
---

**SocratiCode** คือ **MCP (Model Context Protocol) server** ที่ออกแบบมาเพื่อให้ AI assistant มีความเข้าใจเชิงลึกเกี่ยวกับ codebase ขนาดใหญ่ได้ในทันที โดยไม่ต้องผ่านการตั้งค่าใด ๆ ชื่อโปรเจกต์อ้างอิงมาจาก Socrates นักปรัชญากรีกโบราณ สะท้อนแนวคิดที่ว่าความรู้คือสิ่งมีค่าที่สุด เป้าหมายหลักคือการมอบ **codebase intelligence** ระดับ enterprise ให้กับ AI agent โดยรองรับ codebase ขนาดใหญ่กว่า 40 ล้านบรรทัด ด้วยต้นทุน token น้อยกว่า AI grep แบบเดิมถึง 61% และเร็วกว่า 37 เท่า ตามการ benchmark บน VS Code codebase ขนาด 2.45 ล้านบรรทัดร่วมกับ Claude Opus 4.6
### ผู้พัฒนาและบริบทการสร้าง
โปรเจกต์นี้พัฒนาโดย **Giancarlo Erra** ภายใต้การสนับสนุนจาก **Altaire Limited** ซึ่งเป็นบริษัทที่ Erra สังกัดอยู่ ผู้พัฒนาระบุว่าสร้างโปรเจกต์นี้ขึ้นมาจากประสบการณ์ส่วนตัวในการทำงานกับ codebase ขนาดใหญ่ที่ซับซ้อนหลายภาษา และไม่พอใจกับเครื่องมือที่มีอยู่ ซึ่งมักมีข้อจำกัดด้านขนาด หรือมีความซับซ้อนเกินจำเป็น โปรเจกต์เผยแพร่สู่สาธารณะในต้นปี 2026 มี 81 stars และ 15 forks บน GitHub ณ ช่วงเวลาที่เขียนบทความนี้
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
SocratiCode พัฒนาด้วย **TypeScript** เกือบทั้งหมด (97.3%) ทำงานบน **Node.js 18+** และพึ่งพา **Docker** เป็น prerequisite เพียงอย่างเดียว โครงสร้างภายในแบ่งออกเป็นองค์ประกอบหลักดังนี้
**Vector Database Layer** ใช้ **Qdrant** (version 1.17.0) เป็น vector database หลัก Qdrant ใช้ **HNSW (Hierarchical Navigable Small World) indexing** ที่รองรับ concurrent read/write และ payload filtering ได้อย่างมีประสิทธิภาพในระดับ production แต่ละ chunk ถูกจัดเก็บพร้อม dense vector และ sparse BM25 vector คู่กัน ทำให้ Query API สามารถดึงทั้งสองประเภทได้ใน round-trip เดียว
**Embedding Layer** รองรับ provider หลายรายในโครงสร้างที่ยืดหยุ่น ได้แก่ **Ollama** (local, ค่า default คือ `nomic-embed-text`, 768 dimensions), **OpenAI** (`text-embedding-3-small`, 1536 dimensions), และ **Google Generative AI** (`gemini-embedding-001`, 3072 dimensions) การจัดการ Ollama container ทำผ่าน Docker อัตโนมัติ หรือตรวจจับ native Ollama ที่รันอยู่บนเครื่องโดยอัตโนมัติ
**AST Chunking Engine** ใช้ **ast-grep** ซึ่งเป็น tool สำหรับ AST (Abstract Syntax Tree) parsing ที่รองรับหลายภาษา ทำการตัดแบ่งไฟล์ที่ขอบเขตของ function และ class แทนที่จะตัดตาม line count แบบตายตัว วิธีนี้ให้คุณภาพ search result ที่สูงกว่า โดย fallback เป็น line-based chunking สำหรับภาษาที่ยังไม่รองรับ
**Hybrid Search Engine** รวม **dense vector search** (semantic) เข้ากับ **BM25 lexical search** แล้วนำผลลัพธ์มาผสานกันด้วย **Reciprocal Rank Fusion (RRF)** ซึ่งเป็น ranking fusion algorithm มาตรฐาน ผลลัพธ์คือทั้ง conceptual query เช่น "authentication middleware" และ exact identifier lookup ต่างให้ผลที่แม่นยำในการค้นหาเดียว
**Dependency Graph Engine** วิเคราะห์ static import/require/use/include statement ด้วย ast-grep ใน 18+ ภาษา สร้าง polyglot code dependency graph ที่ตรวจจับ circular dependency และ visualize ออกมาเป็น **Mermaid diagram** ได้โดยไม่ต้องติดตั้ง tool ภายนอกอย่าง dependency-cruiser
**Cross-Process Coordination** ใช้ **file-based locking** ผ่าน `proper-lockfile` เพื่อประสานงานระหว่าง MCP instance หลายตัวที่ทำงานบน codebase เดียวกัน lock ที่ค้างจาก process ที่ crash จะถูก reclaim อัตโนมัติหลัง 2 นาที
### ฟีเจอร์หลัก
ฟีเจอร์ด้าน **Indexing** ครอบคลุมการทำดัชนีแบบ batched ในขนาด 50 ไฟล์ต่อ batch พร้อม checkpoint progress หลังทุก batch ทำให้สามารถ resume ได้หลัง crash หรือหยุดกลางคัน รองรับ incremental indexing โดยใช้ content hash เปรียบเทียบเพื่อ re-index เฉพาะไฟล์ที่เปลี่ยนแปลง และมี **file watcher** ที่ debounced 2 วินาทีเพื่ออัปเดต index แบบ real-time ตลอดการใช้งาน
ฟีเจอร์ด้าน **Context Artifacts** ช่วยให้ AI เข้าถึงความรู้ที่อยู่นอก source code ได้ด้วย โดยกำหนดผ่านไฟล์ `.socraticodecontextartifacts.json` ที่ระบุ path ของ database schema, OpenAPI spec, Kubernetes manifest, Terraform config หรือ architecture document ใด ๆ artifacts เหล่านี้จะถูก chunk และ embed เข้า Qdrant ด้วย hybrid search เช่นเดียวกับ source code ทำให้ AI ค้นหาข้อมูล infrastructure และ API contract ได้เหมือนค้นหา code
ฟีเจอร์ด้าน **Multi-Agent Support** ออกแบบให้ AI agent หลายตัวแชร์ index เดียวกันได้โดยไม่ต้องตั้งค่าเพิ่มเติม agent ตัวแรกที่ trigger indexing จะ acquire lock และ index; agent อื่นสามารถ search ใน index เดียวกันแบบ concurrent ได้ทันที file watcher ทำงานเพียงตัวเดียวต่อ project และ broadcast การเปลี่ยนแปลงให้ทุก agent
### ชุดเครื่องมือ (MCP Tools)
SocratiCode เปิดเผย **21 tools** ผ่าน MCP protocol แบ่งเป็น 5 กลุ่ม ได้แก่ กลุ่ม Indexing (`codebase_index`, `codebase_stop`, `codebase_update`, `codebase_remove`, `codebase_watch`), กลุ่ม Search (`codebase_search`, `codebase_status`), กลุ่ม Code Graph (`codebase_graph_build`, `codebase_graph_query`, `codebase_graph_stats`, `codebase_graph_circular`, `codebase_graph_visualize`, `codebase_graph_status`, `codebase_graph_remove`), กลุ่ม Management (`codebase_health`, `codebase_list_projects`, `codebase_about`), และกลุ่ม Context Artifacts (`codebase_context`, `codebase_context_search`, `codebase_context_index`, `codebase_context_remove`)
### การรองรับภาษาโปรแกรม
SocratiCode จัดกลุ่มการรองรับภาษาเป็น 3 ระดับ ระดับ **Full Support** ที่รองรับทั้ง indexing, code graph, และ AST chunking ได้แก่ JavaScript, TypeScript, Python, Java, Kotlin, Scala, C, C++, C#, Go, Rust, Ruby, PHP, Swift, Bash/Shell, HTML, CSS/SCSS รวม 18+ ภาษา ระดับ **Code Graph via Regex + Indexing** รองรับ Dart และ Lua และระดับ **Indexing Only** ด้วย line-based chunking รองรับ Vue, Svelte, JSON, YAML, SQL, R, Dockerfile, Markdown และอื่น ๆ รวมทั้งหมด 54 file extension บวก 8 special filename
### การติดตั้งและการใช้งาน
prerequisite มีเพียง **Docker** (ต้องรันอยู่) และ **Node.js 18+** การติดตั้งพื้นฐานสำหรับ MCP host ทุกประเภทใช้เพียงการเพิ่ม config ต่อไปนี้ใน `mcpServers`:
json
`"socraticode": {<br>  "command": "npx",<br>  "args": ["-y", "socraticode"]<br>}`
สำหรับ **Claude Code** ใช้คำสั่ง `claude mcp add socraticode -- npx -y socraticode` ได้โดยตรง เมื่อ server รันครั้งแรก จะ pull Docker image สำหรับ Qdrant และ Ollama อัตโนมัติ พร้อม download embedding model ซึ่งใช้เวลาประมาณ 5 นาทีในครั้งแรก หลังจากนั้นใช้ได้ทันที หลังการตั้งค่า ผู้ใช้สั่ง AI ว่า "Index this codebase" เพื่อเริ่มกระบวนการ indexing background และ query สถานะด้วย "What is the codebase index status?" ได้ตลอดเวลา
สำหรับ macOS และ Windows ที่ Docker container ไม่สามารถเข้าถึง GPU ได้ ผู้พัฒนาแนะนำให้ติดตั้ง **native Ollama** เพื่อใช้ Metal GPU acceleration หรือเลือกใช้ **OpenAI embeddings** ผ่าน environment variable `EMBEDDING_PROVIDER=openai` แทน ทั้งนี้ทุก configuration พร้อมทั้งการชี้ไปยัง external Qdrant Cloud, remote Ollama server, หรือ Google Generative AI สามารถกำหนดได้ผ่าน environment variable ทั้งหมด ไม่มีไฟล์ configuration เพิ่มเติม
### บริบทใน Ecosystem ที่เกี่ยวข้อง
SocratiCode อยู่ในกลุ่มเครื่องมือที่เรียกว่า **codebase intelligence MCP server** ซึ่งเป็น category ที่เพิ่งเกิดขึ้นพร้อมกับการขยายตัวของ AI coding assistant ในปี 2025-2026 จุดเด่นที่แยกโปรเจกต์นี้ออกจากคู่แข่งอย่าง code-aware RAG tool ทั่วไปคือการผสาน hybrid search บน Qdrant, AST-aware chunking, และ dependency graph analysis ไว้ในเครื่องมือเดียวที่ไม่ต้องการ configuration ใด ๆ
โปรเจกต์นี้ตั้งอยู่บน ecosystem ของ **Qdrant** และ **Ollama** ซึ่งทั้งคู่เป็น open-source infrastructure ที่ได้รับความนิยมในงาน local AI ตรวจสอบใน **Glama MCP Registry** (มี `glama.json` ใน repository) และสามารถ install ตรงจาก VS Code หรือ Cursor ด้วย one-click ผ่าน VS Code MCP extension protocol
ด้าน licensing โปรเจกต์ใช้ **dual-license model** คือ **AGPL-3.0** สำหรับการใช้งาน open-source ซึ่งกำหนดให้ต้อง release modification เมื่อให้บริการผ่าน network และ **Commercial License** สำหรับองค์กรที่ต้องการใช้ใน proprietary product โดยไม่ถูกผูกพันโดย AGPL
ชุดทดสอบมี **634 tests** แบ่งเป็น unit tests 477 รายการที่ไม่ต้องการ Docker, integration tests 137 รายการ, และ end-to-end tests 20 รายการ ซึ่งสะท้อนความมุ่งมั่นด้าน production-readiness ของโปรเจกต์ที่ออกแบบมาสำหรับ enterprise codebase ตั้งแต่ต้น
