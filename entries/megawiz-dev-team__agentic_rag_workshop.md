---
url: "https://github.com/MegaWiz-Dev-Team/agentic_rag_workshop"
displayName: "Agentic RAG Workshop"
category: "RAG :: Learning & Resources"
tags:
  - "course"
  - "agentic-rag"
  - "ai-agents"
  - "google-adk"
  - "thai"
summary: "มีภาษาไทย Build RAG + AI Agent from scratch with Google ADK"
addedDate: "2026-04-30"
---

**Agentic RAG Workshop** เป็น repository สำหรับจัดการเรียนการสอนแบบ hands-on workshop ที่ครอบคลุมกระบวนการสร้างระบบ **Retrieval-Augmented Generation (RAG)** และ **AI Agent** ตั้งแต่พื้นฐานจนถึงระดับ production-ready ในระยะเวลา 3 วัน เนื้อหาถูกออกแบบมาสำหรับนักศึกษาระดับปริญญาตรีที่ต้องการเข้าใจห่วงโซ่การพัฒนา AI ในเชิงปฏิบัติ มิใช่เพียงแนวคิดทางทฤษฎี โดยผู้เรียนจะได้ลงมือสร้างทุกองค์ประกอบด้วยตนเอง ตั้งแต่การเตรียมข้อมูลไปจนถึงการประเมินผลระบบ
ปัจจุบัน repository นี้มี **58 stars** และ **18 forks** บน GitHub ซึ่งบ่งชี้ว่าได้รับความสนใจจากชุมชนนักพัฒนาไทยและต่างประเทศในระดับหนึ่ง

---

### ผู้พัฒนาและบริบทสถาบัน

โปรเจกต์นี้ริเริ่มและดูแลโดย **Paripol Toopiroh (ปริพล ทู้ไพเราะห์)** ซึ่งดำรงตำแหน่ง Chief Executive Officer ของบริษัท **Mega Wiz** และเป็นศิษย์เก่าสาขา Information Engineering รุ่นที่ 1 คณะวิศวกรรมศาสตร์ **สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง (KMITL)** การพัฒนาดำเนินการภายใต้ organization **MegaWiz-Dev-Team** บน GitHub ซึ่งสะท้อนว่าโปรเจกต์มีรากฐานมาจากประสบการณ์จริงของบริษัทเอกชนที่ทำงานด้าน AI โดยตรง นอกจากนั้นยังมี contributor หลักคือ **@Khantdotcom** ผู้แปลเนื้อหาทั้งหมดจากภาษาไทยเป็นภาษาอังกฤษ ซึ่งทำให้ workshop รองรับกลุ่มผู้เรียนระดับนานาชาติได้ตั้งแต่ version 1.2.0 (เผยแพร่มีนาคม 2568)

---

### โครงสร้างหลักสูตรและสถาปัตยกรรมการเรียนรู้

หลักสูตรแบ่งเป็น **3 วัน** ตามลำดับชั้นความซับซ้อนที่ก้าวหน้าขึ้น โดยแต่ละวันมีวัตถุประสงค์ที่ชัดเจน
**Day 1: Data Engineering Pipeline** มุ่งเน้นกระบวนการเตรียมข้อมูลดิบก่อนนำเข้าสู่ระบบ RAG ผู้เรียนจะได้สร้าง pipeline ครบวงจร ตั้งแต่การรับข้อมูลดิบ (raw data ingestion) การแบ่งข้อความออกเป็นส่วนย่อย (chunking) การแปลงข้อความเป็น vector ด้วยกระบวนการ embedding การจัดเก็บใน vector database และการดึงข้อมูลกลับมา (retrieval)
**Day 2: Agent Building** เป็นหัวใจหลักของ workshop ที่สอนการสร้าง AI Agent ด้วย **Google Agent Development Kit (ADK)** ในขั้นตอนนี้ผู้เรียนจะพัฒนา agent ที่มี tool ประกอบ จากนั้นยกระดับเป็น RAG Agent และขยายสู่สถาปัตยกรรม **Multi-Agent** ก่อนสุดท้ายจะรวมทุกอย่างเป็น **Agentic RAG** ซึ่งเป็นรูปแบบที่ agent สามารถตัดสินใจเลือก strategy การ retrieve ได้เองแบบ dynamic
**Day 3: Evaluation & Optimization** ครอบคลุมการประเมินคุณภาพระบบ RAG อย่างเป็นระบบ โดยใช้ **RAGAS metrics** การใช้ LLM ทำหน้าที่เป็น judge และการออกแบบ A/B experiment เพื่อเปรียบเทียบ configuration ต่าง ๆ รวมถึง capstone project สุดท้าย
นอกจากหลักสูตร 3 วัน repository ยังมีรูปแบบ **4-hour condensed variant** สำหรับกรณีที่มีเวลาจำกัด ซึ่งดึงเนื้อหาสำคัญมาย่อในรูปแบบที่เหมาะกับ workshop หรือสัมมนาระยะสั้น

