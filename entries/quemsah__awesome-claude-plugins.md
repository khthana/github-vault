---
url: "https://github.com/quemsah/awesome-claude-plugins"
displayName: "awesome-claude-plugins"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "claude-code"
  - "plugins"
  - "adoption-metrics"
  - "awesome-list"
summary: "รวบรวมและติดตาม adoption metrics ของ plugin สำหรับ Claude Code โดยอัตโนมัติ จากคลัง repository ทั่ว GitHub"
addedDate: "2026-05-19"
---

**awesome-claude-plugins** คือระบบรวบรวมและติดตาม **adoption metrics** ของ plugin สำหรับ Claude Code โดยอัตโนมัติ จากคลัง repository ทั่ว GitHub โปรเจกต์นี้ทำงานในฐานะ **directory แบบ live** ที่ไม่ได้เป็นเพียงรายการ curated แบบ static ทั่วไป หากแต่ขับเคลื่อนด้วยกระบวนการอัตโนมัติที่ crawl และวัดผลการแพร่กระจายของ plugin อย่างต่อเนื่อง ณ วันที่อัปเดตล่าสุด (พฤษภาคม 2026) ระบบได้ทำการ index repository ไปแล้วกว่า 16,000 รายการ และพบ plugin มากกว่า 45,000 รายการที่กระจายอยู่ใน ecosystem
### ผู้พัฒนาและที่มา
โปรเจกต์นี้สร้างและดูแลโดย **quemsah** ซึ่งเป็น developer รายบุคคลบน GitHub โดยมีผู้ร่วมพัฒนา (contributor) รวม 4 คน repository มียอด star 108 ดาว และ fork 6 ครั้ง ซึ่งบ่งชี้ว่าเป็นโปรเจกต์ขนาดกลางที่เพิ่งเริ่มก่อตัวในช่วงที่ Claude Code plugin ecosystem กำลังขยายตัวอย่างรวดเร็ว นอกจาก repository บน GitHub แล้ว โปรเจกต์ยังมี companion website แยกต่างหากที่ให้ผู้ใช้สามารถค้นหา สืบค้น และดู statistics ของ plugin ได้ผ่าน browser
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์ประกอบด้วยสองส่วนหลัก ได้แก่ **backend automation pipeline** และ **frontend UI**
ในส่วนของ automation นั้น กระบวนการรวบรวมข้อมูลทั้งหมดถูกขับเคลื่อนด้วย **n8n** ซึ่งเป็น open-source workflow automation platform แบบ self-hostable n8n ทำหน้าที่ orchestrate การ crawl GitHub repositories โดยอาจใช้ GitHub API ในการดึงข้อมูล metadata ของ repository เช่น star count, watcher/subscriber count รวมถึงนับจำนวน plugin ที่อยู่ใน repository นั้น ๆ กระบวนการนี้ทำงานแบบ scheduled หรือ triggered เพื่อให้ข้อมูลในระบบสะท้อนสถานะปัจจุบันของ ecosystem อยู่เสมอ
ในส่วนของ frontend และ UI นั้น codebase ส่วนใหญ่ (96%) เขียนด้วย **TypeScript** โดยมี CSS คิดเป็น 3.9% และ JavaScript จำนวนน้อย ซึ่งบ่งชี้ว่า UI ถูกสร้างด้วย framework ยุคใหม่บน TypeScript ไดเรกทอรี `ui/` ใน repository เป็นที่เก็บ source code ของ frontend และถูก deploy เป็น website สาธารณะที่ให้ผู้ใช้ปลายทางสามารถโต้ตอบกับข้อมูลได้อย่างสะดวก
### ฟีเจอร์หลัก
ฟีเจอร์ที่โดดเด่นที่สุดคือ **leaderboard แบบ Top 100** ซึ่งจัดอันดับ repository ตามความนิยม โดยแสดงข้อมูลสามมิติหลักสำหรับแต่ละ repository ได้แก่ จำนวน **Stars** (ผู้ที่กดดาว), จำนวน **Subs** (ผู้ติดตาม/watcher), และจำนวน **Plugins** (plugin ที่ repository นั้นมีหรือรองรับ) การจัดอันดับนี้ทำให้ developer สามารถประเมิน adoption และความนิยมของ plugin ต่าง ๆ ใน ecosystem ได้อย่างรวดเร็วโดยไม่ต้องค้นหาเอง
website ยังมีฟีเจอร์ **Search** สำหรับค้นหา repository หรือ plugin ตามชื่อหรือ keyword และหน้า **Stats** ที่แสดงภาพรวมเชิงสถิติของ ecosystem ทั้งหมด นอกจากนี้ ในแต่ละ repository card ยังแสดง **install command** ในรูปแบบ `/plugin marketplace add <owner>/<repo>` ซึ่งเป็น command ที่ผู้ใช้สามารถนำไปใช้ติดตั้ง plugin นั้น ๆ ใน Claude Code ได้โดยตรง
### การติดตั้งและการใช้งาน
โปรเจกต์นี้ไม่ได้ออกแบบมาให้ผู้ใช้ทั่วไป clone และ run เอง แต่มีวัตถุประสงค์หลักสองรูปแบบ ผู้ใช้ที่ต้องการค้นหา plugin สำหรับ Claude Code สามารถเข้าใช้งานได้ผ่าน website โดยตรง ส่วนผู้ที่ต้องการ self-host หรือศึกษากระบวนการ automation จะต้องมีความรู้เกี่ยวกับ n8n workflow และ GitHub API เนื่องจาก workflow file ของ n8n คือหัวใจของระบบ automation ทั้งหมด สำหรับ plugin ที่ค้นพบผ่านระบบ การติดตั้งทำผ่าน Claude Code โดยใช้คำสั่ง `/plugin marketplace add` ตามด้วย `owner/repo` ของ plugin ที่ต้องการ
### บริบทใน Ecosystem ที่เกี่ยวข้อง
โปรเจกต์นี้เกิดขึ้นในบริบทของการขยายตัวอย่างรวดเร็วของ **Claude Code plugin ecosystem** ซึ่ง Anthropic ได้เปิดระบบ plugin อย่างเป็นทางการให้ developer ภายนอกสามารถสร้าง **skills**, **subagents**, **hooks**, **commands**, และ **MCP servers** เพื่อขยายความสามารถของ Claude Code ได้ เมื่อ ecosystem เติบโตจนมี repository จำนวนหลายหมื่น การค้นหาและประเมิน plugin ที่เหมาะสมจึงกลายเป็นปัญหาที่ต้องการเครื่องมือช่วย
ในระบบนิเวศเดียวกันนี้ยังมี repository อื่นที่ทำหน้าที่คล้ายกันแต่แตกต่างกันในแง่ approach เช่น `anthropics/claude-plugins-official` ซึ่งเป็น directory ที่ Anthropic ดูแลเองอย่างเป็นทางการ หรือ `ComposioHQ/awesome-claude-plugins` ที่เป็นรายการ curated โดย community สิ่งที่ทำให้โปรเจกต์ `quemsah/awesome-claude-plugins` แตกต่างออกไปคือการพึ่งพา **automation ผ่าน n8n** ในการขยาย coverage ให้ครอบคลุม repository จำนวนมากโดยไม่ต้องอาศัยการ curate ด้วยมือ ทำให้ระบบสามารถสะท้อน adoption landscape ในภาพที่กว้างและอัปเดตกว่า directory ประเภทที่ดูแลโดยมนุษย์เพียงอย่างเดียว
