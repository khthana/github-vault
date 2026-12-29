---
url: "https://github.com/adithya-s-k/AI-Engineering.academy"
displayName: "AI Engineering Academy"
category: "LLM :: Learning & Resources"
tags:
  - "ai-engineering"
  - "course"
  - "tutorials"
summary: "รวบรวมและจัดระเบียบองค์ความรู้ด้าน Applied AI"
addedDate: "2026-04-29"
---

### **AI Engineering Academy**
**AI Engineering Academy** เป็น repository แบบ open-source ที่มีเป้าหมายในการรวบรวมและจัดระเบียบองค์ความรู้ด้าน Applied AI อย่างเป็นระบบ ภายใต้แนวคิด *"Mastering Applied AI, One Concept at a Time"* โปรเจกต์นี้ไม่ใช่เพียง collection ของ notebook ทั่วไป แต่ถูกออกแบบให้เป็น **structured learning platform** ที่นำพาผู้เรียนตั้งแต่พื้นฐานจนถึงระดับ production-ready ในสาขา AI Engineering โดยเฉพาะ เนื้อหาทั้งหมดเผยแพร่ภายใต้ **MIT License** และเข้าถึงได้ผ่าน website คู่ขนานที่ใช้ชื่อ aiengineering.academy
### ผู้พัฒนาและองค์กรที่อยู่เบื้องหลัง
โปรเจกต์นี้ริเริ่มและดูแลหลักโดย **Adithya S Kolavi** นักพัฒนาและนักวิจัยจากองค์กร **CognitiveLab** ซึ่งเป็น initiative ด้าน AI ของอินเดีย repository ได้รับ star บน GitHub กว่า **2,000 stars** และมีผู้ fork ราว 234 ราย บ่งชี้ถึงการยอมรับในวงชุมชนนักพัฒนา AI โดยมีผู้ร่วมพัฒนา (contributors) ทั้งสิ้น 6 ราย และมีการ commit สะสมกว่า **427 commits** แสดงถึงพัฒนาการของโปรเจกต์อย่างต่อเนื่อง
### สถาปัตยกรรมและโครงสร้างของ Repository
เนื้อหาส่วนใหญ่บรรจุอยู่ในรูปแบบ **Jupyter Notebook** (คิดเป็น 97.7% ของ codebase) และ Python script (1.9%) ซึ่งสะท้อนแนวทาง interactive learning ที่เหมาะกับการเรียนรู้เชิงปฏิบัติ โครงสร้าง directory หลักประกอบด้วยโฟลเดอร์ `docs/` ที่บรรจุเนื้อหาแยกตาม learning path, `assets/` สำหรับ media, และ `archives/` สำหรับเนื้อหาเก่า
ในแง่ของ **documentation infrastructure** โปรเจกต์ใช้ **MkDocs** ร่วมกับ theme **Material for MkDocs** เพื่อ render เนื้อหาจาก Markdown และ Jupyter Notebook ไปเป็น static website ที่สวยงามและค้นหาได้ นอกจากนี้ยังมี script `generate_sitemap.py` สำหรับสร้าง sitemap อัตโนมัติ และไฟล์ `mkdocs.yml` สำหรับกำหนดโครงสร้าง navigation ทั้งหมด
### Learning Paths และเนื้อหาหลัก
เนื้อหาถูกจัดเป็น **6 learning paths** หลักที่เรียงลำดับจากพื้นฐานสู่ขั้นสูง ดังนี้
**Prompt Engineering** เป็นจุดเริ่มต้นของ curriculum ครอบคลุมทั้ง fundamental concepts, zero-shot prompting, few-shot prompting, chain-of-thought, และ advanced techniques เหมาะสำหรับผู้ที่ต้องการเข้าใจกลไกการสื่อสารกับ LLM อย่างมีประสิทธิภาพก่อนจะเข้าสู่หัวข้อที่ซับซ้อนขึ้น
**RAG (Retrieval Augmented Generation)** เป็น module ที่ครอบคลุมที่สุดและเข้มข้นที่สุดของ repository นี้ มีเนื้อหาครบถ้วนตั้งแต่ **RAG from Scratch** ในแบบ 10 บรรทัด ไปจนถึงเทคนิคขั้นสูงอีกกว่า 14 รายการ ได้แก่ BM25 RAG, Hybrid RAG, ReRanker RAG, Sentence Window RAG, Auto Merging RAG, HyDE (Hypothetical Document Embeddings), Query Transformation RAG, Self Query RAG, RAG Fusion, RAPTOR, ColBERT RAG, Graph RAG, Agentic RAG, Vision RAG, และ CAG (Cache Augmented Generation) นอกจากนี้ยังมีหัวข้อย่อยด้านการ evaluate ระบบ RAG โดยใช้ framework อย่าง **RAGAS**, **Deepeval**, และ **TruLens** รวมถึง Observability ผ่าน **Arize Phoenix**
**LLM Fine-tuning** ครอบคลุมทั้ง theory และ hands-on สำหรับเทคนิคการ fine-tune หลักที่ใช้งานจริงในปัจจุบัน ได้แก่ **SFT (Supervised Fine-Tuning)**, **PPO (Proximal Policy Optimization)**, **DPO (Direct Preference Optimization)**, **ORPO (Odds Ratio Preference Optimization)**, และ **GRPO (Group Relative Policy Optimization)** โดยแต่ละเทคนิคมีทั้ง theory document และ notebook ปฏิบัติจริงสำหรับโมเดลต่างๆ ได้แก่ Llama 2, Llama 3, Gemma, Mistral-7B, Mixtral รวมถึง Visual Language Models (VLM) อย่าง Florence2 และ PaliGemma นอกจากนี้ยังมีส่วน **Serverless Fine-tuning** ที่ใช้ platform **Modal** เพื่อ training บน cloud GPU โดยไม่ต้องจัดการ infrastructure เอง
**Deployment** เป็น module ที่อยู่ระหว่างการพัฒนา (Coming Soon) โดยจะครอบคลุม cloud deployment strategies, performance optimization, scaling, และ monitoring
**AI Agents** ครอบคลุม agent architectures, decision-making frameworks, multi-agent systems รวมถึง real-world applications ของระบบ autonomous AI
**Projects** รวบรวม end-to-end implementations ที่ผู้เรียนสามารถนำไปต่อยอดเป็น portfolio ได้จริง
### Tech Stack ที่ใช้ในเนื้อหา
เนื้อหาภายใน repository ใช้ technology ที่เป็นมาตรฐานในงาน AI Engineering ปัจจุบัน โดย **orchestration layer** สำหรับ RAG ใช้ **LlamaIndex** เป็นหลัก, **vector database** ใช้ **Qdrant** ซึ่งรองรับทั้ง dense และ sparse embedding, ส่วน **observability** ใช้ **Arize Phoenix** สำหรับ monitor และ debug ระบบ และ **evaluation** ใช้ RAGAS กับ Deepeval เป็น framework หลัก นอกจากนี้ยังมีการใช้ **Unsloth** และ **Axolotl** สำหรับ efficient fine-tuning, **TRL (Transformer Reinforcement Learning)** สำหรับ SFT trainer และ DPO, รวมถึง **QLora** สำหรับ quantized fine-tuning ที่ประหยัดหน่วยความจำ
### การติดตั้งและเริ่มต้นใช้งาน
เนื่องจาก repository นี้เป็น **learning resource** มากกว่า software package การเริ่มต้นใช้งานจึงทำได้สองช่องทาง ช่องทางแรกคือเข้าถึงผ่าน website aiengineering.academy ซึ่ง render เนื้อหาทั้งหมดพร้อม navigation และ search ในรูปแบบ static site ช่องทางที่สองคือ clone repository ลงเครื่องโดยตรง แล้วติดตั้ง dependencies จากไฟล์ `requirements.txt` จากนั้นสามารถรัน notebook แต่ละ notebook ได้อิสระตามหัวข้อที่สนใจ สำหรับผู้ที่ต้องการ deploy documentation เองสามารถใช้ MkDocs โดยติดตั้ง `mkdocs-material` แล้วรัน `mkdocs serve` เพื่อ host บน local
### บริบทใน Ecosystem และความสำคัญ
AI Engineering Academy อยู่ใน segment เดียวกับ resource อื่นๆ เช่น DeepLearning.AI short courses, fast.ai, และ Hugging Face documentation แต่มีจุดต่างอยู่ที่การรวม **ทั้ง theory และ code implementation ไว้ในที่เดียว** ในรูปแบบ open-source ที่ไม่มีค่าใช้จ่าย โดยเฉพาะ module ด้าน RAG ที่ครอบคลุมเทคนิคหลากหลายมากที่สุดแห่งหนึ่งในระบบนิเวศ open-source ปัจจุบัน
ในแง่ของ **curriculum alignment** โปรเจกต์นี้ตอบรับกับความต้องการของตลาดงานที่ต้องการบุคลากรที่เชี่ยวชาญ practical AI engineering ไม่ใช่เพียงทฤษฎี โดยเฉพาะทักษะด้าน RAG pipeline, fine-tuning, และ agent development ซึ่งเป็นที่ต้องการสูงใน industry ปัจจุบัน ลักษณะ community-driven ของโปรเจกต์ยังเปิดโอกาสให้ผู้เชี่ยวชาญภายนอกร่วม contribute เนื้อหาผ่านกระบวนการ pull request มาตรฐาน ทำให้ curriculum สามารถ update ตามพัฒนาการของ field ได้อย่างต่อเนื่อง
