---
url: "https://github.com/lumina-ai-inc/chunkr"
displayName: "Chunkr"
category: "Document Processing"
tags:
  - "document-understanding"
  - "pdf"
  - "office-documents"
  - "self-hosted"
  - "chunking"
  - "ocr"
summary: "บริการ API แบบ open-source สำหรับแปลง PDF, PowerPoint, Word และภาพ ให้เป็น chunk ที่พร้อมใช้กับ RAG และ LLM ด้วย layout analysis, OCR และ semantic chunking"
addedDate: "2026-12-30"
---

**Chunkr** คือบริการ **document intelligence** แบบ open-source ที่ให้ใช้งานผ่าน API สำหรับแปลงเอกสารที่มีโครงสร้างซับซ้อนให้เป็นข้อมูลที่พร้อมใช้กับ LLM และระบบ RAG โดยรับไฟล์ PDF, PowerPoint, Word และภาพ แล้วประมวลผลด้วย **layout analysis**, **OCR** และ **semantic chunking** เพื่อให้ได้เนื้อหาที่แบ่งเป็น chunk ในรูปแบบ HTML และ Markdown ที่มีโครงสร้าง

## ผู้พัฒนา

โปรเจกต์นี้เผยแพร่โดยบัญชี GitHub **lumina-ai-inc** ซึ่งให้บริการ **Cloud API** และรุ่น **Enterprise** ภายใต้ชื่อ Chunkr ควบคู่กับรุ่น open-source ส่วนหลักของโปรเจกต์ใช้ **dual license** ระหว่าง **AGPL-3.0** กับ **Commercial License** การใช้งานโดยไม่ปฏิบัติตามเงื่อนไขของ AGPL-3.0 ต้องติดต่อผู้พัฒนาเพื่อขอ Commercial License

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

Chunkr ทำงานเป็นชุด service ที่เริ่มต้นด้วย **Docker Compose** ประกอบด้วย **Web UI** และ **API** ที่เปิดให้เรียกใช้แยกกัน รองรับทั้งเครื่องที่มี GPU, เครื่องที่มีเฉพาะ CPU และ Mac ที่ใช้สถาปัตยกรรม ARM โดยการใช้ GPU อาศัย **NVIDIA Container Toolkit**

รุ่น open-source ใช้โมเดล layout analysis แบบ open-source, OCR engine จากชุมชน และ **vision-language model (VLM)** แบบเปิดในระดับพื้นฐาน ส่วน Cloud API ใช้โมเดลที่ผู้พัฒนาสร้างขึ้นเองและไม่เปิดเผย ผลลัพธ์จากทั้งสองรุ่นจึงไม่ได้มาจากโมเดลชุดเดียวกัน

การเชื่อมต่อกับ LLM ใช้ endpoint ที่เข้ากันได้กับ **OpenAI API** จึงเลือกใช้ได้ทั้ง OpenAI, Google AI Studio, OpenRouter และโมเดลที่ให้บริการเองผ่าน vLLM หรือ Ollama

## ฟีเจอร์หลัก

- **Layout analysis** วิเคราะห์โครงสร้างการจัดวางของเอกสาร
- **OCR พร้อม bounding box** อ่านข้อความพร้อมระบุตำแหน่งบนหน้าเอกสาร
- **Structured output** ส่งออกเนื้อหาเป็น HTML และ Markdown ที่มีโครงสร้าง
- **VLM processing** ใช้ vision-language model ร่วมในการประมวลผลเอกสาร
- **Semantic chunking** แบ่งเนื้อหาเป็น chunk สำหรับนำไปใช้กับ RAG และ LLM
- **การจัดการ LLM หลายตัว** กำหนดโมเดลหลัก, โมเดลสำรอง และ rate limit ของแต่ละโมเดล รวมถึงอ้างถึงโมเดลด้วย ID ใน API request

รุ่น open-source ไม่รองรับไฟล์ **Excel** ซึ่งมี native parser เฉพาะใน Cloud API และรุ่น Enterprise ผู้พัฒนาระบุว่ารุ่น open-source เหมาะกับการพัฒนาและทดสอบ การติดตั้งภายในเครื่อง และการทดลองกับ pipeline ส่วนงาน production แนะนำให้ใช้ Cloud API สำหรับองค์กรที่มีข้อกำหนดด้านความปลอดภัยสูง รุ่น Enterprise รองรับการติดตั้งแบบ on-premises หรือใน VPC

## การติดตั้งและการใช้งาน

การติดตั้งต้องมี **Docker** และ **Docker Compose** ส่วน NVIDIA Container Toolkit จำเป็นเฉพาะเมื่อใช้ GPU ขั้นแรกคือ clone repository และสร้างไฟล์ตั้งค่าจากไฟล์ตัวอย่าง

```bash
git clone https://github.com/lumina-ai-inc/chunkr
cd chunkr
cp .env.example .env
cp models.example.yaml models.yaml
```

การตั้งค่า LLM ทำได้สองวิธี วิธีที่ผู้พัฒนาแนะนำคือไฟล์ `models.yaml` ซึ่งรองรับหลายโมเดลพร้อมกัน อีกวิธีคือกำหนด environment variable `LLM__KEY`, `LLM__MODEL` และ `LLM__URL` ในไฟล์ `.env` ซึ่งเหมาะกับการใช้โมเดลเดียว จากนั้นจึงเริ่ม service ด้วยคำสั่งที่ตรงกับเครื่อง

```bash
# GPU
docker compose up -d

# CPU
docker compose -f compose.yaml -f compose.cpu.yaml up -d

# Mac ARM
docker compose -f compose.yaml -f compose.cpu.yaml -f compose.mac.yaml up -d
```

เมื่อ service ทำงานแล้ว Web UI อยู่ที่ `http://localhost:5173` และ API อยู่ที่ `http://localhost:8000`

## บริบทในระบบนิเวศ

Chunkr อยู่ในขั้นเตรียมเอกสารก่อนส่งเข้าสู่ระบบ RAG หรือ LLM เครื่องมือที่ทำหน้าที่ใกล้เคียงกันมีขอบเขตต่างกันดังนี้

- [MarkItDown](https://github.com/microsoft/markitdown) เป็น Python library และ command-line tool ที่เน้นแปลงไฟล์หลายประเภท รวมถึง Excel และไฟล์เสียง ให้เป็น Markdown ส่วน Chunkr เป็นบริการที่มี API และ Web UI และรวม layout analysis กับ semantic chunking ไว้ในขั้นตอนเดียวกัน
- [agentic-doc](https://github.com/landing-ai/ade-cli) ให้ผลลัพธ์เป็น chunk พร้อม bounding box เช่นกัน แต่เป็น client library ที่ส่งเอกสารไปประมวลผลผ่าน API ของ LandingAI ขณะที่ Chunkr รุ่น open-source ติดตั้งและให้บริการเองได้
- [RAGFlow](https://github.com/infiniflow/ragflow) เป็น RAG engine ที่ครอบคลุมตั้งแต่การวิเคราะห์เอกสารและ chunking ไปจนถึงการสืบค้นและสร้างคำตอบ ส่วน Chunkr เน้นเฉพาะการแปลงเอกสารให้เป็น chunk