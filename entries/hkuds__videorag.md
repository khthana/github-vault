---
url: "https://github.com/HKUDS/VideoRAG"
displayName: "VideoRAG"
category: "RAG :: Frameworks & Tools"
tags:
  - "video"
  - "multimodal"
  - "knowledge-graphs"
  - "benchmarks"
summary: "ถามตอบกับวิดีโอความยาวหลายร้อยชั่วโมง โดยทำ index เป็น knowledge graph ร่วมกับข้อมูลภาพและเสียง"
addedDate: "2026-05-02"
---

**VideoRAG** คือ framework สำหรับ Retrieval-Augmented Generation (RAG) ที่ออกแบบมาเพื่อจัดการกับวิดีโอความยาวสูงมาก (extreme long-context video) โดยเฉพาะ ซึ่งถือเป็นโครงการแรกในประเภทนี้ที่นำแนวคิด RAG มาประยุกต์ใช้กับ multi-modal video อย่างเป็นระบบ งานวิจัยนี้ได้รับการตีพิมพ์และยอมรับเข้าสู่การประชุมวิชาการ **KDD 2026** ซึ่งเป็นหนึ่งในการประชุมด้าน Knowledge Discovery and Data Mining ที่ได้รับการยอมรับในระดับสากล

---

### ผู้พัฒนาและที่มา

โครงการนี้พัฒนาโดยทีมวิจัย **HKUDS (Hong Kong University Data Science Lab)** จาก The University of Hong Kong นำโดย Xubin Ren, Lingrui Xu, Long Xia, Shuaiqiang Wang, Dawei Yin และ Chao Huang บทความวิจัยหลักถูกเผยแพร่บน arXiv เมื่อเดือนกุมภาพันธ์ 2025 ภายใต้หัวข้อ "VideoRAG: Retrieval-Augmented Generation with Extreme Long-Context Videos" Repository มีผู้ติดดาวมากกว่า 2,800 ดาวและถูก fork ไปกว่า 383 ครั้ง นับเป็นสัญญาณที่แสดงถึงความสนใจอย่างกว้างขวางจากชุมชนนักวิจัยและนักพัฒนา

---

### ปัญหาที่โครงการแก้ไข

ระบบ RAG แบบดั้งเดิมมุ่งเน้นไปที่การประมวลผลเอกสารข้อความ (textual document) เป็นหลัก ส่วนงานที่เกี่ยวข้องกับ long-context video มักประสบข้อจำกัดทั้งในด้านการรักษาความต่อเนื่องของบริบทเชิงความหมาย (semantic context) ข้ามหลายช่วงเวลา และในด้านการประมวลผลที่มีประสิทธิภาพบน hardware ทั่วไป VideoRAG เสนอแนวทางแก้ปัญหาเหล่านี้ด้วยสถาปัตยกรรมใหม่ที่สามารถรับมือกับวิดีโอความยาวตั้งแต่ไม่กี่นาทีไปจนถึงหลายร้อยชั่วโมงบน GPU เพียงตัวเดียว

---

### สถาปัตยกรรมและเทคโนโลยีหลัก

แกนกลางของ VideoRAG คือ **dual-channel architecture** ที่ผสานการทำงานของสองส่วนประกอบสำคัญเข้าด้วยกัน
ช่องทางแรกคือ **Graph-Based Textual Knowledge Grounding** ซึ่งนำเนื้อหาจากวิดีโอมาสกัดเป็น knowledge graph เพื่อจับความสัมพันธ์เชิงความหมาย (semantic relationship) ที่ซับซ้อนทั้งภายในวิดีโอเดียวกันและข้ามวิดีโอหลายรายการ แนวคิดนี้ได้รับแรงบันดาลใจจาก **LightRAG** และ **nano-graphrag** ซึ่งเป็น framework graph-based retrieval ก่อนหน้าจากกลุ่มวิจัยเดียวกัน
ช่องทางที่สองคือ **Multi-Modal Context Encoding** ซึ่งทำหน้าที่รักษา visual feature เชิงพื้นที่-เวลา (spatiotemporal visual pattern) ให้คงอยู่ตลอดลำดับเนื้อหาที่ยาว กระบวนการนี้ใช้ **ImageBind** จาก Meta AI เป็นโมเดลพื้นฐานสำหรับ multi-modal representation learning เพื่อให้ระบบสามารถเชื่อมโยง query ที่เป็นข้อความเข้ากับ visual และ audio content ได้อย่างแม่นยำ
กลไก **Adaptive Retrieval** ทำหน้าที่เชื่อมสองช่องทางนี้เข้าด้วยกัน โดยปรับพฤติกรรมการดึงข้อมูล (retrieval) ให้เหมาะสมกับลักษณะของ query และประเภทของเนื้อหาวิดีโอแต่ละชนิดโดยอัตโนมัติ ผลลัพธ์ที่ได้คือระบบที่สามารถ **distill วิดีโอความยาวสูงให้เป็น knowledge representation ที่กระชับ** ก่อนนำไปใช้ตอบคำถามผ่าน Large Language Model

