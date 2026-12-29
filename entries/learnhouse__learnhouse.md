---
url: "https://github.com/learnhouse/learnhouse"
displayName: "LearnHouse"
category: "Education"
tags:
  - "lms"
  - "self-hosted"
  - "ai-tutor"
  - "mcp-servers"
  - "ollama"
summary: "แพลตฟอร์ม LMS แบบ open source ที่ self-host ได้ สำหรับสร้างคอร์ส แบบทดสอบ และเว็บไซต์ academy ของตนเอง มี AI tutor ที่ตอบจากเนื้อหาในคอร์ส พร้อม API และ SDK สำหรับนำบทเรียนไปแสดงในระบบอื่น"
addedDate: "2026-04-15"
---

**LearnHouse** เป็นแพลตฟอร์มการเรียนรู้แบบ open source ที่รวมการสร้างคอร์ส การวัดผล AI tutor ชุมชนผู้เรียน podcast และเว็บไซต์ academy ไว้ในระบบเดียว ใช้สำหรับจัดทำและเผยแพร่การเรียนการสอนออนไลน์บนเซิร์ฟเวอร์ของตนเอง และเปิดให้เข้าถึงเนื้อหาผ่าน API เพื่อนำบทเรียนไปแสดงในเว็บไซต์หรือแอปพลิเคชันอื่นได้

## ผู้พัฒนา

LearnHouse พัฒนาโดย **LearnHouse, Inc.** ร่วมกับบัญชี GitHub **swve** และผู้ร่วมพัฒนา ตั้งแต่ปี 2022 ตัวแพลตฟอร์มเผยแพร่ภายใต้ **AGPL-3.0** ส่วน package ในโฟลเดอร์ `packages/` ใช้ **MIT**

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

Repository แบ่งออกเป็นแอปพลิเคชันย่อยตามหน้าที่ ดังนี้

- **Web** (`apps/web`): ส่วนติดต่อผู้ใช้ สร้างด้วย Next.js, React, Tailwind CSS และ Tiptap
- **API** (`apps/api`): backend ที่ใช้ FastAPI และ SQLModel ทำงานร่วมกับ PostgreSQL และ Redis
- **Collab** (`apps/collab`): เซิร์ฟเวอร์สำหรับการแก้ไขร่วมกันแบบ real-time ใช้ Hocuspocus และ Yjs
- **CLI** (`apps/cli`): เครื่องมือติดตั้งและดูแลระบบ เขียนด้วย Node.js และ Commander
- **Packages** (`packages/*`): SDK และส่วนฝังบทเรียนสำหรับ React และ Vue

## ฟีเจอร์หลัก

**Block editor** ทำงานในลักษณะเดียวกับเอกสาร โดยพิมพ์ `/` เพื่อแทรกข้อความ วิดีโอ สมการ flashcard แบบทดสอบ โค้ด หรือ embed ผู้เขียนหลายคนแก้ไขพร้อมกันได้ และมี template กับ version history ส่วนเนื้อหาจัดเป็นบท collection และ **learning path** พร้อมออก certificate เมื่อเรียนจบ

ด้าน**การวัดผล** สามารถแทรก quiz ในบทเรียน และสร้าง assignment จาก quiz การส่งไฟล์ แบบฟอร์ม คำตอบสั้น และโจทย์เขียนโค้ด โดยโจทย์โค้ดรันและให้คะแนนอัตโนมัติได้มากกว่า 30 ภาษา ผู้สอนตรวจงานและให้คะแนนได้จากหน้าจอเดียว

ด้าน **AI** ระบบสร้างโครงร่างคอร์สพร้อมบทและบทเรียนจากคำอธิบาย เพื่อให้ผู้สอนนำไปแก้ไขต่อ มี **AI tutor** ที่ตอบผู้เรียนจากเนื้อหาของคอร์สแทนข้อมูลจากเว็บทั่วไป และมีส่วนช่วยตรวจงาน โดยเลือกใช้ Gemini หรือ local model ผ่าน **Ollama** ได้

ความสามารถอื่นในส่วน open source ได้แก่ podcast พร้อม RSS feed กระดานสนทนา การจัดกลุ่มผู้ใช้ บทบาทและสิทธิ์ เครื่องมือสร้าง landing page การปรับแบรนด์ SEO และ interface หลายภาษา

สำหรับการเชื่อมต่อกับระบบอื่น มี **REST API**, API token, webhook และ **MCP server** ที่ให้ AI assistant อ่านและสร้างคอร์สได้ นอกจากนี้ยังมี package สำหรับนักพัฒนา ดังนี้

- `@learnhouse/sdk`: API client แบบ typed สำหรับ browser, Node, Bun, Deno, edge worker และ React Native
- `@learnhouse/react`: แสดง activity ของ LearnHouse ใน React และมี custom element สำหรับ HTML, Svelte หรือ Angular
- `@learnhouse/vue`: แสดง activity แบบเดียวกันใน Vue 3 และ Nuxt

ฟีเจอร์กลุ่ม **Enterprise** เป็นส่วนเสริมที่แยกจากส่วน open source ประกอบด้วย Atlas ซึ่งเป็น AI agent สำหรับสร้างและแก้ไขคอร์ส ระบบชำระเงิน analytics การสอนสด SSO และ SCIM การรองรับ LTI 1.3 และ SCORM ระบบ newsletter และ CRM กระดาน Boards กิจกรรม Plays และการจัดการหลายองค์กรจากการติดตั้งเดียว

## การติดตั้งและการใช้งาน

การติดตั้งต้องมี **Node.js 22** ขึ้นไป และ **Docker** พร้อม Compose v2 คำสั่งต่อไปนี้เปิด wizard ที่สอบถาม domain ฐานข้อมูล และบัญชีผู้ดูแล แล้วเริ่มบริการทั้งหมด

```bash
npx learnhouse@latest setup
```

หลังติดตั้ง CLI ใช้ดูแลระบบต่อได้

```bash
npx learnhouse start     # เริ่มบริการ
npx learnhouse update    # อัปเดตเป็นเวอร์ชันล่าสุด
npx learnhouse backup    # สำรองฐานข้อมูล config และไฟล์ที่อัปโหลด
npx learnhouse doctor    # วินิจฉัยปัญหาที่พบบ่อย
```

สำหรับการพัฒนา เมื่อ clone repository แล้ว คำสั่ง `npx learnhouse dev` จะเริ่ม PostgreSQL และ Redis ติดตั้ง dependency และรัน API, web app และ collaboration server แบบ hot reload

## บริบทในระบบนิเวศ

LearnHouse อยู่ในกลุ่ม **LMS** ที่ดูแลกระบวนการเรียนการสอนทั้งระบบ และเชื่อมคอร์สเข้ากับ LMS อื่น เช่น Canvas และ Moodle ผ่าน LTI 1.3 ได้ในส่วน Enterprise

ในด้าน AI tutor มีขอบเขตทับซ้อนบางส่วนกับ [DeepTutor](https://github.com/HKUDS/DeepTutor) ซึ่งเป็นระบบ AI Tutor แบบ personalized บนสถาปัตยกรรม multi-agent ที่เน้นการตอบคำถามจากเอกสาร การสร้างข้อสอบ และการวิจัยเชิงลึก ส่วน LearnHouse เน้นการสร้างคอร์ส การจัดการผู้เรียน และการเผยแพร่เนื้อหา โดยมี AI tutor เป็นส่วนหนึ่งของบทเรียน