---

### Technology Stack และสถาปัตยกรรมระบบ

**Google Agent Development Kit (ADK)** ทำหน้าที่เป็น AI Agent Framework หลัก ซึ่งเป็น framework ที่ Google เปิดตัวอย่างเป็นทางการและมีการรองรับ multi-agent orchestration อยู่ในตัว ช่วยให้นักพัฒนาสามารถกำหนด tool, workflow และ agent hierarchy ได้อย่างเป็นระเบียบ
**Gemini API** โดย Google DeepMind ถูกใช้เป็น LLM backend ในสองรุ่นคือ **Gemini 2.5 Flash** สำหรับงานที่ต้องการความเร็ว และ **Gemini 2.5 Pro** สำหรับงานประเมินผลที่ต้องการความแม่นยำสูง รวมถึงระบบตรวจงานอัตโนมัติ
**Qdrant** ทำหน้าที่เป็น **vector database** สำหรับจัดเก็บและค้นหา vector embedding โดยรองรับ approximate nearest neighbor search ด้วยความเร็วสูง เหมาะกับการ deploy ทั้งแบบ local และ cloud
**multilingual-e5-large** จาก HuggingFace คือ text embedding model หลักที่ถูกเลือกโดยเฉพาะเพราะรองรับภาษาไทย ซึ่งเป็นข้อกำหนดสำคัญของ workshop นี้ model ดังกล่าวสามารถสร้าง dense vector ที่มีความหมายเชิงอรรถศาสตร์ข้ามภาษาได้
**PyThaiNLP** ถูกใช้สำหรับการประมวลผลภาษาธรรมชาติภาษาไทยโดยเฉพาะ เช่น word tokenization และ text normalization ซึ่งเป็นขั้นตอนที่จำเป็นก่อนนำข้อความภาษาไทยเข้าสู่ pipeline
**RAGAS** (Retrieval Augmented Generation Assessment) ทำหน้าที่เป็น evaluation framework สำหรับวัดคุณภาพของระบบ RAG ในมิติต่าง ๆ เช่น faithfulness, answer relevancy และ context precision
ทั้งหมดรันบน **Google Colab** ซึ่งทำให้ผู้เรียนไม่ต้องตั้งค่า environment บนเครื่องของตนเอง และลดอุปสรรคในการเริ่มต้นได้อย่างมีนัยสำคัญ

---

### ฟีเจอร์โดดเด่นของโปรเจกต์

ฟีเจอร์ที่น่าสนใจและบ่งชี้ถึงคุณภาพการออกแบบหลักสูตรประการแรกคือ **Anti-cheat homework** ซึ่งใช้กลไก seeded data ที่ generate ข้อมูลเฉพาะของนักศึกษาแต่ละคน ทำให้คำตอบของแต่ละคนต้องแตกต่างกัน ป้องกันการคัดลอกงานระหว่างเพื่อนได้อย่างมีประสิทธิภาพ
**Automated grading** ด้วย **Gemini 2.5 Pro** ผ่าน notebook `final_grading.ipynb` ช่วยให้อาจารย์ผู้สอนสามารถตรวจงานของนักศึกษาในปริมาณมากได้โดยอัตโนมัติ สะท้อนแนวทาง LLM-as-Judge ที่นำมาประยุกต์ใช้จริงในกระบวนการจัดการเรียนการสอน
ทุก section มีบล็อก **「Observation」** ที่สรุป key takeaway สำคัญ พร้อม exercises ที่มี hints และ starter code ให้ผู้เรียนทำต่อ ซึ่งเป็นรูปแบบที่ส่งเสริมการเรียนรู้เชิงรุกโดยไม่ทิ้งให้ผู้เรียนหลงทาง

