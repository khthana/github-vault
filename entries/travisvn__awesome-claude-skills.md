---
url: "https://github.com/travisvn/awesome-claude-skills"
displayName: "awesome-claude-skills"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "awesome-list"
  - "context-engineering"
summary: "ช่วยให้ Claude สามารถเรียนรู้วิธีทำงานเฉพาะทางในลักษณะที่ repeatable ข้ามการสนทนาได้"
addedDate: "2026-05-19"
---

**Claude Skills** (เรียกอีกชื่อว่า Agent Skills) คือกลไกที่ช่วยให้ Claude สามารถเรียนรู้วิธีทำงานเฉพาะทางในลักษณะที่ **repeatable** ข้ามการสนทนาได้ โดยไม่จำเป็นต้องพิมพ์ prompt เดิมซ้ำทุกครั้ง แต่ละ Skill คือ **folder** ที่ประกอบด้วยไฟล์คำสั่ง, สคริปต์, และทรัพยากรสนับสนุน ซึ่ง Claude จะ discover และ load โดยอัตโนมัติเมื่อตรวจพบว่า task ที่ได้รับนั้นเกี่ยวข้อง
### สถาปัตยกรรม Progressive Disclosure
หัวใจของระบบ Skills คือ **Progressive Disclosure Architecture** ซึ่งออกแบบมาเพื่อควบคุมการใช้งาน context window อย่างมีประสิทธิภาพ กระบวนการทำงานแบ่งออกเป็น 3 ขั้น ได้แก่
ขั้นแรก Claude จะทำการ **Metadata Loading** โดยใช้โทเค็นประมาณ 100 tokens ในการ scan frontmatter ของ Skills ที่ติดตั้งอยู่ทั้งหมด เพื่อระบุว่า Skill ใดมีความเกี่ยวข้องกับ task ปัจจุบัน ขั้นที่สองคือ **Full Instruction Loading** ซึ่งจะโหลดเนื้อหาคำสั่งเต็มรูปแบบ (ไม่เกิน 5,000 tokens) เฉพาะ Skills ที่ถูกระบุว่า relevant เท่านั้น และขั้นสุดท้ายคือ **Bundled Resource Loading** ซึ่ง scripts และ resource files จะถูกโหลดเพิ่มเติมตามที่จำเป็นระหว่าง execution
สถาปัตยกรรมนี้ทำให้สามารถติดตั้ง Skills จำนวนมากไว้พร้อมกันได้โดยไม่กระทบต่อ context window อย่างมีนัยสำคัญ
### โครงสร้างไฟล์และรูปแบบของ Skill
Skill หนึ่งหน่วยมีโครงสร้างที่กำหนดไว้ดังนี้
`my-skill/<br>├── SKILL.md          # ไฟล์หลักพร้อม YAML frontmatter<br>├── scripts/          # สคริปต์ที่ executable ได้ (optional)<br>│   └── helper.py<br>└── resources/        # ไฟล์สนับสนุน (optional)<br>    └── template.json`
ไฟล์ **SKILL.md** ต้องประกอบด้วย YAML frontmatter ที่ระบุ `name` และ `description` สำหรับใช้ในกระบวนการ discovery รวมถึงเนื้อหาคำสั่งแบบ Markdown ที่ Claude จะอ่านเมื่อ Skill ถูก activate สคริปต์ใน `scripts/` สามารถเขียนด้วย Python, JavaScript หรือภาษาอื่น ๆ และ Claude สามารถ execute ได้โดยตรงในสภาพแวดล้อมของตน
### ประเภทของ Skills ในระบบนิเวศ
โปรเจกต์แบ่ง Skills ออกเป็น 2 กลุ่มหลัก ได้แก่ **Official Skills** จาก Anthropic และ **Community Skills** จากนักพัฒนาภายนอก
**Official Skills** ครอบคลุมหมวดหมู่สำคัญหลายด้าน ในหมวด Document Skills มี Skills สำหรับจัดการ docx, pdf, pptx, และ xlsx โดยแต่ละ Skill ครอบคลุมการสร้าง, แก้ไข, และวิเคราะห์ไฟล์ในรูปแบบนั้น ๆ ในหมวด Development มี **frontend-design** ที่ช่วยให้ Claude หลีกเลี่ยงผลลัพธ์ที่ดูเป็น "AI aesthetic" ทั่วไป, **mcp-builder** สำหรับสร้าง MCP servers, และ **webapp-testing** ที่ใช้ Playwright สำหรับ UI testing ในหมวด Design & Creative มี Skills สำหรับสร้าง generative art ด้วย p5.js และ animated GIFs สำหรับ Slack
**Community Skills** ที่น่าสนใจได้แก่ **obra/superpowers** ซึ่งเป็น core skills library ที่รวม Skills มากกว่า 20 รายการ ครอบคลุม TDD, debugging, และ collaboration patterns พร้อมคำสั่ง `/brainstorm`, `/write-plan`, และ `/execute-plan` นอกจากนี้ยังมี **Trail of Bits Security Skills** สำหรับ static analysis ด้วย CodeQL และ Semgrep, **Expo Skills** จากทีม Expo อย่างเป็นทางการ, และ **shadcn/ui** Skill สำหรับ enforcement pattern ในการพัฒนา UI
### การติดตั้งและการเข้าถึง
Skills สามารถใช้งานได้ผ่าน 3 ช่องทางหลัก บน **Claude.ai Web Interface** ผู้ใช้เปิดใช้งานได้ผ่าน Settings \> Capabilities ส่วนระดับ Team/Enterprise จำเป็นต้องให้ admin เปิดใช้งานระดับองค์กรก่อน บน **Claude Code CLI** ใช้คำสั่ง `/plugin marketplace add` สำหรับการติดตั้งจาก marketplace หรือ `/plugin add` สำหรับติดตั้งจาก local directory และผ่าน **Claude API** ซึ่งรองรับ Skills ผ่าน endpoint `/v1/skills` สำหรับการ integrate ในเชิง programmatic
ฟีเจอร์ Skills พร้อมใช้งานสำหรับผู้ใช้ระดับ Pro, Max, Team, และ Enterprise เท่านั้น ผู้ใช้ระดับ Free ไม่สามารถเข้าถึง Skills ได้
### บริบทใน Ecosystem และการเปรียบเทียบกับแนวทางอื่น
ในระบบนิเวศของ Claude มีหลายกลไกที่ทำหน้าที่คล้ายกัน repository นี้จัดทำตารางเปรียบเทียบที่ชัดเจน โดย **Skills** เหมาะสำหรับความรู้เชิงกระบวนการที่ต้องการใช้ซ้ำข้ามการสนทนา **MCP (Model Context Protocol)** เหมาะสำหรับการเชื่อมต่อกับ external data sources และ APIs ภายนอก **Projects** เหมาะสำหรับ persistent background knowledge ภายใน workspace และ **Subagents** เหมาะสำหรับการ execute task แบบอิสระที่มีสิทธิ์เฉพาะตัว
ข้อได้เปรียบสำคัญของ Skills เหนือ System Prompts คือความสามารถในการ **version control**, การ load แบบ on-demand (ไม่ต้องอยู่ใน context ตลอดเวลา), การ **compose** ร่วมกันได้อัตโนมัติ และการแจกจ่ายได้ในระดับทีมหรือองค์กรผ่าน git repository
### ความปลอดภัยและข้อควรระวัง
เนื่องจาก Skills สามารถ execute arbitrary code ในสภาพแวดล้อมของ Claude ได้โดยตรง repository นี้จึงเน้นย้ำแนวทางความปลอดภัยอย่างชัดเจน โดยแนะนำให้ติดตั้ง Skills จากแหล่งที่เชื่อถือได้เท่านั้น ตรวจสอบ SKILL.md และสคริปต์ทั้งหมดก่อนเปิดใช้งาน และระมัดระวัง **prompt injection attacks** ที่อาจถูกขยายผ่าน Skills ที่ถูกโจมตี มีงานวิจัยด้านความปลอดภัยที่วิเคราะห์ความเสี่ยงของ Skills จนถึงระดับ remote shell access ซึ่งโปรเจกต์นี้อ้างอิงไว้เพื่อให้ผู้ใช้ตระหนักถึงความเสี่ยงดังกล่าว
