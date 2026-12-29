---
url: "https://github.com/chongdashu/browserbase-claude-code-stagehand"
displayName: "browserbase-claude-code-stagehand"
category: "AI-Coding :: Learning & Resources"
tags:
  - "claude-code"
  - "tdd"
  - "browser-automation"
  - "playwright"
  - "tutorials"
summary: "นำ Test-Driven Development (TDD) มาประยุกต์ใช้ร่วมกับ AI coding agent อย่าง Claude Code ผ่าน framework การทดสอบอัตโนมัติสองชนิดได้แก่ Playwright แบบดั้งเดิม และ Stagehand ที่ขับเคลื่อนด้วย AI"
addedDate: "2026-05-23"
---

**browserbase-claude-code-stagehand** เป็น repository เชิงการศึกษา (educational repository) ที่พัฒนาโดย **chongdashu** (นักพัฒนาอิสระที่ดำเนินช่อง YouTube ในชื่อ AI Insiders Club) โดยมี **Browserbase** เป็นผู้สนับสนุน โปรเจกต์นี้มีเป้าหมายเพื่อสาธิตวิธีการนำ **Test-Driven Development (TDD)** มาประยุกต์ใช้ร่วมกับ AI coding agent อย่าง **Claude Code** ผ่าน framework การทดสอบอัตโนมัติสองชนิดได้แก่ **Playwright** แบบดั้งเดิม และ **Stagehand** ที่ขับเคลื่อนด้วย AI ซึ่งการเปรียบเทียบทั้งสองแนวทางนี้เป็นแกนหลักของเนื้อหาทั้งหมด

---

### ผู้พัฒนาและบริบทที่มา

repository นี้เผยแพร่ภายใต้ชื่อ **Episode 9** ของซีรีส์ AI Insiders Club โดยเนื้อหาถูกออกแบบให้เป็น "learning kit" สำหรับผู้ที่ต้องการเรียนรู้การผสาน TDD เข้ากับ workflow ของ Claude Code โดยตรง chongdashu ได้แบ่งเนื้อหาออกเป็นสองระดับ คือ free tier สำหรับสาธารณะ และ Builder Pack แบบ premium ที่มีซอร์สโค้ดแอปพลิเคชันครบชุด repository มี 50 stars และ 11 forks นับตั้งแต่เผยแพร่ โดยเขียนด้วย **TypeScript 100%**

---

### สถาปัตยกรรมและเทคโนโลยีที่ใช้

ระบบนิเวศทางเทคโนโลยีของโปรเจกต์นี้ประกอบด้วยองค์ประกอบหลักหลายชั้น ชั้นแรกคือ **Claude Code** ซึ่งทำหน้าที่เป็น AI coding agent หลัก รับคำสั่งในรูปแบบ sub-agent และ output style ที่กำหนดไว้ล่วงหน้า ชั้นที่สองคือ **Stagehand** ซึ่งเป็น framework ทดสอบ browser อัตโนมัติที่พัฒนาโดย Browserbase มีจุดเด่นคือการใช้ภาษาธรรมชาติ (natural language) ในการออกคำสั่งแทนการใช้ CSS selector หรือ XPath โดยต่อพ่วงกับ **OpenAI API** เพื่อตีความคำสั่งดังกล่าว ชั้นที่สามคือ **Playwright** ซึ่งทำหน้าที่เป็น test runner พื้นฐาน ทั้ง Stagehand และ Playwright ต่างใช้ Playwright เป็น runtime เดียวกัน แต่ Stagehand ครอบชั้น AI abstraction เพิ่มเติมอยู่ด้านบน ชั้นที่สี่คือ **Browserbase** ซึ่งเป็น cloud browser infrastructure สำหรับรัน test ใน environment ระยะไกล แทนที่จะต้องใช้ browser บน local machine เพียงอย่างเดียว
สำหรับแอปพลิเคชันที่ใช้เป็น test subject คือ **Color Mixer** ซึ่งเป็น web app ง่ายๆ ที่มี RGB slider, hex/RGB display, color preset 6 สี และ copy-to-clipboard ข้อกำหนดด้าน performance กำหนดให้ response time ต้องต่ำกว่า 16 มิลลิวินาที

---

### โครงสร้างไฟล์และฟีเจอร์หลัก

