---
url: "https://github.com/phalkemm159/EduRAG-AI-Powered-Learning-Assistant"
displayName: "EduRAG – AI-Powered Learning Assistant"
category: "Education"
tags:
  - "education"
  - "video"
  - "transcription"
summary: "แปลงวิดีโอบรรยายทางการศึกษาให้กลายเป็นฐานความรู้ที่สามารถสืบค้นได้ด้วย LLM"
addedDate: "2026-05-03"
---

จากข้อมูล README และโครงสร้างของ repository ที่ดึงมาได้ ขอนำเสนอการวิเคราะห์เชิงลึกดังนี้

---

### ภาพรวมของโปรเจกต์

**EduRAG – AI-Powered Learning Assistant** เป็น open-source pipeline สำหรับแปลงวิดีโอบรรยายทางการศึกษาให้กลายเป็นฐานความรู้ที่สามารถสืบค้นได้ด้วย LLM (Large Language Model) แนวคิดหลักของโปรเจกต์คือการนำหลักการ **Retrieval-Augmented Generation (RAG)** มาประยุกต์ใช้ในบริบทการศึกษา เพื่อให้ผู้เรียนสามารถตั้งคำถามกับเนื้อหาจากคลิปการสอนของตนเองได้โดยตรง แทนที่จะพึ่งพาความรู้ทั่วไปของ LLM เพียงอย่างเดียว ซึ่งมักนำไปสู่ปัญหา hallucination
ผู้พัฒนาใช้ชื่อบัญชีว่า **phalkemm159** บน GitHub repository นี้มี 23 stars และ 2 forks ณ เวลาที่เขียน ถือว่าเป็นโปรเจกต์ขนาดเล็กในช่วงเริ่มต้น โดย codebase เขียนด้วย **Python 100%** ใช้ MIT License และมีสถานะ active ตามที่ระบุใน badge

---

### สถาปัตยกรรมและ Pipeline

สถาปัตยกรรมของ EduRAG ถูกออกแบบในรูปแบบ **sequential pipeline** ที่แบ่งการประมวลผลออกเป็นขั้นตอนชัดเจน ดังนี้
`Video → Audio (MP3) → Transcript (JSON) → Embeddings → LLM Response`
**ขั้นที่ 1: Video-to-Audio** ดำเนินการโดย `video_to_mp3.py` ซึ่งรับไฟล์วิดีโอจากโฟลเดอร์ `/videos` และแปลงให้เป็นไฟล์เสียง MP3 เก็บไว้ที่ `/audios` ขั้นตอนนี้น่าจะพึ่งพา library อย่าง `moviepy` หรือ `ffmpeg` เป็น backend
**ขั้นที่ 2: Speech-to-Text** ดำเนินการโดย `mp3_to_json.py` ซึ่งส่งไฟล์เสียงเข้าสู่ **OpenAI Whisper** เพื่อถอดความเป็นข้อความ แล้วบันทึกผลลัพธ์ในรูปแบบ JSON ไว้ที่โฟลเดอร์ `/jsons` ความสำคัญของการเลือกใช้ Whisper อยู่ที่ความแม่นยำสูงในการถอดเสียงหลายภาษาและรองรับ accent ที่หลากหลาย
**ขั้นที่ 3: Embedding Generation** ดำเนินการโดย `preprocess_json.py` ซึ่งอ่านไฟล์ JSON transcript ทั้งหมด ทำการ merge และสร้าง **vector embeddings** จากนั้นบันทึกเป็นไฟล์ `final_embeddings.joblib` รูปแบบนี้ใช้ library `joblib` ของ Python ในการ serialize และ deserialize embedding matrix ซึ่งเป็น approach ที่เบาและไม่ต้องพึ่งพา vector database ภายนอก
**ขั้นที่ 4: Query Processing** ดำเนินการโดย `process_incoming.py` ซึ่งโหลด embedding ที่บันทึกไว้ รับ query จากผู้ใช้ ทำ **semantic retrieval** เพื่อดึง context ที่เกี่ยวข้องออกมา แล้วส่งไปยัง LLM พร้อม prompt template ที่กำหนดไว้ใน `prompt.txt`

---

### เทคโนโลยีที่ใช้

**Whisper** จาก OpenAI คือ core component ของ Speech-to-Text ในระบบนี้ เป็น automatic speech recognition (ASR) model ที่ได้รับการ train บนชุดข้อมูลเสียง 680,000 ชั่วโมง รองรับหลายภาษารวมถึงภาษาไทย โดย README ยังแนะนำทางเลือก `faster-whisper` สำหรับกรณีที่ต้องการความเร็วมากกว่า
ส่วนการจัดเก็บ embedding เลือกใช้ **joblib** แทนที่จะเป็น vector database เต็มรูปแบบ เช่น Chroma, Pinecone หรือ FAISS ซึ่งแสดงให้เห็นว่าโปรเจกต์นี้ออกแบบมาให้ติดตั้งง่ายและมี dependency น้อยที่สุด เหมาะกับการใช้งานในระดับ personal หรือ small-scale
ฝั่ง LLM Integration ระบบรองรับหลาย backend ได้แก่ **OpenAI GPT models**, **Google Gemini Pro**, **Llama 3** ทั้งในโหมด local และ API รวมถึง custom LLM backend ใด ๆ ที่ผู้ใช้ต้องการเชื่อมต่อ ความยืดหยุ่นนี้ทำให้ผู้ใช้ไม่ถูกผูกกับ provider รายใดรายหนึ่ง

