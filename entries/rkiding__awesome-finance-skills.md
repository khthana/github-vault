---
url: "https://github.com/RKiding/Awesome-finance-skills"
displayName: "Awesome Finance Skills"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "finance"
  - "awesome-list"
summary: "collection ของ AI Agent Skills ด้านการเงิน"
addedDate: "2026-05-06"
---

## From Claude Code และ Coding AI Agent: Awesome Finance Skills

**Awesome Finance Skills** คือ collection ของ **AI Agent Skills** ที่ออกแบบมาเพื่อเสริมขีดความสามารถด้านการวิเคราะห์ทางการเงินให้แก่ LLM-based agent โดยทันที โปรเจกต์นี้มีแนวคิดหลักคือ "plug-and-play" กล่าวคือผู้ใช้สามารถติดตั้งชุด skill และเริ่มใช้งานได้โดยไม่ต้องสร้างโครงสร้างพื้นฐานเองตั้งแต่ต้น เป้าหมายคือให้ agent ทั่วไปสามารถทำหน้าที่คล้ายนักวิเคราะห์การเงินระดับมืออาชีพได้ ครอบคลุมตั้งแต่การรับข่าวสารตลาดแบบ real-time ไปจนถึงการพยากรณ์ราคาหลักทรัพย์
---
### ผู้พัฒนาและที่มา
โปรเจกต์นี้พัฒนาโดย **RKiding** นักพัฒนาในระบบนิเวศ open-source ที่เน้น agentic AI สำหรับ fintech โดยเฉพาะ และเป็นส่วนหนึ่งของ ecosystem ที่ใหญ่กว่าชื่อว่า **AlphaEar** ซึ่งเป็น autonomous financial analysis framework ฉบับสมบูรณ์ **Awesome Finance Skills** จึงมีสถานะเป็น modular skill layer ที่แยกออกมาจาก AlphaEar เพื่อให้ผู้ใช้งานที่ไม่ต้องการ framework ทั้งหมดสามารถหยิบใช้เฉพาะ skill ที่ต้องการได้ โปรเจกต์มีภาษาโปรแกรมหลักเป็น **Python 100%** รองรับผู้ใช้ทั้งภาษาอังกฤษและภาษาจีน สะท้อนถึงกลุ่มเป้าหมายที่เน้นตลาด A-share และ HK-share เป็นสำคัญ
---
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์ใช้แนวคิด **Skill-as-a-File** โดยแต่ละ skill จะถูกจัดเก็บในรูปแบบโฟลเดอร์ที่มีไฟล์ `SKILL.md` เป็นแกนหลัก ซึ่ง agent framework จะอ่านและตีความ SKILL.md เพื่อทราบว่า skill นั้นทำงานอย่างไรและควรเรียกใช้เมื่อใด โครงสร้างของ repository แบ่งออกเป็นสามส่วน ได้แก่ `skills/` สำหรับเก็บ skill แต่ละชุด, `tests/` สำหรับชุดทดสอบ, และ `figs/` สำหรับภาพประกอบ
ในส่วนของ model และ library ที่เกี่ยวข้อง skill ชุด sentiment วิเคราะห์ข้อมูลด้วย **FinBERT** ซึ่งเป็น BERT-based model ที่ fine-tune สำหรับ financial text โดยเฉพาะ และ/หรือ LLM ทั่วไป ส่วน skill ชุด predictor ใช้ **Kronos** ซึ่งเป็น time-series forecasting model ที่พัฒนาโดย Amazon และได้รับความนิยมสูงใน zero-shot forecasting ของข้อมูลอนุกรมเวลา skill ชุด logic-visualizer ผลิต output เป็น **Draw.io XML** เพื่อให้สามารถนำไปเปิดด้วยเครื่องมือสร้าง diagram ได้ทันที และ skill ชุด search รองรับ **Jina**, **DuckDuckGo**, และ **Baidu** เป็น search backend รวมถึงมีความสามารถด้าน **local RAG** สำหรับการค้นหาจากเอกสารภายในด้วย
---
### ฟีเจอร์หลัก
โปรเจกต์นี้ประกอบด้วย 8 skill ดังนี้
**alphaear-news** รวบรวมข่าวการเงินแบบ real-time จากแหล่งข้อมูลมากกว่า 10 แหล่ง ครอบคลุมทั้ง Cailian (财联社), Wall Street Journal, Weibo และ Polymarket ซึ่งเป็น prediction market ชั้นนำ
**alphaear-stock** ดึงข้อมูลราคาหุ้น A-share และ HK-share ครอบคลุมการค้นหา ticker และข้อมูล **OHLCV** (Open, High, Low, Close, Volume) ในอดีต
**alphaear-sentiment** วิเคราะห์ sentiment ของข่าวและข้อความการเงินด้วย FinBERT และ LLM โดย output เป็นค่าตัวเลขในช่วง -1.0 ถึง +1.0 ซึ่งสามารถนำไปประกอบการตัดสินใจต่อได้
**alphaear-predictor** พยากรณ์ราคาหลักทรัพย์ด้วย Kronos model พร้อมปรับ prediction ตาม news sentiment ที่ได้จากการวิเคราะห์ข่าว
**alphaear-signal-tracker** ติดตาม investment signal ตลอดช่วงเวลา โดยจำแนกสถานะของ signal ออกเป็นสามระดับ ได้แก่ Strengthen, Weaken, และ Falsify
**alphaear-logic-visualizer** สร้าง transmission chain diagram อัตโนมัติ เพื่ออธิบายกลไกการส่งผ่านผลกระทบในตลาด เช่น การที่ราคาทองคำร่วงจะส่งผลต่อ A-share อย่างไรผ่านช่องทางใดบ้าง
**alphaear-reporter** สร้างรายงานการวิเคราะห์ระดับมืออาชีพ โดยผ่านกระบวนการ Plan → Write → Edit → Chart แบบครบวงจร
**alphaear-search** ค้นหาข้อมูลจากอินเทอร์เน็ตและ local document ด้วย RAG pipeline
---
### การติดตั้งและการใช้งาน
กระบวนการติดตั้งมีเพียงสองขั้นตอน คือ clone repository และ copy โฟลเดอร์ `skills/` ไปยัง directory ที่ agent framework กำหนดไว้ ไม่มีขั้นตอนการ build หรือ compile ใด ๆ โปรเจกต์รองรับ **หลาย agent framework** พร้อมกัน ดังนี้
**Antigravity** (Google Gemini ecosystem) รองรับทั้งระดับ workspace (`<workspace>/.agent/skills/`) และระดับ global (`~/.gemini/antigravity/global_skills/`)
**OpenCode** รองรับทั้งระดับ project (`.opencode/skills/` หรือ `.claude/skills/`) และระดับ global (`~/.config/opencode/skills/`)
**OpenClaw** กำหนด workspace skills ที่ `<workspace>/skills` ด้วย priority สูงสุด และ managed skills ที่ `~/.openclaw/skills`
**Claude Code / OpenAI Codex** รองรับ skill ระดับ personal (`~/.claude/skills/` หรือ `~/.codex/skills/`) และระดับ project (`.claude/skills/`)
---
### บริบทใน Ecosystem ที่เกี่ยวข้อง
โปรเจกต์นี้มีความสำคัญในฐานะตัวอย่างของ **agentic skill standardization** — แนวทางการออกแบบที่กำลังได้รับความนิยมในระบบนิเวศ AI agent ปี 2025–2026 โดยแทนที่จะผูก skill กับ framework เดียว การใช้ไฟล์ `SKILL.md` เป็น interface กลางทำให้ skill เดียวกันทำงานได้บน Claude Code, Gemini, และ Codex พร้อมกัน แนวคิดนี้มีความคล้ายคลึงกับ **MCP (Model Context Protocol)** ของ Anthropic ในแง่ของการ decoupling tool จาก model แต่เน้นที่ตัวเนื้อหาและตรรกะของ skill มากกว่าการเชื่อมต่อกับ external server
ในบริบทของ fintech นั้น การผนวก Polymarket (prediction market), FinBERT (domain-specific NLP), และ Kronos (time-series foundation model) เข้าด้วยกันในชุด skill เดียวกัน สะท้อนทิศทางของ **AI-augmented quantitative analysis** ที่ต้องการผสานข้อมูลหลายมิติ ทั้งข่าว, sentiment, ราคา, และ forecast เพื่อให้ agent สามารถให้ข้อสรุปเชิงการลงทุนได้อย่างครอบคลุมในการเรียกใช้งานครั้งเดียว

