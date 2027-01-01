---
url: "https://github.com/anthropics/knowledge-work-plugins"
displayName: "Knowledge Work Plugins"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "claude-cowork"
  - "claude-code"
  - "business-skills"
  - "anthropic-official"
  - "marketplaces"
  - "mcp-servers"
  - "agent-skills"
  - "plugins"
summary: "ชุด plugin แบบ open source ของ Anthropic ที่ปรับ Claude ให้เชี่ยวชาญงานตามสายอาชีพ เช่น sales, legal, finance และ data โดยรวม skill, connector, slash command และ sub-agent ไว้ด้วยกัน ใช้ได้กับ Claude Cowork และ Claude Code"
addedDate: "2026-12-30"
---

**Knowledge Work Plugins** คือ repository แบบ open source ที่รวบรวม **plugin** ของ Anthropic สำหรับผู้ปฏิบัติงานเชิงความรู้ (knowledge worker) มีจุดประสงค์เพื่อปรับให้ Claude ทำงานได้อย่างผู้เชี่ยวชาญตามบทบาท ทีม และองค์กร plugin แต่ละตัวรวม skill, connector, slash command และ sub-agent ที่จำเป็นต่อสายงานหนึ่งไว้ด้วยกัน ชุด plugin นี้สร้างขึ้นสำหรับ **Claude Cowork** เป็นหลัก และใช้งานร่วมกับ **Claude Code** ได้

## ผู้พัฒนา

**Anthropic** เป็นผู้พัฒนาและเผยแพร่ โดยระบุว่า plugin เหล่านี้สร้างขึ้นและได้รับแรงบันดาลใจจากการทำงานของบริษัทเอง repository นี้เก็บเฉพาะ plugin ของ Anthropic ไฟล์ `.claude-plugin/marketplace.json` จึงไม่ใช่รายการ plugin ทั้งหมดของ Claude ส่วน pull request ที่ส่งเข้ามาไม่ได้รับการดูแลอย่างสม่ำเสมอ ผู้ที่ต้องการเผยแพร่ plugin ของตนเองต้องส่งผ่านระบบ directory บน claude.ai แทน

## หลักการทำงาน

plugin ทุกตัวใช้โครงสร้างเดียวกันและประกอบด้วยไฟล์ Markdown กับ JSON เท่านั้น จึงไม่ต้องเขียนโค้ด ไม่ต้องมี infrastructure และไม่มีขั้นตอน build องค์ประกอบหลักมีดังนี้

- **Manifest** คือไฟล์ `.claude-plugin/plugin.json` ประจำ plugin
- **Skills** อยู่ในโฟลเดอร์ `skills/` บรรจุความรู้เฉพาะสายงาน best practice และ workflow แบบเป็นขั้นตอน ซึ่ง Claude เรียกใช้เองเมื่อเกี่ยวข้องกับงาน
- **Commands** อยู่ในโฟลเดอร์ `commands/` เป็น slash command ที่ผู้ใช้สั่งโดยตรง เช่น `/finance:reconciliation` และ `/product-management:write-spec`
- **Connectors** กำหนดในไฟล์ `.mcp.json` ทำหน้าที่เชื่อม Claude กับเครื่องมือภายนอกผ่าน **MCP server** เช่น CRM, project tracker, data warehouse และเครื่องมือออกแบบ

plugin เหล่านี้เป็นจุดเริ่มต้นแบบทั่วไป และมีประโยชน์มากขึ้นเมื่อปรับให้เข้ากับองค์กร การปรับแต่งทำได้โดยแก้ `.mcp.json` ให้ชี้ไปยังเครื่องมือที่องค์กรใช้ เพิ่มคำศัพท์ โครงสร้างองค์กร และกระบวนการลงในไฟล์ skill หรือแก้คำสั่งใน skill ให้ตรงกับวิธีทำงานจริงของทีม

## ใช้เมื่อใด

ชุด plugin นี้เหมาะกับกรณีที่ต้องการให้ Claude ทำงานตามวิธีการ เครื่องมือ และแหล่งข้อมูลของสายงานหนึ่งอย่างสม่ำเสมอ โดยเลือกติดตั้งเฉพาะ plugin ที่ตรงกับงานได้ ดังนี้

