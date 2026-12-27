---
url: "https://github.com/MemPalace/mempalace"
displayName: "MemPalace"
category: "Claude :: Knowledge & Memory"
tags:
  - "agent-memory"
  - "local-first"
  - "vector-search"
summary: "ระบบ memory สำหรับ AI แบบ open-source"
addedDate: "2026-05-19"
---

**MemPalace** คือระบบ memory สำหรับ AI แบบ open-source ที่ออกแบบมาเพื่อแก้ปัญหาสำคัญของ LLM-based agent นั่นคือการสูญเสียบริบทเมื่อ context window เต็มหรือเกิด context compression ขึ้น แทนที่จะสรุปหรือตัดทอนข้อมูลเช่นระบบ memory ทั่วไป MemPalace จัดเก็บ conversation history ในลักษณะ verbatim (ข้อความดิบไม่ผ่านการตัดต่อ) แล้วดึงข้อมูลคืนด้วย semantic search ทำให้ agent สามารถ "ระลึก" บริบทจากเซสชันก่อนหน้าได้อย่างแม่นยำ โปรเจกต์ประกาศตัวเองว่าเป็น **"local-first AI memory"** ซึ่งหมายความว่าข้อมูลทุกอย่างประมวลผลและเก็บบนเครื่องของผู้ใช้โดยไม่ต้องส่งออกไปยัง cloud ใดๆ เว้นแต่จะเลือก opt-in เอง
repository นี้มี **\~49,000 stars** และ **\~6,400 forks** บน GitHub ซึ่งบ่งชี้ถึงการได้รับความสนใจอย่างกว้างขวางในชุมชน LLM engineering ปัจจุบันอยู่ที่ version **3.3.0** ภายใต้ MIT license และเขียนด้วย Python เป็นหลัก (89%) โดยมีส่วน HTML/CSS/Vue สำหรับ landing page และ website
### ผู้พัฒนาและที่มา
ผู้ก่อตั้งโปรเจกต์คือ **Milla Jovovich** (นักพัฒนา ไม่ใช่นักแสดงชื่อเดียวกัน) โดยมี **@bensig** เป็น co-founder ฝั่ง engineering ที่ดูแลด้าน backend โปรเจกต์เกิดจากความต้องการส่วนตัวในการทำงานกับ Claude-based agent ชื่อ "Lumi" ซึ่งประสบปัญหาสูญเสียบริบททุกครั้งที่ context compression เกิดขึ้น ทำให้ต้องใช้เวลาอธิบายงานซ้ำในทุกเซสชัน หลังจากทดลองระบบ memory ที่มีอยู่แล้วพบว่าส่วนใหญ่มีลักษณะเป็น "คลังข้อมูลขนาดใหญ่ที่เปล่าเปลี่ยว" ซึ่ง RAG search ช้าและมักค้นหาไม่พบสิ่งที่ต้องการ จึงนำไปสู่การออกแบบระบบใหม่ที่ได้แรงบันดาลใจจาก **Zettelkasten method** ของนักสังคมวิทยาชาวเยอรมัน Niklas Luhmann ซึ่งเป็นวิธีการจดบันทึกด้วย index card ขนาดเล็กที่ cross-reference ซึ่งกันและกัน
### สถาปัตยกรรมและแนวคิดหลัก
### โครงสร้างการจัดเก็บแบบลำดับชั้น (Hierarchical Storage)
MemPalace จัดระเบียบข้อมูลด้วยการเปรียบเทียบกับ "วัง" ประกอบด้วย 4 ระดับ ได้แก่ **wings** (ส่วนที่แบ่งตามบุคคลหรือโปรเจกต์ เช่น แต่ละ agent มี wing ของตนเอง), **rooms** (หัวข้อหลักภายใน wing เช่น code, research, ideas), **closets** (index ที่บีบอัดชื่อ, คำซ้ำ, และแนวคิดสำคัญ), และ **drawers** (ที่เก็บ content จริงในรูปแบบ verbatim markdown) โครงสร้างนี้ช่วยให้การค้นหาสามารถจำกัดขอบเขตได้แทนที่จะต้อง scan corpus ทั้งหมด
กลไก closet ใช้วิธีบีบอัดที่ผู้พัฒนาเรียกว่า **AAAK** ซึ่งแปลงชื่อ คำซ้ำ แนวคิด และช่วงเวลาสำคัญให้อยู่ในรูปแบบ shorthand ที่ LLM สามารถ scan ได้รวดเร็ว จากนั้น closet จะชี้ไปยัง drawer ที่เก็บ content จริง กลไกนี้ทำหน้าที่คล้าย inverted index ที่ช่วยลดจำนวน token ที่ต้องโหลดในการค้นหาเบื้องต้น
### Retrieval Layer และ Backend
ชั้น retrieval ออกแบบให้ **pluggable** โดย interface หลักกำหนดไว้ใน `mempalace/backends/base.py` และ backend เริ่มต้นคือ **ChromaDB** ซึ่งใช้ vector embedding สำหรับ semantic search ใน version 4.0 (alpha) มีการเพิ่ม backend ทางเลือก ได้แก่ **PostgreSQL** สำหรับ production deployment ที่ต้องการ ACID guarantee และ concurrent access, **LanceDB** สำหรับ local-first deployment ที่ต้องการ multi-device sync, และ **PalaceStore** ซึ่งเป็น storage layer ที่ออกแบบเฉพาะสำหรับ access pattern ของ MemPalace
### Knowledge Graph
MemPalace มี temporal entity-relationship graph พร้อม validity window ใช้ **SQLite** เป็น backend รองรับการ add, query, invalidate และ timeline ของ entity relationships ทำให้ระบบสามารถติดตามความเปลี่ยนแปลงของข้อมูลตามเวลาได้ เช่น "ใครทำงานในโปรเจกต์นี้ ณ ช่วงเวลาใด"
### ฟีเจอร์หลัก
**Verbatim Storage** คือหัวใจของปรัชญาที่แตกต่างจากระบบ memory อื่น MemPalace ไม่ summarize, extract, หรือ paraphrase ข้อมูลใดๆ ทั้งสิ้น ส่งผลให้การค้นหาสามารถดึงบริบทจริงของการสนทนากลับมาได้ ไม่ใช่ข้อมูลที่ผ่านการตีความซ้ำ
**Semantic Search** ใช้ vector embedding ในการค้นหาแบบ unstructured โดยไม่ต้องพึ่ง keyword ตรงๆ ช่วยให้ค้นหาด้วยประโยคคลุมเครือเช่น "ทำไมเราถึงเปลี่ยนมาใช้ GraphQL" ยังสามารถหา context ที่เกี่ยวข้องได้
**Hybrid Search Pipeline** ใน v4 เพิ่ม keyword text-match เป็น fallback เมื่อ vector similarity ไม่สามารถจับ exact term ได้ รวมกับ **time-decay scoring** ที่ให้น้ำหนักกับความทรงจำใหม่กว่า และ **temporal-proximity boosting** ใน hybrid v4 ที่ช่วยยก recall rate จาก 96.6% ขึ้นเป็น 98.4% บน LongMemEval benchmark
**MCP Server** เปิดเผย **29 MCP tools** ครอบคลุม palace reads/writes, knowledge-graph operations, cross-wing navigation, drawer management, และ agent diaries ทำให้ agent ที่รองรับ MCP protocol สามารถเชื่อมต่อและใช้งาน memory ได้โดยตรง
**Auto-save Hooks** สำหรับ Claude Code มี hook 2 ชนิดที่บันทึกข้อมูลอัตโนมัติทั้งแบบ periodic และก่อนเกิด context compression โดยการทำงานทั้งหมดเกิดขึ้นใน background subagent ไม่ใช้ token ใน main conversation window ซึ่งตามที่ผู้พัฒนาระบุ ช่วยลด token cost จากการส่ง diary block ซ้ำในแต่ละเซสชันลงจาก \~\$1.13 เหลือศูนย์
**Agent Isolation** แต่ละ specialist agent มี wing และ diary เป็นของตัวเองภายใน palace และสามารถ discover ผ่าน `mempalace_list_agents` ที่ runtime โดยไม่ต้อง hardcode ข้อมูลใน system prompt
### ผลการทดสอบ Benchmark
MemPalace ประกาศผลการทดสอบบน benchmark ที่เป็นที่ยอมรับในวงการหลายชุด โดยข้อมูลทั้งหมด reproduce ได้จาก repository
บน **LongMemEval** (500 คำถาม) ซึ่งเป็น benchmark ที่วัด retrieval recall ของ long-term memory สำหรับ conversational AI นั้น ด้วย semantic search ล้วนไม่มี heuristics และไม่ใช้ LLM ใดๆ ทำ R@5 ได้ **96.6%** ส่วน Hybrid v4 บน held-out 450 คำถาม (tuned บน 50 dev set) ทำได้ **98.4%** และเมื่อเพิ่ม LLM rerank เข้าไปได้ **≥99%**
บน **LoCoMo** (1,986 คำถาม) Hybrid v5 ทำ R@10 ได้ **88.9%** เทียบกับ baseline 60.3% บน **ConvoMem** (250 items, 50 ต่อ category) ทำ average recall ได้ **92.9%** และบน **MemBench** ซึ่งเป็น benchmark จาก ACL 2025 (8,500 items) ทำ R@5 ได้ **80.3%**
จุดที่น่าสนใจคือโปรเจกต์ระบุชัดเจนว่าเจตนาไม่เปรียบเทียบตรงๆ กับ Mem0, Mastra, Hindsight, Supermemory, หรือ Zep เนื่องจากแต่ละโปรเจกต์ publish metric ต่างชุดบน dataset ต่าง split และการนำ retrieval recall มาเทียบกับ end-to-end QA accuracy ไม่ถือว่าเป็น honest comparison
### เทคโนโลยีที่ใช้
**ภาษาและ runtime:** Python 3.9+ เป็นหลัก ใช้ `uv` เป็น package manager (มี `uv.lock` ใน repository) และ `pyproject.toml` สำหรับ project configuration
**Vector store:** ChromaDB เป็น default backend รองรับ HNSW index พร้อมมาตรการป้องกัน index bloat (ปัญหาที่ index พองจาก 441 GB เหลือ 433 KB หลัง fix ใน PR #346)
**Knowledge graph storage:** SQLite พร้อม WAL (Write-Ahead Logging) mode
**Embedding model:** local embedding model ที่ใช้พื้นที่ประมาณ \~300 MB ไม่ต้องพึ่ง API ภายนอก
**Local NLP (v4):** on-device entity extraction, relationship detection, และ topic classification ผ่าน local model ไม่ต้อง GPU (แต่ accelerate ได้เมื่อมี GPU)
**Integration:** รองรับ MCP protocol สำหรับ Claude Code, Gemini CLI, AnythingLLM และ local model ผ่าน Ollama
### การติดตั้งและการใช้งาน
การติดตั้งทำผ่าน PyPI เพียงสองขั้นตอน
bash
`pip install mempalace<br>mempalace init ~/projects/myapp`
หลังจาก init แล้ว ขั้นตอนพื้นฐานคือการ "mine" content เข้า palace จากนั้นค้นหา และโหลด context สำหรับเซสชันใหม่
bash
`# นำ content เข้า palace<br>mempalace mine ~/projects/myapp                    # project files<br>mempalace mine ~/.claude/projects/ --mode convos   # Claude Code sessions<br><br># ค้นหา<br>mempalace search "why did we switch to GraphQL"<br><br># โหลด context สำหรับเซสชันใหม่<br>mempalace wake-up`
- `-wing` flag ใช้สำหรับ scope การ mine ให้จำกัดอยู่ภายใน wing เฉพาะ เช่น แยกแต่ละโปรเจกต์ออกจากกัน ส่วนการ benchmark ทั้งหมด reproduce ได้ด้วยคำสั่ง
bash
`git clone https://github.com/MemPalace/mempalace.git<br>cd mempalace<br>pip install -e ".[dev]"<br>python benchmarks/longmemeval_bench.py /path/to/longmemeval_s_cleaned.json`
### บริบทใน Ecosystem
MemPalace อยู่ในกลุ่มของระบบ **long-term memory สำหรับ LLM agent** ซึ่งกำลังเติบโตอย่างรวดเร็วควบคู่กับการแพร่หลายของ agentic AI workflow ในระบบนิเวศนี้มีโปรเจกต์อื่นอีกหลายตัวเช่น **Mem0**, **Zep**, **Mastra memory**, **Hindsight**, และ **Supermemory** อย่างไรก็ตาม MemPalace วางตัวเองแตกต่างในหลายมิติ ได้แก่ การยึดหลัก verbatim storage (ไม่ summarize), การทำงาน local-first (ไม่มี API key ที่จำเป็น), และการมี structured hierarchy แทน flat corpus
การรองรับ **MCP protocol** ทำให้ MemPalace สามารถผสานเข้ากับ agent framework ที่หลากหลายได้โดยไม่ต้องพัฒนา integration เฉพาะ และการที่ Claude Code มี `.claude-plugin` directory ใน repository บ่งชี้ว่าโปรเจกต์ให้ความสำคัญกับ ecosystem ของ Anthropic เป็นพิเศษ นอกจากนี้ยังมี `.codex-plugin` สำหรับ OpenAI Codex และ `integrations/openclaw` ซึ่งแสดงให้เห็นถึงความตั้งใจที่จะรองรับ agent หลากหลายชนิด
ใน roadmap v4.0.0 มีแผนเพิ่ม **multilingual embedding support** (PR #488, #442) ซึ่งจะขยายฐานผู้ใช้ออกนอก English-first use case และการเพิ่ม **multi-device sync** ผ่าน LanceDB backend จะช่วยรองรับ workflow ที่ทำงานข้ามเครื่อง ทั้งหมดนี้ทำให้ MemPalace เป็นโปรเจกต์ที่น่าติดตามในฐานะ infrastructure layer สำหรับ persistent memory ของ LLM agent ในยุค agentic AI