---

### ฟีเจอร์และจุดเด่นสำคัญ

**การรองรับวิดีโอความยาวไม่จำกัด** คือจุดเด่นสูงสุดของ VideoRAG โดยในทางปฏิบัติสามารถประมวลผลวิดีโอความยาวหลายร้อยชั่วโมงได้บน GPU ระดับ consumer เช่น NVIDIA RTX 3090 (VRAM 24GB) ซึ่งเป็นข้อได้เปรียบสำคัญเมื่อเทียบกับแนวทาง long-context LLM ที่ต้องการทรัพยากร compute มากกว่าหลายเท่าตัว นอกจากนี้ ระบบยังรองรับ **Multi-Video Analysis** คือการเปรียบเทียบและค้นหาความสัมพันธ์ระหว่างวิดีโอหลายรายการพร้อมกันในคำถามเดียว
สำหรับ interface ระดับผู้ใช้ ทีมพัฒนาได้สร้างแอปพลิเคชัน desktop ชื่อ **Vimo** ที่สร้างบน **Electron framework** สำหรับ frontend และ **Python backend** สำหรับ VideoRAG server โดย Vimo รองรับไฟล์วิดีโอหลายรูปแบบ (MP4, MKV, AVI ฯลฯ) และรองรับการทำงานบน macOS, Windows และ Linux

---

### LongerVideos Benchmark

ส่วนหนึ่งของงานวิจัยนี้คือการสร้าง **LongerVideos Benchmark** ซึ่งเป็น dataset ประเมินผลที่ทีมพัฒนาสร้างขึ้นเองเพื่อทดสอบความสามารถในการเข้าใจวิดีโอความยาวสูง benchmark นี้ประกอบด้วยวิดีโอรวม 164 รายการ ครอบคลุมเนื้อหา 3 ประเภทหลักได้แก่ **Lectures** (ประมาณ 64.3 ชั่วโมง), **Documentaries** (ประมาณ 28.5 ชั่วโมง) และ **Entertainment** (ประมาณ 41.9 ชั่วโมง) รวมระยะเวลาทั้งสิ้นกว่า 134 ชั่วโมง มี query สำหรับการทดสอบทั้งสิ้น 602 รายการ benchmark นี้เปิดให้ชุมชนนักวิจัยนำไปใช้ประเมินผล model อื่น ๆ ได้อย่างเสรี

---

### การติดตั้งและการใช้งาน

โครงสร้าง repository แบ่งออกเป็นสองส่วนหลักคือ `VideoRAG-algorithm` สำหรับ core algorithm และ `Vimo-desktop` สำหรับแอปพลิเคชัน desktop การติดตั้งในส่วนของ algorithm ดำเนินการผ่าน **Conda environment** ตามขั้นตอนดังนี้ ได้แก่ การสร้าง Conda environment ตามที่กำหนด, การดาวน์โหลด model checkpoint ที่จำเป็น, การติดตั้ง dependencies และการรัน evaluation script สำหรับ Vimo desktop นั้น ต้องเปิดใช้งาน Python backend server ของ VideoRAG ก่อน จากนั้นจึงเปิด Electron frontend โดย architecture แบบ client-server นี้ช่วยให้แยก AI workload ออกจาก UI layer ได้อย่างชัดเจน

---

### บริบทใน Ecosystem ที่เกี่ยวข้อง

VideoRAG ตั้งอยู่บนจุดบรรจบของสามสาขาวิจัยสำคัญ ได้แก่ **Retrieval-Augmented Generation**, **Multi-Modal LLM** และ **Long-Context Video Understanding** โครงการนี้สืบทอดแนวคิดจาก LightRAG ซึ่งเป็นงานก่อนหน้าของกลุ่มวิจัยเดียวกันที่นำ graph-based retrieval มาใช้กับเอกสารข้อความ และขยายขอบเขตออกไปสู่ domain ของวิดีโอ
ในบริบทของ ecosystem ที่กว้างขึ้น VideoRAG แข่งขันและเปรียบเทียบกับแนวทางอื่น ๆ ในกลุ่ม long-video understanding เช่น Video-RAG แบบดั้งเดิม, long-context Vision-Language Model (VLM) และระบบที่ใช้ frame sampling อย่างง่าย ความโดดเด่นของ VideoRAG อยู่ที่การนำ knowledge graph มาเป็นโครงสร้างจัดเก็บความรู้หลัก แทนที่จะพึ่งพา vector similarity search เพียงอย่างเดียวเหมือน RAG ทั่วไป ซึ่งช่วยให้ระบบสามารถตอบคำถามที่ต้องอาศัยการ **reasoning ข้ามหลาย segment** ของวิดีโอได้แม่นยำกว่าอย่างมีนัยสำคัญ