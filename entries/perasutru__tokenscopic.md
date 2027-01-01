---
url: "https://github.com/PerasutRu/Tokenscopic"
displayName: "Tokenscopic"
category: "LLM :: Models & Inference"
tags:
  - "tokenization"
  - "visualization"
summary: "วิเคราะห์และแสดงผลการ Tokenize จากโมเดล HuggingFace"
addedDate: "2026-04-15"
---

**Tokenscopic** เป็นเว็บแอปสำหรับดูว่า **tokenizer** ของโมเดลบน Hugging Face แบ่งข้อความออกเป็น token อย่างไร ใช้วิเคราะห์โมเดลเดียวหรือเปรียบเทียบสองโมเดลด้วยข้อความเดียวกันได้ ส่วนติดต่อผู้ใช้มีทั้งภาษาไทยและภาษาอังกฤษ

## ผู้พัฒนา

พัฒนาโดย **Perasut Rungcharassang** และเผยแพร่ภายใต้ MIT License

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

backend เป็น API ที่เขียนด้วย **FastAPI** และใช้ `transformers` ร่วมกับ `sentencepiece` ในการโหลด tokenizer ส่วน frontend เขียนด้วย HTML, CSS และ JavaScript โดยไม่ใช้ framework

tokenizer ที่ดาวน์โหลดแล้วจะถูกเก็บไว้ในเครื่องที่ `backend/tokenizer_model/` การเรียกครั้งต่อไปจึงโหลดจากเครื่องได้ทันที

## ฟีเจอร์หลัก

- **มุมมองผลลัพธ์ 3 แบบ**: Visual แสดง token แยกสี, Table แสดงรายละเอียดรายแถว และ Token IDs แสดงลำดับตัวเลข
- **Single และ Compare**: วิเคราะห์โมเดลเดียว หรือเทียบจำนวน token และการตัดคำของสองโมเดลแบบเคียงข้างกัน
- **Real-time**: แบ่ง token ใหม่อัตโนมัติขณะพิมพ์
- **สถิติ**: จำนวน token, จำนวนตัวอักษร, อัตราส่วนตัวอักษรต่อ token และขนาด vocabulary
- **ค้นหาโมเดล**: ค้นจาก Hugging Face หรือเลือกจากโมเดลที่เก็บไว้ในเครื่อง
- **โมเดล private และ gated**: รองรับการใส่ Hugging Face token โดยโมเดลแบบ gated ต้องกดยอมรับเงื่อนไขในหน้าโมเดลก่อน

## การติดตั้งและการใช้งาน

การรันโดยตรงต้องมี Python 3.12 ขึ้นไปและ Node.js 18 ขึ้นไป แล้วใช้ `run.sh` บน macOS และ Linux หรือ `run.bat` บน Windows ซึ่งจะเตรียม dependency และเปิดทั้งสองส่วนให้ อีกวิธีคือใช้ Docker ผ่าน `docker compose up --build` โดย image ของ backend ใช้ PyTorch แบบ CPU เท่านั้น

หน้าเว็บเปิดที่ `http://localhost:3000` และ API อยู่ที่ `http://localhost:8000`

## บริบทในระบบนิเวศ

Tokenscopic ใช้ [Transformers](https://github.com/huggingface/transformers) ของ Hugging Face ในการโหลด tokenizer จึงเป็นส่วนแสดงผลที่ช่วยให้เห็นการทำงานของ tokenizer โดยไม่ต้องเขียนโค้ด