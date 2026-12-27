---
url: "https://github.com/beita6969/ScienceClaw"
displayName: "ScienceClaw"
category: "Claude :: Research"
tags:
  - "openclaw"
  - "research-automation"
  - "research-assistants"
  - "agent-skills"
summary: "AI agent ที่ออกแบบมาโดยเฉพาะสำหรับงานวิจัยทางวิทยาศาสตร์ โดยมีแนวคิดหลักคือการสร้าง \"เพื่อนร่วมวิจัย\" ที่สามารถค้นหาเอกสารวิชาการ เรียกใช้งานฐานข้อมูลวิทยาศาสตร์ รันการวิเคราะห์ และพัฒนาตัวเองได้ต่อเนื่องตลอดการใช้งาน"
addedDate: "2026-05-26"
---

## From Claude : Design / Knowledge / Research (Github): ScienceClaw

**ScienceClaw** คือ AI agent ที่ออกแบบมาโดยเฉพาะสำหรับนักวิจัยทางวิทยาศาสตร์ โดยมีแนวคิดหลักคือการทำหน้าที่เสมือน "เพื่อนร่วมงานด้านการวิจัย" ที่สามารถค้นหาวรรณกรรม สืบค้นฐานข้อมูลเฉพาะทาง วิเคราะห์ข้อมูล และ**เรียนรู้พัฒนาตัวเองอย่างต่อเนื่อง** โดยไม่ต้อง redeploy ระบบใหม่ ต่างจาก AI assistant ทั่วไปที่ถูกออกแบบมาให้ตอบสนองทุกกลุ่มผู้ใช้อย่างเท่าเทียมกัน ScienceClaw มุ่งเน้นความลึกเชิงวิชาการโดยเฉพาะ ผู้พัฒนาหลักคือ beita6969 โดยมี Claude ของ Anthropic ร่วมเป็น contributor ตามที่ปรากฏในหน้า repository ซึ่งสะท้อนให้เห็นว่าโปรเจกต์นี้มีส่วนหนึ่งที่ถูกพัฒนาโดย AI ร่วมกับมนุษย์โดยตรง

---

### ผู้พัฒนาและที่มา

โปรเจกต์นี้สร้างขึ้นบนฐานของ **OpenClaw engine** ซึ่งเป็น platform agent ทั่วไป แต่ ScienceClaw ได้ออกแบบใหม่ทั้งหมดเพื่อรองรับงานวิจัยเชิงวิชาการโดยเฉพาะ ติดต่อได้ที่ [mingdazhang@ieee.org](mailto:mingdazhang@ieee.org) ซึ่งบ่งชี้ว่าผู้สร้างมีพื้นเพใกล้ชิดกับชุมชนวิศวกรรม IEEE โปรเจกต์เผยแพร่ภายใต้สัญญาอนุญาต **MIT License** และมีจำนวน stars เพียง 3 ณ ขณะที่ดึงข้อมูล ซึ่งบ่งบอกว่าเป็นโปรเจกต์ที่ยังอยู่ในช่วงเริ่มต้น

---

### สถาปัตยกรรมและเทคโนโลยี

ในแง่ภาษาโปรแกรม repository นี้ใช้ **TypeScript เป็นหลัก (83.6%)** ร่วมกับ Swift, Python, Kotlin, Shell และ JavaScript ซึ่งแสดงให้เห็นว่าเป็น monorepo ที่ครอบคลุม client หลายแพลตฟอร์ม โครงสร้างไดเรกทอรีแบ่งออกเป็น `src/` สำหรับ core engine, `skills/` สำหรับ skill definitions, `ui/` สำหรับ web interface, `mcp-servers/` สำหรับการเชื่อมต่อกับ MCP (Model Context Protocol), `extensions/` สำหรับระบบ plugin และ `deploy/` สำหรับ configuration ของ Docker, Fly.io และ Podman
ระบบ memory ใช้ **LanceDB** ซึ่งเป็น vector database สำหรับจัดเก็บ embedding ของบริบทการวิจัย พร้อมกลไก temporal decay weighting ที่ให้น้ำหนักข้อมูลตามความใหม่ของเวลา ส่วน package management ฝั่ง JavaScript ใช้ **pnpm workspace** และฝั่ง Python ใช้ **pyproject.toml** แสดงถึงโครงสร้าง polyglot ที่มีความซับซ้อน

