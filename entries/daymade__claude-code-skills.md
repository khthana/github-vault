---
url: "https://github.com/daymade/claude-code-skills"
displayName: "Claude Code Skills Marketplace"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "claude-code"
  - "agent-skills"
  - "marketplaces"
summary: "marketplace สำหรับรวบรวม skill สำเร็จรูป"
addedDate: "2026-05-19"
---

### Claude Code Skills Marketplace — ภาพรวมโครงการ
**claude-code-skills** เป็น open-source repository ที่ทำหน้าที่เป็น **marketplace** สำหรับรวบรวม skill สำเร็จรูป (production-ready skills) สำหรับใช้งานร่วมกับ **Claude Code** ซึ่งเป็น command-line agentic coding tool ของ Anthropic โครงการนี้พัฒนาโดย **daymade** ซึ่งเป็น developer ชาวจีน สังเกตได้จากการมีเอกสารทั้งภาษาอังกฤษและภาษาจีนกลาง (Simplified Chinese) ควบคู่กัน ณ ปัจจุบัน repository มี **42 skills** ที่พร้อมใช้งาน เผยแพร่ภายใต้ MIT License และได้รับความนิยมในระดับหนึ่งด้วยจำนวน star บน GitHub กว่า 636 และ fork กว่า 93
### แนวคิดหลักและปัญหาที่โครงการแก้ไข
Claude Code เป็น agent ที่ทำงานผ่าน terminal และรองรับระบบ **plugin/skill** ซึ่งเปิดให้ผู้ใช้สามารถโหลด "ชุดคำสั่งและบริบทเฉพาะทาง" เพิ่มเติมเข้าไปใน context ของ model ก่อนเริ่มงาน แทนที่จะต้องพิมพ์คำอธิบายซ้ำในทุก session skill ทำหน้าที่เสมือน **system prompt เฉพาะโดเมน** ที่บอกให้ model เข้าใจว่าตนเองอยู่ในบทบาทใด มีขั้นตอนการทำงาน (workflow) อย่างไร และมีข้อจำกัดอะไรบ้าง
ปัญหาที่โครงการนี้แก้ไขคือ ผู้ใช้ Claude Code แต่ละคนมักต้องสร้าง prompt บริบทซ้ำๆ สำหรับงานประจำ เช่น การสร้าง pull request ตามมาตรฐาน การแปลงเอกสาร หรือการ troubleshoot ระบบ network — โครงการนี้จึงรวบรวม skill เหล่านั้นให้เป็น **shared library** ที่ใครก็สามารถ install และใช้งานได้ทันที
### สถาปัตยกรรมและโครงสร้างของ Skill
**โครงสร้างของ skill แต่ละตัว** ถูกออกแบบให้เป็น self-contained directory โดยมีองค์ประกอบดังนี้ ทุก skill ต้องมีไฟล์ **SKILL.md** ซึ่งทำหน้าที่เป็นหัวใจหลักของ skill นั้น ไฟล์นี้บรรจุ instruction set ที่ Claude Code จะโหลดเข้า context โดยตรง นอกจากนั้นยังมีโฟลเดอร์ **scripts/** สำหรับ executable utility scripts ที่เขียนด้วย Python หรือ Bash, โฟลเดอร์ **references/** สำหรับเอกสารอ้างอิงเพิ่มเติมที่ model สามารถเรียกอ่านได้เมื่อจำเป็น และโฟลเดอร์ **assets/** สำหรับ template และทรัพยากรอื่นๆ
แนวคิดที่น่าสนใจอย่างหนึ่งคือ **Progressive Disclosure** — เอกสารสำคัญที่ต้องอยู่ใน context ตลอดเวลาจะอยู่ใน SKILL.md ส่วนรายละเอียดปลีกย่อยที่ใช้น้อยครั้งจะถูกแยกไปไว้ใน references/ เพื่อไม่ให้เปลือง context window โดยไม่จำเป็น แนวคิดนี้ยังถูกนำไปใช้กับ **CLAUDE.md** ซึ่งเป็นไฟล์ configuration หลักของ Claude Code ผ่าน skill ชื่อ `claude-md-progressive-disclosurer`
ระบบ plugin ของ Claude Code ใช้กลไก **marketplace.json** เป็นดัชนีกลางในการระบุ skill ที่มีอยู่ทั้งหมดใน repository เมื่อผู้ใช้ add marketplace แล้ว Claude Code จะดึง metadata ของ skill ต่างๆ มาแสดงในรายการ ก่อนที่ผู้ใช้จะเลือก install เฉพาะ skill ที่ต้องการ
### เทคโนโลยีและ dependency
เนื่องจาก skill เหล่านี้ออกแบบมาเพื่อทำงานร่วมกับ Claude Code ซึ่งทำงานบน terminal จึงใช้เทคโนโลยีที่หลากหลายขึ้นอยู่กับแต่ละ skill **Python 3.8+** เป็น runtime หลักที่ใช้กันอย่างกว้างขวาง โดยหลาย skill ใช้ **uv** เป็น package manager สำหรับ inline dependency injection เช่น `uv run --with openpyxl` แทนการติดตั้ง dependency แบบ global บาง skill ต้องพึ่งพา **FFmpeg** สำหรับงานวิดีโอ, **yt-dlp** สำหรับการ download YouTube, **WeasyPrint** สำหรับการสร้าง PDF, **openpyxl** สำหรับงาน Excel, **yfinance** และ **pandas** สำหรับการดึงข้อมูลการเงิน ส่วน skill ที่เกี่ยวกับ iOS development ต้องการ **Xcode** และ **XcodeGen** บน macOS
นอกจากนั้น skill บางตัวใช้ **AppleScript** สำหรับการควบคุม application บน macOS และ **Swift** สำหรับการ query window information ผ่าน CGWindowID system
### กลุ่ม Skill หลักและฟีเจอร์สำคัญ
skill ทั้ง 42 ตัวสามารถจัดกลุ่มตามโดเมนได้ดังนี้
**กลุ่ม Meta-Skills** ที่สำคัญที่สุดคือ **skill-creator** ซึ่งเป็น "skill สำหรับสร้าง skill" ช่วยให้ผู้ใช้สร้าง validate และ package skill ของตัวเองได้ครบวงจร รวมถึง **skill-reviewer** สำหรับตรวจสอบคุณภาพ skill ตามมาตรฐาน marketplace และ **skills-search** สำหรับค้นหาและจัดการ skill ผ่าน CCPM (Claude Code Plugin Manager) registry
**กลุ่ม Developer Workflow** ประกอบด้วย **github-ops** ที่รองรับการสร้าง PR พร้อม JIRA integration, การจัดการ issue, และการเรียก GitHub REST/GraphQL API; **repomix-unmixer** สำหรับแกะ repository ที่ถูก pack ด้วย repomix; **repomix-safe-mixer** ที่ scan หา hardcoded credential กว่า 20 รูปแบบก่อน pack; และ **qa-expert** ที่วาง QA infrastructure ตามมาตรฐาน Google Testing Standards และ OWASP พร้อม autonomous LLM execution ที่อ้างว่าเร็วกว่า manual testing ถึง 100 เท่า
**กลุ่ม Document & Content** ได้แก่ **markdown-tools** สำหรับแปลงเอกสาร, **mermaid-tools** สำหรับ render diagram เป็น PNG, **pdf-creator** ที่รองรับ Chinese font, **ppt-creator** ที่ใช้ Pyramid Principle ในการจัดโครงสร้าง slide พร้อมสร้าง chart ด้วย matplotlib, และ **meeting-minutes-taker** ที่ใช้ multi-pass parallel generation แล้ว merge ผลลัพธ์ด้วย UNION strategy
**กลุ่ม AI/LLM Engineering** ประกอบด้วย **prompt-optimizer** ที่นำ EARS (Easy Approach to Requirements Syntax) methodology ซึ่งพัฒนาโดย Rolls-Royce มาใช้ในการแปลง natural language requirement ให้เป็น atomic, testable specification; **promptfoo-evaluation** สำหรับ evaluate prompt ด้วย framework Promptfoo; และ **deep-research** สำหรับสร้าง research report แบบมี evidence tracking และ citation
**กลุ่ม System & Infrastructure** ได้แก่ **cloudflare-troubleshooting**, **tunnel-doctor** สำหรับแก้ปัญหา conflict ระหว่าง Tailscale และ proxy/VPN tools, **windows-remote-desktop-connection-doctor** สำหรับวิเคราะห์ปัญหา AVD/W365 โดยเฉพาะการตรวจสอบว่า transport protocol ใช้ UDP Shortpath หรือ fallback เป็น WebSocket และ **macos-cleaner** ที่เน้น safety-first philosophy โดยจัดประเภท file ด้วย risk level ก่อน delete
### วิธีการติดตั้ง
การติดตั้งทำได้ 3 วิธี วิธีแรกคือ **In-App Installation** โดยพิมพ์ `/plugin marketplace add daymade/claude-code-skills` ภายใน Claude Code แล้วเลือก skill ที่ต้องการจาก UI วิธีที่สองคือ **Automated Installation** ผ่าน shell script ด้วยคำสั่ง `curl -fsSL <install_script_url> | bash` สำหรับ macOS/Linux หรือ PowerShell script สำหรับ Windows วิธีที่สามคือ **Manual Installation** ผ่าน CLI โดย add marketplace ก่อน แล้วจึง install skill ทีละตัว เช่น `claude plugin install skill-creator@daymade-skills` — โดย suffix `@daymade-skills` คือชื่อ marketplace ที่กำหนดใน marketplace.json ไม่ใช่ชื่อ repository โดยตรง
### บริบทใน Ecosystem ที่เกี่ยวข้อง
โครงการนี้อยู่ในระบบนิเวศของ **Claude Code** ซึ่ง Anthropic เปิดตัวในฐานะ agentic development tool ที่ทำงานใน terminal โดยตรง ต่างจาก Claude.ai ที่เป็น web interface ตรงที่ Claude Code สามารถ execute command, อ่านเขียนไฟล์, และทำงานแบบ multi-step autonomously
**claude-code-skills** จึงมีบทบาทคล้ายกับ plugin marketplace อย่าง VS Code Extensions หรือ npm packages แต่แทนที่จะเพิ่ม functionality ของ editor หรือ runtime มันเพิ่ม **domain knowledge และ workflow** ให้กับ LLM agent โดยตรง แนวคิดนี้สะท้อนทิศทางของ agentic AI ที่กำลังมุ่งสู่ **composable intelligence** — การประกอบ capability หลายๆ อย่างเข้าหากันแทนที่จะฝังทุกอย่างไว้ใน monolithic prompt
นอกจากนี้โครงการยังมีความเชื่อมโยงกับเครื่องมือ open-source อื่นๆ ในระบบนิเวศเดียวกัน ได้แก่ **repomix** (tool สำหรับ pack codebase เพื่อส่งให้ LLM), **Promptfoo** (LLM evaluation framework), **VHS** (terminal recording tool สำหรับ skill `cli-demo-generator`), และ **CCPM** (Claude Code Plugin Manager ที่ daymade พัฒนาเองผ่าน `@daymade/ccpm` บน npm) ซึ่งแสดงให้เห็นว่าโครงการนี้ไม่ได้เป็นเพียง skill collection แต่กำลังสร้าง **mini-ecosystem** รอบ Claude Code ขึ้นมาด้วย