- **productivity** จัดการ task, ปฏิทิน, workflow ประจำวัน และบริบทส่วนบุคคล
- **sales** ค้นคว้าข้อมูลลูกค้าเป้าหมาย เตรียมการโทร ทบทวน pipeline ร่างข้อความติดต่อ และจัดทำ battlecard เปรียบเทียบคู่แข่ง
- **customer-support** คัดแยก ticket ร่างคำตอบ จัดเตรียมเรื่องส่งต่อ และเปลี่ยนปัญหาที่แก้แล้วเป็นบทความใน knowledge base
- **product-management** เขียน spec วางแผน roadmap สังเคราะห์ user research และติดตามสภาพการแข่งขัน
- **marketing** ร่างเนื้อหา วางแผน campaign ควบคุม brand voice และรายงานผลในแต่ละช่องทาง
- **legal** ตรวจสัญญา คัดแยก NDA ดูแลด้าน compliance ประเมินความเสี่ยง และร่างคำตอบตาม template
- **finance** เตรียม journal entry กระทบยอดบัญชี จัดทำงบการเงิน วิเคราะห์ผลต่าง จัดการการปิดบัญชี และสนับสนุนการ audit
- **data** เขียน SQL วิเคราะห์ทางสถิติ สร้าง dashboard และตรวจสอบความถูกต้องก่อนเผยแพร่ผล
- **enterprise-search** ค้นหาข้อมูลจากอีเมล แชต เอกสาร และ wiki ขององค์กรด้วย query เดียว
- **bio-research** เชื่อมต่อเครื่องมือและฐานข้อมูลสำหรับงานวิจัย preclinical เช่น การค้นวรรณกรรม การวิเคราะห์ genomics และการจัดลำดับ target
- **cowork-plugin-management** สร้าง plugin ใหม่หรือปรับแต่ง plugin เดิมให้เข้ากับเครื่องมือและ workflow ขององค์กร

connector ที่รองรับแตกต่างกันไปตาม plugin ตัวอย่างเช่น **sales** เชื่อมต่อกับ HubSpot และ ZoomInfo, **finance** และ **data** เชื่อมต่อกับ Snowflake, Databricks และ BigQuery ส่วน **bio-research** เชื่อมต่อกับ PubMed, ChEMBL และ ClinicalTrials.gov

## การติดตั้ง

สำหรับ **Claude Cowork** ติดตั้งได้จากหน้า plugin บน claude.com ส่วน **Claude Code** ต้องเพิ่ม marketplace ก่อน แล้วจึงติดตั้ง plugin ที่ต้องการ

```bash
claude plugin marketplace add anthropics/knowledge-work-plugins
claude plugin install sales@knowledge-work-plugins
```

หลังติดตั้ง plugin จะเริ่มทำงานโดยอัตโนมัติ skill จะถูกเรียกใช้เมื่อเกี่ยวข้องกับงาน และ slash command เช่น `/sales:call-prep` และ `/data:write-query` จะพร้อมใช้ใน session

## บริบทในระบบนิเวศ

[Claude Code Plugins Directory](https://github.com/anthropics/claude-plugins-official) เป็น marketplace ทางการของ Anthropic เช่นเดียวกัน แต่เน้น Claude Code และรวม plugin จาก partner และชุมชนภายนอกไว้ด้วย ขณะที่ Knowledge Work Plugins มีเฉพาะ plugin ของ Anthropic และจัดตามสายงาน

[CoworkPowers](https://github.com/nabeelhyatt/coworkpowers) มุ่งงานเชิงความรู้และใช้ได้ทั้งใน Claude Code และ Cowork เช่นกัน แต่จัดระบบเป็นวงจร Research, Work, Review และ Compound ที่สกัด insight จากงานแต่ละชิ้นกลับมาใช้ซ้ำ แทนการแยก plugin ตามสายอาชีพ

[claude-skills](https://github.com/alirezarezvani/claude-skills) ครอบคลุมงานธุรกิจบางส่วนที่ใกล้เคียงกัน เช่น marketing, product และ finance แต่รวมงาน engineering ไว้ด้วย และรองรับ AI coding agent หลาย platform นอกเหนือจาก Claude Code