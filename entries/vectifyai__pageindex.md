---
url: "https://github.com/VectifyAI/PageIndex"
displayName: "PageIndex"
category: "RAG :: Frameworks & Tools"
tags:
  - "vectorless-rag"
  - "reasoning"
  - "document-understanding"
summary: "Document Index for Vectorless, Reasoning-based RAG"
addedDate: "2026-04-30"
---

**PageIndex** เป็น open-source framework สำหรับระบบ Retrieval-Augmented Generation (RAG) รูปแบบใหม่ที่พัฒนาโดยทีม **Vectify AI** โดยมี Mingtian Zhang และ Yu Tang เป็นผู้เขียนหลัก โปรเจกต์นี้ได้รับความสนใจอย่างรวดเร็วในชุมชน AI โดยมียอด star บน GitHub เกิน 25,000 และมี fork มากกว่า 2,100 ราย แนวคิดหลักของโปรเจกต์คือการตั้งคำถามต่อกระบวนทัศน์ดั้งเดิมของ RAG ที่พึ่งพา vector database เป็นศูนย์กลาง และเสนอแนวทางเลือกที่ใช้ **reasoning** ของ LLM แทนที่การค้นหาด้วย vector similarity
ชื่อโปรเจกต์ระบุชัดเจนในชื่อ repository ว่าเป็น **"Document Index for Vectorless, Reasoning-based RAG"** ซึ่งสะท้อนปรัชญาการออกแบบที่ต้องการทำให้ระบบ retrieval มีความสามารถในการ "เข้าใจ" เอกสารในลักษณะที่ใกล้เคียงกับผู้เชี่ยวชาญมนุษย์มากขึ้น

---

### ปัญหาที่โปรเจกต์นี้พยายามแก้ไข

ระบบ RAG แบบดั้งเดิมทำงานโดยการแบ่งเอกสารออกเป็น chunk ขนาดเล็ก แปลงแต่ละ chunk เป็น vector embedding แล้วจัดเก็บใน vector database เมื่อผู้ใช้ถามคำถาม ระบบจะแปลงคำถามเป็น vector แล้วค้นหา chunk ที่มีค่า cosine similarity สูงสุด วิธีนี้มีข้อจำกัดเชิงโครงสร้างที่สำคัญ กล่าวคือ **similarity ≠ relevance** การที่ข้อความสองชิ้นมีความใกล้เคียงกันในเชิง semantic ไม่ได้หมายความว่าข้อมูลชิ้นนั้นจะตอบคำถามได้อย่างแม่นยำในบริบทของเอกสารระดับมืออาชีพ เช่น รายงานการเงิน, SEC filings, ตำราวิชาการ หรือเอกสารกฎหมาย
นอกจากนี้ การแบ่ง chunk แบบตายตัวยังทำลาย **hierarchical structure** ของเอกสาร ทำให้ context ที่สำคัญระหว่างหัวข้อและหัวข้อย่อยสูญหายไป ผลลัพธ์ที่ได้จาก vector retrieval จึงมักขาดความสามารถในการอธิบายได้ว่าทำไมชิ้นข้อมูลนั้นจึงถูกเลือกมา ซึ่งวงการ AI วิจารณ์ว่าเป็น "vibe retrieval"

---

### สถาปัตยกรรมและแนวทางการทำงาน

PageIndex ได้รับแรงบันดาลใจจากอัลกอริทึม tree search ของ AlphaGo และเสนอกระบวนการทำงานสองขั้นตอนหลัก ดังนี้
**ขั้นตอนที่ 1: สร้าง Tree Structure Index** ระบบจะวิเคราะห์เอกสาร PDF แล้วสร้างโครงสร้างแบบ **hierarchical tree** ที่มีลักษณะคล้าย "Table of Contents" แต่ถูก optimize สำหรับการใช้งานร่วมกับ LLM แต่ละ node ในต้นไม้ประกอบด้วย `title`, `node_id`, `start_index`, `end_index` ซึ่งอ้างอิงถึงหน้าของเอกสาร, `summary` ที่ LLM สร้างขึ้น และ `nodes` ซึ่งเป็น array ของ child nodes ที่แสดงถึง sub-sections ในเอกสาร โครงสร้างนี้รักษา **semantic hierarchy** ที่แท้จริงของเอกสารไว้โดยไม่มีการตัดแบ่งแบบ arbitrary
**ขั้นตอนที่ 2: Reasoning-based Retrieval ผ่าน Tree Search** เมื่อมีคำถามเข้ามา แทนที่จะค้นหาด้วย vector similarity ระบบจะให้ LLM ทำ **tree search** โดย reason ผ่านโครงสร้าง index เพื่อตัดสินใจว่า node ใดมีความ relevant กับคำถาม กระบวนการนี้จำลองพฤติกรรมของผู้เชี่ยวชาญที่อ่านสารบัญก่อน แล้วนำทางไปยังส่วนที่เกี่ยวข้องโดยใช้ความเข้าใจในโครงสร้างของเอกสาร

---

### เทคโนโลยีที่ใช้

