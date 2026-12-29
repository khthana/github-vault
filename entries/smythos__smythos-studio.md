---
url: "https://github.com/SmythOS/smythos-studio"
displayName: "SmythOS Studio"
category: "AI-Agent :: Frameworks & Platforms"
tags:
  - "low-code"
  - "workflows"
  - "self-hosted"
summary: "แพลตฟอร์ม open-source สำหรับสร้าง ทดสอบ และ deploy AI agent ผ่าน visual builder แบบ drag-and-drop ต่อยอดด้วย custom code ได้ และติดตั้งบนโครงสร้างพื้นฐานของตนเองได้"
addedDate: "2026-12-29"
---

**SmythOS Studio** (README ใช้ชื่อ **SmythOS UI** ด้วย) คือแพลตฟอร์ม open-source สำหรับสร้าง deploy และจัดการ AI agent ผ่านส่วนติดต่อแบบภาพ ผู้ใช้ออกแบบ agent workflow ได้โดยการลากและวาง component บนพื้นที่ทำงานโดยไม่ต้องเขียน code และเพิ่ม custom code หรือ custom integration ได้เมื่องานซับซ้อนขึ้น โปรเจกต์ครอบคลุมทั้งหน้าจอสำหรับออกแบบ บริการเบื้องหลัง และ runtime ที่ใช้รัน agent จึงนำไปติดตั้งบนโครงสร้างพื้นฐานที่ควบคุมเองได้

## ผู้พัฒนา

โปรเจกต์นี้พัฒนาโดย **SmythOS** และเผยแพร่ภายใต้ **MIT License** โดยเปิดรับการมีส่วนร่วมจากชุมชน ทั้งการรายงานปัญหา การเสนอฟีเจอร์ การส่ง pull request และการปรับปรุงเอกสาร พร้อมมีช่องทางติดต่อสำหรับลูกค้าระดับ enterprise

แนวคิดในการออกแบบมีสามข้อ ได้แก่ การสร้าง agent ควรเข้าใจง่ายเหมือนการวาด flowchart การเริ่มจาก no-code แล้วขยายไปสู่การเขียน code ได้เมื่อจำเป็น และสถาปัตยกรรมแบบเปิดที่สร้างครั้งเดียวแล้ว deploy ได้ทุกที่ กลุ่มผู้ใช้ที่ README กล่าวถึงมีตั้งแต่ business analyst ที่เข้าใจกระบวนการทำงาน ไปจนถึงนักพัฒนาที่ต้องขยายระบบสู่ production

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

repository มีโครงสร้างแบบ **monorepo** แบ่งออกเป็นสาม package ตามหน้าที่

- **`packages/app`** เป็นแอปพลิเคชันหลัก ประกอบด้วย visual builder, frontend ที่พัฒนาด้วย **React** และ backend ที่ให้บริการ **RESTful API** สำหรับจัดการและรัน agent
- **`packages/middleware`** เป็นชั้น API กลางที่รวม business logic และการเข้าถึงข้อมูล ใช้ **Prisma** เป็น ORM และรองรับฐานข้อมูล **MySQL**
- **`packages/runtime`** เป็น execution server ที่ใช้ **SRE Core Engine** ในการรัน agent รองรับการรัน agent หลายตัวพร้อมกัน และมีเครื่องมือสำหรับ debug และ monitor แบบ real-time

**SRE** เป็นอีก repository หนึ่งของ SmythOS ซึ่งรวม Runtime, SDK และ CLI ไว้ด้วยกัน README แนะนำให้ใช้ SRE แทนเมื่อต้องการสร้าง agent ด้วย code หรือต้องการรัน agent ที่ออกแบบด้วยภาพบนเครื่อง local โดยไม่ต้องติดตั้ง Studio ทั้งชุด

## ฟีเจอร์หลัก

**Visual Agent Builder** เป็นศูนย์กลางของระบบ ใช้เชื่อมต่อ LLM เรียกใช้ API ประมวลผลข้อมูล และจัดลำดับ workflow หลายขั้นตอนบนพื้นที่ทำงานเดียวกัน

**Real-Time Testing** ช่วยให้ทดสอบและ debug agent ได้ทันทีระหว่างที่กำลังสร้าง

**Embodiment** คือรูปแบบที่ agent ถูกนำไปใช้งานจริง โดย runtime รองรับการ deploy agent เป็น chatbot, API และ integration

**Production Deployment** รองรับการนำ agent จากขั้นพัฒนาไปสู่ production ด้วยการคลิกเพียงครั้งเดียว โดยข้อความ About ระบุว่า deploy ได้ทั้งแบบ local, cloud และ edge

**Extensible Architecture** เปิดให้เพิ่ม component และ integration ที่พัฒนาขึ้นเอง

**Collaborative Development** รองรับการแบ่งปันและทำงานร่วมกันในโปรเจกต์ agent ภายในทีม

## การติดตั้งและการใช้งาน

วิธีที่เร็วที่สุดคือใช้ **Docker Compose** ซึ่งมีคู่มือแยกครอบคลุม SSL อัตโนมัติ ฐานข้อมูล และ caching

```bash
git clone https://github.com/SmythOS/smythos-studio.git
cd smythos-studio
cp .env.compose.example .env
docker compose up -d
```

เมื่อ container เริ่มทำงานแล้ว จะเข้าใช้งานได้ที่ `http://localhost:6060`

สำหรับการพัฒนาหรือปรับแต่งโปรเจกต์ สามารถติดตั้งแบบ local development ด้วย **pnpm**

```bash
git clone https://github.com/SmythOS/smythos-studio.git
cd smythos-studio
cp .env.example .env
pnpm install
pnpm dev
```

วิธีนี้ต้องกำหนดค่าการเชื่อมต่อ MySQL ในไฟล์ `.env` และตั้งค่า subdomain ที่จำเป็นสำหรับ embodiment เพิ่มเติม

## บริบทในระบบนิเวศ

SmythOS Studio อยู่ในกลุ่มเครื่องมือสร้าง AI agent และ workflow แบบ visual โดย GitHub topics ของโปรเจกต์ระบุว่าเป็นทางเลือกแทน n8n

[Dify](https://github.com/langgenius/dify) เป็นทางเลือกที่มี visual workflow editor และติดตั้งผ่าน Docker Compose ได้เช่นกัน แต่วางตัวเป็นแพลตฟอร์มพัฒนาแอปพลิเคชัน LLM ที่รวม RAG pipeline, Prompt IDE และ LLMOps ไว้ด้วยกัน ใช้ backend ภาษา Python และเผยแพร่ภายใต้ license ที่อิง Apache 2.0 พร้อมเงื่อนไขเพิ่มเติม ขณะที่ SmythOS Studio ใช้ MIT License

[Langflow](https://github.com/langflow-ai/langflow) ใช้ MIT License และมี visual editor ที่พัฒนาด้วย React เช่นเดียวกัน โดยขยายความสามารถด้วย custom component ที่เขียนเป็น Python class และเปิดให้เรียกใช้ flow ได้ทั้งผ่าน REST API และ MCP server ส่วน SmythOS Studio เน้นการนำ agent ไปใช้ในรูปแบบ embodiment ต่าง ๆ