---

### ฟีเจอร์หลัก 5 ด้าน

**ฟีเจอร์แรกและสำคัญที่สุดคือ Self-Evolving Skills** ระบบเริ่มต้นพร้อม skill จำนวน 285 รายการ และสามารถสร้าง `SKILL.md` ไฟล์ใหม่ได้ขณะ runtime โดยอัตโนมัติ โดยไม่จำเป็นต้อง redeploy ใหม่ เมื่อผู้ใช้ทำงานวิจัยซ้ำในสาขาเดิม ระบบจะเรียนรู้ว่าฐานข้อมูลใดเหมาะสมที่สุด รูปแบบ output ที่ผู้ใช้ต้องการเป็นอย่างไร และ pattern การค้นหาใดให้ผลดีที่สุด ต่างจาก OpenClaw ดั้งเดิมที่มี skill ราว 54 รายการและไม่เปลี่ยนแปลง
**ฟีเจอร์ที่สองคือ Research Memory แบบ 4 ชั้น** ซึ่งทำให้ระบบจำบริบทการวิจัยได้ข้ามเซสชัน ผู้ใช้สามารถสั่งให้ระบบ "ทำงานต่อจาก literature review ที่เริ่มไว้เมื่อวันอังคาร" หรือ "ใช้ search strategy เดิมที่ใช้กับโปรเจกต์ BRCA2" ได้ โดยระบบจะดึง pattern จาก session ก่อนหน้ามาใช้ นอกจากนี้ยังมีกลไก smart context pruning ที่เมื่อ context window เต็ม จะรักษา statistical results, effect sizes และ key citations ไว้ก่อนทิ้งข้อมูลระหว่างกลาง
**ฟีเจอร์ที่สามคือ Long-Duration Research Protocol** ระบบตั้ง agent timeout ที่ **3,600 วินาที (1 ชั่วโมง)** เทียบกับ OpenClaw ดั้งเดิมที่ timeout เพียง 600 วินาที มี heartbeat mechanism ที่รักษา session ให้ยังคงอยู่แม้จะถูก interrupt และใช้ anti-premature-conclusion checklist บังคับให้ agent ทำงานให้ครบ ก่อนที่จะสรุปผล เช่น ต้องสืบค้นฐานข้อมูลอย่างน้อย 3 แห่ง ต้องตรวจสอบ metadata อย่างครบถ้วน และต้องตรวจสอบหลักฐานที่ขัดแย้งกัน
**ฟีเจอร์ที่สี่คือ Zero Hallucination Protocol** ซึ่งถูกบังคับใช้ผ่านไฟล์ **SCIENCE.md** ขนาด 629 บรรทัด ที่กำหนดว่า citation ทุกรายการต้องมาจาก tool result ใน session ปัจจุบันเท่านั้น ห้ามอ้างอิงข้อมูลที่ไม่ได้รับการยืนยันจากฐานข้อมูลจริง และต้องระบุว่า "ไม่ได้รับการยืนยัน" หากไม่สามารถค้นหาหลักฐานได้ นี่คือกฎสูงสุดที่มีลำดับความสำคัญเหนือคำสั่งอื่นทั้งหมดในระบบ
**ฟีเจอร์ที่ห้าคือความครอบคลุมทางวิทยาศาสตร์** โดยเชื่อมต่อกับฐานข้อมูลมากกว่า **25 แห่ง** ครอบคลุม 28 สาขาวิชา ทั้งวิทยาศาสตร์ธรรมชาติเช่น PubMed, UniProt, KEGG, PDB, ClinicalTrials, PubChem, ChEMBL, NCBI Entrez, Ensembl, Materials Project และ Copernicus climate data รวมถึงสังคมศาสตร์เช่น World Bank data, SSRN และข้อมูลสำมะโนประชากร นอกจากนี้ยังรองรับเครื่องมือวิเคราะห์อย่าง SciPy, statsmodels, scikit-learn, RDKit, spaCy และการสร้าง output เชิงวิชาการในรูปแบบ LaTeX, PRISMA systematic review และ grant proposal

---

### การติดตั้ง