โปรเจกต์นี้เขียนด้วยภาษา **Python 100%** และรองรับ multi-LLM ผ่าน **LiteLLM** ซึ่งเป็น abstraction layer ที่ทำให้ผู้ใช้สามารถสลับใช้ LLM providers ต่าง ๆ ได้โดยเปลี่ยนเพียง environment variable โดย default ระบบใช้ model `gpt-4o-2024-11-20` ของ OpenAI แต่สามารถกำหนดค่า `--model` ให้ใช้ providers อื่นที่ LiteLLM รองรับได้
สำหรับ agentic use case โปรเจกต์มี integration กับ **OpenAI Agents SDK** ซึ่งช่วยให้สามารถสร้าง agentic RAG pipeline ที่ agent สามารถเรียกใช้ PageIndex เป็น tool ได้ นอกจากนี้ยังรองรับ **Vision-based RAG** สำหรับกรณีที่ไม่ต้องการทำ OCR โดยส่ง page image โดยตรงเข้าสู่ LLM ที่รองรับ multimodal input

---

### ฟีเจอร์หลักและจุดเด่น

**No Vector DB** คือจุดเด่นที่สำคัญที่สุดของโปรเจกต์ ระบบไม่ต้องการ infrastructure ของ vector database เช่น Pinecone, Weaviate หรือ Qdrant ซึ่งลด operational complexity ลงได้มาก **No Chunking** หมายความว่าเอกสารถูกจัดระเบียบตามโครงสร้างธรรมชาติ ไม่ใช่การตัดแบ่งแบบ arbitrary ตามขนาด token
**Explainability และ Traceability** เป็นข้อได้เปรียบสำคัญอีกประการหนึ่ง เนื่องจาก retrieval ทำงานผ่าน reasoning ที่มีโครงสร้าง ผลลัพธ์แต่ละชิ้นจึงสามารถอ้างอิงกลับไปยัง page และ section ที่เฉพาะเจาะจงในเอกสารต้นฉบับได้ ต่างจาก vector similarity ที่ผลลัพธ์มีความ opaque
ในด้าน **performance** ระบบ Mafin 2.5 ซึ่งเป็น product ที่สร้างบน PageIndex ทำคะแนนได้ 98.7% บน FinanceBench benchmark ซึ่งเป็น benchmark มาตรฐานสำหรับการประเมิน financial document QA ระดับ state-of-the-art

---

### การติดตั้งและการใช้งาน

การติดตั้งทำได้โดยตรงจาก repository โดยไม่ต้องการ dependencies ที่ซับซ้อน ขั้นตอนหลักมีเพียงสามส่วน ได้แก่ การติดตั้ง Python packages ผ่านคำสั่ง `pip3 install --upgrade -r requirements.txt`, การตั้งค่า LLM API key ใน `.env` file (เช่น `OPENAI_API_KEY`), และการรันสคริปต์หลักด้วยคำสั่ง `python3 run_pageindex.py --pdf_path /path/to/document.pdf`
ระบบมี optional parameters สำหรับปรับแต่งพฤติกรรม เช่น `--model` สำหรับเลือก LLM, `--toc-check-pages` สำหรับกำหนดจำนวนหน้าที่จะสแกนหา table of contents ที่มีอยู่แล้ว, `--max-pages-per-node` และ `--max-tokens-per-node` สำหรับควบคุมขนาดของแต่ละ node ในต้นไม้ นอกจาก PDF แล้ว ยังรองรับ Markdown input ผ่าน flag `--md_path` โดยระบบจะใช้ heading syntax (`#`, `##`, `###`) เป็นตัวกำหนดระดับของ hierarchy

---

### บริบทใน Ecosystem ที่เกี่ยวข้อง

PageIndex อยู่ใน ecosystem ของ **agentic RAG** ซึ่งเป็นกระแสวิจัยและพัฒนาที่กำลังเติบโตอย่างรวดเร็ว โดยเน้นการใช้ LLM ไม่ใช่เพียงเพื่อสร้างคำตอบ แต่ยังใช้เพื่อ navigate และ retrieve ข้อมูลด้วยตัวเองอีกด้วย โปรเจกต์นี้อยู่ในกลุ่มเดียวกับแนวคิดอย่าง LlamaIndex ซึ่งก็ใช้ tree structure สำหรับ indexing เช่นกัน แต่ PageIndex เน้นจุดยืนที่ชัดเจนกว่าในการปฏิเสธ vector search อย่างสมบูรณ์
ในแง่ของ deployment options โปรเจกต์รองรับสามรูปแบบคือ **self-host** บน local machine, **cloud service** ผ่าน chat platform และ API ที่ทีมพัฒนาให้บริการ, และ **enterprise** deployment แบบ private หรือ on-premises สำหรับองค์กรที่มีข้อกำหนดด้านความปลอดภัยของข้อมูล ทั้งนี้ยังมี **MCP (Model Context Protocol)** integration สำหรับผู้ที่ต้องการเชื่อม PageIndex เข้ากับ AI assistant ผ่านมาตรฐานของ Anthropic
โปรเจกต์นี้มีความเกี่ยวข้องเป็นพิเศษสำหรับ use case ที่เอกสารมีโครงสร้างลำดับชั้นที่ซับซ้อน เนื้อหาต้องการ domain expertise เพื่อประเมินความ relevance, และความถูกต้องของคำตอบมีผลกระทบสูง เช่น การวิเคราะห์เอกสารการเงิน, การอ่านข้อสัญญากฎหมาย หรือการศึกษาตำราวิชาการที่มีความยาวเกินขีดจำกัด context window ของ LLM