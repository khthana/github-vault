---
url: "https://github.com/ykdojo/claude-code-tips"
displayName: "Claude Code Tips"
category: "AI-Coding :: Learning & Resources"
tags:
  - "claude-code"
  - "guide"
  - "best-practices"
  - "agent-skills"
  - "plugins"
  - "context-engineering"
summary: "รวมเคล็ดลับการใช้งาน Claude Code ตั้งแต่พื้นฐานถึงขั้นสูง เช่น การจัดการ context, การทำงานหลาย session และการตรวจสอบผลลัพธ์ พร้อม script สำหรับ status line และ dx plugin ที่รวม skill สำหรับงานพัฒนาประจำวัน"
addedDate: "2026-12-30"
---

**Claude Code Tips** คือ repository ที่รวบรวมเคล็ดลับการใช้งาน **Claude Code** ซึ่งเป็นเครื่องมือ agentic coding แบบ CLI ตั้งแต่ระดับพื้นฐานไปจนถึงขั้นสูง เนื้อหาเขียนจากประสบการณ์ใช้งานจริงของผู้จัดทำ ครอบคลุมการจัดการ context, การทำงานหลายงานพร้อมกัน, การตรวจสอบผลลัพธ์ และการรัน Claude Code ใน container นอกจากเอกสารแล้วยังมี script ที่นำไปใช้ได้ เช่น **status line** แบบกำหนดเอง และ **dx plugin** ซึ่งรวม skill สำหรับงานพัฒนาซอฟต์แวร์ประจำวัน

## ผู้จัดทำ

ผู้จัดทำคือเจ้าของบัญชี GitHub **ykdojo** เนื้อหาเขียนในมุมมองบุคคลที่หนึ่ง และอ้างอิงเครื่องมืออื่นที่ผู้จัดทำสร้างขึ้นเอง ได้แก่ **Super Voice Assistant** สำหรับถอดเสียงพูดเป็นข้อความ, **safeclaw** ซึ่งเป็น environment สำเร็จรูปสำหรับรัน Claude Code ใน container, **Browser Bridge** ซึ่งเป็นทางเลือกแบบ open source แทน browser integration ของ Claude และ **paper-search** ซึ่งเป็น plugin สำหรับค้นหาบทความวิชาการ

## เนื้อหาและการจัดหมวด

README เรียงเคล็ดลับตามหมายเลขต่อเนื่องกันโดยไม่แบ่งหมวด เนื้อหาหลักจัดกลุ่มตามหัวข้อได้ดังนี้

- **การตั้งค่าและคำสั่งพื้นฐาน**: การปรับ status line ให้แสดง model, git branch และปริมาณ token ที่ใช้, slash commands ที่ควรรู้จัก, terminal alias และการสั่งงานด้วยเสียง
- **การจัดการ context**: การเริ่มบทสนทนาใหม่เมื่อเปลี่ยนหัวข้อ, การเขียนเอกสารส่งต่องาน `HANDOFF.md`, การ fork บทสนทนา และ **half-clone** ซึ่งเก็บเฉพาะครึ่งหลังของบทสนทนาเพื่อลดการใช้ token
- **การทำงานหลายงานพร้อมกัน**: การจัดเรียง terminal tab, **Git worktrees** และการรัน bash command กับ subagent ใน background
- **การทดสอบและตรวจสอบผลลัพธ์**: การทำ write-test cycle ให้ครบวงจร, การใช้ **tmux** ทดสอบโปรแกรมแบบ interactive, การใช้ draft PR และการให้ Claude ตรวจทานงานของตนเอง
- **การประยุกต์ใช้**: การเขียนเอกสาร, การค้นคว้า, การ review PR แบบโต้ตอบ และการหาสาเหตุที่ GitHub Actions ล้มเหลว
- **การทำงานอัตโนมัติในสภาพแวดล้อมแยก**: การรันงานที่มีความเสี่ยงใน container และการให้ Claude Code ตัวหนึ่งควบคุมอีกตัวหนึ่งผ่าน tmux
- **แนวคิดในการทำงาน**: การแบ่งปัญหาใหญ่เป็นปัญหาย่อย, การเลือกระดับ abstraction, การวางแผนควบคู่กับการสร้าง prototype และการดูแล `CLAUDE.md` ให้กระชับ