## From Cyber Security & Others: Awesome Finance Skills

**Awesome Finance Skills** คือ collection ของ **AI Agent Skills** ที่ออกแบบมาเพื่อเสริมขีดความสามารถด้านการวิเคราะห์ทางการเงินให้แก่ LLM-based agent โดยทันที โปรเจกต์นี้มีแนวคิดหลักคือ "plug-and-play" กล่าวคือผู้ใช้สามารถติดตั้งชุด skill และเริ่มใช้งานได้โดยไม่ต้องสร้างโครงสร้างพื้นฐานเองตั้งแต่ต้น เป้าหมายคือให้ agent ทั่วไปสามารถทำหน้าที่คล้ายนักวิเคราะห์การเงินระดับมืออาชีพได้ ครอบคลุมตั้งแต่การรับข่าวสารตลาดแบบ real-time ไปจนถึงการพยากรณ์ราคาหลักทรัพย์
### ผู้พัฒนาและที่มา
โปรเจกต์นี้พัฒนาโดย **RKiding** นักพัฒนาในระบบนิเวศ open-source ที่เน้น agentic AI สำหรับ fintech โดยเฉพาะ และเป็นส่วนหนึ่งของ ecosystem ที่ใหญ่กว่าชื่อว่า **AlphaEar** ซึ่งเป็น autonomous financial analysis framework ฉบับสมบูรณ์ **Awesome Finance Skills** จึงมีสถานะเป็น modular skill layer ที่แยกออกมาจาก AlphaEar เพื่อให้ผู้ใช้งานที่ไม่ต้องการ framework ทั้งหมดสามารถหยิบใช้เฉพาะ skill ที่ต้องการได้ โปรเจกต์มีภาษาโปรแกรมหลักเป็น **Python 100%** รองรับผู้ใช้ทั้งภาษาอังกฤษและภาษาจีน สะท้อนถึงกลุ่มเป้าหมายที่เน้นตลาด A-share และ HK-share เป็นสำคัญ
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์ใช้แนวคิด **Skill-as-a-File** โดยแต่ละ skill จะถูกจัดเก็บในรูปแบบโฟลเดอร์ที่มีไฟล์ `SKILL.md` เป็นแกนหลัก ซึ่ง agent framework จะอ่านและตีความ SKILL.md เพื่อทราบว่า skill นั้นทำงานอย่างไรและควรเรียกใช้เมื่อใด โครงสร้างของ repository แบ่งออกเป็นสามส่วน ได้แก่ `skills/` สำหรับเก็บ skill แต่ละชุด, `tests/` สำหรับชุดทดสอบ, และ `figs/` สำหรับภาพประกอบ
ในส่วนของ model และ library ที่เกี่ยวข้อง skill ชุด sentiment วิเคราะห์ข้อมูลด้วย **FinBERT** ซึ่งเป็น BERT-based model ที่ fine-tune สำหรับ financial text โดยเฉพาะ และ/หรือ LLM ทั่วไป ส่วน skill ชุด predictor ใช้ **Kronos** ซึ่งเป็น time-series forecasting model ที่พัฒนาโดย Amazon และได้รับความนิยมสูงใน zero-shot forecasting ของข้อมูลอนุกรมเวลา skill ชุด logic-visualizer ผลิต output เป็น **Draw.io XML** เพื่อให้สามารถนำไปเปิดด้วยเครื่องมือสร้าง diagram ได้ทันที และ skill ชุด search รองรับ **Jina**, **DuckDuckGo**, และ **Baidu** เป็น search backend รวมถึงมีความสามารถด้าน **local RAG** สำหรับการค้นหาจากเอกสารภายในด้วย
### ฟีเจอร์หลัก
โปรเจกต์นี้ประกอบด้วย 8 skill ดังนี้
**alphaear-news** รวบรวมข่าวการเงินแบบ real-time จากแหล่งข้อมูลมากกว่า 10 แหล่ง ครอบคลุมทั้ง Cailian (财联社), Wall Street Journal, Weibo และ Polymarket ซึ่งเป็น prediction market ชั้นนำ
**alphaear-stock** ดึงข้อมูลราคาหุ้น A-share และ HK-share ครอบคลุมการค้นหา ticker และข้อมูล **OHLCV** (Open, High, Low, Close, Volume) ในอดีต
**alphaear-sentiment** วิเคราะห์ sentiment ของข่าวและข้อความการเงินด้วย FinBERT และ LLM โดย output เป็นค่าตัวเลขในช่วง -1.0 ถึง +1.0 ซึ่งสามารถนำไปประกอบการตัดสินใจต่อได้
**alphaear-predictor** พยากรณ์ราคาหลักทรัพย์ด้วย Kronos model พร้อมปรับ prediction ตาม news sentiment ที่ได้จากการวิเคราะห์ข่าว
**alphaear-signal-tracker** ติดตาม investment signal ตลอดช่วงเวลา โดยจำแนกสถานะของ signal ออกเป็นสามระดับ ได้แก่ Strengthen, Weaken, และ Falsify
**alphaear-logic-visualizer** สร้าง transmission chain diagram อัตโนมัติ เพื่ออธิบายกลไกการส่งผ่านผลกระทบในตลาด เช่น การที่ราคาทองคำร่วงจะส่งผลต่อ A-share อย่างไรผ่านช่องทางใดบ้าง
**alphaear-reporter** สร้างรายงานการวิเคราะห์ระดับมืออาชีพ โดยผ่านกระบวนการ Plan → Write → Edit → Chart แบบครบวงจร
**alphaear-search** ค้นหาข้อมูลจากอินเทอร์เน็ตและ local document ด้วย RAG pipeline
### การติดตั้งและการใช้งาน
กระบวนการติดตั้งมีเพียงสองขั้นตอน คือ clone repository และ copy โฟลเดอร์ `skills/` ไปยัง directory ที่ agent framework กำหนดไว้ ไม่มีขั้นตอนการ build หรือ compile ใด ๆ โปรเจกต์รองรับ **หลาย agent framework** พร้อมกัน ดังนี้
**Antigravity** (Google Gemini ecosystem) รองรับทั้งระดับ workspace (`<workspace>/.agent/skills/`) และระดับ global (`~/.gemini/antigravity/global_skills/`)
**OpenCode** รองรับทั้งระดับ project (`.opencode/skills/` หรือ `.claude/skills/`) และระดับ global (`~/.config/opencode/skills/`)
**OpenClaw** กำหนด workspace skills ที่ `<workspace>/skills` ด้วย priority สูงสุด และ managed skills ที่ `~/.openclaw/skills`
**Claude Code / OpenAI Codex** รองรับ skill ระดับ personal (`~/.claude/skills/` หรือ `~/.codex/skills/`) และระดับ project (`.claude/skills/`)
### บริบทใน Ecosystem ที่เกี่ยวข้อง
โปรเจกต์นี้มีความสำคัญในฐานะตัวอย่างของ **agentic skill standardization** — แนวทางการออกแบบที่กำลังได้รับความนิยมในระบบนิเวศ AI agent ปี 2025–2026 โดยแทนที่จะผูก skill กับ framework เดียว การใช้ไฟล์ `SKILL.md` เป็น interface กลางทำให้ skill เดียวกันทำงานได้บน Claude Code, Gemini, และ Codex พร้อมกัน แนวคิดนี้มีความคล้ายคลึงกับ **MCP (Model Context Protocol)** ของ Anthropic ในแง่ของการ decoupling tool จาก model แต่เน้นที่ตัวเนื้อหาและตรรกะของ skill มากกว่าการเชื่อมต่อกับ external server
ในบริบทของ fintech นั้น การผนวก Polymarket (prediction market), FinBERT (domain-specific NLP), และ Kronos (time-series foundation model) เข้าด้วยกันในชุด skill เดียวกัน สะท้อนทิศทางของ **AI-augmented quantitative analysis** ที่ต้องการผสานข้อมูลหลายมิติ ทั้งข่าว, sentiment, ราคา, และ forecast เพื่อให้ agent สามารถให้ข้อสรุปเชิงการลงทุนได้อย่างครอบคลุมในการเรียกใช้งานครั้งเดียว
