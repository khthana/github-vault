---
url: "https://github.com/jaturapornchai/bcproxyai"
displayName: "BCAiRouter"
category: "LLM :: Apps & Tools"
tags:
  - "llm-proxies"
  - "thai"
  - "model-providers"
summary: "AI gateway ส่วนตัวแบบ OpenAI-compatible ที่ใช้เฉพาะโมเดลฟรีจากหลาย provider เลือกโมเดลตามประเภทงานให้อัตโนมัติ และสลับไปเส้นทางสำรองเมื่อ provider ล่ม"
addedDate: "2026-04-27"
---

**BCAiRouter** เป็น AI gateway ส่วนตัวแบบ **OpenAI-compatible** ที่รวมโมเดลฟรีจากหลาย provider ไว้หลัง API เดียว ระบบเลือกโมเดลตามประเภทงานให้อัตโนมัติ สลับไปเส้นทางสำรองเมื่อ provider ล่ม และปรับการเลือกจากผลการใช้งานจริง ใช้ได้กับ client ที่รองรับ OpenAI SDK เช่น LangChain, OpenClaw, Hermes Agent และ Cline

## ผู้พัฒนา

repository เผยแพร่ภายใต้บัญชี GitHub **jaturapornchai** ในชื่อ bcproxyai ส่วน README ใช้ชื่อโครงการว่า BCAiRouter

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

ระบบเขียนด้วย **TypeScript** บน **Next.js** และ React ใช้ **Postgres** พร้อม pgvector เป็นฐานข้อมูล ใช้ **Valkey** ร่วมด้วย และรันผ่าน Docker Compose โดยมี **Caddy** กระจายโหลด

คำขอแต่ละครั้งผ่านลำดับการเลือกโมเดลดังนี้

1. ตรวจ response cache และ semantic cache
2. วิเคราะห์ประเภทงาน แล้วตัดโมเดลที่พักหรือหมดอายุออก
3. เรียงโมเดลตาม latency จริงและกระจายไปหลาย provider
4. ใช้ circuit breaker และจำกัดจำนวนคำขอต่อโมเดล
5. ตรวจและซ่อม JSON ของ tool call

**worker** ทำงานเบื้องหลังเป็นรอบ เพื่อปรับรายการโมเดล ตรวจสุขภาพ และทดสอบโมเดลด้วยข้อสอบตามระดับที่ตั้งไว้

## ฟีเจอร์หลัก

**โมเดลเสมือน** ให้ผู้เรียกเลือกวิธีทำงานแทนการระบุชื่อโมเดล

- `bcai/auto`: เลือกตามประเภทงาน เช่น ภาษาไทย โค้ด รูปภาพ หรือคณิตศาสตร์
- `bcai/fast`: เลือกโมเดลที่ latency ต่ำที่สุด
- `bcai/tools`: เลือกโมเดลที่รองรับ tool calling
- `bcai/thai`: ให้โมเดลไทยมาก่อน ได้แก่ ThaiLLM, Typhoon และ SEA-LION
- `bcai/consensus`: เรียกหลายโมเดลพร้อมกันแล้วเลือกคำตอบที่ตรงกันมากที่สุด

นอกจากนี้ยังระบุโมเดลโดยตรงในรูปแบบ `<provider>/<model_id>` ได้ ส่วน endpoint ครอบคลุม chat completions, embeddings, structured output และการแปลงระหว่างเสียงกับข้อความ

**การป้องกันค่าใช้จ่าย** ระบบเรียกเฉพาะโมเดลใน catalog ที่กำหนดไว้ในโค้ด ล็อกราคาสูงสุดของ OpenRouter เป็นศูนย์ ตัด parameter ที่นำไปสู่ฟีเจอร์เสียเงิน และปิด OpenRouter ทันทีเมื่อพบว่ายอดใช้จ่ายเพิ่มขึ้น README ยังแนะนำให้ตั้งค่าบัญชีของแต่ละ provider ให้เก็บเงินไม่ได้ด้วย

**ศูนย์ควบคุม 3D** หน้าแรกแสดงกิจกรรมของระบบเป็นกาแล็กซีแบบ WebGL บุคคลทั่วไปดูได้โดยข้อมูลไม่ระบุตัวตน ส่วนการตั้งค่าและรายละเอียดเต็มจำกัดไว้เฉพาะเจ้าของระบบ

## การติดตั้งและการใช้งาน

การรันในเครื่องเริ่มจากคัดลอก `.env.example` เป็น `.env.local` แล้วใช้ `docker compose up -d --build` จากนั้นเปิด `http://localhost:3334/setup` เพื่อใส่ API key ของ provider ซึ่งระบบเก็บไว้ในฐานข้อมูล

หากไม่ตั้งค่าการยืนยันตัวตน ระบบจะเปิดทุกหน้าและทุก API โดยไม่ต้อง login จึงใช้ได้เฉพาะบนเครื่องของตัวเอง ส่วนการใช้งานบน server เจ้าของ login ด้วย Google และ client เรียก `/v1` ด้วย key ที่เจ้าของออกให้

## บริบทในระบบนิเวศ

[Free Claude Code](https://github.com/Alishahryar1/free-claude-code) เป็น proxy ที่เน้นส่งคำขอจาก Claude Code ไปยัง provider อื่น ส่วน [Plano](https://github.com/katanemo/plano) เป็น proxy และ data plane สำหรับแอปพลิเคชันแบบ agent ที่รวม guardrails และ observability ไว้ด้วย BCAiRouter ต่างออกไปตรงที่ใช้เฉพาะโมเดลฟรีและมีเส้นทางสำหรับโมเดลไทย