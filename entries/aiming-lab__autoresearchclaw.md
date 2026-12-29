---
url: "https://github.com/aiming-lab/AutoResearchClaw"
displayName: "AutoResearchClaw"
category: "Research & Writing"
tags:
  - "research-automation"
  - "openclaw"
summary: "framework สำหรับ autonomous research automation"
addedDate: "2026-05-08"
---

**AutoResearchClaw** คือ framework สำหรับ autonomous research automation ที่ออกแบบมาเพื่อแปลงแนวคิดการวิจัยของผู้ใช้ให้กลายเป็นบทความวิชาการฉบับสมบูรณ์โดยไม่ต้องอาศัยการแทรกแซงจากมนุษย์ในระหว่างกระบวนการ สโลแกนหลักของโปรเจกต์คือ "Chat an Idea. Get a Paper." ซึ่งสะท้อนให้เห็นว่าผู้ใช้เพียงป้อนหัวข้อวิจัยผ่าน command line หรือ chat interface แล้วระบบจะดำเนินการทุกขั้นตอนตั้งแต่การสืบค้นวรรณกรรม การออกแบบการทดลอง การรันโค้ด ไปจนถึงการเขียนและส่งออกเป็น LaTeX ที่พร้อม compile สำหรับ conference อย่าง NeurIPS, ICML และ ICLR
โปรเจกต์นี้พัฒนาโดยทีมวิจัยจาก **aiming-lab** ซึ่งประกอบด้วยนักวิจัยหลายคน ได้แก่ Jiaqi Liu, Peng Xia, Siwei Han และคณะ โดยมีสถาบันที่เกี่ยวข้องหลายแห่ง ณ เดือนพฤษภาคม 2026 repository นี้มียอด star มากกว่า 6,400 และมี fork กว่า 644 รายการ สะท้อนความสนใจจากชุมชนนักวิจัยและนักพัฒนาในวงกว้าง
### ผู้พัฒนาและบริบทการเกิดขึ้น
AutoResearchClaw เป็นส่วนหนึ่งของกระแส automated scientific discovery ที่ได้รับแรงบันดาลใจจากงานสำคัญสามชิ้น ได้แก่ **AI Scientist** ของ Sakana AI ซึ่งเป็น pioneer ในสายงานนี้, **AutoResearch** ของ Andrej Karpathy ในด้าน end-to-end automation และ **FARS** (Fully Automated Research System) ของ Analemma AI ทีมพัฒนาได้นำแนวคิดเหล่านั้นมาต่อยอดและเพิ่มความสามารถด้าน self-healing, multi-agent debate, และ cross-run learning เข้าไปเพื่อสร้างระบบที่ robust มากขึ้นในทางปฏิบัติ
### สถาปัตยกรรมและเทคโนโลยีหลัก
### Pipeline แบบ 23 ขั้นตอนใน 8 Phase
หัวใจสำคัญของ AutoResearchClaw คือ **pipeline 23 stage** ที่แบ่งออกเป็น 8 phase ดังนี้
**Phase A (Research Scoping)** ทำหน้าที่วิเคราะห์และสลายหัวข้อวิจัยให้กลายเป็น structured problem tree พร้อม research questions รวมถึง auto-detection ของ hardware (NVIDIA CUDA, Apple MPS, หรือ CPU) เพื่อปรับกลยุทธ์การ generate code ให้เหมาะสม
**Phase B (Literature Discovery)** ดำเนินการสืบค้นงานวิชาการจาก 3 แหล่งข้อมูลจริง ได้แก่ **OpenAlex**, **Semantic Scholar** และ **arXiv** โดยใช้ query expansion และ deduplication เพื่อให้ได้รายการ reference ที่แท้จริงและไม่ซ้ำกัน ซึ่งแตกต่างจากระบบอื่นที่มักสร้าง reference ปลอม (hallucinated references)
**Phase C (Knowledge Synthesis)** จัดกลุ่มผลการค้นหา ระบุ research gap และสร้าง testable hypotheses ผ่านกระบวนการ **multi-agent debate** ที่ใช้ LLM หลาย agent โต้แย้งมุมมองกันเพื่อให้ได้ hypothesis ที่รอบคอบ
**Phase D–E (Experiment Design & Execution)** สร้างโค้ด Python ที่ตระหนักถึง hardware tier แล้วรันใน sandbox environment ระบบมีกลไก self-healing ที่ตรวจจับข้อผิดพลาดอย่าง NaN/Inf และ runtime bug จากนั้นส่งโค้ดกลับไปให้ LLM ซ่อมแซมโดยอัตโนมัติ สูงสุด 10 รอบ
**Phase F (Analysis & Decision)** เป็นจุดวิกฤตที่ Stage 15 จะตัดสินใจว่าควร **PROCEED** ต่อ, **REFINE** (ปรับพารามิเตอร์และ loop กลับ Stage 13), หรือ **PIVOT** (เปลี่ยนทิศทางวิจัยและ loop กลับ Stage 8) โดย artifact ทุกชิ้นถูก version ไว้อัตโนมัติ
**Phase G–H (Writing & Finalization)** เขียนบทความแบบ section-by-section ในความยาว 5,000–6,500 คำ ผ่าน multi-agent peer review ที่ตรวจสอบความสอดคล้องระหว่าง methodology และ evidence จากนั้นส่งออกเป็น LaTeX ตาม conference template พร้อมตรวจสอบ citation ในรอบสุดท้ายผ่าน **4-layer verification** (arXiv ID, CrossRef/DataCite DOI, Semantic Scholar title match, และ LLM relevance scoring)
### Sandbox และ Execution Environment
ระบบรองรับ execution mode หลายรูปแบบ ได้แก่ `sandbox` (local Python venv), `docker` (container พร้อม network policy), และ `ssh_remote` (สำหรับ GPU server ภายนอก) ในกรณีที่การทดลองมีความซับซ้อนสูง ระบบจะส่งต่องานไปยัง **OpenCode Beast Mode** ซึ่งเป็น external coding agent ที่สามารถสร้าง multi-file project พร้อม custom architecture, training loops และ ablation studies ได้โดยอัตโนมัติ
### MetaClaw: Cross-Run Self-Learning
ความสามารถที่โดดเด่นที่สุดอย่างหนึ่งคือการผสานกับ **MetaClaw** framework ซึ่งทำให้ pipeline มีคุณสมบัติ **self-evolving** หลังจากแต่ละ run ระบบจะ extract lessons จาก failure และ warning แปลงเป็น skill file แล้ว inject เข้าไปใน LLM prompt ของทุก stage ในการ run ครั้งต่อไป ผลการทดลอง A/B แสดงให้เห็นว่าการใช้ MetaClaw ลด stage retry rate ลง 24.8%, ลด refine cycle ลง 40.0% และเพิ่ม overall robustness score ขึ้น 18.3%
### ฟีเจอร์หลัก
**Citation Integrity** เป็นหนึ่งในจุดเน้นสำคัญ ระบบไม่ยอมรับ reference ที่ hallucinate และจะตรวจสอบทุก citation ผ่าน 4 layer ก่อนที่จะรวมไว้ในบทความ reference ที่ไม่ผ่านการตรวจสอบจะถูกลบออกอัตโนมัติ
**Quality Gates** มี 3 จุดใน Stage 5, 9 และ 20 ที่ระบบจะหยุดรอการยืนยันจากมนุษย์ก่อนดำเนินการต่อ หากต้องการให้ระบบทำงานอัตโนมัติเต็มรูปแบบสามารถใช้ flag `--auto-approve` ได้ และหากผู้ใช้ปฏิเสธที่ gate ใด pipeline จะ rollback กลับไปยังจุดก่อนหน้า
**Sentinel Watchdog** เป็น background process ที่ตรวจสอบคุณภาพตลอดเวลา ครอบคลุม NaN/Inf detection ใน experiment output, ความสอดคล้องระหว่างเนื้อหา paper กับ evidence, citation relevance scoring และการป้องกัน anti-fabrication
**Output ที่ครบถ้วน** ได้แก่ `paper_draft.md`, `paper.tex` (LaTeX), `references.bib`, `verification_report.json`, experiment runs พร้อมโค้ดและ metrics, charts พร้อม error bars, `reviews.md` จาก multi-agent peer review, evolution logs และ deliverables folder ที่พร้อม upload ขึ้น Overleaf
### ACP และการรองรับ AI Agent หลากหลาย
AutoResearchClaw รองรับ **ACP (Agent Client Protocol)** ซึ่งทำให้ pipeline ไม่ผูกติดกับ API key ของ LLM provider ใดโดยตรง แต่สามารถใช้ coding agent ใดก็ได้ที่รองรับ ACP เช่น **Claude Code** (Anthropic), **Codex CLI** (OpenAI), **Gemini CLI** (Google), **OpenCode** (SST) และ **Kimi CLI** (Moonshot) โดย agent เหล่านี้จะรักษา session เดียวกันตลอด 23 stage ผ่าน library ชื่อ `acpx`
นอกจากนี้ยังมี **OpenClaw Bridge** ที่ให้ความสามารถเสริม 6 ด้าน ได้แก่ scheduled research runs ผ่าน cron, progress notifications ผ่าน Discord/Slack/Telegram, cross-session knowledge persistence, parallel sub-sessions spawning, live web search ระหว่าง literature review และ browser-based paper collection
### การติดตั้งและการใช้งาน
การติดตั้งพื้นฐานใช้ Python 3.11 ขึ้นไปและทำผ่าน pip:
bash
`git clone https://github.com/aiming-lab/AutoResearchClaw.git<br>cd AutoResearchClaw<br>python3 -m venv .venv && source .venv/bin/activate<br>pip install -e .<br>researchclaw setup<br>researchclaw init`
คำสั่ง `setup` จะตรวจสอบ dependency อย่าง Docker และ LaTeX รวมถึงติดตั้ง OpenCode Beast Mode ส่วน `init` จะสร้าง `config.arc.yaml` แบบ interactive โดย minimum configuration ที่จำเป็นมีเพียง project name, research topic, LLM endpoint, API key และ primary model เท่านั้น
Configuration ทำผ่าน YAML และรองรับการปรับแต่งละเอียดในทุกมิติ ตั้งแต่ `experiment.time_budget_sec` สำหรับจำกัดเวลา sandbox, `experiment.max_iterations` สำหรับ optimization loop, ไปจนถึง `export.target_conference` สำหรับกำหนด LaTeX template ที่ต้องการ
### บริบทใน Ecosystem
AutoResearchClaw วางตำแหน่งตัวเองใน ecosystem ของ **agentic AI research tools** ที่กำลังเติบโตอย่างรวดเร็วในปี 2025–2026 โปรเจกต์นี้ผสานแนวคิดจาก agentic coding (Claude Code, OpenCode), multi-agent systems, automated scientific discovery และ self-evolving AI เข้าด้วยกัน และเป็น **OpenClaw-compatible service** ซึ่งหมายความว่าผู้ที่ใช้ OpenClaw เป็น AI assistant สามารถสั่งให้ทำวิจัยได้เพียงพิมพ์ข้อความภาษาธรรมชาติโดยไม่ต้อง configure อะไรด้วยตนเอง
จุดแตกต่างที่สำคัญของ AutoResearchClaw เมื่อเทียบกับระบบ AI Scientist รุ่นก่อนหน้าคือการเน้น **citation integrity** อย่างเข้มข้น, การมี **PIVOT loop** ที่ช่วยให้ระบบเปลี่ยนทิศทางวิจัยได้เองเมื่อ hypothesis ไม่ผ่าน และการมี **cross-run self-learning** ผ่าน MetaClaw ที่ทำให้ระบบพัฒนาขึ้นเรื่อยๆ จากประสบการณ์สะสม ซึ่งทั้งสามประการนี้แก้ปัญหาที่พบบ่อยใน automated research systems รุ่นก่อน อันได้แก่ reference ปลอม, pipeline ที่ล้มเหลวซ้ำในลักษณะเดิม และความไม่สามารถปรับตัวเมื่อผลทดลองไม่เป็นไปตามคาด
