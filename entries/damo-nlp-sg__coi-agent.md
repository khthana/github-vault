---
url: "https://github.com/DAMO-NLP-SG/CoI-Agent"
displayName: "CoI-Agent"
category: "Research & Writing"
tags:
  - "research-automation"
  - "research-papers"
summary: "Chain-of-Ideas Agent สำหรับการสร้าง Research Idea อัตโนมัติด้วย LLM"
addedDate: "2026-05-08"
---

**CoI-Agent** (Chain-of-Ideas Agent) คือ framework สำหรับ LLM-based agent ที่ออกแบบมาเพื่อสร้าง research idea ใหม่อย่างเป็นระบบ โดยใช้กลไกการจัดระเบียบ literature ในรูปแบบ **chain structure** แทนการนำเสนองานวิชาการแบบกอง (flat retrieval) ซึ่งเป็นข้อจำกัดหลักของวิธีการก่อนหน้า โปรเจกต์นี้เป็น official implementation ของงานวิจัยชื่อ "Chain of Ideas: Revolutionizing Research via Novel Idea Development with LLM Agents" ตีพิมพ์เป็น preprint บน arXiv (arXiv:2410.13185) ในปี 2024
### ผู้พัฒนาและองค์กรเบื้องหลัง
งานนี้ถูกพัฒนาโดยทีมวิจัยจาก **DAMO Academy ของ Alibaba Group** สิงคโปร์ (DAMO-NLP-SG) ร่วมกับนักวิจัยจาก Zhejiang University และ University of Science and Technology of China โดยมี **Lidong Bing** เป็น corresponding author ทีมวิจัยระบุว่างานส่วนหนึ่งเกิดขึ้นระหว่างที่ Long Li ร่วมงานในฐานะ intern ที่ Alibaba DAMO Academy repository มีดาวบน GitHub กว่า 509 ดาว และมีการเผยแพร่ online demo บน Hugging Face Spaces
### ปัญหาที่โปรเจกต์มุ่งแก้ไข
วิธีการ idea generation ที่ผ่านมามีสองแนวทางหลัก คือ การ prompt LLM อย่างตรงไปตรงมา (trivial prompting) และการนำ literature จำนวนมากใส่เข้าไปใน context โดยตรง (**Vanilla RAG**) ปัญหาของ Vanilla RAG คือ LLM ถูก expose กับ papers ที่ไม่เกี่ยวข้อง ทำให้เกิดความสับสนทางแนวคิด เช่น การนำ GraphGPT ซึ่งเป็น fine-tuning method มาปะปนกับ GoT ซึ่งเป็น prompting method โดย CoI-Agent แก้ปัญหานี้ด้วยการให้ LLM เห็น **เส้นพัฒนาการของงานวิจัย** ตามลำดับเวลาและความสัมพันธ์เชิงแนวคิด แทนที่จะเห็นเพียงกลุ่มงานที่ retrieved มาแบบไม่มีโครงสร้าง
### สถาปัตยกรรมและ Pipeline หลัก
กระบวนการทำงานของ CoI-Agent แบ่งออกเป็นสามขั้นตอนหลัก ดังนี้
**Stage 1: CoI Construction** คือขั้นตอนสร้าง chain of ideas จาก literature ที่มีอยู่ ระบบเริ่มต้นด้วยการให้ LLM สร้าง query หลายชุดที่ครอบคลุม K มุมมองของ research topic ที่กำหนด จากนั้นแต่ละ query ถูกใช้ค้นหา **anchor paper** ผ่าน Semantic Scholar API ซึ่งทำหน้าที่เป็นจุดยึดหลักของ chain การสร้าง chain มีทั้ง **forward extension** ซึ่งติดตามงานที่อ้างอิง anchor paper เป็นทอด ๆ โดยใช้ **text-embedding-3-large** ของ OpenAI วัด cosine similarity เพื่อคัดเลือกงานที่เกี่ยวข้องที่สุด และ **backward extension** ซึ่งให้ LLM อ่าน full paper แล้วระบุ references ที่ anchor paper อ้างถึงโดยตรง เพื่อย้อนกลับไปยังงานต้นกำเนิดของแนวคิด การสร้าง chain ในสองทิศทางนี้ทำให้ได้ **K branches ของ CoI** ซึ่งแต่ละ branch แสดงพัฒนาการของงานวิจัยในมุมมองที่แตกต่างกัน
**Stage 2: Idea Generation** คือขั้นตอนสร้าง idea ใหม่จาก CoI ที่สร้างได้ LLM ถูก prompt ด้วย chain ของ ideas, แนวโน้มพัฒนาการ (trends), และ **key entities** ที่ extracted จากงานแต่ละชิ้น (เช่น datasets, baseline models) เพื่อ predict **future trend** ก่อน จากนั้นจึงค่อย ๆ consolidate idea โดยเรียงลำดับจาก motivation → novelty assessment → methodology ตามแบบนักวิจัยมนุษย์ นอกจากนี้ยังมี **novelty-checker agent** ที่ทำหน้าที่ retrieve งานที่เกี่ยวข้องและตรวจสอบว่า idea ที่สร้างขึ้นมีความใหม่เพียงพอ หาก similarity สูงเกินไปจะวนรอบ generate ใหม่ ในขั้นสุดท้ายระบบจะเปรียบเทียบ ideas จากทุก branch แบบ pairwise เพื่อคัดเลือก idea ที่มี winning rate สูงสุด
**Stage 3: Experiment Design** คือขั้นตอนออกแบบแผนทดลองสำหรับ idea ที่คัดเลือก LLM ถูก prompt ด้วย experiment designs จากงานใน CoI เป็น few-shot examples และใช้ **review agent** ตรวจสอบความชัดเจนและความครอบคลุมของแผน เช่น ว่าระบุ datasets และ models ครบถ้วนหรือไม่ ก่อนส่งออกเป็น final experiment design
### Technology Stack และการพึ่งพา External Services
ฝั่ง LLM นั้นรองรับทั้ง **Azure OpenAI** และ **OpenAI API** โดยตรง และแยก model ออกเป็นสองระดับคือ `MAIN_LLM_MODEL` สำหรับงานที่ต้องการความสามารถสูง (แนะนำ GPT-4o) และ `CHEAP_LLM_MODEL` สำหรับงานที่ไม่ซับซ้อน ทำให้ควบคุมต้นทุนได้ ส่วน embedding ใช้ `text-embedding-3-large` ผ่าน OpenAI API
สำหรับ PDF parsing ระบบใช้ **GROBID** (Gradient Reinforcement for Bibliographic Data) ซึ่งเป็น machine learning library สำหรับ structured information extraction จาก academic papers เปิดผ่าน REST server โดย GROBID ต้องการ **Java 11** (OpenJDK) และถูก wrap ด้วย **SciPDF Parser** เป็น Python interface การเข้าถึงงานวิจัยทำผ่าน **Semantic Scholar API** ซึ่งต้องการ API key แยกต่างหาก
### โครงสร้าง Codebase
repository ประกอบด้วยไฟล์หลัก ได้แก่ `agents.py` ซึ่งนิยาม `DeepResearchAgent` และ `ReviewAgent` เป็น core logic, `LLM.py` สำหรับ abstraction layer ของการเรียก LLM API, `main.py` เป็น entry point รับ `--topic` argument, `utils.py` สำหรับ utility functions, `config.yaml` สำหรับ configuration ทั้งหมด, และโฟลเดอร์ `prompts/` ที่เก็บ prompt templates, `dataset/` ที่เก็บ evaluation data และผลลัพธ์ที่ CoI สร้างไว้แล้ว
### ขั้นตอนการติดตั้งและใช้งาน
การติดตั้งเริ่มจาก clone repository และติดตั้ง dependencies ผ่าน `pip install -r requirements.txt` จากนั้นติดตั้ง SciPDF Parser พร้อม spaCy model `en_core_web_sm` และ Java 11 ผ่านการ extract tarball และตั้งค่า `JAVA_HOME` environment variable การกำหนดค่าทำผ่าน `config.yaml` โดยใส่ Semantic Scholar API key, OpenAI หรือ Azure OpenAI credentials, และระบุ model names สำหรับทั้ง main LLM, cheap LLM, และ embedding model
เมื่อติดตั้งเสร็จสิ้น ให้รัน GROBID server ก่อนด้วย `bash serve_grobid.sh` แล้วจึงรัน `python main.py --topic "your research topic"` เพื่อเริ่มกระบวนการสร้าง idea ต้นทุนขั้นต่ำของการสร้าง idea หนึ่งชิ้นพร้อม experiment design อยู่ที่ประมาณ **\$0.50**
### Evaluation Framework: Idea Arena
ทีมวิจัยพัฒนา **Idea Arena** ซึ่งเป็น evaluation protocol สไตล์ arena ที่ให้ idea generation methods แข่งขันกันแบบ pairwise ใช้ระบบ **ELO scoring** เพื่อ rank ผลลัพธ์ ซึ่งแสดงให้เห็นว่าสอดคล้องกับ human evaluation สูง ผลการทดลองพบว่า CoI-Agent อยู่อันดับหนึ่งในบรรดา automated baselines ทั้งหมด และเหนือกว่า baseline อันดับสองถึง 56 ELO points นอกจากนี้งานวิจัยยังชี้ให้เห็นว่าในการสร้าง novel idea **การมี trend analysis ที่ชัดเจนมีความสำคัญมากกว่าปริมาณ literature** ที่ให้ LLM เห็น
### บริบทใน Ecosystem ของ Autonomous Scientific Discovery
CoI-Agent อยู่ในกลุ่มเดียวกับโปรเจกต์อย่าง **AI Scientist** (Sakana AI) และ **ResearchAgent** (Baek et al.) ซึ่งล้วนมุ่งไปสู่ automated scientific research แต่ CoI-Agent มีจุดเด่นที่การเน้น **เส้นพัฒนาการเชิงแนวคิด** (conceptual trajectory) มากกว่าการรวบรวม papers จำนวนมาก แนวคิดนี้สอดคล้องกับวิธีที่นักวิจัยมนุษย์ศึกษาสาขาวิชาใหม่ด้วยการอ่าน survey และ tracing citations โดยโปรเจกต์อยู่ภายใต้ Apache 2.0 license ซึ่งเปิดให้ใช้งานในเชิงพาณิชย์ได้ และมี online demo บน Hugging Face Spaces สำหรับผู้ที่ต้องการทดลองโดยไม่ต้องติดตั้งเอง