---

### ฟีเจอร์หลัก

ฟีเจอร์สำคัญที่โดดเด่นของ EduRAG คือความเป็น **end-to-end automated pipeline** ตั้งแต่วิดีโอไปจนถึงคำตอบที่ grounded ใน content ของผู้ใช้จริง ระบบทำ **semantic retrieval** แทนการค้นหาแบบ keyword matching ทำให้สามารถดึง context ที่มีความหมายใกล้เคียงกับคำถามออกมาได้แม้จะใช้คำศัพท์ต่างกัน การออกแบบ **extensible** ทำให้สามารถต่อเติม GUI, เพิ่มโมเดลใหม่, หรือปรับปรุง retrieval mechanism ได้โดยไม่กระทบโครงสร้างหลัก และมีสคริปต์เสริม `shut down (Optional).py` ซึ่งแสดงว่าระบบอาจถูกออกแบบให้ทำงานในโหมด service ด้วย

---

### การติดตั้งและการใช้งาน

ขั้นตอนการติดตั้งมีความเรียบง่าย โดยใช้ `pip install -r requirements.txt` เพื่อติดตั้ง dependency จากนั้นติดตั้ง Whisper แยกด้วย `pip install openai-whisper` เมื่อติดตั้งเสร็จ workflow การใช้งานมาตรฐานคือวางไฟล์วิดีโอในโฟลเดอร์ `/videos` แล้วรันสคริปต์ตามลำดับ ได้แก่ `video_to_mp3.py` → `mp3_to_json.py` → `preprocess_json.py` → `process_incoming.py` ผู้ใช้ที่ต้องการปรับแต่ง prompt ก็สามารถแก้ไขไฟล์ `prompt.txt` ได้โดยตรง
จุดที่ต้องระวังในการใช้งานจริงคือ Whisper model ขนาดใหญ่ต้องการทรัพยากรสูง หาก inference ช้าเกินไปสามารถเปลี่ยนไปใช้โมเดลขนาดเล็กลง (`tiny`, `base`, `small`) หรือเปลี่ยนมาใช้ `faster-whisper` ซึ่งเป็น CTranslate2-based implementation ที่เร็วกว่าประมาณ 4 เท่าบน CPU และ `api keys` ของ LLM ต้องตั้งค่าผ่าน environment variables

---

### บริบทใน Ecosystem ที่เกี่ยวข้อง

EduRAG อยู่ในกลุ่มโปรเจกต์ที่นำ RAG มาใช้ในบริบทการศึกษา ซึ่งเป็น trend ที่เติบโตเร็วมากในช่วงปี 2024–2025 จุดที่แตกต่างจากโปรเจกต์คล้ายกันในกลุ่มเดียวกัน เช่น EduAgent หรือ Academic RAG Assistant คือ EduRAG เน้น **video lecture เป็น input หลัก** ผ่าน ASR pipeline แทนที่จะรับ PDF หรือเอกสารข้อความโดยตรง ซึ่งเหมาะอย่างยิ่งสำหรับบริบทที่เนื้อหาทางการศึกษาอยู่ในรูปแบบวิดีโอ เช่น recorded lectures, MOOC content หรือวิดีโอสอนบน YouTube
ในแง่ของ RAG architecture โปรเจกต์นี้ใช้ **vanilla RAG** ซึ่งเป็นรูปแบบพื้นฐาน ยังไม่มีเทคนิค advanced อย่าง hybrid search, re-ranking, hypothetical document embedding (HyDE) หรือ agentic retrieval ที่พบในโปรเจกต์ระดับ production อย่างไรก็ตาม ความเรียบง่ายนี้ทำให้เหมาะมากสำหรับการศึกษาเพื่อทำความเข้าใจหลักการ RAG ในเชิงปฏิบัติ หรือเป็น baseline สำหรับงานวิจัยที่ต้องการขยาย pipeline ต่อ
สิ่งที่โปรเจกต์นี้ขาดไปและอาจพัฒนาต่อได้ ได้แก่ web interface หรือ GUI, ระบบ chunking strategy ที่ซับซ้อนขึ้น, การรองรับ multi-video retrieval แบบ cross-document, และการเพิ่ม evaluation metrics เพื่อวัดคุณภาพของการตอบคำถาม ซึ่ง README เองก็เปิดรับ contribution ในแนวทางเหล่านี้