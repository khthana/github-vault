---
url: "https://github.com/youngkent/clawtime"
displayName: "ClawTime"
category: "AI-Agent :: Apps & Assistants"
tags:
  - "openclaw"
  - "web-ui"
summary: "เกี่ยวกับ OpenClaw"
addedDate: "2026-04-29"
---

## ClawTime คืออะไร
**ClawTime** เป็นโปรเจกต์ open-source ที่ทำหน้าที่เป็น **web-based chat interface** สำหรับสื่อสารแบบ 1-on-1 กับ AI agent ส่วนตัว โดยออกแบบมาให้ทำงานในรูปแบบ **self-hosted** ทั้งหมด กล่าวคือข้อมูลทุกอย่าง ไม่ว่าจะเป็นประวัติการสนทนา, credentials, หรือไฟล์ที่เกี่ยวข้อง จะถูกจัดเก็บอยู่บนเครื่องของผู้ใช้เองโดยไม่ผ่าน cloud service หรือ third-party server ใดทั้งสิ้น โปรเจกต์นี้เผยแพร่ภายใต้ **MIT License** ซึ่งอนุญาตให้นำไปใช้งาน ดัดแปลง และแจกจ่ายต่อได้อย่างเสรี
## ผู้พัฒนา
ClawTime พัฒนาโดย **Keyun Tong** (GitHub: @youngkent) โดยใช้ชื่อผู้ใช้งาน GitHub ว่า youngkent Repository ปัจจุบันมีจำนวน commit ทั้งสิ้น 25 commits และมียอด star อยู่ที่ 47 ซึ่งบ่งบอกว่ายังเป็นโปรเจกต์ขนาดเล็กในช่วงเริ่มต้น แต่มีแนวคิดที่ชัดเจนและโครงสร้างที่จัดระเบียบไว้อย่างเป็นระบบ
## สถาปัตยกรรมและเทคโนโลยีที่ใช้
สถาปัตยกรรมของ ClawTime ประกอบด้วยสามส่วนหลักที่เชื่อมต่อกันเป็นลำดับชั้น ส่วนแรกคือ **Browser** ซึ่งทำหน้าที่เป็น client ฝั่งผู้ใช้ เชื่อมต่อกับส่วนที่สองคือ **ClawTime Server** ผ่าน HTTPS tunnel (เช่น Cloudflare Tunnel หรือ ngrok) จากนั้น ClawTime Server จะสื่อสารกับส่วนที่สามคือ **OpenClaw Gateway** ผ่าน **WebSocket** บน localhost
ในแง่ของ technology stack โปรเจกต์นี้เขียนด้วย **JavaScript** เป็นหลัก (86.7% ของ codebase) ร่วมกับ **CSS** (7.8%), **HTML** (3.2%), และ **Shell script** (2.3%) ฝั่ง server ใช้ **Node.js 18+** และมีไฟล์ **server.js** เป็น entry point หลัก ระบบ build และ dependency management ใช้ **npm** โดยมีการตั้งค่า **ESLint** สำหรับ code linting, **Prettier** สำหรับ code formatting, และ **Jest** สำหรับ automated testing
ข้อมูลทั้งหมดของระบบจะถูกจัดเก็บอยู่ใน directory **\~/.clawtime/** บนเครื่อง server ซึ่งประกอบด้วยไฟล์ **.env** สำหรับ configuration, **messages.json** สำหรับประวัติการสนทนา, **credentials.json** สำหรับ passkey credentials, และ directory **avatars/** สำหรับ avatar ที่ปรับแต่งเอง
## ฟีเจอร์หลัก
**ความเป็นส่วนตัวระดับสูง** เป็นหัวใจสำคัญของ ClawTime ระบบใช้การเชื่อมต่อแบบ **WebSocket โดยตรง** ไปยัง OpenClaw Gateway บนเครื่อง local โดยไม่ส่งข้อมูลออกไปยังเครื่องภายนอก การเข้ารหัสใช้ **E2E encryption** ด้วย **ECDH P-256** สำหรับ key exchange และ **AES-256-GCM** สำหรับ symmetric encryption ไม่มีการเก็บ analytics หรือ tracking ใดทั้งสิ้น
**การสนทนาด้วยเสียง (Voice Conversations)** เป็นอีกจุดเด่นที่ทำให้ ClawTime แตกต่างจาก text-only chat interface ทั่วไป ผู้ใช้สามารถแตะที่ avatar เพื่อเริ่มพูด โดยระบบใช้ **browser-based speech recognition** สำหรับรับฟังเสียง และใช้ **edge-tts** ฝั่ง server สำหรับ text-to-speech โดยไม่ต้องใช้ API key เพิ่มเติม นอกจากนี้ยังรองรับ **barge-in** ซึ่งหมายความว่าผู้ใช้สามารถพูดขัดจังหวะขณะที่ AI กำลังตอบอยู่ได้
**Animated 3D Avatar** เป็นตัวละครสามมิติแบบ voxel-style ที่สะท้อนสถานะของ AI agent ในขณะนั้น avatar จะแสดงพฤติกรรมที่แตกต่างกันตามสถานะ เช่น สถานะ **Idle** จะแสดงการหายใจเบาๆ, สถานะ **Thinking** จะแสดงการมองรอบข้าง, สถานะ **Working** จะแสดงการพิมพ์บนแล็ปท็อปสำหรับงานที่ใช้เวลานาน, สถานะ **Talking** จะขยับปากตามการพูด, และยังมีสถานะทางอารมณ์อื่นเช่น **Happy**, **Error**, และ **Sleeping** ผู้ใช้สามารถสร้าง avatar แบบกำหนดเองให้เข้ากับบุคลิกของ agent ได้
**Passwordless Authentication** ใช้ระบบ **WebAuthn passkeys** ซึ่งรองรับการยืนยันตัวตนผ่าน Face ID, fingerprint, หรือ security key ทำให้ไม่ต้องจำรหัสผ่านและลดความเสี่ยงจากการรั่วไหลของรหัสผ่าน การลงทะเบียนครั้งแรกใช้ **one-time setup token**
**Agent-Modifiable Interface** เป็นแนวคิดที่น่าสนใจอย่างยิ่ง กล่าวคือ AI agent สามารถเข้าถึง codebase ของ ClawTime ได้โดยตรง และสามารถปรับแต่ง UI ได้แบบ real-time, เพิ่มฟีเจอร์ใหม่, แก้ไขข้อผิดพลาดโดยไม่ต้องมีมนุษย์เข้ามาแทรกแซง รวมถึงสร้าง avatar แบบกำหนดเองได้ ฟีเจอร์นี้สอดคล้องกับแนวคิด **self-improving agent** ที่ OpenClaw ส่งเสริม
## การติดตั้งและ Requirements
กระบวนการติดตั้ง ClawTime ออกแบบมาให้ทำงานร่วมกับ AI agent โดยตรง โดยผู้ใช้เพียงส่ง link ของไฟล์ [**SKILL.md**](http://skill.md/) ให้กับ AI agent ของตนเอง แล้ว agent จะดำเนินการติดตั้ง, กำหนดค่า, และ deploy ให้โดยอัตโนมัติ ซึ่งเป็นรูปแบบที่สอดคล้องกับระบบนิเวศของ OpenClaw ที่ agent สามารถเรียนรู้ทักษะใหม่ผ่าน [**SKILL.md**](http://skill.md/) ได้
สำหรับ requirements ที่จำเป็น ได้แก่ **OpenClaw Gateway** ที่ต้องรันอยู่บนเครื่อง local, **Node.js เวอร์ชัน 18 ขึ้นไป**, และ **tunnel service** สำหรับการเข้าถึงจากภายนอก (เช่น Cloudflare Tunnel หรือ ngrok) เพื่อให้ผู้ใช้สามารถเข้าถึง ClawTime ผ่าน browser บนมือถือหรืออุปกรณ์อื่นที่อยู่นอกเครือข่าย local ได้
## บริบทในระบบนิเวศ OpenClaw
เพื่อเข้าใจตำแหน่งของ ClawTime จำเป็นต้องเข้าใจระบบนิเวศของ **OpenClaw** ก่อน OpenClaw เป็นโปรเจกต์ open-source ขนาดใหญ่ที่มียอด GitHub star มากกว่า 68,000 พัฒนาโดย **Peter Steinberger** (ผู้ก่อตั้ง PSPDFKit) ทำหน้าที่เป็น **personal AI assistant gateway** ที่รันบนเครื่องของผู้ใช้เอง โดย OpenClaw Gateway เป็น daemon process ที่เชื่อมต่อ messaging platform ต่างๆ (เช่น WhatsApp, Telegram, Slack, Discord, iMessage) เข้ากับ AI model (เช่น Claude, GPT-4o, Gemini, หรือ model ที่รันผ่าน Ollama) และสามารถเรียกใช้เครื่องมือต่างๆ เช่น browser automation, file management, และ shell commands ได้
ClawTime จึงเป็น **frontend layer เฉพาะทาง** ที่ให้ประสบการณ์ chat แบบ rich media ซึ่ง OpenClaw Gateway เองไม่ได้มีให้ในตัว ในขณะที่ OpenClaw มี **WebChat** channel เป็น built-in อยู่แล้ว ClawTime นำเสนอประสบการณ์ที่ลึกกว่า ด้วย animated avatar, voice conversation, และ E2E encryption ซึ่งทำให้มันอยู่ในตำแหน่งของ **companion web client** ที่เสริมความสามารถให้กับ OpenClaw ecosystem ไม่ใช่ตัวทดแทน
ในภาพรวม ClawTime ตอบโจทย์กลุ่มผู้ใช้ที่ต้องการ AI assistant ส่วนตัวที่ **privacy-first**, มี **multimodal interaction** (ทั้งข้อความและเสียง), และมี **visual feedback** ผ่าน avatar ที่มีชีวิตชีวา ซึ่งเป็นส่วนที่ขาดหายไปใน chat interface แบบ text-only ทั่วไป