เคล็ดลับหัวข้อหนึ่งอธิบายความแตกต่างระหว่างกลไกที่มักสร้างความสับสน **CLAUDE.md** ถูกโหลดเมื่อเริ่มทุกบทสนทนา ส่วน **Skills** โหลดเมื่อจำเป็นจึงประหยัด token กว่าในทางหลักการ **Slash Commands** เดิมออกแบบให้ผู้ใช้เรียกเองเป็นหลัก แต่ภายหลังถูกรวมเข้ากับ Skills และ **Plugins** เป็นวิธีรวม skills, slash commands, agents, hooks และ MCP servers ไว้เป็นชุดเดียว

**dx plugin** รวม skill จาก repository นี้ไว้ให้ติดตั้งพร้อมกัน ตัวอย่างเช่น `/handoff` สำหรับสร้างหรือปรับปรุงเอกสารส่งต่องาน, `/gha` สำหรับวิเคราะห์ความล้มเหลวของ GitHub Actions จาก URL และ `/half-clone` สำหรับลดความยาวของบทสนทนา ผู้ที่ไม่ต้องการติดตั้ง plugin สามารถทำ symlink ของ script และ skill สำหรับ half-clone ได้เอง

README ระบุข้อควรระวังไว้บางประการ **auto mode** ไม่ได้ขจัดความเสี่ยงหรือความจำเป็นในการอนุมัติทั้งหมด งานที่ต้องการให้ Claude ทำงานโดยอิสระเต็มที่จึงยังควรใช้ container ส่วน hook ที่เรียก `/half-clone` อัตโนมัติต้องปิด auto-compact ก่อน มิฉะนั้น context อาจถูกย่อก่อนที่ hook จะทำงาน

## เหมาะกับใคร

เนื้อหาครอบคลุมทั้งผู้เริ่มต้นใช้ Claude Code และผู้ที่ใช้งานอยู่แล้วซึ่งต้องการปรับ workflow ของตนเอง หัวข้อช่วงต้นอธิบายคำสั่งพื้นฐาน ขณะที่หัวข้อขั้นสูงเกี่ยวข้องกับ Git, GitHub CLI, tmux, container และ hooks ผู้จัดทำเน้นว่าทักษะ software engineering และการแก้ปัญหายังคงมีความสำคัญเมื่อทำงานกับ AI ตัวอย่างจำนวนหนึ่งอิงกับ macOS เช่น คำสั่ง `pbcopy` และแอปถอดเสียง แต่บางหัวข้อระบุวิธีสำหรับ Linux และ Windows ไว้ด้วย

## บริบทในระบบนิเวศ

Claude Code Tips อยู่ในกลุ่มแหล่งเรียนรู้ Claude Code ที่จัดทำโดยชุมชน และต่างจากแหล่งอื่นที่เป็นบันทึกเคล็ดลับจากมุมมองของผู้ใช้คนเดียว [claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) รวบรวมแนวปฏิบัติโดยอ้างอิงผู้สร้าง Claude Code และทีมของ Anthropic เป็นหลัก พร้อมตัวอย่าง orchestration แบบ Command → Agent → Skill ส่วน [claude-howto](https://github.com/luongnv89/claude-howto) จัดเนื้อหาเป็น module ตามลำดับการเรียนรู้ พร้อม template ที่คัดลอกไปใช้ได้ทันที และ [Claude-Code-Everything-You-Need-to-Know](https://github.com/wesammustafa/Claude-Code-Quest) เป็นคู่มืออ้างอิงที่อธิบาย hooks, MCP และ multi-agent system ในเชิงระบบ