การติดตั้งเริ่มต้นด้วยการ clone repository แล้วรันสคริปต์ `setup.sh` ซึ่งจัดการติดตั้ง dependencies ทั้งหมดโดยอัตโนมัติ ทั้ง Node.js, Python, MCP servers และ skill files หรือหากต้องการติดตั้งแบบ manual ให้ใช้คำสั่ง `pnpm install && npx openclaw onboard` และแก้ไขไฟล์ `~/.openclaw/openclaw.json` เพื่อเปิดใช้งาน plugin ต่าง ๆ เช่น `memory-core` และ `memory-lancedb` พร้อมตั้งค่า heartbeat interval ที่ 1,800 วินาที รองรับ deployment ผ่าน Docker, Fly.io และ Podman ตามที่มีไฟล์ configuration อยู่ใน `deploy/` directory

---

### บริบทใน Ecosystem

ScienceClaw อยู่ในกลุ่ม **AI research assistant** ที่ใช้ LLM เป็นแกนกลาง และ**ออกแบบบน MCP (Model Context Protocol)** ซึ่งเป็นมาตรฐานการเชื่อมต่อ tool ที่ Anthropic ผลักดัน ทำให้สามารถเชื่อมต่อกับ external service และฐานข้อมูลภายนอกได้อย่างเป็นระบบ แนวคิด SKILL.md ที่ใช้ในโปรเจกต์นี้สอดคล้องกับ skill catalog ของ Anthropic ที่เผยแพร่ใน repository `anthropics/skills` โดยตรง
ในแง่การแข่งขัน ScienceClaw จัดอยู่ในกลุ่มเดียวกับ Elicit, Consensus และ ResearchRabbit แต่มีจุดต่างที่ชัดเจนคือระบบ self-evolving ที่ขยายความสามารถตาม domain ของผู้ใช้ และ persistent memory ที่รักษาบริบทข้ามเซสชัน ซึ่งเครื่องมือเหล่านั้นยังไม่มีในระดับนี้ อย่างไรก็ตาม ด้วย star count ที่น้อยและ commit history เพียง 25 รายการ โปรเจกต์นี้ยังอยู่ในระยะ early-stage และยังต้องพิสูจน์ความน่าเชื่อถือในทางปฏิบัติก่อนที่จะนำมาใช้งานในบริบทการวิจัยอย่างจริงจัง

## From Claude : Design / Knowledge / Research (Github): ScienceClaw

**ScienceClaw** เป็น AI agent ที่ออกแบบมาโดยเฉพาะสำหรับงานวิจัยทางวิทยาศาสตร์ โดยมีแนวคิดหลักคือการสร้าง "เพื่อนร่วมวิจัย" ที่สามารถค้นหาเอกสารวิชาการ เรียกใช้งานฐานข้อมูลวิทยาศาสตร์ รันการวิเคราะห์ และ**พัฒนาตัวเองได้ต่อเนื่องตลอดการใช้งาน** ต่างจาก AI assistant ทั่วไปที่ถูกสร้างขึ้นเพื่อรองรับผู้ใช้ทุกประเภท ScienceClaw เน้นผู้ใช้กลุ่มเดียวคือนักวิจัยและนักวิทยาศาสตร์โดยเฉพาะ
โปรเจกต์นี้พัฒนาโดย **beita6969** (ผู้พัฒนา GitHub ที่ระบุที่ติดต่อว่า Mingda Zhang ทาง IEEE email) โดยมี Claude เป็นหนึ่งใน contributors ซึ่งสะท้อนให้เห็นว่าส่วนหนึ่งของ codebase ถูกสร้างด้วยความช่วยเหลือของ AI โดยตรง Repository นี้มีอายุค่อนข้างใหม่ มี commit ทั้งหมด 25 รายการและอยู่ระหว่างการพัฒนาเชิงรุก ScienceClaw สร้างอยู่บนรากฐานของ **OpenClaw engine** ซึ่งเป็น open-source agent framework แต่ถูก redesign ใหม่ทั้งหมดเพื่องานวิจัยเชิงวิชาการ

### ผู้พัฒนาและ Ecosystem ต้นทาง

