---
url: "https://github.com/HugeCatLab/ChatTutor"
displayName: "ChatTutor"
category: "Education"
tags:
  - "ai-tutor"
summary: "AI Tutor"
addedDate: "2026-04-20"
---

## ChatTutor คืออะไร
**ChatTutor** เป็นระบบ AI Tutor แบบ open-source ที่ออกแบบมาเพื่อจำลองประสบการณ์การสอนในห้องเรียนจริงผ่านอินเทอร์เฟซเว็บ โดยจุดเด่นสำคัญที่สุดของโปรเจกต์นี้คือการให้ LLM มีความสามารถในการใช้ **electronic whiteboard** ควบคู่ไปกับการอธิบายแบบข้อความ ซึ่งแตกต่างจาก chatbot ทั่วไปที่สื่อสารได้เฉพาะตัวอักษรเท่านั้น ChatTutor สามารถวาดกราฟ สร้าง mindmap และแสดงภาพประกอบทางคณิตศาสตร์แบบ real-time ได้ ทำให้เหมาะกับการเรียนการสอนวิชาในกลุ่ม **STEM** เป็นพิเศษ
แนวคิดหลักของโปรเจกต์ตั้งอยู่บนข้อสังเกตว่า ในห้องเรียนจริง ครูผู้สอนมีเครื่องมือหลากหลาย ไม่ว่าจะเป็นกระดานดำ ชอล์ก สื่อการสอนต่าง ๆ ที่ช่วยให้นักเรียนเข้าใจเนื้อหาได้ลึกซึ้งขึ้น แต่ AI chatbot แบบดั้งเดิมถูกจำกัดอยู่กับ text output เพียงอย่างเดียว ChatTutor จึงพยายามเติมเต็มช่องว่างนี้ด้วยการนำ **visual teaching tools** มาผสานเข้ากับ LLM โดยตรง
## ผู้พัฒนาและที่มา
โปรเจกต์นี้อยู่ภายใต้ organization ชื่อ **HugeCatLab** บน GitHub โดยเดิมทีถูก host อยู่ใน repository ส่วนตัวของผู้ใช้ชื่อ **sheepbox8646** ก่อนจะย้ายมาอยู่ภายใต้ HugeCatLab ในภายหลัง โดย repository เดิมระบุว่าโปรเจกต์ได้ถูกย้ายมายัง HugeCatLab/ChatTutor แล้ว [GitHub](https://github.com/sheepbox8646/ChatTutor) ลิขสิทธิ์ถูกระบุในนามของ **Acbox** ภายใต้ **AGPL v3 License** ซึ่งหมายความว่าหากนำไปใช้งานหรือดัดแปลง source code ที่ดัดแปลงนั้นจะต้องเปิดเผยต่อสาธารณะภายใต้สัญญาอนุญาตเดียวกัน ณ ปัจจุบัน repository มี commit สะสมราว 193 commits, stars ประมาณ 974, และ forks ประมาณ 135
## สถาปัตยกรรมและเทคโนโลยีที่ใช้
ChatTutor ถูกจัดโครงสร้างแบบ **monorepo** โดยใช้ **pnpm workspace** ในการจัดการ packages ย่อยหลาย ๆ ตัวภายใน repository เดียวกัน จากสัดส่วนภาษาที่ใช้ใน codebase จะเห็นว่า **Vue** คิดเป็นประมาณ 58.6% และ **TypeScript** อีกราว 34.5% ซึ่งสะท้อนว่า frontend เป็นส่วนหลักของโปรเจกต์
ด้าน **frontend** ใช้ **Vue.js** เป็น framework หลักร่วมกับ **Vite** สำหรับ build tooling ส่วน **backend** ใช้ **ElysiaJS** ซึ่งเป็น web framework ที่ทำงานบน **Bun** runtime — เป็นทางเลือกที่เน้นประสิทธิภาพสูงเมื่อเทียบกับ Express หรือ Fastify บน Node.js ส่วนการเชื่อมต่อกับ LLM นั้น โปรเจกต์ใช้ **Vercel AI SDK** เป็น abstraction layer ที่ทำให้สามารถสลับ model provider ได้ง่าย ไม่ว่าจะเป็น **OpenAI**, **Anthropic**, หรือ **DeepSeek**
ฐานข้อมูลใช้ **PostgreSQL** สำหรับเก็บข้อมูลการสนทนาและข้อมูลผู้ใช้ และมีตัวเลือกในการเชื่อมต่อ **Object Storage Service (OSS)** สำหรับจัดการการอัปโหลดรูปภาพ ซึ่งรองรับ configuration แบบ S3-compatible ผ่าน environment variables
สิ่งที่ทำให้สถาปัตยกรรมของ ChatTutor น่าสนใจเป็นพิเศษคือระบบ **Multi-Agent Architecture** ที่แบ่ง agent ออกเป็นบทบาทเฉพาะทาง เช่น **Agent** สำหรับการสนทนาหลักกับผู้ใช้ และ **Painter** สำหรับการสร้างกราฟทางคณิตศาสตร์ โดยระบบใช้ reactive DSL ที่สร้างอยู่บน Vue's reactivity system เพื่อให้เกิดการโต้ตอบแบบ real-time อย่างราบรื่น [Chattutor](https://docs.chattutor.app/)
## ฟีเจอร์หลัก
ฟีเจอร์ที่โดดเด่นที่สุดของ ChatTutor คือ **Math Canvas** ซึ่งใช้ **GeoGebra** เป็น engine หลัก GeoGebra เป็นซอฟต์แวร์คณิตศาสตร์เชิงโต้ตอบที่ได้รับการยอมรับอย่างกว้างขวางในแวดวงการศึกษา สามารถวาดกราฟฟังก์ชัน สร้างรูปทรงเรขาคณิต และจำลองการเปลี่ยนแปลงแบบ dynamic ได้ เมื่อผสานกับ LLM แล้ว ChatTutor จึงสามารถ "วาดไปอธิบายไป" ได้ — เมื่อผู้ใช้ถามเรื่องเช่นการเลื่อนกราฟของฟังก์ชันกำลังสอง AI จะไม่เพียงแค่อธิบายหลักการด้วยข้อความ แต่จะวาดกราฟ ทำเครื่องหมายจุดยอด และสาธิตกระบวนการแปลงบน whiteboard แบบ dynamic ด้วย [Aibase](https://news.aibase.com/news/22692)
ฟีเจอร์ที่สองคือ **Mindmap** ซึ่งใช้ **Mermaid** ในการ render แผนผังความคิดจาก output ของ LLM ช่วยให้ผู้เรียนเห็นโครงสร้างความสัมพันธ์ของเนื้อหาแบบ visual แทนที่จะเป็นข้อความยาว ๆ เพียงอย่างเดียว
นอกจากนี้ยังมีระบบ **Interactive Forms** ที่อนุญาตให้ AI สร้างฟอร์มแบบ dynamic เพื่อรวบรวม input จากผู้ใช้ในรูปแบบที่เข้าใจง่าย ซึ่งเป็นอีกเครื่องมือหนึ่งที่ทำให้การเรียนรู้มีลักษณะเป็น two-way interaction มากกว่าการอ่าน output แบบ passive
## การติดตั้งและ Deployment
ChatTutor รองรับการติดตั้งสองวิธีหลัก วิธีแรกคือผ่าน **Docker** ซึ่งต้องการ Docker เวอร์ชัน 24.0.0 ขึ้นไป และ Docker Compose เวอร์ชัน 2.22.0 ขึ้นไป โดย clone repository มา ตั้งค่า `.env` จากไฟล์ตัวอย่าง แล้วสั่ง `docker compose up -d` ในโฟลเดอร์ `docker` ได้ทันที
วิธีที่สองคือรันแบบ **Node.js + Bun** โดยตรง ซึ่งต้องการ Node.js เวอร์ชัน 20 ขึ้นไป, Bun เวอร์ชัน 1.2 ขึ้นไป, และ pnpm เวอร์ชัน 9.1.0 ขึ้นไป สามารถ install dependencies ด้วย `pnpm i` แล้วใช้ `pnpm dev` สำหรับ development mode หรือ `pnpm build` ตามด้วย `pnpm client:start` และ `pnpm web:start` สำหรับ production
ตัวแปร environment ที่สำคัญได้แก่ **DATABASE_URL** สำหรับเชื่อมต่อ PostgreSQL, **MODEL_API_KEY** สำหรับ API key ของ LLM provider, **AGENT_MODEL** สำหรับระบุ model ที่ใช้เป็นตัว agent หลัก และ **AGENT_MODEL_PROVIDER** สำหรับระบุ provider ไม่ว่าจะเป็น `openai`, `anthropic`, หรือ `deepseek` นอกจากนี้ยังสามารถแยก model สำหรับสร้าง chat title ออกจาก model สนทนาหลักได้ผ่าน **TITLE_MODEL** และ **TITLE_MODEL_PROVIDER** ซึ่งช่วยประหยัดค่าใช้จ่ายโดยใช้ model ที่เล็กกว่าสำหรับงานง่าย ๆ
สำหรับผู้ที่ไม่ต้องการติดตั้งเอง ChatTutor มี **hosted version** พร้อมใช้งานที่ chattutor.app โดยผู้ใช้จะต้องตั้ง API key ของตัวเองในหน้า settings
## บริบทใน Ecosystem ที่เกี่ยวข้อง
ChatTutor เป็นส่วนหนึ่งของกระแสที่เติบโตขึ้นเรื่อย ๆ ในวงการ **AI-Enhanced Education** ซึ่งพยายามก้าวข้ามขีดจำกัดของ LLM แบบ text-only แนวทางนี้ถูกมองว่าเป็นจุดเปลี่ยนของ AI ในด้านการศึกษา โดยยกระดับจากเครื่องมือค้นหาข้อมูลไปสู่การเป็นคู่ร่วมทำงานเชิงปัญญา (cognitive collaboration partner) [Aibase](https://news.aibase.com/news/22692)
ในเชิงเทคนิค ChatTutor อยู่ในกลุ่มเดียวกันกับเครื่องมืออย่าง **Studdy AI** ที่ใช้ interactive whiteboard สำหรับสอนคณิตศาสตร์ และ **AI Tutor Pro** ที่เน้น voice interaction แต่จุดที่ ChatTutor แตกต่างคือการเป็น **open-source** อย่างเต็มรูปแบบภายใต้ AGPL v3 ซึ่งหมายความว่านักพัฒนาและสถาบันการศึกษาสามารถนำไปปรับแต่ง deploy บน infrastructure ของตัวเอง และเลือก LLM provider ได้อย่างอิสระ
การเลือกใช้ **GeoGebra** เป็น math engine ก็เป็นจุดที่น่าสนใจ เพราะ GeoGebra เองเป็นเครื่องมือที่ถูกใช้อย่างแพร่หลายในสถาบันการศึกษาทั่วโลกอยู่แล้ว การผสาน LLM เข้ากับ GeoGebra จึงทำให้ AI สามารถ "สั่งการ" เครื่องมือทางคณิตศาสตร์ได้โดยตรง แทนที่จะแค่อธิบายเป็นข้อความ ส่วนการใช้ **Vercel AI SDK** ก็วางโปรเจกต์ไว้ในระบบนิเวศของ JavaScript/TypeScript AI tooling ที่กำลังเติบโต ทำให้ง่ายต่อการเพิ่ม provider ใหม่ ๆ ในอนาคต
โดยสรุป ChatTutor เป็นโปรเจกต์ที่พยายามเปลี่ยนบทบาทของ LLM จาก "เครื่องตอบคำถาม" ให้กลายเป็น "ครูผู้สอนที่มีเครื่องมือสาธิตครบมือ" ซึ่งเป็นแนวทางที่มีศักยภาพสูงโดยเฉพาะสำหรับการเรียนรู้วิชา STEM ที่การมองเห็นภาพ (visualization) เป็นองค์ประกอบสำคัญในการทำความเข้าใจ
