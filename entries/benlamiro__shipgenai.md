---
url: "https://github.com/benlamiro/ShipGenAI"
displayName: "ShipGenAI"
category: "Media & Content"
tags:
  - "templates"
  - "generative-ai"
  - "image-generation"
  - "video"
  - "saas"
summary: "รวม template ของแอป Generative AI SaaS ที่มีระบบ login ระบบเครดิต และการชำระเงินผ่าน Stripe มาให้พร้อม สำหรับนำไปติดแบรนด์ของตนเอง deploy บน Vercel และเปิดขายเป็นบริการ"
addedDate: "2026-12-30"
---

**ShipGenAI** คือชุดรวม template ของแอปพลิเคชัน **Generative AI SaaS** แบบ open-source ที่คัดเลือกมาเพื่อให้นำไปติดแบรนด์ของตนเองและเปิดให้บริการเชิงพาณิชย์ได้ แต่ละ template เป็นแอปพลิเคชันเต็มรูปแบบที่มีระบบยืนยันตัวตน ระบบเครดิต การชำระเงิน และการเชื่อมต่อกับโมเดล AI มาให้ ไม่ใช่เพียง demo หรือ UI kit เนื้อหาครอบคลุมตั้งแต่การสร้างภาพและวิดีโอ ไปจนถึงงานเขียน เสียง และ chatbot

## ผู้จัดทำ

repository นี้เผยแพร่โดยบัญชี GitHub **benlamiro** ภายใต้ **MIT License** ซึ่ง README ระบุว่าอนุญาตให้ขาย ทำ white-label และกำหนดราคาได้เอง ส่วน repository แยกของแต่ละ template ที่ README อ้างถึงนั้นอยู่ภายใต้บัญชี **SamurAIGPT** และ **Anil-matcha**

## เนื้อหาและการจัดหมวด

README จัด template เป็นหมวดตามประเภทของงาน แต่ละรายการมีคำอธิบายสั้น ๆ และลิงก์ไปยัง source code ส่วนใหญ่ระบุบริการเชิงพาณิชย์ที่เป็นคู่แข่งไว้ด้วย และหลายรายการมี demo ให้ทดลอง

- **Open-Source AI Platforms**: แพลตฟอร์มขนาดใหญ่ที่ self-host ได้ ได้แก่ สตูดิโอสร้างภาพและวิดีโอ ระบบตั้งเวลาโพสต์ social media, AI design agent และระบบ chat ที่รองรับหลายโมเดล
- **Image Generation**: การสร้างและแก้ไขภาพ ภาพ headshot โลโก้ มีม การซ่อมภาพถ่ายเก่า และการลบลายน้ำ
- **Video Generation**: การสร้างวิดีโอจากข้อความหรือภาพ การตัดคลิปสั้นจากวิดีโอยาว ละครสั้น B-roll และวิดีโอโฆษณาแบบ UGC
- **Beauty & Fashion AI**: การลองเสื้อผ้า ทรงผม รอยสัก และการแต่งหน้าแบบเสมือน
- **E-commerce & Product Photography**: การสร้างและปรับปรุงภาพสินค้าสำหรับผู้ขายออนไลน์
- **Home & Real Estate AI**: การจัดเฟอร์นิเจอร์เสมือนในห้องว่าง การเปลี่ยนสไตล์ห้อง การจัดห้องรกให้เรียบร้อย และการแปลง floor plan เป็นภาพ 3D
- **Portrait & Avatar AI**: การสร้างตัวละคร ภาพโปรไฟล์ ภาพการ์ตูน และภาพจำลองใบหน้าของลูก
- **Writing & Content**: การเขียนบล็อก อีเมล และ resume รวมถึงการโคลนเสียงและการสร้าง podcast
- **AI Agents & Chatbots**: chatbot สำหรับบริการลูกค้าที่เรียนรู้จากเอกสารและเว็บไซต์ และ agent สำหรับคัดกรองลูกค้าและนัดประชุม
- **Platform Integrations**: ChatGPT bot สำหรับ Slack, Discord และ Microsoft Teams รวมถึง widget สำหรับฝังในเว็บไซต์

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