ScienceClaw สืบทอดสถาปัตยกรรมมาจาก **OpenClaw** ซึ่งเป็น agent framework สำหรับงานทั่วไป (มี skill ดั้งเดิมราว 54 รายการ) โครงการนี้ทำให้เห็นรูปแบบที่เกิดขึ้นในระบบนิเวศ Claude Code อย่างชัดเจน นั่นคือการนำ framework กลางมาเป็นฐาน แล้วขยาย (fork/extend) ด้วย skill domain-specific เพื่อตอบโจทย์กลุ่มผู้ใช้เฉพาะทาง โดยที่ ScienceClaw เพิ่มจำนวน skill เป็น **285 รายการ** และต่อยอดด้วยระบบหน่วยความจำ ระบบป้องกัน hallucination และ persistence protocol ที่ออกแบบมาสำหรับงานวิจัยที่ใช้เวลายาวนาน

### สถาปัตยกรรมและเทคโนโลยี

โครงสร้างของ ScienceClaw ใช้ **TypeScript เป็นภาษาหลัก (83.6%)** ตามด้วย Swift (8%), Python (3.9%), Kotlin (1.8%) และ Shell script สิ่งนี้บ่งชี้ว่าเป็น monorepo ที่รองรับหลาย platform ได้แก่ desktop (macOS/Swift), Android/JVM (Kotlin) และ server-side/scripting (Python, Shell)
การจัดการ package ใช้ **pnpm workspace** ซึ่งเป็น pattern ของ monorepo สมัยใหม่ มี `pyproject.toml` สำหรับส่วน Python และมี TypeScript configuration ผ่าน `tsconfig.json` โครงสร้างไดเรกทอรีหลักประกอบด้วย `src/` สำหรับ core engine, `skills/` สำหรับ skill definitions, `mcp-servers/` สำหรับการผสานรวม MCP (Model Context Protocol), `ui/` สำหรับ web interface, `extensions/` สำหรับ plugin system และ `deploy/` สำหรับ configuration ของ Docker, Fly.io และ Podman
ฐานข้อมูลสำหรับหน่วยความจำระยะยาวใช้ **LanceDB** ซึ่งเป็น vector database ที่รองรับ semantic search ช่วยให้ระบบสามารถดึงข้อมูลจาก session ก่อนหน้าได้อย่างมีบริบท ส่วน `SCIENCE.md` ซึ่งมีขนาด 629 บรรทัดทำหน้าที่เป็น "research protocol" หลักที่ควบคุมพฤติกรรมของ agent ทั้งหมด

### ฟีเจอร์หลักทั้ง 5 ด้าน

