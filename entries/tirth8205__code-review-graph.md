---
url: "https://github.com/tirth8205/code-review-graph"
displayName: "code-review-graph"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "knowledge-graphs"
  - "code-intelligence"
  - "mcp-servers"
summary: "สร้าง local knowledge graph ของ codebase ขึ้นมาอย่างถาวรบนเครื่อง"
addedDate: "2026-05-03"
---

**code-review-graph** คือ open-source tool ที่สร้าง **local knowledge graph** ของ codebase ขึ้นมาอย่างถาวรบนเครื่อง เพื่อให้ AI coding assistant อ่านเฉพาะส่วนของโค้ดที่เกี่ยวข้องกับการเปลี่ยนแปลงจริงๆ แทนที่จะสแกนทั้ง repository ในทุกครั้งที่มีการทำงาน โปรเจกต์นี้ได้รับการพัฒนาโดย Tirth Patel (GitHub: tirth8205) และปัจจุบัน (ณ เดือนพฤษภาคม 2026) มีผู้ให้ดาวบน GitHub แล้วกว่า 10,700 ดาว พร้อม fork มากกว่า 1,200 ราย ซึ่งสะท้อนถึงการยอมรับในชุมชนนักพัฒนาอย่างกว้างขวาง โปรเจกต์นี้เผยแพร่ภายใต้ MIT License และเวอร์ชันล่าสุดคือ v2.3.2
แรงจูงใจหลักของโปรเจกต์มาจากปัญหาเชิงโครงสร้างของ AI coding tool ในปัจจุบัน กล่าวคือ เมื่อนักพัฒนาสั่งให้ AI ทำการ code review หรือวิเคราะห์การเปลี่ยนแปลงใดก็ตาม AI มักจะโหลดไฟล์จำนวนมากเกินความจำเป็นเข้าสู่ context window ส่งผลให้สิ้นเปลือง token อย่างมหาศาล code-review-graph แก้ปัญหานี้ด้วยการสร้าง **structural map** ของโค้ดไว้ล่วงหน้า และเปิดเผยข้อมูลเฉพาะส่วนที่จำเป็นผ่านโปรโตคอล **MCP (Model Context Protocol)**
---
### สถาปัตยกรรมและเทคโนโลยีหลัก
สถาปัตยกรรมของ code-review-graph ดำเนินไปในรูปแบบ pipeline ที่ชัดเจน เริ่มต้นจากการนำ source code ของ repository ผ่าน **Tree-sitter** ซึ่งเป็น parser library ที่รองรับหลายภาษา Tree-sitter จะสร้าง **Abstract Syntax Tree (AST)** อย่างรวดเร็วและแม่นยำโดยไม่ต้อง execute โค้ด จากนั้น node และ edge ที่สกัดได้จะถูกจัดเก็บลงใน **SQLite** ในรูปแบบ graph structure ที่ประกอบด้วย node สำหรับ function, class, และ import รวมถึง edge สำหรับ call relationship, inheritance, และ test coverage
**SQLite** ถูกเลือกเป็น storage backend เพราะทำงานได้แบบ local-first โดยสมบูรณ์ ไม่มี external database หรือ cloud dependency ข้อมูลทั้งหมดเก็บอยู่ใน directory `.code-review-graph/` ภายใน repository เอง การค้นหาข้อความรองรับทั้ง **FTS5** (Full-Text Search) และ vector similarity search ผ่าน optional embedding backends อันได้แก่ sentence-transformers (local), Google Gemini, หรือ MiniMax
ส่วน community detection ใช้ **Leiden algorithm** ซึ่งเป็น graph clustering algorithm รุ่นปรับปรุงจาก Louvain เพื่อแบ่งกลุ่ม node ที่มีความสัมพันธ์กันออกเป็น community ตามโครงสร้างของโค้ด โดยหาก community ใดมีขนาดใหญ่เกิน 25% ของ graph ทั้งหมด ระบบจะทำการ recursive split อัตโนมัติ นอกจากนี้ยังมี visualization layer ที่ใช้ **D3.js** สร้าง force-directed graph แบบ interactive และรองรับการ export เป็นหลายรูปแบบ ได้แก่ GraphML, Neo4j Cypher, Obsidian vault, และ SVG
โปรเจกต์พัฒนาด้วย Python เป็นหลัก (87.9%) และ TypeScript (11.9%) รองรับ Python 3.10 ขึ้นไป และรองรับการติดตั้งผ่านทั้ง `pip`, `pipx`, และ `uvx`
---
### กลไก Blast-radius Analysis
หัวใจสำคัญของโปรเจกต์คือกลไก **blast-radius analysis** ซึ่งทำงานดังนี้ เมื่อไฟล์ใดเกิดการเปลี่ยนแปลง ระบบจะ traverse graph เพื่อหาทุก caller, dependent, และ test case ที่อาจได้รับผลกระทบจากการเปลี่ยนแปลงนั้น ผลลัพธ์ที่ได้คือชุดไฟล์ขนาดเล็กที่ AI จำเป็นต้องอ่านจริงๆ แทนที่จะสแกนทั้ง codebase
ระบบยังมี **incremental update** โดยใช้ SHA-256 hash check เพื่อตรวจสอบว่าไฟล์ใดเปลี่ยนแปลงไปจริง หลังจาก build ครั้งแรก การ re-index จะเกิดขึ้นใน **ไม่เกิน 2 วินาที** แม้กับ codebase ขนาด 2,900 ไฟล์ การอัปเดตถูกเรียกใช้โดยอัตโนมัติผ่าน git hook ทุกครั้งที่มีการ commit หรือบันทึกไฟล์
---
### ผลการทดสอบประสิทธิภาพ
โปรเจกต์รายงานผลการทดสอบบน open-source repository จริง 6 แห่ง รวม 13 commits พบว่าสามารถลด token ที่ใช้ในการ code review ได้เฉลี่ย **8.2 เท่า** เทียบกับการอ่านไฟล์แบบ naive โดย flask ลดได้สูงสุดถึง 9.1 เท่า และ gin ลดได้ถึง 16.4 เท่า สำหรับ monorepo ขนาดใหญ่อย่าง Next.js ระบบสามารถกรองไฟล์ออกได้จาก 27,700+ ไฟล์ เหลือเพียงประมาณ 15 ไฟล์ที่เกี่ยวข้องจริงๆ ซึ่งคิดเป็นการประหยัด token ได้ถึง 49 เท่า
ในด้าน **impact accuracy** blast-radius analysis มี recall เท่ากับ 1.0 ในทุก repository หมายความว่าไม่เคยพลาดไฟล์ที่ได้รับผลกระทบจริง แม้ค่า precision เฉลี่ยจะอยู่ที่ 0.38 (มี false positive บ้าง) ซึ่งผู้พัฒนาระบุว่าเป็นการ trade-off แบบ conservative ที่ตั้งใจ เพราะการตรวจจับเกินดีกว่าการตรวจจับขาด
---
### ฟีเจอร์หลัก
นอกจาก blast-radius analysis แล้ว โปรเจกต์ยังมีฟีเจอร์ที่น่าสนใจหลายประการ **Hub & bridge detection** ค้นหา node ที่มีความเชื่อมต่อมากที่สุด (architectural hotspot) และ chokepoint ของ architecture ผ่าน betweenness centrality **Surprise scoring** ตรวจจับ coupling ที่ผิดปกติ เช่น cross-community หรือ cross-language edges **Knowledge gap analysis** ระบุ isolated node, untested hotspot, และจุดอ่อนเชิงโครงสร้าง **Wiki generation** สร้างเอกสาร markdown จาก community structure โดยอัตโนมัติ และ **Graph diff** ใช้เปรียบเทียบ graph snapshot ระหว่างช่วงเวลาต่างๆ เพื่อดูพัฒนาการของ architecture
ระบบยังเปิดเผย **28 MCP tools** ให้ AI assistant เรียกใช้ได้โดยตรง เช่น `get_minimal_context_tool` สำหรับดึง context แบบ ultra-compact (\~100 tokens), `get_impact_radius_tool` สำหรับคำนวณ blast radius, และ `detect_changes_tool` สำหรับวิเคราะห์ความเสี่ยงของการเปลี่ยนแปลง นอกจากนี้ยังมี **MCP Prompts** 5 รูปแบบ ได้แก่ `review_changes`, `architecture_map`, `debug_issue`, `onboard_developer`, และ `pre_merge_check`
---
### การรองรับภาษาโปรแกรม
code-review-graph รองรับ **23 ภาษา** บน Tree-sitter grammar ครอบคลุม Python, TypeScript/TSX, JavaScript, Vue, Svelte, Go, Rust, Java, Scala, C#, Ruby, Kotlin, Swift, PHP, Solidity, C/C++, Dart, R, Perl, Lua, Zig, PowerShell, และ Julia นอกจากนี้ยังรองรับ **Jupyter Notebook** (.ipynb) และ Databricks notebook ที่มี cell หลายภาษา (Python, R, SQL) รวมถึงไฟล์ Perl XS (.xs)
---
### ขั้นตอนการติดตั้ง
การติดตั้งพื้นฐานทำได้ด้วยคำสั่งสามบรรทัด คือ ติดตั้งผ่าน `pip install code-review-graph` หรือ `pipx install code-review-graph` จากนั้นรัน `code-review-graph install` เพื่อให้ระบบตรวจจับและกำหนดค่า AI coding platform ที่มีอยู่บนเครื่องโดยอัตโนมัติ แล้วจึงรัน `code-review-graph build` เพื่อ parse codebase ครั้งแรก โดย initial build ใช้เวลาประมาณ 10 วินาทีสำหรับโปรเจกต์ขนาด 500 ไฟล์
ระบบ auto-detect รองรับ platform ได้แก่ **Codex, Claude Code, Cursor, Windsurf, Zed, Continue, OpenCode, Antigravity, และ Kiro** และจะเขียน MCP configuration ที่ถูกต้องสำหรับแต่ละ platform โดยอัตโนมัติ รวมถึง inject คำแนะนำการใช้ graph เข้าไปใน platform rules ด้วย
Optional dependency สำหรับฟีเจอร์เพิ่มเติม ได้แก่ `[embeddings]` สำหรับ local vector embedding, `[communities]` สำหรับ community detection ผ่าน igraph, `[wiki]` สำหรับ wiki generation ผ่าน Ollama, และ `[eval]` สำหรับ evaluation benchmark
---
### บริบทใน Ecosystem
code-review-graph ตั้งอยู่บน intersection ระหว่าง **GraphRAG** (Retrieval-Augmented Generation บน graph structure) และ **AI-assisted software development** โปรเจกต์นี้ใช้ประโยชน์จาก **MCP** ซึ่งเป็น open standard ที่ Anthropic กำหนดขึ้นเพื่อให้ LLM เรียกใช้ external tool ได้อย่างมีมาตรฐาน แทนที่จะพึ่งพา proprietary integration ของ tool ใดเพียงเครื่องมือเดียว
แนวคิดของโปรเจกต์สอดคล้องกับทิศทางของ **agentic coding** ที่ AI ไม่ได้เพียงแนะนำโค้ด แต่ต้องเข้าใจบริบทของ codebase ทั้งระบบเพื่อตัดสินใจอย่างมีเหตุผล การที่ code-review-graph เปิดเผยข้อมูลเชิงโครงสร้างผ่าน MCP ทำให้ AI สามารถตอบคำถามเกี่ยวกับ architecture, dependency chain, และ risk ของการเปลี่ยนแปลงได้โดยไม่ต้องอาศัย context window ขนาดใหญ่ ซึ่งเป็นการแก้ปัญหา **token efficiency** ที่เป็นข้อจำกัดสำคัญของ LLM ในการใช้งานจริงกับ codebase ขนาดใหญ่
