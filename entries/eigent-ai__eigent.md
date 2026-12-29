---
url: "https://github.com/eigent-ai/eigent"
displayName: "Eigent"
category: "AI-Agent :: Apps & Assistants"
tags:
  - "multi-agent"
  - "desktop-apps"
  - "workflow-automation"
  - "mcp-servers"
  - "local-llm"
  - "claude-cowork"
summary: "แอป desktop แบบ open-source สำหรับมอบหมายงานให้ AI agent เช่น ค้นคว้า แก้ไขไฟล์ และ debug โค้ด ทำงานได้ทั้งแบบ agent เดียวและ multi-agent เลือกใช้ model บน cloud หรือ local LLM ได้ เป็นทางเลือกแทน Claude Cowork"
addedDate: "2026-05-19"
---

**Eigent** คือ AI workspace แบบ open-source ในรูปแบบแอป desktop สำหรับมอบหมายงานให้ AI agent ดำเนินการ เช่น ค้นคว้าข้อมูล แก้ไขไฟล์ และ debug โค้ด โปรเจกต์วางตัวเป็นทางเลือกที่เปิดเผยซอร์สโค้ดและใช้งานได้ฟรีแทน **Claude Cowork** งานที่มีขอบเขตชัดเจนใช้ agent เพียงตัวเดียวได้ ส่วนงานที่แบ่งเป็นหลายส่วนใช้ agent หลายตัวร่วมกันได้ ผู้ใช้เลือกได้ว่าจะใช้ model บน cloud หรือรัน model ในเครื่องของตนเอง

## ผู้พัฒนา

Eigent เผยแพร่โดยบัญชี GitHub **eigent-ai** และพัฒนาต่อยอดจากงานวิจัยและโครงสร้างพื้นฐานของ **CAMEL-AI.org** ซอร์สโค้ดใช้สัญญาอนุญาต **Apache License 2.0** นอกจากซอร์สโค้ดแล้ว ผู้พัฒนายังให้บริการ cloud platform และบริการสำหรับองค์กรด้วย

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

ส่วนติดต่อผู้ใช้เป็นแอป desktop ที่สร้างด้วย **Electron** ร่วมกับ **React**, **TypeScript** และ **Vite** ใช้ Tailwind CSS และ Radix UI สำหรับ UI components ใช้ Zustand จัดการ client state และใช้ TanStack Query จัดการข้อมูลและ cache ของระบบ automation

ส่วน backend ใช้ **Python** โดยมี **CAMEL** เป็น agent runtime เปิด API ผ่าน **FastAPI** และ Uvicorn เก็บข้อมูลในเครื่องด้วย **SQLite** และจัดการ package ด้วย uv สำหรับ server แบบ self-hosted ใช้ FastAPI, SQLModel และ **PostgreSQL** โดยระบบยืนยันตัวตนใช้ OAuth 2.0, PyJWT และ Passlib

## ฟีเจอร์หลัก

- **Single Agent**: ใช้ agent ตัวเดียวกับงานที่มีขอบเขตชัดเจน เช่น เปรียบเทียบไฟล์แล้วสรุปสิ่งที่เปลี่ยนแปลง
- **Multi-Agent Workforce**: แบ่งงานให้ agent เฉพาะทางหลายตัว เช่น ให้ตัวหนึ่งรวบรวมแหล่งข้อมูลและอีกตัววิเคราะห์ข้อมูล แล้วรวมผลเป็นรายงานเดียว
- **Automations**: ตั้งเวลาให้งานทำซ้ำ เช่น รายงานประจำสัปดาห์ หรือเริ่มงานจาก webhook
- **Skills**: บันทึก workflow เป็น Skill เพื่อนำกลับมาใช้ และกำหนดได้ว่า agent ตัวใดใช้ Skill นั้นได้
- **Spaces**: ใช้โฟลเดอร์ในเครื่องเป็นพื้นที่ทำงาน และกำหนดขอบเขตสิ่งที่ agent แก้ไขได้
- **Model choice**: ใช้ model ที่ให้บริการบน cloud, ใช้ API key ของตนเอง (BYOK) หรือรัน model ในเครื่อง
- **Toolkits และ MCP**: มี browser และ terminal toolkit ในตัว และเชื่อมต่อเครื่องมือภายนอกผ่าน **MCP** ได้

**Eigent CLI** ใช้สั่งงานจาก terminal ได้แม้ปิดแอป desktop อยู่ โดย Eigent จะทำงานเบื้องหลังและแสดงความคืบหน้าใน terminal นอกจากนี้ยังใช้ติดตามงานที่กำลังทำอยู่ในแอป desktop ได้ เมื่อเปิดการตั้งค่า Command line access แล้ว

ตัวอย่างงานที่โปรเจกต์นำเสนอ ได้แก่ การสรุป pull request ในรอบเดือน การตรวจสอบสาเหตุที่ CI ล้มเหลว การจัดระเบียบไฟล์ การสร้างแผนภูมิจากข้อมูล ticket และการสร้างเกม

## การติดตั้งและการใช้งาน

**Local Deployment** เป็นวิธีที่ผู้พัฒนาแนะนำ โดยรัน backend server ในเครื่องและเชื่อมต่อกับ local model ผ่าน vLLM, Ollama หรือ LM Studio วิธีนี้แยกจากบริการ cloud โดยสมบูรณ์และไม่ต้องมีบัญชี cloud

**Quick Start** เหมาะสำหรับการทดลองใช้ ต้องมี Node.js เวอร์ชัน 18–22 และ npm วิธีนี้เชื่อมต่อกับ cloud backend ของ Eigent จึงต้องลงทะเบียนบัญชีก่อน

```bash
git clone https://github.com/eigent-ai/eigent.git
cd eigent
npm install
npm run dev
```

เมื่อติดตั้ง CLI และตั้งค่า model แล้ว สามารถสั่งงานกับโฟลเดอร์ปัจจุบันได้ด้วยคำสั่งต่อไปนี้ หากต้องการแบ่งงานให้ agent หลายตัว ให้เพิ่ม `--mode workforce`

```bash
eigent run "List TODOs" --space .
```

นอกจากนี้ยังมี **Cloud Version** ซึ่งผู้พัฒนาดูแล model, API และพื้นที่จัดเก็บข้อมูลให้ และแบบ **Enterprise** ซึ่งเพิ่ม SSO, access control, monitoring, evaluation และ SLA

## บริบทในระบบนิเวศ

Eigent อยู่ในกลุ่มแอป AI agent สำหรับงานทั่วไปที่รันในเครื่องของผู้ใช้ได้ ทางเลือกในกลุ่มเดียวกันคือ [AgenticSeek](https://github.com/Fosowl/agenticSeek) ซึ่งเน้นการประมวลผลในเครื่อง ใช้งานผ่าน web interface หรือ CLI และเลือก agent ที่เหมาะกับคำขอให้โดยอัตโนมัติ อีกทางเลือกหนึ่งคือ [Lemon AI](https://github.com/hexdocom/lemonai) ซึ่งเป็นระบบ self-hosted ที่เน้นการพัฒนาตนเองจากหน่วยความจำและประสบการณ์ และรันโค้ดใน Docker sandbox ส่วน Eigent เน้นแอป desktop ที่สลับระหว่าง agent เดียวกับ Multi-Agent Workforce ได้

เมื่อใช้งานแบบ local สามารถใช้ [vLLM](https://github.com/vllm-project/vllm) เป็น inference engine สำหรับให้บริการ model แก่ Eigent ได้