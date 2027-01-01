---
url: "https://github.com/insaaniManav/prompt-forge"
displayName: "PromptForge"
category: "LLM :: Prompt Engineering"
tags:
  - "prompt-engineering"
  - "prompt-optimization"
  - "evaluation"
  - "self-hosted"
  - "ollama"
summary: "เครื่องมือสำหรับสร้าง วิเคราะห์ และทดสอบ prompt อย่างเป็นระบบ โดยใช้ AI ช่วยร่าง prompt และสร้าง test suite อัตโนมัติ เปรียบเทียบผลระหว่าง Claude, OpenAI, Azure OpenAI และ Ollama ได้ พร้อมคลังเก็บ prompt และประวัติการรัน"
addedDate: "2026-12-29"
---

**PromptForge** คือ workbench สำหรับงาน **prompt engineering** ที่รวมการสร้าง การวิเคราะห์ และการทดสอบ prompt ไว้ในที่เดียว มีเป้าหมายเพื่อนำวินัยแบบงานวิศวกรรมมาใช้กับการพัฒนา prompt แทนการเขียนและแก้ไขในโปรแกรมแก้ไขข้อความทั่วไป โดยให้ AI ช่วยร่างและปรับปรุง prompt จากนั้นจึงตรวจสอบผลอย่างเป็นระบบด้วย test suite ที่สร้างขึ้นอัตโนมัติ

## ผู้พัฒนา

โปรเจกต์เผยแพร่โดยบัญชี GitHub ชื่อ **insaaniManav** ภายใต้สัญญาอนุญาต **GPLv3** และเปิดรับการมีส่วนร่วมในด้านการเชื่อมต่อโมเดลเพิ่มเติม ตัวชี้วัดสำหรับการประเมิน การปรับปรุง UI/UX และประสิทธิภาพ

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

PromptForge พัฒนาด้วยภาษา **Go** โดยให้เหตุผลด้านความเร็วและความน่าเชื่อถือ ตัวโปรแกรมทำงานเป็น web application ที่เปิดใช้ผ่านเบราว์เซอร์ที่ port 8080 และมี Docker image ให้ใช้งาน

การเรียกใช้โมเดลทำผ่าน provider สี่กลุ่ม ได้แก่ **Anthropic** ซึ่งเป็นค่าเริ่มต้น, **OpenAI**, **Azure OpenAI** และ **Ollama** สำหรับโมเดลที่ทำงานในเครื่อง เช่น Llama, Mistral และ Code Llama การเลือก provider และการกำหนด API key ทำผ่าน environment variable

นอกจากหน้าเว็บแล้ว ยังมี **HTTP API** สำหรับเชื่อมต่อกับระบบอื่น โดย endpoint หลักมีดังนี้

- `POST /api/critique` วิเคราะห์ prompt
- `POST /api/execute` ทดสอบ prompt พร้อมกำหนด parameter
- `POST /api/generate-eval` สร้าง test suite
- `GET /api/prompts` จัดการคลัง prompt

## ฟีเจอร์หลัก

**การสร้าง prompt ด้วย AI** ช่วยร่าง prompt ตั้งแต่เริ่มต้น และให้คำแนะนำในการปรับปรุงตามบริบทของ prompt นั้น

**การวิเคราะห์ prompt** ให้ข้อเสนอแนะได้ก่อนนำ prompt ไปทดสอบจริง แบ่งเป็น **Quick Review** ที่ให้คำแนะนำแบบทันที และ **Deep Analysis** ที่ประเมินอย่างละเอียดพร้อมให้คะแนน รวมทั้งตรวจสอบเทียบกับหลักปฏิบัติที่ดีของ prompt engineering

**Systematic Evaluation Engine** สร้าง test suite ให้อัตโนมัติ ครอบคลุมการทดสอบสี่ด้าน

- **Robustness**: กรณีขอบ (edge case) การพิมพ์ผิด และ input ที่หลากหลาย
- **Safety**: การตรวจหาอคติและความทนทานต่อเนื้อหาที่เป็นอันตราย
- **Accuracy**: ความถูกต้องของข้อเท็จจริง
- **Creativity**: สถานการณ์ที่ต้องใช้ความคิดแปลกใหม่

**การรัน prompt** กำหนด parameter ได้เต็มรูปแบบ ตรวจหาตัวแปรใน prompt และแทนค่าให้แบบ dynamic รวมทั้งเปรียบเทียบผลลัพธ์จากหลายโมเดลแบบเคียงข้างกันได้

**การจัดการ prompt** ประกอบด้วยคลังที่ค้นหาและติด tag ได้ **version control** สำหรับ prompt ประวัติการรันที่กรองได้ การวิเคราะห์ประสิทธิภาพในสถานการณ์ต่าง ๆ และการ export/import

## การติดตั้งและการใช้งาน

วิธีที่โปรเจกต์แนะนำคือ **Docker** ซึ่งเริ่มใช้งานได้ด้วยคำสั่งเดียว

```bash
docker run -d -p 8080:8080 -e ANTHROPIC_API_KEY="your-key" ghcr.io/insaanimanav/prompt-forge:main
```

เมื่อ container ทำงานแล้ว จึงเปิดใช้งานที่ `http://localhost:8080` หากใช้ provider อื่น ให้กำหนด environment variable ตามกลุ่มต่อไปนี้

- **OpenAI**: `OPENAI_API_KEY`
- **Azure OpenAI**: `AZURE_OPENAI_API_KEY` และ `AZURE_OPENAI_BASE_URL`
- **Ollama**: `OLLAMA_BASE_URL` และกำหนด `DEFAULT_AI_PROVIDER` เป็น `ollama`

อีกวิธีหนึ่งคือ clone repository แล้วรัน `./start.sh` ส่วนการพัฒนาในเครื่องให้คัดลอก `.env.example` เป็น `.env` เพิ่ม API key แล้วรันส่วน API ด้วยคำสั่งต่อไปนี้

```bash
cd api && go run main.go
```

## บริบทในระบบนิเวศ

PromptForge อยู่ในกลุ่มเครื่องมือที่ช่วยพัฒนาและประเมิน prompt ก่อนนำไปใช้งาน โดยมีหน่วยการทำงานหลักเป็น prompt แต่ละรายการ

[Better Agents](https://github.com/langwatch/better-agents) ให้ความสำคัญกับ prompt ที่มี version และการประเมินผลเช่นกัน แต่เป็น CLI ที่วางโครงสร้าง repository และมาตรฐานการทดสอบสำหรับ **AI agent** ทั้งระบบ รวมถึง scenario test แบบ multi-turn ขณะที่ PromptForge ทำงานกับ prompt โดยตรงผ่านหน้าเว็บ

[Open WebUI](https://github.com/open-webui/open-webui) ส่ง prompt เดียวกันไปยังหลายโมเดลเพื่อเปรียบเทียบผลได้ และรองรับ Ollama เช่นเดียวกัน แต่เป็นแพลตฟอร์มสำหรับสนทนากับ LLM ที่เน้น RAG, plugin และการจัดการผู้ใช้ ส่วน PromptForge เน้นการวิเคราะห์ prompt และการสร้าง test suite