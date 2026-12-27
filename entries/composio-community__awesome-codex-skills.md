---
url: "https://github.com/composio-community/awesome-codex-skills"
displayName: "awesome-codex-skills"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "codex"
  - "awesome-list"
  - "composio"
summary: "รวบรวม Codex Skills"
addedDate: "2026-05-19"
---

**awesome-codex-skills** คือ repository ในรูปแบบ curated collection ที่รวบรวม **Codex Skills** จำนวนหนึ่ง ซึ่งเป็น modular instruction bundle สำหรับขยายความสามารถของ **OpenAI Codex CLI** โปรเจกต์นี้พัฒนาและดูแลโดย **ComposioHQ** หรือ Composio บริษัทที่เชี่ยวชาญด้าน tool integration สำหรับ AI agent โดยเป้าหมายหลักคือการสร้าง ecosystem ของ skill ที่พร้อมใช้งานและแชร์ต่อกันได้ภายในชุมชนนักพัฒนาที่ใช้ Codex เป็นเครื่องมือ agentic coding
repository นี้มีสถานะเป็น public และได้รับ star มากกว่า 742 ณ เดือนพฤษภาคม 2026 ซึ่งสะท้อนถึงความนิยมในกลุ่มผู้ใช้ Codex CLI ที่กำลังเติบโตอย่างรวดเร็ว
### บริบทและปัญหาที่แก้ไข
**OpenAI Codex CLI** คือ command-line agent ที่ให้ผู้ใช้สั่งงานในรูป natural language แล้ว agent จะเขียนโค้ด รันคำสั่ง และทำ task ให้อัตโนมัติ อย่างไรก็ตาม Codex มีกลไก **skill** ซึ่งเป็น instruction bundle ที่ agent จะโหลดเข้า context เฉพาะเมื่อ task นั้น match กับ skill ที่ติดตั้งไว้ ปัญหาคือการสร้าง skill ตั้งแต่ต้นต้องใช้ความเชี่ยวชาญและเวลา Composio จึงสร้าง repository นี้เป็น "คลังสะสม" ของ skill สำเร็จรูปที่ครอบคลุม use case หลากหลาย เพื่อให้ชุมชนหยิบไปใช้หรือดัดแปลงได้ทันที
### สถาปัตยกรรมและโครงสร้าง
แต่ละ skill ใน repository มีโครงสร้างเป็น **subfolder อิสระ** ที่มีไฟล์และไดเรกทอรีมาตรฐาน กล่าวคือ
องค์ประกอบที่จำเป็นที่สุดคือ **`SKILL.md`** ซึ่งเป็นไฟล์หลักของ skill ทุกตัว ไฟล์นี้ประกอบด้วย **YAML frontmatter** ที่ระบุ `name` และ `description` ไว้ที่ส่วนบน ตามด้วย instruction body ที่บอก Codex ว่าต้องทำอะไรบ้างเมื่อ skill ถูก trigger กลไกที่ Codex ใช้คือการอ่าน `description` จาก frontmatter ของทุก skill ที่ติดตั้งไว้ใน context window ขนาดเล็กก่อน แล้วโหลด instruction body เต็มๆ เข้ามาเฉพาะเมื่อ task ของผู้ใช้ match กับ skill นั้น แนวทางนี้เรียกว่า **progressive disclosure** ซึ่งช่วยประหยัด context window ได้อย่างมีนัยสำคัญ
นอกจาก `SKILL.md` แล้ว skill folder ยังอาจมีไดเรกทอรี `scripts/` สำหรับ Python script ที่ใช้ทำงาน deterministic เช่น การ parse ข้อมูล ไดเรกทอรี `references/` สำหรับเอกสารเพิ่มเติมขนาดใหญ่ที่โหลดเฉพาะเมื่อจำเป็น และ `assets/` สำหรับ template หรือไฟล์ที่ skill ต้องใช้ในการสร้าง output ภาษาหลักของ repository คือ **Python 100%**
### หมวดหมู่และ Skill สำคัญ
โปรเจกต์จัดกลุ่ม skill ออกเป็น 5 หมวดหมู่หลัก ดังนี้
หมวด **Development & Code Tools** รวม skill ที่เกี่ยวกับงาน developer โดยตรง เช่น `gh-fix-ci` สำหรับวิเคราะห์ GitHub Actions ที่ fail และเสนอ fix, `gh-address-comments` สำหรับตอบสนอง review comment บน pull request, และ `mcp-builder` สำหรับสร้างและประเมิน **MCP (Model Context Protocol) server**
หมวด **Productivity & Collaboration** เป็นหมวดที่ใหญ่ที่สุดและโดดเด่นมากที่สุด มี skill เช่น `meeting-notes-and-actions` ที่แปลง meeting transcript เป็น summary พร้อม action item ที่ระบุ owner, `notion-spec-to-implementation` ที่แปลง spec จาก Notion เป็น implementation plan, และ `support-ticket-triage` ที่จำแนก priority และร่าง reply สำหรับ support ticket
หมวด **Communication & Writing** มี skill เช่น `changelog-generator`, `email-draft-polish`, และ `tailored-resume-generator` สำหรับงานเขียนและสื่อสาร
หมวด **Data & Analysis** มี skill เช่น `spreadsheet-formula-helper`, `competitive-ads-extractor`, และ `langsmith-fetch` ที่ดึงข้อมูลจาก LangSmith มาวิเคราะห์
หมวด **Meta & Utilities** มี skill พิเศษ เช่น `skill-creator` สำหรับสร้าง skill ใหม่, `skill-installer` สำหรับติดตั้ง skill จาก repository, และ `template-skill` ที่เป็น boilerplate สำหรับผู้ต้องการสร้าง skill เอง
### การติดตั้งและการใช้งาน
การติดตั้ง skill ทำได้สองวิธีหลัก วิธีที่แนะนำคือใช้ **`skill-installer`** ที่ให้มาใน repository เอง โดยใช้คำสั่งดังนี้
bash
`git clone https://github.com/ComposioHQ/awesome-codex-skills.git<br>python skill-installer/scripts/install-skill-from-github.py \<br>    --repo ComposioHQ/awesome-codex-skills \<br>    --path meeting-notes-and-actions`
script จะ fetch skill ที่ระบุและวางไว้ใน **`$CODEX_HOME/skills/`** ซึ่งโดย default คือ `~/.codex/skills/` หลังจากนั้นต้อง restart Codex เพื่อให้ agent โหลด metadata ใหม่ วิธีที่สองคือ **manual install** โดย copy folder ของ skill ที่ต้องการไปวางใน `~/.codex/skills/` ด้วยตนเอง
เมื่อติดตั้งแล้ว การใช้งานไม่ต้องระบุชื่อ skill โดยตรง เพียงแค่ describe task ใน natural language Codex จะ match description ของ skill กับ intent ของผู้ใช้แล้ว trigger skill ที่เหมาะสมโดยอัตโนมัติ
### ความเชื่อมโยงกับ Composio Platform และ Ecosystem
จุดที่ทำให้ repository นี้แตกต่างจาก "awesome list" ทั่วไปคือ skill หลายตัวใน repository เชื่อมต่อกับ **Composio platform** ซึ่งเป็น service ที่ให้ AI agent เรียกใช้ tool จากแอปพลิเคชันมากกว่า **1,000 รายการ** ผ่าน standardized API เช่น Slack, GitHub, Notion, Linear และอื่นๆ skill เช่น `connect` และ `connect-apps` ทำหน้าที่เป็น bridge ระหว่าง Codex CLI กับ Composio platform ซึ่งหมายความว่าผู้ใช้สามารถสั่งให้ Codex ส่งอีเมล สร้าง issue บน GitHub หรือโพสต์บน Slack ได้จริงโดยไม่ต้องเขียนโค้ด integration เอง
ในภาพ ecosystem ที่กว้างขึ้น repository นี้อยู่ในกระแส **agentic AI tooling** ที่กำลังพัฒนาอย่างรวดเร็ว โดยมีความเชื่อมโยงกับ **MCP (Model Context Protocol)** ของ Anthropic ผ่าน skill `mcp-builder` และสอดคล้องกับแนวคิด **reusable agent skills** ที่ปรากฏในเครื่องมือ agentic อื่นๆ เช่น Claude Code, Cursor และ Windsurf โปรเจกต์นี้จึงมีคุณค่าไม่เพียงแค่เป็น utility collection แต่ยังเป็นตัวอย่างของ **skill-based agent architecture** ที่ชุมชนสามารถมีส่วนร่วมพัฒนาได้ผ่าน pull request
