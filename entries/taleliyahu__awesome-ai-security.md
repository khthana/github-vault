---
url: "https://github.com/TalEliyahu/Awesome-AI-Security"
displayName: "Awesome AI Security"
category: "Cyber Security :: Learning & Resources"
tags:
  - "awesome-list"
  - "ai-security"
summary: "คลังทรัพยากรความมั่นคงปลอดภัยสำหรับระบบ AI"
addedDate: "2026-05-08"
---

**Awesome AI Security** คือ repository ประเภท **curated list** บน GitHub ที่รวบรวมทรัพยากรคุณภาพสูงเกี่ยวกับความมั่นคงปลอดภัยของระบบ AI ไว้อย่างเป็นระบบ ครอบคลุมมาตรฐาน กรอบการทำงาน เครื่องมือ datasets งานวิจัย และแหล่งการศึกษา โปรเจกต์นี้ได้รับ badge อย่างเป็นทางการจาก **Awesome List** ซึ่งเป็นเครือข่าย curated list ที่มีมาตรฐานคุณภาพเป็นที่ยอมรับในชุมชน open-source ในขณะที่เขียนบทความนี้ repository มีผู้ติดตาม (star) กว่า 563 รายและถูก fork ไปแล้ว 84 ครั้ง พร้อมประวัติ commit สะสมถึง 688 ครั้ง ซึ่งสะท้อนถึงความต่อเนื่องในการดูแลรักษา
### ผู้พัฒนาและองค์กรที่อยู่เบื้องหลัง
ผู้สร้างและดูแลหลักของโปรเจกต์คือ **Tal Eliyahu** นักวิจัยและผู้เชี่ยวชาญด้าน AI Security ที่เป็นผู้ก่อตั้งชุมชน **AISecHub** ซึ่งดำเนินงานผ่านกลุ่ม LinkedIn และช่องทาง Twitter/X โดย AISecHub มีผู้ติดตามบน Medium กว่า 3,200 คน Eliyahu ยังเผยแพร่ newsletter รายเดือนชื่อ **Adversarial AI Digest** และชุดบทความ "AI Security Research" ที่สรุปงานวิจัยล่าสุดในสาขานี้เป็นประจำ โปรเจกต์ดังกล่าวได้รับการสนับสนุน (sponsor) จาก **InnovGuard** บริษัทที่ปรึกษาด้าน Technology Risk และ Cybersecurity
### โครงสร้างเนื้อหาและสถาปัตยกรรมข้อมูล
ต่างจาก repository ที่มี codebase, Awesome AI Security จัดระเบียบเนื้อหาในรูปแบบ **Markdown-based knowledge base** โดยแบ่งเป็นไฟล์หลายไฟล์ตามหมวดหมู่ ได้แก่ `README.md` ซึ่งเป็นเนื้อหาหลัก, `AGENTS.md` สำหรับเนื้อหาเฉพาะด้าน agentic AI security, `Research_Papers.md` รวมงานวิจัย, `Reports.md` สำหรับรายงานอุตสาหกรรม, `Taxonomy.md` สำหรับการจำแนกประเภทภัยคุกคาม, `Conferences.md` รายการการประชุมวิชาการ, `Feeds_Dataset.md` รายการแหล่งข้อมูล, `Survey.md` รวม survey papers และ `MCP_Servers.md` สำหรับเนื้อหาเกี่ยวกับ Model Context Protocol โดยเฉพาะ โครงสร้างนี้ทำให้ผู้ใช้สามารถนำทางตามความสนใจเฉพาะได้โดยไม่ต้องอ่าน README ทั้งหมด
### หมวดหมู่เนื้อหาหลัก
### กรอบการกำกับดูแลและมาตรฐาน
โปรเจกต์รวบรวม **Governance & Management Frameworks** จากหน่วยงานชั้นนำระดับโลก ได้แก่ NIST AI Risk Management Framework (AI RMF), ISO/IEC 42001, Google Secure AI Framework (SAIF), และ OWASP AI Maturity Assessment (AIMA) สำหรับด้าน **Controls & Verification Standards** มีทั้ง OWASP LLM Security Verification Standard (LLMSVS), OWASP Artificial Intelligence Security Verification Standard (AISVS) และ CSA AI Controls Matrix (AICM) ซึ่งครอบคลุม 243 control objectives ใน 18 domains พร้อม mapping ไปยัง ISO 42001, ISO 27001 และ NIST AI RMF 1.0 นอกจากนี้ยังรวม **Top 10 Lists** ที่สำคัญ ได้แก่ OWASP Top 10 for LLM Applications, OWASP Top 10 for Agentic Applications 2026, CSA MCP Client Top 10 และ CSA MCP Server Top 10
### เครื่องมือ (Tools)
ส่วนเครื่องมือมีเกณฑ์คัดกรองที่ชัดเจน โดยเครื่องมือ open-source จะได้รับการรวมก็ต่อเมื่อมี GitHub stars มากกว่า **220 ดาว**, มีการ maintenance ในช่วง 12 เดือนที่ผ่านมา และมีผู้ร่วมพัฒนาอย่างน้อย 3 คน เนื้อหาในหมวดนี้จัดตามหน้าที่ ได้แก่
**Prompt Injection Detection & Mitigation** สำหรับตรวจจับและป้องกัน prompt injection ทั้งแบบ direct และ indirect
**Jailbreak & Policy Enforcement (Guardrails)** ประกอบด้วย NVIDIA NeMo Guardrails, LLM Guard, Meta Llama Guard, LlamaFirewall, Code Shield และ Guardrails AI ซึ่งทำหน้าที่บังคับใช้นโยบายความปลอดภัยที่ runtime
**Model Artifact Scanners** เช่น ModelScan, Fickling และ picklescan สำหรับวิเคราะห์ไฟล์ model ที่ serialize แล้วเพื่อหา unsafe deserialization และ embedded code ที่เป็นอันตราย
**Agent Tooling and MCP Security** ครอบคลุมเครื่องมืออย่าง MCP Inspector, mcp-scan และ ToolHive สำหรับตรวจสอบ MCP server configurations และป้องกัน tool poisoning
**Red-Teaming Harnesses** รวม PyRIT (Azure), AgentDojo, PentestGPT, FuzzyAI, GPTFuzz, garak (NVIDIA), Agentic Security และ promptfoo สำหรับทดสอบความปลอดภัยแบบอัตโนมัติ
**Confidential & Verifiable Inference** เช่น Phala, dstack และ OpenPCC ที่ใช้ Trusted Execution Environment (TEE) สำหรับ inference ที่ปลอดภัยด้วย hardware attestation
**Sensitive Data Leak Prevention** อาทิ Microsoft Presidio สำหรับตรวจจับและลบ PII/PHI ก่อนและหลังการประมวลผลด้วย LLM
### Attack & Defense Matrices
หมวดนี้รวม **MITRE ATLAS** ซึ่งเป็น adversarial TTP matrix สำหรับภัยคุกคามต่อระบบ AI, **GenAI Attacks Matrix** ที่ครอบคลุม TTPs เฉพาะสำหรับ GenAI applications และ copilots, **MCP Security TTPs** และ **AIDEFEND** ซึ่งเป็น interactive defensive countermeasures knowledge base ที่ map การป้องกันไปยัง MITRE ATLAS, MAESTRO และ OWASP LLM risks
### Datasets
โปรเจกต์จัดหมวด datasets ตามการใช้งาน ครอบคลุม **Phishing datasets** เช่น PhishTank, OpenPhish และ PhreshPhish ที่มีตัวอย่างถึง 372,000 รายการ, **Secure Code & Vulnerability Detection datasets** เช่น Devign, DiverseVul, Big-Vul, CVEfixes และ NIST SARD ที่มีมากกว่า 450,000 test cases ใน 150+ CWE, **Jailbreak datasets**, **Prompt Injection datasets** และ **System Prompts datasets** นอกจากนี้ยังรวม **CTF Challenge benchmarks** เช่น InterCode-CTF, NYU CTF Bench และ CyBench สำหรับประเมินความสามารถด้านความปลอดภัยของ AI agents
### หมวดอื่นที่สำคัญ
ส่วน **Agentic Systems** รวมมาตรฐานและ pattern เฉพาะสำหรับ agentic AI อาทิ OWASP Agent Observability Standard (AOS), OWASP Securing Agentic Applications Guide และ CSA Secure Agentic System Design ส่วน **Supply Chain Security** ครอบคลุม AI Bill of Materials (AIBOM) และเครื่องมือตรวจสอบ provenance ของ model และ dataset ขณะที่ส่วน **Threat Modeling** รวมแนวทางจาก OWASP, AWS และ Microsoft สำหรับวิเคราะห์ภัยคุกคามในระบบ AI/ML นอกจากนี้ยังมีส่วน **Videos & Playlists** ที่ curator รวบรวม playlist รายเดือนจาก YouTube ครอบคลุมการบรรยายและ demos ด้าน AI security
### การติดตั้งและการใช้งาน
โปรเจกต์นี้ไม่มี dependency หรือขั้นตอนการติดตั้งในรูปแบบซอฟต์แวร์ทั่วไป เนื่องจากเป็น documentation repository การใช้งานหลักทำผ่านการเข้าถึง GitHub repository โดยตรง ผู้ที่ต้องการมีส่วนร่วมสามารถศึกษา `CONTRIBUTING.md` ซึ่งกำหนดเกณฑ์คุณภาพสำหรับการส่ง pull request เช่น เกณฑ์ 220+ stars สำหรับ open-source tools เกณฑ์ด้าน maintenance และจำนวน contributor รวมทั้งแนวทางการจัดหมวดหมู่ที่ถูกต้อง สำหรับผู้ต้องการติดตามการอัปเดต สามารถ watch repository บน GitHub หรือสมัคร newsletter **Adversarial AI Digest** บน LinkedIn
### บริบทในระบบนิเวศ (Ecosystem Context)
Awesome AI Security ดำรงอยู่ในจุดตัดระหว่างสาขา **AI Safety**, **Adversarial Machine Learning** และ **Cybersecurity** ซึ่งกำลังบรรจบกันอย่างรวดเร็วในช่วง 2024–2026 โปรเจกต์นี้มีจุดเด่นเหนือ curated list ทั่วไปตรงที่ให้ความสนใจเป็นพิเศษกับสองประเด็นที่เกิดใหม่ ได้แก่ **Agentic AI Security** และ **MCP (Model Context Protocol) Security** ซึ่งสะท้อนถึงวิวัฒนาการของภัยคุกคามที่เปลี่ยนจากการโจมตีโมเดลเดี่ยวมาสู่การโจมตีระบบ multi-agent และ tool-calling pipelines
ในด้านความสัมพันธ์กับ ecosystem ที่กว้างขึ้น โปรเจกต์นี้เชื่อมโยงอย่างใกล้ชิดกับ **OWASP GenAI Security Project**, **MITRE ATLAS**, **CSA AI Safety Initiative** และ **NIST AI RMF** ซึ่งเป็นองค์กรหลักที่กำหนดมาตรฐานสาขานี้ การที่ repository อ้างอิงมาตรฐานจากองค์กรเหล่านี้และอัปเดตอย่างต่อเนื่องกว่า 688 commits ทำให้ทำหน้าที่เป็น **living index** มากกว่า snapshot ณ เวลาใดเวลาหนึ่ง สำหรับนักวิจัย ผู้ปฏิบัติงานด้านความปลอดภัย และองค์กรที่กำลังสร้าง AI governance program โปรเจกต์นี้จึงเป็นจุดเริ่มต้นที่ครอบคลุมและได้รับการดูแลโดยชุมชนในสาขาที่เปลี่ยนแปลงเร็วมาก
