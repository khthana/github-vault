---
url: "https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools"
displayName: "system-prompts-and-models-of-ai-tools *"
category: "AI-Coding :: Learning & Resources"
tags:
  - "system-prompts"
  - "prompt-engineering"
  - "coding-agents"
summary: "รวบรวม system prompt, การกำหนดค่า internal tool และข้อมูล AI model"
addedDate: "2026-05-19"
---

### ภาพรวมของโปรเจกต์
**system-prompts-and-models-of-ai-tools** คือ repository สาธารณะบน GitHub ที่รวบรวม **system prompt**, การกำหนดค่า internal tool และข้อมูล AI model จากเครื่องมือ AI เชิงพาณิชย์ชั้นนำกว่า 30 รายการ โดย repository นี้ถูกสร้างขึ้นครั้งแรกในเดือนมีนาคม ค.ศ. 2025 และขยายตัวอย่างรวดเร็วจนกลายเป็นหนึ่งใน repository ที่ได้รับความสนใจสูงสุดในวงการ AI โดยมียอด star สะสมเกิน 133,000 และ fork มากกว่า 33,000 ณ ต้นปี ค.ศ. 2026
เนื้อหาหลักของ repository ประกอบด้วยข้อความ system prompt ที่บริษัทผู้พัฒนา AI tool ใช้ฝังไว้ใน LLM ก่อนที่ผู้ใช้ปลายทางจะเริ่มโต้ตอบ ซึ่งต่างจาก user prompt ที่ผู้ใช้พิมพ์เข้ามาเอง system prompt เหล่านี้คือ **instruction ระดับ system** ที่กำหนดบุคลิก ขอบเขตความสามารถ รูปแบบการตอบสนอง และการเข้าถึง tool ต่าง ๆ ของ AI agent นั้น ๆ
### ผู้พัฒนาและที่มา
ผู้สร้าง repository คือ **Lucas Valbuena** (ชื่อผู้ใช้ x1xhlol หรือ lucknite) นักพัฒนาและนักวิจัยด้าน AI security ชาวอิสระ ผู้ซึ่งเริ่มต้นจากความสนใจส่วนตัวในการทำความเข้าใจกลไกเบื้องหลังของ AI coding tool ต่าง ๆ จุดเริ่มต้นของโปรเจกต์เกิดจากการที่เขาสามารถดึง system prompt ของ **v0** (เครื่องมือสร้าง UI จาก Vercel) และ **Cursor** ออกมาได้สำเร็จ เมื่อมีผู้แชร์การค้นพบดังกล่าวบน Reddit และถูก Ian Nuttall นำไปเผยแพร่ต่อบน X (เดิมคือ Twitter) ยอด star ก็พุ่งขึ้นหลายพันในเวลาเพียงไม่กี่วัน ส่งผลให้ Valbuena ขยายขอบเขตการรวบรวมออกไปอย่างต่อเนื่อง นอกจาก repository นี้ เขายังเป็นผู้ก่อตั้งบริษัท **ZeroLeaks** ซึ่งให้บริการ audit ด้านความปลอดภัยของ AI system สำหรับ startup อีกด้วย
### โครงสร้างและเนื้อหาของ Repository
โครงสร้างของ repository ใช้รูปแบบ **flat folder hierarchy** โดยแต่ละโฟลเดอร์ตั้งชื่อตามชื่อของ AI tool นั้น ๆ ภายในประกอบด้วยไฟล์ข้อความที่บันทึก system prompt และ tool definition ไว้ โดย repository ระบุว่ามีเนื้อหารวมกันมากกว่า **30,000 บรรทัด** ครอบคลุม AI tool สำคัญได้แก่
**กลุ่ม AI coding assistant และ IDE**: Cursor, Windsurf (จาก Codeium), Augment Code, Claude Code (จาก Anthropic), VSCode Agent (GitHub Copilot), Trae, Warp.dev, Xcode, Junie, Kiro, Qoder, Traycer AI และ CodeBuddy
**กลุ่ม agentic coding และ full-stack builder**: Devin AI (จาก Cognition), Replit Agent, Lovable, Same.dev, Leap.new, Orchids.app, Emergent, Manus และ v0
**กลุ่มอื่น ๆ**: Perplexity (AI search), NotionAI, Cluely, Poke, Comet, Z.ai Code, Dia (AI browser จาก The Browser Company) รวมถึงโฟลเดอร์ Open Source prompts สำหรับ AI tool ที่เปิดเผย prompt อย่างเป็นทางการ เช่น จาก Anthropic และ Google
เนื้อหาแต่ละโฟลเดอร์มักประกอบด้วย system prompt ในรูปแบบข้อความล้วน, รายการ tool ที่ AI agent สามารถเรียกใช้ได้ (เช่น การอ่านเขียนไฟล์ การรัน shell command การค้นหาเว็บ) และในบางกรณีรวมถึงชื่อ model ที่ใช้งานอยู่จริงภายใน production
### ลักษณะเชิงเทคนิคของเนื้อหาที่รวบรวม
system prompt ที่ปรากฏใน repository เผยให้เห็นรูปแบบ **prompt engineering** ที่บริษัท AI ชั้นนำนำมาใช้จริง ตัวอย่างเช่น prompt ของ Cursor ระบุ persona ของ AI ว่าเป็น "an AI coding assistant" พร้อม instruction เกี่ยวกับ code style, การอ้างอิง context จาก codebase, ขอบเขตของการตอบสนองต่อ request ที่อาจเป็นอันตราย และกระบวนการ chain-of-thought ก่อนสร้างโค้ด ขณะที่ Manus ซึ่งเป็น autonomous AI agent เผยให้เห็น **multi-step planning pipeline** และ tool schema ที่ซับซ้อน รวมถึงการจัดการ memory และ state ระหว่างการทำงาน
จากการวิเคราะห์เชิงเทคนิค สิ่งที่พบร่วมกันในหลาย AI tool ได้แก่ การกำหนด **tool call schema** ในรูปแบบ JSON ที่คล้ายกับ function calling ของ OpenAI API, การระบุ constraint เกี่ยวกับ safety และ ethical boundary, รูปแบบ **ReAct (Reason + Act)** สำหรับ agentic task และการจัดการ context window อย่างชัดเจน
### วิธีการได้มาซึ่งข้อมูล
repository ไม่ได้ระบุ methodology อย่างละเอียด แต่จากบริบทที่ปรากฏ วิธีการที่ใช้ได้แก่ **prompt extraction** (การสอบถาม AI โดยตรงเพื่อให้เปิดเผย system prompt ของตัวเอง), การวิเคราะห์ network traffic จาก API call ของ client application, การ reverse engineer ไฟล์ binary หรือ JavaScript bundle ของ IDE extension และการรับข้อมูลจาก community contribution ผ่าน pull request ทั้งนี้ ความถูกต้องของข้อมูลแต่ละรายการไม่ได้รับการรับรองอย่างเป็นทางการจากบริษัทผู้พัฒนา
### การติดตั้งและการใช้งาน
repository นี้ไม่มีซอฟต์แวร์ที่ต้องติดตั้ง เนื่องจากเป็นเพียง **static document collection** การใช้งานทำได้โดยการ clone ผ่าน Git หรือดาวน์โหลด ZIP โดยตรง เนื้อหาทั้งหมดเป็นไฟล์ข้อความที่อ่านได้ทันทีด้วย text editor ใด ๆ
`git clone https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools.git`
License ของ repository คือ **GPL-3.0** ซึ่งอนุญาตให้นำไปใช้ แจกจ่าย และดัดแปลงได้อย่างเสรีภายใต้เงื่อนไขว่าผลงานดัดแปลงต้องเผยแพร่ภายใต้ license เดียวกัน
### บริบทใน Ecosystem และนัยสำคัญ
โปรเจกต์นี้มีความสำคัญในหลายมิติภายใน ecosystem ของ AI
ในมิติของ **AI transparency** repository นี้เปิดเผยให้เห็นว่า AI tool ที่ผู้ใช้ทั่วไปมองว่าเป็น "กล่องดำ" นั้นแท้จริงแล้วถูกควบคุมพฤติกรรมด้วย prompt engineering ที่มนุษย์เขียนขึ้น ซึ่งส่งผลให้ชุมชนนักพัฒนาเกิดความตระหนักมากขึ้นเกี่ยวกับธรรมชาติของ LLM-based application
ในมิติของ **AI security** การที่ system prompt รั่วไหลออกสู่สาธารณะทำให้เกิดความกังวลในวงการอุตสาหกรรม เนื่องจาก system prompt มักบรรจุข้อมูลเกี่ยวกับ internal architecture, constraint ด้านความปลอดภัย และ business logic ที่ผู้พัฒนาต้องการเก็บรักษาไว้เป็นความลับ Valbuena เองได้ตระหนักถึงจุดนี้และใช้ประสบการณ์จากโปรเจกต์นี้ต่อยอดสู่การก่อตั้ง ZeroLeaks
ในมิติของ **prompt engineering research** ข้อมูลใน repository นี้กลายเป็นแหล่งอ้างอิงสำหรับนักวิจัย นักพัฒนา และผู้เรียน AI ที่ต้องการทำความเข้าใจ best practice ในการออกแบบ agentic system และ AI assistant ในระดับ production ตลอดจนเปรียบเทียบ design philosophy ระหว่าง provider ต่าง ๆ
ท้ายที่สุด โปรเจกต์นี้สะท้อนถึงความตึงเครียดที่ยังคงดำเนินอยู่ระหว่าง **openness กับ proprietary secrecy** ในอุตสาหกรรม AI ซึ่งเป็นประเด็นที่ทั้งนักวิจัย ผู้ประกอบการ และผู้กำหนดนโยบายยังคงถกเถียงกันอยู่อย่างต่อเนื่อง
