---
url: "https://github.com/yamadashy/repomix"
displayName: "Repomix"
category: "AI-Coding :: Codebase & Context"
tags:
  - "codebase-packing"
  - "context-engineering"
  - "cli"
  - "mcp-servers"
summary: "รวบรวมซอร์สโค้ดทั้งหมดในโปรเจกต์หรือ repository ให้กลายเป็นไฟล์ข้อความเพียงไฟล์เดียว สำหรับ LLM"
addedDate: "2026-05-19"
---

**Repomix** คือ command-line tool และ library ที่เขียนด้วย **TypeScript** มีจุดประสงค์หลักคือการรวบรวมซอร์สโค้ดทั้งหมดในโปรเจกต์หรือ repository ให้กลายเป็นไฟล์ข้อความเพียงไฟล์เดียว ในรูปแบบที่ออกแบบมาให้ **LLM (Large Language Models)** สามารถรับและประมวลผลได้อย่างมีประสิทธิภาพ เป้าหมายหลักคือการแก้ปัญหาที่นักพัฒนาต้องเผชิญเมื่อต้องการนำ context ของ codebase ทั้งโปรเจกต์เข้าสู่ระบบ AI เพื่อทำ code review, refactoring, documentation generation, หรือการวิเคราะห์โค้ดในลักษณะต่างๆ
โปรเจกต์นี้พัฒนาและดูแลโดย **Yamashy** (yamadashy) นักพัฒนาชาวญี่ปุ่น ในรูปแบบ open source ภายใต้ **MIT License** ปัจจุบัน (ณ ต้นปี 2026) repository มียอด star บน GitHub มากกว่า **22,900 ดาว** และ fork กว่า **1,100 fork** ซึ่งสะท้อนถึงการยอมรับในชุมชนนักพัฒนาอย่างกว้างขวาง โดยโปรเจกต์ได้รับการเสนอชื่อเข้าชิงรางวัล **JSNation Open Source Awards 2025** ในหมวด Powered by AI
### ผู้พัฒนาและระบบนิเวศ
Repomix อยู่ในระบบนิเวศของ **Node.js / npm ecosystem** มีการ publish แพคเกจในชื่อ `repomix` บน npm registry และมีสถาปัตยกรรมที่รองรับทั้งการใช้งานในฐานะ CLI tool สำหรับนักพัฒนาทั่วไป และในฐานะ library สำหรับนักพัฒนาที่ต้องการฝัง functionality เข้าสู่แอปพลิเคชันอื่น โปรเจกต์ยังมี website หลักที่ repomix.com ซึ่งให้บริการในรูปแบบ web-based interface สำหรับผู้ที่ไม่ต้องการติดตั้งเครื่องมือในเครื่อง
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
ภาษาหลักของโปรเจกต์คือ **TypeScript** (92.1%) รองลงมาคือ **Vue** (5.3%) และ **JavaScript** (1.3%) โครงสร้างของ repository แบ่งออกเป็นส่วนสำคัญหลายส่วน ได้แก่ `src/` ซึ่งเป็น core library, `browser/` สำหรับ browser extension, `website/` สำหรับ web frontend และ backend และ `tests/` สำหรับ test suite
เครื่องมือหลักที่ใช้ภายในโปรเจกต์ประกอบด้วย:
**Tree-sitter** — parser library ที่ใช้ในฟีเจอร์ `--compress` เพื่อวิเคราะห์โครงสร้างโค้ดอย่างละเอียด โดยสามารถดึงเฉพาะ function signatures, class definitions, และ interfaces ออกมาโดยตัดรายละเอียดการ implementation ออก ซึ่งช่วยลด token count ได้ถึงประมาณ 70% โดยยังคงรักษาโครงสร้างเชิง semantic ไว้ได้ **Secretlint** — ใช้สำหรับ security scanning เพื่อตรวจจับข้อมูลที่เป็นความลับ เช่น API keys และ credentials ที่อาจถูกรวมอยู่ในไฟล์โดยไม่ตั้งใจ **tiktoken** — tokenizer จาก OpenAI ที่ใช้นับจำนวน token ของแต่ละไฟล์และทั้ง repository เพื่อช่วยในการวางแผนการใช้ context window ของ LLM **Vitest** — framework สำหรับ testing และ **Biome** สำหรับ linting และ formatting เพื่อรักษา code quality ของโปรเจกต์เอง
ในด้าน output format โปรเจกต์รองรับสี่รูปแบบหลัก ได้แก่ **XML** (default), **Markdown**, **JSON**, และ **Plain Text** โดย XML format ได้รับการออกแบบให้สอดคล้องกับ best practice ของ Anthropic ที่แนะนำให้ใช้ XML tags เพื่อช่วยให้ Claude parse prompt ได้แม่นยำยิ่งขึ้น
### ฟีเจอร์หลัก
**AI-Optimized Output** คือหัวใจของโปรเจกต์ output file ที่ได้จะขึ้นต้นด้วยคำอธิบายบริบทของ codebase ในลักษณะที่ AI เข้าใจได้ง่าย รวมถึง directory structure, file summary และ metadata ที่เกี่ยวข้อง นอกจากนี้ยังรองรับการแนบ custom instruction ผ่าน `output.instructionFilePath` เพื่อให้นักพัฒนากำหนดบริบทหรือ guideline เฉพาะโปรเจกต์เพิ่มเติม
**Git-Awareness** ทำให้ Repomix รับรู้และ respect ไฟล์ `.gitignore`, `.ignore`, และ `.repomixignore` โดยอัตโนมัติ นอกจากนี้ยังมีความสามารถในการ sort ไฟล์ตามความถี่การเปลี่ยนแปลงใน git history (git change frequency) รวมถึง include git diff และ git log ลงใน output เพื่อให้ AI มีบริบทของการพัฒนา
**Code Compression** ผ่าน Tree-sitter เป็นฟีเจอร์เชิงทดลองที่ช่วยให้สามารถนำ codebase ขนาดใหญ่เข้า context window ของ LLM ได้โดยไม่เกินขีดจำกัด ด้วยการตัดรายละเอียด implementation และเก็บไว้เฉพาะโครงสร้าง
**Token Count Visualization** ด้วย `--token-count-tree` ช่วยให้นักพัฒนาเห็น token distribution ของแต่ละ directory และไฟล์ในรูปแบบ hierarchical tree ซึ่งเป็นประโยชน์สำหรับการ optimize การเลือกไฟล์ที่จะ include
**Remote Repository Processing** ด้วย `--remote` flag ทำให้สามารถ pack codebase จาก GitHub repository ที่อยู่ระยะไกลโดยไม่ต้อง clone มาก่อน รองรับทั้ง branch, tag, และ specific commit
**Split Output** ด้วย `--split-output` ช่วยตัด output ขนาดใหญ่ออกเป็นหลายไฟล์ตามขนาดที่กำหนด ซึ่งช่วยแก้ปัญหา upload limit ของเครื่องมือ AI บางตัว เช่น Google AI Studio ที่มีขีดจำกัดที่ 1MB
**MCP Server Integration** — Repomix รองรับ **Model Context Protocol (MCP)** ซึ่งเป็น protocol มาตรฐานที่ทำให้ AI assistant เช่น Claude, Cursor, หรือ VS Code Copilot สามารถเรียกใช้ Repomix โดยตรงผ่าน tool call โดยไม่ต้องให้ผู้ใช้สั่งงานด้วยตนเอง เมื่อรันใน MCP mode จะมี tools ให้ใช้งานได้ 7 ตัว ได้แก่ `pack_codebase`, `attach_packed_output`, `pack_remote_repository`, `read_repomix_output`, `grep_repomix_output`, `file_system_read_file`, และ `file_system_read_directory`
**Agent Skills Generation** ด้วย `--skill-generate` สำหรับสร้าง Claude Agent Skills format output ซึ่งเป็น structured directory ที่ประกอบด้วย `SKILL.md`, `summary.md`, `project-structure.md`, `files.md`, และ `tech-stacks.md` เพื่อใช้เป็น reusable reference ของ codebase สำหรับ AI assistant
### การติดตั้งและการใช้งาน
วิธีที่ง่ายที่สุดในการใช้งาน Repomix คือการรัน `npx repomix@latest` ภายใน directory ของโปรเจกต์โดยไม่ต้องติดตั้ง ซึ่งจะสร้างไฟล์ `repomix-output.xml` ใน directory นั้นโดยอัตโนมัติ สำหรับการติดตั้งแบบถาวรรองรับทั้ง npm, yarn, bun, และ Homebrew สำหรับ macOS/Linux
bash
`npm install -g repomix`
นอกจาก CLI แล้ว ยังมีทางเลือกอื่นๆ สำหรับการใช้งาน ได้แก่ **browser extension** สำหรับ Chrome และ Firefox ที่เพิ่มปุ่ม Repomix บนหน้า GitHub repository โดยตรง, **VSCode extension** ชื่อ Repomix Runner ที่ community พัฒนาขึ้น, **Docker image** บน GitHub Container Registry (`ghcr.io/yamadashy/repomix`), และ **GitHub Actions** สำหรับ integration เข้ากับ CI/CD pipeline
การตั้งค่าโปรเจกต์ใช้ไฟล์ `repomix.config.json` หรือ `repomix.config.ts` (รองรับ TypeScript config พร้อม IDE IntelliSense) ซึ่งมี options ครอบคลุมตั้งแต่ output format, file inclusion/exclusion patterns, security scanning, token counting encoding, ไปจนถึง git integration
### บริบทใน Ecosystem ที่เกี่ยวข้อง
Repomix เกิดขึ้นในช่วงเวลาที่ **context window** ของ LLM มีขนาดใหญ่ขึ้นอย่างมีนัยสำคัญ ทำให้การวิเคราะห์ codebase ทั้งโปรเจกต์ด้วย AI กลายเป็นสิ่งที่ทำได้จริงในทางปฏิบัติ ปัญหาพื้นฐานที่ Repomix แก้คือ **context preparation** — กระบวนการรวบรวม, กรอง, และจัดรูปแบบซอร์สโค้ดให้เหมาะสมสำหรับ AI ซึ่งเดิมต้องทำด้วยมือหรือผ่านสคริปต์เฉพาะกิจ
โปรเจกต์นี้อยู่ใน ecosystem เดียวกับเครื่องมืออื่นๆ ในกลุ่ม **AI-assisted development** เช่น Claude Code, GitHub Copilot, Cursor และ Cline โดย integration กับ MCP ทำให้ Repomix สามารถทำงานร่วมกับเครื่องมือเหล่านี้ในฐานะ **tool provider** ที่ AI สามารถเรียกใช้โดยอัตโนมัติได้ในระหว่าง agentic workflow ซึ่งถือเป็นการวางตำแหน่งที่ตอบสนองต่อทิศทางของอุตสาหกรรมที่กำลังเคลื่อนไปสู่ **agentic coding** มากยิ่งขึ้น
สำหรับ Python ecosystem มีโปรเจกต์คู่แข่งที่ใกล้เคียงกันคือ **Gitingest** ซึ่งนักพัฒนาเองยอมรับและแนะนำให้ใช้แทนในบริบทของ data science workflows ซึ่งแสดงให้เห็นว่า Repomix มองตัวเองเป็น tool เฉพาะสำหรับ Node.js / JavaScript ecosystem เป็นหลัก