---

### โครงสร้าง Repository และการติดตั้ง

repository แบ่งโครงสร้างตามภาษา โดยมีโฟลเดอร์ `th/` สำหรับเนื้อหาภาษาไทยและ `en/` สำหรับภาษาอังกฤษ แต่ละโฟลเดอร์มีโครงสร้างภายในที่ขนานกัน ได้แก่ `day1/`, `day2/`, `day3/`, และ `4hr/` รวมถึงไฟล์ `CHANGELOG.md` ของแต่ละภาษา นอกจากนั้นยังมีโฟลเดอร์ `docs/` สำหรับ landing page ที่ deploy บน GitHub Pages และโฟลเดอร์ `.agent/workflows/` ที่เก็บ workflow configuration สำหรับ automated agent
เนื่องจากใช้ **Google Colab** เป็น runtime environment การเริ่มต้นใช้งานทำได้โดยการ clone repository แล้วเปิด Jupyter Notebook ที่อยู่ในโฟลเดอร์ที่ต้องการผ่าน Colab โดยตรง สิ่งที่จำเป็นต้องเตรียมล่วงหน้าคือ **Gemini API key** สำหรับเรียกใช้ LLM และ **Qdrant** ซึ่งสามารถใช้ได้ทั้งในรูปแบบ local container หรือ Qdrant Cloud
codebase ประกอบด้วย **Jupyter Notebook 95.7%** และ **Python 4.3%** สะท้อนว่าเนื้อหาทั้งหมดถ่ายทอดในรูปแบบ notebook เพื่อความเหมาะสมกับการสอนแบบทีละขั้นตอน

---

### บริบทใน Ecosystem ที่เกี่ยวข้อง

โปรเจกต์นี้อยู่ในกระแสหลักของการพัฒนา **Agentic AI** ซึ่งเป็นทิศทางที่วงการ AI กำลังให้ความสำคัญในปี 2567-2568 แนวคิด Agentic RAG ขยายจาก naive RAG แบบดั้งเดิมด้วยการให้ agent สามารถวางแผนกลยุทธ์การ retrieve ได้เอง เลือก tool ที่เหมาะสม และทำงานซ้ำหลายรอบ (iterative reasoning) จนได้คำตอบที่ครบถ้วน ซึ่งแตกต่างจากแนวทาง one-shot retrieval แบบเก่าอย่างมีนัยสำคัญ
การเลือกใช้ **Google ADK** และ **Gemini API** บ่งบอกถึงการวางตำแหน่งตนเองใน Google AI ecosystem โดยเฉพาะ ซึ่งตรงข้ามกับ workshop ทั่วไปที่นิยมใช้ **LangChain** หรือ **LlamaIndex** ทำให้โปรเจกต์นี้มีคุณค่าในฐานะ learning resource สำหรับผู้ที่ต้องการศึกษาแนวทางของ Google โดยเฉพาะ
ในด้านการรองรับภาษาไทย การเลือก **multilingual-e5-large** ร่วมกับ **PyThaiNLP** เป็นการตอบโจทย์ปัญหาเฉพาะของภาษาไทยที่ tokenization มีความซับซ้อนสูง และ embedding model ทั่วไปมักให้ผลลัพธ์ไม่ดีนักกับข้อความภาษาไทย workshop นี้จึงมีคุณค่าพิเศษสำหรับนักพัฒนาไทยที่ต้องการนำ RAG ไปใช้กับเอกสารภาษาไทยจริง
สัญญาอนุญาตแบบ **Creative Commons Attribution-NonCommercial-ShareAlike 4.0 (CC BY-NC-SA 4.0)** อนุญาตให้ใช้และดัดแปลงได้อย่างเสรีเพื่อการศึกษา แต่ห้ามนำไปใช้เชิงพาณิชย์ ซึ่งเหมาะสมกับบริบทของสถาบันการศึกษาที่ต้องการนำหลักสูตรนี้ไปปรับใช้