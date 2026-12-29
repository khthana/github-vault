---
url: "https://github.com/himself65/finance-skills"
displayName: "finance-skills"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "finance"
summary: "Agent Skills ที่ออกแบบมาเพื่อเสริมขีดความสามารถด้านการวิเคราะห์ทางการเงินให้กับ AI agent โดยเฉพาะ Claude"
addedDate: "2026-05-10"
---

**finance-skills** คือ collection ของ **Agent Skills** ที่ออกแบบมาเพื่อเสริมขีดความสามารถด้านการวิเคราะห์ทางการเงินให้กับ AI agent โดยเฉพาะ Claude ครอบคลุมทั้งการดึงข้อมูลตลาด การวิเคราะห์ options strategies การประเมินมูลค่าหุ้น และการติดตาม sentiment จากสื่อสังคมออนไลน์ โปรเจกต์ระบุอย่างชัดเจนว่าจัดทำขึ้นเพื่อวัตถุประสงค์ทางการศึกษาและให้ข้อมูลเท่านั้น ไม่ใช่คำแนะนำการลงทุน และมีข้อกำหนดเด็ดขาดว่าทุก skill ที่เชื่อมต่อกับระบบ brokerage จะต้องเป็น read-only เท่านั้น ไม่อนุญาตให้ AI สั่ง execute order ซื้อขายจริงในทุกกรณี
### ผู้พัฒนาและบริบทที่มา
ผู้พัฒนาหลักคือ **Alex Yang** หรือ `himself65` นักพัฒนาซอฟต์แวร์ที่ใช้ repository นี้เป็นฐาน open-source ของผลิตภัณฑ์เชิงพาณิชย์ชื่อ **Funda.ai** ซึ่งเป็นแอปพลิเคชันวิเคราะห์หุ้นที่ขับเคลื่อนด้วย AI ผู้พัฒนาประกาศเจตนารมณ์ว่าเนื่องจากส่วนที่เป็น skill logic ไม่มี proprietary secret ใด จึงเผยแพร่เป็น open-source เพื่อให้ชุมชนนำไปใช้และปรับปรุงต่อได้ โปรเจกต์เริ่มได้รับความสนใจอย่างรวดเร็วโดยมีจำนวน star บน GitHub เกิน 1,000 ดาวในระยะเวลาอันสั้น
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์นี้สร้างบน **Agent Skills open standard** ซึ่งเดิมพัฒนาโดย Anthropic ก่อนที่จะแยกออกมาเป็น specification อิสระภายใต้ชื่อ **agentskills.io** มาตรฐานนี้กำหนดรูปแบบ directory structure และ metadata ให้ AI agent ต่างๆ สามารถโหลดและเรียกใช้ skill ได้ในลักษณะเดียวกัน โครงสร้างภายในเป็น documentation/reference repository ล้วนๆ ไม่มี build system, package.json, หรือ test suite ใดๆ ทุก skill จัดเก็บในรูป subdirectory ภายใต้โฟลเดอร์ `skills/` และเมื่อมีการ push ขึ้น main branch GitHub Actions workflow จะทำการ zip แต่ละ skill แล้ว publish เป็น GitHub Release ที่ tag ว่า `latest` อัตโนมัติ
เมื่อใช้งานในรูปแบบ plugin การอ้างอิง skill จะมี namespace ในรูปแบบ `/finance-skills:<skill-name>` เช่น `/finance-skills:options-payoff` ซึ่งป้องกันการชนกับ skill ชื่อเดียวกันจาก repository อื่น
### Skills หลักและฟีเจอร์
**options-payoff** เป็น skill สำหรับสร้าง interactive options payoff curve chart รองรับ strategies ที่หลากหลาย ครอบคลุม Bull Call Spread, Bear Put Spread, Butterfly, Iron Condor, Straddle, Strangle, Covered Call และ Calendar Spread ผู้ใช้สามารถปรับ parameter ต่างๆ แบบ dynamic ผ่าน widget ที่แสดงผลโดยตรงภายใน Claude ซึ่งอาศัย generative UI capability ของ Claude.ai
**yfinance-data** คือ skill ที่ wrap การทำงานของไลบรารี `yfinance` ของ Python ให้ AI agent เรียกใช้ได้ ครอบคลุมการดึงข้อมูลราคาหุ้น ข้อมูล OHLCV (Open/High/Low/Close/Volume) ย้อนหลัง งบการเงิน (financial statements) options chains, dividends, earnings, analyst recommendations และ screener สำหรับคัดกรองหุ้นตามเงื่อนไข นอกจากนี้ยังรองรับ **DCF + relative + SOTP triangulation** ซึ่งเป็นกระบวนการประเมินมูลค่าแบบ 3 วิธีร่วมกัน ได้แก่ Discounted Cash Flow, relative valuation ผ่าน comparable multiples และ Sum of the Parts โดยคำนวณ implied share price พร้อม WACC × g sensitivity matrix และ Bull/Base/Bear scenarios
**telegram-news** ใช้เครื่องมือ `tdl` (Telegram Downloader) เชื่อมต่อกับ channel ข่าวการเงินบน Telegram ในโหมด read-only รองรับ one-time QR code login สำหรับ authenticate และ export message history จาก channel ที่ต้องการ ใช้สำหรับติดตามข่าวสารด้านคริปโตและการเงินที่กระจายตัวอยู่ใน community บน Telegram
**twitter** อนุญาตให้ค้นหาและอ่าน tweet เกี่ยวกับการเงิน ติดตาม analyst commentary และ monitor earnings sentiment ผ่าน `twitter-cli` โดยไม่ต้องใช้ API key เนื่องจากทำงานผ่าน browser cookies แทน
**generative-ui** เป็น design system และ guideline สำหรับใช้ความสามารถ `show_widget` ของ Claude.ai ในการ render interactive HTML/SVG widget ตรงภายใน conversation ได้แก่ charts, dashboards, และ interactive explainers ซึ่ง skill อื่นๆ ในชุดนี้อาศัย generative-ui เป็น dependency สำหรับการแสดงผล
ตามข้อมูลจาก documentation site ปัจจุบัน repository รองรับ **22 skills** ครอบคลุม plugin groups ได้แก่ `finance-market-analysis`, `finance-social-readers`, `finance-data-providers`, `finance-startup-tools`, `finance-ui-tools` และ `finance-skill-creator` โดย social readers รองรับแหล่งข้อมูลกว่า 90 แหล่งผ่าน opencli adapters เช่น Yahoo Finance, Bloomberg, Reuters, Reddit, HackerNews, Substack, และ arXiv
### การติดตั้ง
วิธีที่แนะนำสำหรับ **Claude Code** คือใช้คำสั่ง `npx skills add himself65/finance-skills` ซึ่งจะติดตั้ง skill ทั้งหมดลงใน project directory ปัจจุบัน หรือระบุ skill เฉพาะเจาะจงด้วย flag `--skill <name>` และเพิ่ม `-g` หากต้องการให้ใช้ได้ทุก project บนเครื่อง ส่วนวิธี manual คือ copy directory ของ skill ไปวางที่ `~/.claude/skills/` (global) หรือ `.claude/skills/` (project-local) โดยตรง
สำหรับ **Claude.ai** (Web/Desktop) ผู้ใช้ต้องเปิดใช้ Code execution and file creation จาก Settings \> Capabilities ก่อน จากนั้น download ไฟล์ zip ของ skill ที่ต้องการจาก latest release และ upload ผ่านเมนู Customize \> Skills
### บริบทใน Ecosystem
finance-skills เป็นหนึ่งในตัวอย่างที่โดดเด่นที่สุดของการนำ **Agent Skills open standard** ไปสร้าง domain-specific skill collection สำหรับ vertical ทางการเงิน มาตรฐาน Agent Skills ที่ระบุว่าตัวเองเป็น open standard ได้รับการ adopt จาก agent ชั้นนำหลายตัว เช่น Claude Code, Cursor, Amp, Letta, GitHub Copilot, VS Code รวมถึง Gemini CLI ทำให้ skill ชุดนี้สามารถติดตั้งบน agent อื่นได้ด้วยคำสั่ง `npx skills add himself65/finance-skills -a <agent-name>`
ในบริบทของ ecosystem การเงิน โปรเจกต์นี้มีจุดยืนที่ต่างจากชุด skill ระดับ enterprise อย่างที่ Anthropic สร้างร่วมกับ LSEG ซึ่งเน้น institutional data ที่มีค่าใช้จ่ายสูง ขณะที่ finance-skills ใช้แหล่งข้อมูล **public และ open** ทั้งหมดเป็นหลัก อาทิ Yahoo Finance ผ่าน yfinance และ social media ผ่าน cookie-based tools จึงเหมาะสำหรับนักลงทุนรายย่อย นักวิเคราะห์อิสระ และนักพัฒนาที่ต้องการ prototype ระบบวิเคราะห์การเงินเบื้องต้นโดยไม่เสียค่าบริการ data provider