โครงสร้างของ repository แบ่งออกเป็นสองส่วนหลักตาม concern ที่แตกต่างกัน ส่วนแรกคือ **Claude Code configuration** ที่อยู่ใน `.claude/` directory ซึ่งประกอบด้วย agent definition, custom command และ output style ส่วนที่สองคือ **test suite** ที่อยู่ใน `my-app/tests/` ซึ่งแบ่งเป็น `playwright/` และ `stagehand/`
**Stagehand Expert Agent** (`.claude/agents/stagehand-expert.md`) เป็น sub-agent ที่ถูก pre-configure ให้เชี่ยวชาญในการเขียนและรัน test ด้วย Stagehand โดยเฉพาะ ผู้ใช้สามารถเรียกใช้งาน agent นี้ได้ด้วย syntax `@agent-stagehand-expert` ภายใน Claude Code agent นี้รองรับ hybrid strategy ที่ผสมระหว่าง AI inference และ `data-testid` attribute เพื่อความ robust รวมถึงรองรับการสลับระหว่าง LOCAL mode และ BROWSERBASE cloud mode
**TDD Output Style** (`.claude/output-styles/pragmatic-test-driven-developer.md`) เป็น output style ที่บังคับให้ Claude Code ดำเนินการตามวงจร **Red → Green → Verify** โดยอัตโนมัติ กล่าวคือ Claude Code จะเขียน test ที่ fail ก่อน แล้วจึง implement code ขั้นต่ำที่ทำให้ test pass และตรวจสอบผลลัพธ์สุดท้าย output style นี้ทำหน้าที่เป็น behavioral constraint ที่ป้องกันไม่ให้ agent เขียนโค้ดโดยไม่มี test รองรับ

---

### การเปรียบเทียบ Playwright กับ Stagehand

จุดเด่นที่สุดของ repository นี้คือการนำเสนอ **side-by-side comparison** ระหว่างวิธีการทดสอบสองแบบสำหรับ test case เดียวกัน ในการทดสอบแบบ Playwright ดั้งเดิม นักพัฒนาต้องระบุ locator ด้วย `data-testid` attribute อย่างชัดเจน เช่น `page.locator('[data-testid="slider-r"]')` และ assert ผ่าน CSS style property โดยตรง ในขณะที่ Stagehand อนุญาตให้เขียนคำสั่งเป็นประโยคภาษาอังกฤษธรรมดา เช่น `stagehand.page.act('Set red color to maximum')` และ extract ข้อมูลผ่าน Zod schema ที่กำหนด type อย่างเป็น structure โปรเจกต์อ้างว่า Stagehand ลดปริมาณโค้ดได้ถึง **70%** เมื่อเทียบกับ Playwright สำหรับ test case ที่เทียบเท่ากัน
API หลักของ Stagehand มีสามเมธอดสำคัญ ได้แก่ `stagehand.page.act()` สำหรับออกคำสั่ง interaction ด้วยภาษาธรรมชาติ, `stagehand.page.observe()` สำหรับ query สถานะของ page และ `stagehand.page.extract()` สำหรับดึงข้อมูล structured โดยผ่านการ validate ด้วย Zod schema

---

### การติดตั้งและการใช้งาน

การติดตั้งเริ่มต้นด้วยการ clone repository แล้ว `cd` เข้าไปใน `my-app/` จากนั้นรัน `npm install` และสร้างไฟล์ `.env` ที่มี `OPENAI_API_KEY` สำหรับ Stagehand ซึ่งจำเป็นต้องมีเพื่อให้ AI inference ทำงานได้ หากต้องการใช้ Browserbase cloud mode ต้องระบุ `BROWSERBASE_API_KEY` และ `BROWSERBASE_PROJECT_ID` เพิ่มเติม และติดตั้ง Browserbase MCP server ผ่านคำสั่ง `claude mcp add` สำหรับการนำ Claude Code configuration ไปใช้กับโปรเจกต์อื่น สามารถ copy ทุกอย่างจาก `.claude/` directory ไปวางใน root ของโปรเจกต์ปลายทาง application server ต้องรันที่ `localhost:3000` ก่อนที่ test ใดๆ จะสามารถทำงานได้

---

### บริบทใน Ecosystem ที่เกี่ยวข้อง

โปรเจกต์นี้อยู่ในจุดตัดของ ecosystem สองกลุ่ม กลุ่มแรกคือ **Claude Code agent ecosystem** ซึ่ง repository นี้นำเสนอ pattern การใช้ sub-agent และ output style สำหรับควบคุม behavior ของ Claude Code อย่างเป็นระบบ ซึ่งต่อยอดมาจาก convention ที่ Anthropic วางไว้ใน `.claude/` directory format กลุ่มที่สองคือ **AI-powered browser testing** ซึ่ง Stagehand เป็นตัวแทนของแนวโน้มใหม่ในการเขียน end-to-end test โดยใช้ LLM ทำความเข้าใจ UI แทนการ hard-code selector ซึ่งมีความเปราะบางสูงเมื่อ UI เปลี่ยนแปลง
สิ่งที่ repository นี้มีคุณค่าสูงในแง่ของ Claude Code ecosystem คือการแสดงให้เห็นว่า **agent** ไม่ใช่เพียงผู้เขียนโค้ด แต่สามารถถูก configure ให้ยึดถือ methodology ทางวิศวกรรมซอฟต์แวร์อย่าง TDD ได้อย่างสม่ำเสมอผ่าน output style ซึ่งเป็น pattern ที่สามารถนำไปประยุกต์ใช้กับ discipline อื่นๆ นอกเหนือจากการทดสอบได้เช่นกัน