**ฟีเจอร์แรกและสำคัญที่สุด** คือ **Self-Evolving Skills** กล่าวคือในขณะที่ AI tools ทั่วไปถูกกำหนด capability มาตั้งแต่ต้น ScienceClaw ออกแบบให้ agent สามารถเขียน `SKILL.md` file ใหม่ได้ที่ runtime โดยไม่ต้องทำการ redeploy ระบบ เมื่อผู้ใช้ทำงานวิจัยซ้ำในสาขาเดิม ระบบจะเรียนรู้ว่าฐานข้อมูลใดให้ผลดีที่สุด รูปแบบการแสดงผลใดที่ผู้ใช้ชอบ และสร้าง search template เฉพาะทางสำหรับ subfield นั้น
**ฟีเจอร์ที่สอง** คือ **Four-Layer Research Memory** ระบบหน่วยความจำที่ออกแบบมาเพื่อการวิจัยระยะยาว สามารถจำบริบทข้ามหลาย session ได้ เช่น การดึง search strategy จาก project ก่อนหน้ามาใช้กับ project ใหม่ และรองรับ **temporal decay weighting** เพื่อให้ข้อมูลใหม่มีน้ำหนักมากกว่าข้อมูลเก่า นอกจากนี้ยังมี smart context compaction ที่เมื่อ context window เต็ม ระบบจะเก็บเฉพาะ statistical results, effect sizes และ key citations ไว้ก่อน
**ฟีเจอร์ที่สาม** คือการรองรับ **Long-Duration Research Sessions** ScienceClaw ขยาย timeout จาก 600 วินาทีของ standard OpenClaw เป็น **3,600 วินาที (1 ชั่วโมงขึ้นไป)** พร้อม heartbeat mechanism ที่คอย keep session ให้ active แม้มีการหยุดชะงัก ที่สำคัญกว่านั้นคือระบบกำหนด **minimum tool-call threshold** ตามประเภทงาน เช่น Systematic Review ต้องมี tool call ไม่น้อยกว่า 100 ครั้ง และมี anti-premature-conclusion checklist ที่บังคับให้ agent ต้องค้นหาจากอย่างน้อย 3 ฐานข้อมูล ตรวจสอบหลักฐานที่ขัดแย้งกัน และ verify สถิติจาก primary source ก่อนจะสรุปผล
**ฟีเจอร์ที่สี่** คือ **Zero Hallucination Protocol** ซึ่งถูกบังคับผ่าน `SCIENCE.md` ในระดับ protocol โดยกำหนดให้ citation ทุกรายการต้องมาจากผลลัพธ์ที่ได้จาก tool ใน session ปัจจุบันเท่านั้น ห้ามอ้างอิงสิ่งที่ฐานข้อมูลไม่ได้คืนกลับมา และหากหาหลักฐานไม่พบต้องระบุอย่างชัดเจนว่า "not verified" แทนการเดา ทั้งนี้เนื่องจากปัญหา fabricated citations เป็นจุดอ่อนร้ายแรงของ AI ทั่วไปเมื่อนำมาใช้ในงานวิทยาศาสตร์
**ฟีเจอร์ที่ห้า** คือความครอบคลุม **28+ สาขาวิชา** ทั้ง natural sciences และ social sciences โดยเชื่อมต่อกับฐานข้อมูลวิชาการมากกว่า 25 แห่ง ในด้าน biomedicine เชื่อมต่อกับ PubMed, UniProt, KEGG, PDB, ClinicalTrials และ gnomAD ในด้าน chemistry เชื่อมต่อกับ PubChem, ChEMBL และ RDKit ในด้าน genomics เชื่อมต่อกับ NCBI Entrez, Ensembl และ ClinVar สำหรับ social sciences เชื่อมต่อกับ World Bank, SSRN และ census data ครอบคลุมถึง economics, political science, psychology และ education research

### การติดตั้งและการตั้งค่า

กระบวนการติดตั้งเริ่มจากการ clone repository แล้วรัน `setup.sh` ซึ่งทำการติดตั้งทุกอย่างในขั้นตอนเดียว ทั้ง Node.js, Python, MCP servers และ skills ทั้งหมด สำหรับการติดตั้งแบบ manual ใช้ `pnpm install` ตามด้วย `npx openclaw onboard` การกำหนดค่าหลักทำผ่านไฟล์ `~/.openclaw/openclaw.json` ซึ่งระบุ gateway mode, plugin configuration (รวมถึง memory-core และ memory-lancedb), และ heartbeat interval สำหรับ long-duration sessions

### บริบทในระบบนิเวศ

ScienceClaw เป็นตัวอย่างที่ชัดเจนของแนวโน้มใน **Claude Code ecosystem** ที่ community นำ agent framework มาสร้างเป็น vertical solution สำหรับกลุ่มผู้ใช้เฉพาะ โดย pattern การออกแบบคล้ายกับ projects อื่นในกลุ่ม domain-specific skills เช่น ui-ux-pro-max-skill หรือ andrej-karpathy-skills ที่เคยถูกศึกษาในบริบทเดียวกัน
จุดที่น่าสนใจเป็นพิเศษคือ ScienceClaw ผลักดัน concept ของ **self-evolving agent** ซึ่งก้าวข้ามแนวทาง "static skill library" ทั่วไปอย่างมีนัยสำคัญ แนวคิดที่ agent สามารถเขียน skill ใหม่ให้ตัวเองได้ at runtime โดยไม่ต้องรอการ update จากผู้พัฒนา เป็นหนึ่งในทิศทางที่ชุมชน agentic AI กำลังให้ความสนใจอย่างกว้างขวาง อย่างไรก็ตาม โปรเจกต์ยังอยู่ในสถานะ early development (3 stars, 25 commits) ดังนั้นหลาย feature ที่อธิบายใน README อาจยังอยู่ระหว่างการพัฒนาหรือเป็น aspirational design มากกว่า production-ready implementation



