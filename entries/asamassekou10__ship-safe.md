---
url: "https://github.com/asamassekou10/ship-safe"
displayName: "Ship Safe"
category: "Cyber Security :: Tools"
tags:
  - "vulnerability-scanning"
  - "cli"
summary: "Security CLI สำหรับนักพัฒนายุค AI-Assisted Coding"
addedDate: "2026-05-08"
---

**Ship Safe** คือ command-line interface (CLI) tool ที่มีจุดประสงค์หลักในการตรวจสอบและแก้ไขปัญหาด้านความปลอดภัยของ codebase โดยอัตโนมัติ ครอบคลุมสามด้านหลัก ได้แก่ การตรวจหา **leaked secrets** (API keys หรือ credentials ที่ถูกฝังตรงในโค้ด), การวิเคราะห์ช่องโหว่ตามมาตรฐาน **OWASP Top 10**, และการตรวจสอบ **CVE** (Common Vulnerabilities and Exposures) ใน dependencies โปรเจกต์นี้เผยแพร่ภายใต้ licenseแบบ MIT และสามารถเรียกใช้งานได้ทันทีผ่าน `npx` โดยไม่ต้องติดตั้งล่วงหน้า
แรงจูงใจในการสร้างโปรเจกต์นี้มาจากปรากฏการณ์ที่เรียกว่า **vibe coding** นั่นคือการพัฒนาซอฟต์แวร์โดยอาศัย AI assistant เป็นหลัก ซึ่งแม้จะเพิ่มความเร็วในการพัฒนา แต่ก็สร้างความเสี่ยงด้านความปลอดภัยที่พบบ่อย เช่น AI-generated code ที่ฝัง secret ไว้ในโค้ดโดยตรง หรือ configuration ที่ตั้งค่า debug mode ไว้ขณะ production
### ผู้พัฒนา
**Ship Safe** พัฒนาโดย **Alhassane Samassekou** (GitHub: `asamassekou10`) ซึ่งระบุใน contributor list ว่ามีผู้ร่วมพัฒนาอีกรายคือ **Claude** อันสื่อให้เห็นว่า codebase บางส่วนถูกสร้างหรือช่วยเขียนโดย Claude (Anthropic's AI assistant) ซึ่งนับเป็นตัวอย่างของ AI-assisted software development ที่ชัดเจน repository มี 32 stars และเผยแพร่เว็บไซต์ประกอบที่ถูก deploy บน Vercel
### สถาปัตยกรรมและเทคโนโลยี
โปรเจกต์นี้มีโครงสร้างแบบ **monorepo** ที่แบ่งความรับผิดชอบออกเป็นโมดูลย่อยอย่างชัดเจน ภาษาหลักที่ใช้พัฒนาคือ **JavaScript** (65.7%) โดยมี **TypeScript** (11.3%) สำหรับ type-safe modules และ **Python** (2.9%) สำหรับ script เสริม ส่วน **Astro** (20.1%) ใช้สร้าง documentation website
โครงสร้าง directory หลักประกอบด้วย `/cli` ซึ่งเป็น core ของ CLI tool, `/ai-defense` สำหรับ patterns และ guide ที่เกี่ยวกับ LLM security, `/checklists` สำหรับ manual security audit checklist, `/configs` สำหรับ secure configuration templates ของ framework ต่าง ๆ, `/snippets` สำหรับ reusable code patterns, `/scripts` สำหรับ standalone script, และ `/website` สำหรับ Astro-based documentation site
ในด้าน integration กับ **Anthropic Claude API** นั้น เมื่อผู้ใช้รันคำสั่ง `agent` และมี `ANTHROPIC_API_KEY` ระบบจะส่ง findings ที่ตรวจพบไปยัง Claude เพื่อจำแนกว่าเป็น `REAL` secret หรือ `FALSE_POSITIVE` จากนั้นจึง remediate เฉพาะรายการที่ยืนยันแล้ว กรณีที่ไม่มี API key ระบบจะ fallback ไปสู่ rule-based remediation โดยอัตโนมัติ
### ฟีเจอร์หลัก
**Secret Detection Engine** สามารถตรวจจับ pattern ได้มากกว่า 50 รูปแบบ ครอบคลุม provider ที่หลากหลาย ตั้งแต่ AI/ML platforms (OpenAI, Anthropic, Google AI, Hugging Face), Cloud providers (AWS, Google Cloud, Azure), Database services (Supabase, MongoDB, PostgreSQL), Payment gateways (Stripe, PayPal), ไปจนถึง JWT tokens และ private keys ระบบยังรองรับ custom pattern ผ่านไฟล์ `.ship-safe.json` และการ suppress false positive ด้วย inline comment `// ship-safe-ignore`
**Code Vulnerability Scanner** ตรวจสอบช่องโหว่ 18 รูปแบบตาม OWASP Top 10 ได้แก่ SQL injection ผ่าน template literals, command injection, `eval`-based code injection, XSS ผ่าน `dangerouslySetInnerHTML` และ `innerHTML`, การใช้ weak cryptographic algorithm เช่น MD5 หรือ SHA-1, การปิด TLS verification (`NODE_TLS_REJECT_UNAUTHORIZED=0`), unsafe deserialization (`pickle.loads`, `yaml.load`), รวมถึง CORS wildcard misconfiguration
**Security Score System** คำนวณ health score 0–100 โดยแบ่งการหักคะแนนตาม severity ของ findings ในสามหมวด ได้แก่ Secrets (หักสูงสุด 40 คะแนน), Code Vulnerabilities (หักสูงสุด 30 คะแนน) และ Dependency CVEs (หักสูงสุด 30 คะแนน) ผลลัพธ์แสดงเป็น grade A ถึง F พร้อม verdict ที่ actionable
**Dependency Audit** ผสาน native package manager ของโปรเจกต์เข้ากับ audit ได้แก่ `npm audit`, `yarn audit`, `pnpm audit` สำหรับ JavaScript ecosystem รวมถึง `pip-audit` และ `bundle-audit` สำหรับ Python และ Ruby โดยตรวจหา package manager จาก lock file โดยอัตโนมัติ
**MCP Server Integration** ถือเป็นฟีเจอร์ที่น่าสนใจ เนื่องจาก Ship Safe สามารถเปิดทำงานในโหมด **MCP (Model Context Protocol) server** เพื่อให้ AI editor อย่าง Claude Desktop, Cursor, Windsurf และ Zed สามารถเรียกใช้ฟังก์ชัน security scanning ได้โดยตรงจากภายใน IDE โดย expose tools ได้แก่ `scan_secrets`, `get_checklist` และ `analyze_file`
**AI/LLM Defense Module** ภายใน `/ai-defense` นำเสนอ patterns และ guide สำหรับป้องกัน LLM-based application โดยเฉพาะ ประกอบด้วย regex patterns 25+ รูปแบบสำหรับตรวจจับ prompt injection, security checklist อิง OWASP LLM Top 10 2025, cost protection guide ที่ครอบคลุมทั้ง token limits, rate limiting, budget cap, circuit breaker และ system prompt armor template
### การติดตั้งและการใช้งาน
ด้วยการออกแบบที่เน้น **zero-installation friction** ผู้ใช้สามารถเริ่มต้นได้ทันทีโดยไม่ต้องติดตั้ง package ล่วงหน้า
bash
`# AI-powered audit รองรับทั้ง secret และ code vulnerability<br>npx ship-safe agent .<br><br># ตรวจหา secret และ vulnerability โดยไม่ใช้ AI<br>npx ship-safe scan .<br><br># ดู security health score<br>npx ship-safe score .<br><br># ตรวจสอบ dependency CVEs<br>npx ship-safe deps .<br><br># แก้ไข secret อัตโนมัติ (เขียน .env + แก้ source code)<br>npx ship-safe remediate .`
สำหรับการติดตั้งแบบ global เพื่อใช้งานประจำสามารถทำได้ผ่าน `npm install -g ship-safe` และมี prerequisite เพียง **Node.js** เป็นหลัก ส่วน `pip-audit` และ `bundle-audit` ต้องติดตั้งแยกหากต้องการ audit Python หรือ Ruby dependencies
การผสานเข้ากับ **CI/CD pipeline** ทำได้โดยใช้ exit code convention ที่ consistent กล่าวคือ คำสั่งทุกตัวคืนค่า `1` เมื่อพบปัญหา ทำให้ pipeline fail ได้โดยอัตโนมัติ และรองรับ output format `--json` สำหรับ machine-readable output และ `--sarif` สำหรับส่งผลไปยัง GitHub Security tab ผ่าน `github/codeql-action`
**Git Hook Protection** ทำงานผ่านคำสั่ง `npx ship-safe guard` ซึ่งติดตั้ง pre-push hook เพื่อ block การ push ทุกครั้งที่มี secret ปรากฏอยู่ในโค้ด รองรับทั้ง Husky และ native git hooks
### บริบทใน Ecosystem ที่เกี่ยวข้อง
Ship Safe วางตัวเองอยู่ในพื้นที่ที่ซ้อนทับกันระหว่างสี่ ecosystem หลัก ได้แก่ **DevSecOps tooling**, **AI-assisted development**, **static analysis**, และ **secrets management** เมื่อเปรียบเทียบกับ tool ในตลาด Ship Safe มีจุดยืนที่แตกต่างจาก **GitGuardian** หรือ **TruffleHog** ซึ่งเน้น secret scanning อย่างเดียว และแตกต่างจาก **Snyk** หรือ **Semgrep** ซึ่งเน้น vulnerability scanning ในเชิง enterprise โดย Ship Safe เลือก positioning เป็น **all-in-one, low-friction toolkit** สำหรับ solo developer และ indie hacker ที่ต้องการ coverage ที่ครอบคลุมในขั้นตอนเดียว
ความโดดเด่นเฉพาะตัวอยู่ที่การผนวก **Anthropic Claude** เข้าเป็น reasoning engine ในกระบวนการ triage ซึ่งช่วยลด false positive rate โดยไม่ต้องพึ่งพา threshold-based heuristics ทั้งหมด รวมถึงการรองรับ **MCP protocol** ที่ทำให้ tool นี้ทำงานร่วมกับ AI-native editor ได้โดยตรง สะท้อนให้เห็น trend ของการ embed security tooling เข้าในกระบวนการ coding อย่าง seamless มากกว่าการใช้เป็น standalone gate ใน pipeline เพียงอย่างเดียว
มาตรฐานที่โปรเจกต์อ้างอิงครบถ้วน ได้แก่ **OWASP Top 10 Web 2025**, **OWASP Top 10 Mobile 2024**, **OWASP LLM Top 10 2025** และ **OWASP API Security Top 10 2023** ซึ่งแสดงถึงความตั้งใจในการครอบคลุม threat model ทั้งของ traditional web application และ AI-powered application ไปพร้อมกัน
