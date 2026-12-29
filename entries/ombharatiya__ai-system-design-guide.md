---
url: "https://github.com/ombharatiya/ai-system-design-guide"
displayName: "AI System Design Guide"
category: "LLM :: Learning & Resources"
tags:
  - "guide"
  - "system-design"
  - "interview-prep"
  - "ai-agents"
summary: "รวบรวมองค์ความรู้เชิงลึกเกี่ยวกับการออกแบบและสร้าง production AI system อย่างครบวงจร"
addedDate: "2026-05-28"
---

**AI System Design Guide** คือ repository ประเภท "living knowledge base" ที่รวบรวมองค์ความรู้เชิงลึกเกี่ยวกับการออกแบบและสร้าง production AI system อย่างครบวงจร เป้าหมายหลักของโปรเจกต์นี้แบ่งออกเป็นสองมิติคู่ขนาน ได้แก่ การเตรียมความพร้อมสำหรับ technical interview ในระดับ senior/staff engineer และการเป็นเอกสารอ้างอิงสำหรับวิศวกรที่กำลังสร้างระบบ AI ในสภาพแวดล้อม production จริง ลักษณะเด่นที่ทำให้โปรเจกต์นี้แตกต่างจากตำราทั่วไป คือกระบวนการอัปเดตเนื้อหาอย่างต่อเนื่องให้ทันกับ landscape ของโมเดลและ pattern ที่เปลี่ยนแปลงเร็วมาก
### ผู้พัฒนาและชุมชน
โปรเจกต์นี้ริเริ่มและดูแลโดย **Om Bharatiya** นักพัฒนาซอฟต์แวร์ที่เน้นงานด้าน AI systems โดยมีช่องทาง GitHub, Twitter/X และ LinkedIn เป็นช่องทางสื่อสารหลัก repository นี้เปิดรับ contribution จากชุมชน ณ ปัจจุบัน (พฤษภาคม 2026) มียอด star อยู่ที่ 345 และ fork 99 ครั้ง ซึ่งบ่งชี้ถึงการยอมรับในชุมชน AI engineering ในระดับที่น่าสนใจ แม้จะไม่ใช่ระดับ viral เนื้อหาได้รับการอัปเดตล่าสุดในเดือนเมษายน 2026 และเผยแพร่ภายใต้ **MIT License**
### โครงสร้างและสถาปัตยกรรมของเนื้อหา
เนื้อหาทั้งหมดจัดเก็บในรูปแบบไฟล์ Markdown (.md) ที่จัดโครงสร้างเป็น directory หมายเลข ตั้งแต่ `00` ถึง `17` ซึ่งสะท้อน learning path ที่มีการจัดลำดับความรู้อย่างชัดเจน ตั้งแต่พื้นฐานจนถึงหัวข้อขั้นสูง นอกจากนี้ยังมีไฟล์เสริมระดับ root เช่น `GLOSSARY.md`, `PATTERNS.md`, `COURSES.md`, `TRANSITION_GUIDE.md` และ guide เฉพาะทางขนาด 3,000+ บรรทัดสำหรับ AI evaluation
โครงสร้าง module หลักครอบคลุมหัวข้อดังต่อไปนี้ตามลำดับ: `00-interview-prep` สำหรับ question bank และ answer framework, `01-foundations` ว่าด้วย Transformer internals, attention mechanism และ embedding, `02-model-landscape` อธิบาย model ปัจจุบัน เช่น Claude Opus 4.6, GPT-5.4, Gemini 3.1, Llama 4 และ Grok 4 พร้อมข้อมูล pricing ที่มีการระบุวันที่ตรวจสอบ, `03-training-and-adaptation` ครอบคลุม fine-tuning เทคนิค LoRA, DPO และ distillation, `04-inference-optimization` อธิบาย KV cache, PagedAttention และระบบอย่าง vLLM
ในฝั่ง retrieval และ agentic systems, `06-retrieval-systems` เป็น module ที่ลึกที่สุดใน repository ครอบคลุม chunking strategies, vector database, reranking, contextual retrieval, ColBERT, GraphRAG, Agentic RAG และ multimodal RAG ส่วน `07-agentic-systems` อธิบาย MCP 2.0, A2A protocol, multi-agent architecture และ computer-use agents หัวข้อ `08-memory-and-state` กล่าวถึง L1–L3 memory tier และ Mem0 ขณะที่ `09-frameworks-and-tools` ครอบคลุม LangGraph, DSPy, LlamaIndex, Claude Code และ OpenCoder
ส่วนที่เกี่ยวกับ production readiness ประกอบด้วย `11-infrastructure-and-mlops` (GPU cluster, LLMOps, cost management), `12-security-and-access` (RBAC, ABAC, multi-tenant isolation), `13-reliability-and-safety` (guardrails, red-teaming), `14-evaluation-and-observability` (RAGAS, LangSmith, drift detection) และ `15-ai-design-patterns` ซึ่งเป็น pattern catalog พร้อม anti-pattern
### ฟีเจอร์และเนื้อหาที่โดดเด่น
**Case Studies** ใน `16-case-studies` เป็นจุดเด่นของโปรเจกต์นี้ โดยนำเสนอ architecture จริงพร้อม diagram ครอบคลุมโจทย์ที่หลากหลาย เช่น real-time search ที่ต้องการความสดของข้อมูลภายใน 5 นาที, autonomous coding agent ที่ใช้ sandboxing และ self-correction, multi-tenant SaaS ที่ต้องรักษา data isolation ระหว่าง tenant คู่แข่ง (ตัวอย่าง Coca-Cola กับ Pepsi บน infrastructure เดียวกัน), document intelligence สำหรับสัญญา 50,000 ฉบับต่อเดือนด้วย Vision-LLM, recommendation engine สำหรับผู้ใช้ 50 ล้านคน, compliance automation สำหรับ FDA regulation, voice AI ในบริบท healthcare ที่ต้องเป็นไปตาม HIPAA รวมถึง fraud detection ที่ต้องตัดสินใจภายใน 100ms
**AI Evaluation Deep-Dive Guides** เป็น bonus content สองชุดที่มีความยาวรวมกว่า 6,000 บรรทัด ชุดแรกครอบคลุม Arize Phoenix และ Langfuse ชุดที่สองครอบคลุม LangWatch และ Langfuse ทั้งสองชุดกล่าวถึงเทคนิคอย่าง LLM-as-a-Judge, error analysis ด้วย open/axial coding, RAG-specific evals เช่น faithfulness และ context recall, statistical correction ด้วย library `judgy` รวมถึง human annotation best practices
**TRANSITION_GUIDE.md** เป็นเอกสารพิเศษที่ออกแบบมาสำหรับวิศวกรที่ต้องการเปลี่ยน role จาก backend, QA หรือ PM เข้าสู่สายงาน AI engineering โดยเฉพาะ
### เทคโนโลยีที่ repository อ้างถึงและครอบคลุม
โปรเจกต์นี้ไม่ใช่ codebase ที่รันได้ แต่เป็น documentation repository ที่เนื้อหาอ้างอิงเทคโนโลยีจำนวนมาก ในด้าน vector database ครอบคลุม Pinecone, Weaviate, Qdrant และ pgvector ในด้าน LLM serving ครอบคลุม vLLM, TGI (Text Generation Inference) และ Ollama ในด้าน orchestration ครอบคลุม LangGraph, LlamaIndex และ DSPy ในด้าน observability ครอบคลุม LangSmith, LangWatch, Langfuse และ Arize Phoenix ใน cloud infrastructure ครอบคลุม AWS, Azure และ GCP ในด้าน protocol มีเนื้อหาเกี่ยวกับ **MCP (Model Context Protocol)** เวอร์ชัน 2.0 และ **A2A (Agent-to-Agent) protocol** ซึ่งเป็นหัวข้อที่ทันสมัยมากในช่วงต้นปี 2026
### การติดตั้งและการใช้งาน
เนื่องจาก repository นี้เป็น knowledge base ล้วนๆ ไม่มี runtime dependency หรือ installation step ที่ต้องดำเนินการ ผู้ใช้เพียง clone repository ด้วยคำสั่งมาตรฐาน
bash
`git clone https://github.com/ombharatiya/ai-system-design-guide.git`
จากนั้นเปิดไฟล์ `.md` ผ่าน editor ที่รองรับ Markdown rendering หรืออ่านผ่าน GitHub web interface โดยตรง สำหรับผู้ต้องการ learning path ที่มีโครงสร้าง แนะนำให้เริ่มที่ `00-interview-prep` และ `01-foundations` ก่อนจะเข้าสู่หัวข้อที่ตรงกับความสนใจ
### บริบทใน Ecosystem ของ AI Engineering
repository นี้ตอบสนองช่องว่างที่เกิดขึ้นใน AI engineering ecosystem โดยตรง กล่าวคือ ตำราและหนังสือที่พิมพ์ออกมาสำหรับ AI systems มักล้าสมัยก่อนที่จะถึงมือผู้อ่าน เนื่องจาก model ใหม่, pattern ใหม่ เช่น Agentic RAG, flow engineering และ protocol ใหม่ อย่าง MCP และ A2A เกิดขึ้นในอัตราที่เร็วกว่าวงจรการพิมพ์หนังสือมาก
ในแง่ positioning, ai-system-design-guide อยู่ในกลุ่มเดียวกับ resource อย่าง "The System Design Primer" ของ Donne Martin แต่เน้น AI/ML systems โดยเฉพาะ โปรเจกต์นี้มีความเกี่ยวข้องโดยตรงกับ ecosystem ของ production LLM ซึ่งรวมถึง LangChain, LlamaIndex, Anthropic Claude Code, OpenAI Evals framework และ open-source model stack อย่าง Llama รวมถึง tool-use protocol อย่าง MCP ที่ Anthropic ริเริ่มและกำลังได้รับการยอมรับอย่างกว้างขวางในอุตสาหกรรม
สรุปโดยรวม **ombharatiya/ai-system-design-guide** มีคุณค่าสูงสำหรับวิศวกรที่ต้องการทำความเข้าใจ AI system architecture ในเชิง production ตั้งแต่ระดับ internals ของ LLM ไปจนถึงระดับ infrastructure, security, evaluation และ agentic workflow โดยเฉพาะอย่างยิ่งสำหรับผู้ที่กำลังเตรียมตัวสัมภาษณ์งานในสายงาน AI engineering หรือผู้ที่ต้องการ reference ที่ทันสมัยสำหรับการตัดสินใจเชิงสถาปัตยกรรมในโปรเจกต์จริง




