---
url: "https://github.com/flukelaster/ai-trading-agent"
displayName: "AI Trading Agent"
category: "AI-Agent :: Apps & Assistants"
tags:
  - "trading"
  - "finance"
summary: "แพลตฟอร์มการซื้อขายหลักทรัพย์อัตโนมัติ"
addedDate: "2026-04-29"
---

**ai-trading-agent** คือแพลตฟอร์มการซื้อขายหลักทรัพย์อัตโนมัติแบบ multi-symbol ที่ขับเคลื่อนด้วย AI agent โดยมีแกนกลางเป็น Claude AI จาก Anthropic ระบบนี้ถูกออกแบบให้สามารถวิเคราะห์ตลาดและส่งคำสั่งซื้อขายได้อย่างอิสระโดยไม่ต้องมีการแทรกแซงจากมนุษย์ในทุกขั้นตอน รองรับสินทรัพย์หลักสี่ประเภท ได้แก่ ทองคำ (XAUUSD), น้ำมัน (OILCash), Bitcoin (BTCUSD) และคู่สกุลเงิน USDJPY ทั้งหมดดำเนินการผ่านแพลตฟอร์ม **MetaTrader 5** ซึ่งเป็นมาตรฐานอุตสาหกรรมสำหรับการซื้อขายในตลาด Forex และสินทรัพย์อนุพันธ์
โปรเจกต์นี้พัฒนาโดย **flukelaster** ในฐานะโปรเจกต์ส่วนตัวที่เปิดเป็น public repository โดยมีจำนวน commit ถึง 153 รายการ ซึ่งบ่งชี้ว่ามีการพัฒนาอย่างต่อเนื่องและมีความสมบูรณ์ในระดับหนึ่ง โค้ดเบสส่วนใหญ่ (75.1%) เขียนด้วย Python และอีก 23.3% เป็น TypeScript
---
### สถาปัตยกรรมของระบบ
สถาปัตยกรรมของโปรเจกต์นี้แบ่งออกเป็นสี่ชั้นหลักที่ทำงานสัมพันธ์กัน
**Frontend** พัฒนาด้วย Next.js 16 และ React 19 ทำหน้าที่เป็น dashboard สำหรับผู้ใช้ โดย deploy บน Vercel และสื่อสารกับ Backend ผ่านทั้ง HTTPS และ WebSocket เพื่อรองรับการอัปเดตข้อมูลแบบ real-time
**Backend** พัฒนาด้วย FastAPI 0.115 ซึ่ง deploy บน Railway ภายในชั้นนี้ประกอบด้วยระบบย่อยหลายส่วน ได้แก่ Auth Layer, Secrets Vault, Runner Manager และ Agent Entrypoint ที่เป็นหัวใจของการประมวลผล AI โดยใช้ SQLAlchemy 2.0 แบบ async ร่วมกับ PostgreSQL 15 และ Redis 7 สำหรับจัดการฐานข้อมูลและ job queue
**MT5 Bridge** เป็น component ที่รันบน Windows VPS แยกต่างหาก ทำหน้าที่เชื่อมต่อระหว่าง Backend กับแอปพลิเคชัน MetaTrader 5 โดยรับคำสั่งซื้อขายผ่าน HTTP แล้วส่งต่อไปยัง broker จริง ข้อจำกัดด้าน operating system ของ MetaTrader 5 ที่รองรับเฉพาะ Windows ทำให้จำเป็นต้องแยก component นี้ออกมาโดยเฉพาะ
**Multi-Agent Pipeline** คือส่วนที่น่าสนใจที่สุดในเชิงสถาปัตยกรรม AI โดยระบบประกอบด้วย agent ผู้เชี่ยวชาญห้าตัวที่ทำงานร่วมกัน ได้แก่ **Reflector** ที่ทบทวนการซื้อขายในอดีต, **Technical Analyst** ที่วิเคราะห์ indicator ทางเทคนิค, **Fundamental Analyst** ที่ประเมิน sentiment ของตลาด, **Risk Analyst** ที่คำนวณความเสี่ยงของ portfolio และ **Orchestrator** ที่ทำการตัดสินใจขั้นสุดท้าย โดย agent ทั้งสี่ตัวแรกใช้ Claude Haiku ซึ่งประหยัดค่าใช้จ่ายและตอบสนองเร็ว ขณะที่ Orchestrator ใช้ Claude Sonnet เพื่อความสามารถในการให้เหตุผลที่ซับซ้อนกว่า
---
### เทคโนโลยีหลักที่ใช้
ฝั่ง AI และ Machine Learning ระบบใช้ **Anthropic SDK** เพื่อเชื่อมต่อกับ Claude และรองรับ **MCP (Model Context Protocol)** โดยมี tool ให้ agent เรียกใช้ทั้งหมด 36 ชนิด ครอบคลุมตั้งแต่การดึงข้อมูลราคาจนถึงการส่งคำสั่ง trade นอกจากนี้ยังรวม **LightGBM** สำหรับโมเดล machine learning ที่ฝึกแยกตาม symbol โดยใช้ feature มากกว่า 40 ตัว พร้อมระบบตรวจจับ drift และ auto-retrain
ด้าน authentication ระบบใช้ **WebAuthn (Passkey)** ซึ่งเป็นมาตรฐาน passwordless login ที่รองรับ fingerprint, Face ID และ YubiKey ร่วมกับ **JWT httpOnly cookie** สำหรับการจัดการ session ส่วนการรักษาความลับของ API key และ token ต่าง ๆ ใช้การเข้ารหัสด้วย **AES-256-GCM** ใน Secrets Vault ที่สร้างขึ้นเฉพาะในระบบนี้
---
### ฟีเจอร์หลักที่น่าสนใจ
**Guardrails** คือระบบป้องกันความเสี่ยงที่ผู้พัฒนาออกแบบให้ agent ไม่สามารถข้ามผ่านได้ (non-bypassable) ครอบคลุมการจำกัด lot size, ขาดทุนสูงสุดต่อวัน และความถี่ในการ trade ซึ่งเป็นมาตรการสำคัญที่ป้องกันไม่ให้ AI ตัดสินใจผิดพลาดในทางที่เสียหาย
**Gradual Rollout** คือระบบ deployment สี่ระดับ ได้แก่ Shadow (สังเกตโดยไม่ trade จริง), Paper (จำลองการ trade), Micro-Live (trade ด้วยเงินจริงจำนวนน้อย) และ Live (ใช้งานเต็มรูปแบบ) ซึ่งช่วยให้ผู้ใช้ทดสอบและตรวจสอบพฤติกรรมของระบบก่อนนำเข้าสู่การใช้งานจริง
**Adaptive Strategy** คือการตรวจจับสภาวะตลาด (Regime Detection) โดยแยกแยะระหว่างตลาดที่กำลัง trending, ranging หรือ volatile จากนั้นเลือกใช้ strategy ที่เหมาะสมโดยอัตโนมัติ ระบบรองรับ strategy ห้าแบบ ได้แก่ EMA Crossover, RSI Filter, Breakout, Mean Reversion และ ML Signal พร้อม Ensemble ที่รวมสัญญาณจากหลาย strategy เข้าด้วยกัน
**Session Memory** ใช้ Redis เก็บ context ของ agent ข้ามรอบการทำงาน ทำให้ agent สามารถ "จดจำ" รูปแบบและบทเรียนจากการ trade ที่ผ่านมาได้ ซึ่งเป็นส่วนหนึ่งของ Self-Reflection ที่ Reflector agent ทำหน้าที่ทบทวนผลการ trade ในอดีตเพื่อปรับปรุงการตัดสินใจในอนาคต
---
### โครงสร้างของ Codebase
โปรเจกต์จัดแบ่ง directory อย่างชัดเจนเป็นสี่ส่วน ได้แก่ `backend/`, `frontend/`, `mcp_server/` และ `mt5_bridge/` ภายใน `backend/` มีการแบ่งโมดูลตามความรับผิดชอบ ประกอบด้วย `strategy/` สำหรับ trading strategy, `risk/` สำหรับการบริหารความเสี่ยง, `ml/` สำหรับโมเดล machine learning, `ai/` สำหรับการเชื่อมต่อ Claude และ `runner/` สำหรับจัดการ Docker sandbox runner ระบบมี test ทั้งหมด 413 ชุด (unit + integration) ซึ่งเป็นตัวชี้วัดคุณภาพของ codebase ที่ดี
---
### การติดตั้งและ Deploy
การติดตั้งใช้ **Docker Compose** เป็นจุดเริ่มต้นเพื่อ spin up PostgreSQL และ Redis ในเครื่อง local จากนั้น Backend รันด้วย `uvicorn` บน Python virtual environment โดยต้องกำหนด environment variable สำคัญหลายตัว ได้แก่ `SECRET_KEY` สำหรับ JWT, `VAULT_MASTER_KEY` สำหรับการเข้ารหัส Vault, `CLAUDE_OAUTH_TOKEN` สำหรับเชื่อมต่อ Claude และ `ROLLOUT_MODE` ที่กำหนดระดับการ deploy
ส่วน MT5 Bridge ต้องติดตั้งและรันบน Windows VPS แยกต่างหาก เนื่องจาก MetaTrader 5 ทำงานได้เฉพาะบน Windows เท่านั้น ขณะที่ Frontend รันด้วย `npm run dev` ในระหว่างพัฒนา หรือ deploy บน Vercel ในการใช้งานจริง ระบบ CI/CD ใช้ **GitHub Actions** ตรวจสอบคุณภาพโค้ดด้วย ruff (Python linter), pytest (testing), tsc (TypeScript type check) และ build check พร้อม Railway auto-deploy สำหรับ Backend
---
### บริบทใน Ecosystem ที่เกี่ยวข้อง
โปรเจกต์นี้อยู่ใน intersection ของหลาย ecosystem พร้อมกัน ในแง่ **Algorithmic Trading** ใช้ MetaTrader 5 ซึ่งเป็น platform มาตรฐานที่ broker รายใหญ่ทั่วโลกรองรับ และมี Python library `MetaTrader5` ที่ได้รับการสนับสนุนอย่างเป็นทางการ ในแง่ **AI Agent** โปรเจกต์นี้ใช้ MCP ซึ่งเป็น protocol ที่ Anthropic ผลักดันให้เป็นมาตรฐานการเชื่อมต่อระหว่าง AI model กับ external tool ทำให้สอดคล้องกับแนวทางการพัฒนา agentic system ในปัจจุบัน
ในแง่ **Machine Learning** การเลือก LightGBM สะท้อนแนวทาง practical ที่ยังได้รับความนิยมในงาน tabular data และ time-series prediction เนื่องจากประสิทธิภาพสูงและตีความผลได้ง่ายกว่า deep learning ทั่วไป โดยรวมแล้ว ai-trading-agent เป็นตัวอย่างที่ครอบคลุมของการนำ LLM-based agent มาประยุกต์ใช้กับระบบที่ต้องการความน่าเชื่อถือและมีความเสี่ยงทางการเงินจริง ซึ่งทำให้การออกแบบ guardrails และ gradual rollout กลายเป็นส่วนสำคัญของสถาปัตยกรรม มากกว่าจะเป็นแค่ฟีเจอร์เสริม