README ระบุว่าทุก template ใช้ tech stack ชุดเดียวกัน ส่วน frontend พัฒนาด้วย **Next.js** แบบ App Router ร่วมกับ **TypeScript** และ **Tailwind CSS** ระบบยืนยันตัวตนใช้ **NextAuth.js** กับ **Google OAuth** และจัดเก็บข้อมูลผู้ใช้ เครดิต และประวัติงานใน **PostgreSQL** ผ่าน **Prisma ORM**

การชำระเงินใช้ **Stripe Checkout** ร่วมกับ **webhooks** ในรูปแบบ **credit-based billing** โดยระบบยืนยันการชำระเงินผ่าน webhook และหักเครดิตให้อัตโนมัติ

การเรียกใช้โมเดล AI ทำผ่าน **MuAPI** ซึ่งเป็นตัวกลางไปยังโมเดลจำนวนมาก จึงเปลี่ยนโมเดลได้โดยไม่ต้องแก้โค้ดของแอปพลิเคชัน และยังจัดการ **async polling**, **retries** และ **failover** ให้ด้วย

## การติดตั้งและการใช้งาน

แต่ละ template ติดตั้งแยกจากกัน โดย Quick Start ใน README ให้ clone จาก repository ของ template นั้นโดยตรง แล้วคัดลอกไฟล์ตัวอย่างของ environment variables

```bash
git clone https://github.com/SamurAIGPT/<template-name>
cd <template-name>
cp .env.example .env
```

ค่าที่ต้องกำหนดในไฟล์ `.env` ได้แก่ `DATABASE_URL`, `NEXTAUTH_SECRET`, client ID และ secret ของ Google, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` และ `MUAPI_API_KEY` จากนั้นจึงสร้างโครงสร้างฐานข้อมูลและเริ่มการทำงาน

```bash
npx prisma db push && npm run dev
```

อีกวิธีหนึ่งคือการ deploy ผ่านปุ่ม **Deploy to Vercel** ซึ่ง README ระบุว่ามีอยู่ใน README ของแต่ละ template

## เหมาะกับใคร

ShipGenAI มุ่งกลุ่ม **indie founders** ที่ต้องการเปิดตัวผลิตภัณฑ์ได้เร็วและเป็นเจ้าของรายได้เอง README จึงให้น้ำหนักกับมุมมองทางธุรกิจควบคู่กับด้านเทคนิค เช่น ขนาดตลาดของแต่ละหมวด ราคาของบริการคู่แข่ง และตัวอย่างการคำนวณต้นทุน AI เทียบกับราคาขาย

## บริบทในระบบนิเวศ

ShipGenAI อยู่ในกลุ่ม **SaaS starter kit** ที่เน้นงาน Generative AI โดยเฉพาะ และวางตำแหน่ง template ส่วนใหญ่เป็นทางเลือกแบบ open-source ของบริการเชิงพาณิชย์ในแต่ละตลาด

[Open Generative AI](https://github.com/Anil-matcha/Open-Generative-AI) เป็นหนึ่งในแพลตฟอร์มที่รวมอยู่ในชุดนี้ และเชื่อมต่อกับโมเดล AI ผ่าน MuAPI เช่นเดียวกัน ความแตกต่างอยู่ที่ขอบเขต Open Generative AI เป็นสตูดิโอเดียวแบบ self-hosted สำหรับสร้างภาพ วิดีโอ และ lip sync ส่วน ShipGenAI เป็นชุดรวมแอปพลิเคชันเฉพาะทางหลายตัวที่เตรียมระบบสมาชิกและการชำระเงินไว้สำหรับเปิดขายเป็นบริการ