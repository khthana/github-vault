---
url: "https://github.com/Pantheon-Security/medusa"
displayName: "MEDUSA"
category: "Cyber Security :: Tools"
tags:
  - "vulnerability-scanning"
  - "static-analysis"
summary: "AI-first security scanner"
addedDate: "2026-05-11"
---

**MEDUSA** (Multi-Language Security Scanner) เป็น **AI-first security scanner** แบบ open-source ที่พัฒนาโดย **Pantheon Security** บริษัทด้านความมั่นคงปลอดภัยทางไซเบอร์ที่มุ่งเน้นระบบ AI โดยเฉพาะ โปรเจกต์นี้ถูกออกแบบให้ตรวจหาช่องโหว่ด้านความปลอดภัยในโค้ดและ configuration files ทั้งในระบบดั้งเดิมและในระบบ AI สมัยใหม่ที่ใช้ LLM, agentic framework, RAG pipeline และ MCP server จุดเด่นที่แยก MEDUSA ออกจาก security scanner ทั่วไปคือการให้ความสำคัญกับภัยคุกคามรูปแบบใหม่ที่เกิดขึ้นพร้อมกับ ecosystem ของ AI coding assistant และ LLM agent ซึ่งเครื่องมือรุ่นเก่ายังไม่ครอบคลุม เวอร์ชันปัจจุบัน **v2026.4.0** มี detection patterns มากกว่า **7,300 รูปแบบ** และรองรับ analyzer จำนวน **76 ตัว**
---
### ผู้พัฒนาและบริบทการพัฒนา
โปรเจกต์นี้สร้างและดูแลโดย **Pantheon Security** และในส่วนของ AI-assisted development ระบุว่าได้รับความช่วยเหลือจาก **Claude AI ของ Anthropic** ด้วย MEDUSA เผยแพร่ภายใต้ license **AGPL-3.0** ซึ่งกำหนดว่าหากนำไปดัดแปลงหรือใช้งานในลักษณะ SaaS จะต้องเปิดเผยโค้ดต้นฉบับด้วยเช่นกัน บนแพลตฟอร์ม PyPI มียอดดาวน์โหลดเกิน **11,500 ครั้ง** และ repository ได้รับ star จำนวน 179 ณ เวลาที่เผยแพร่ข้อมูลนี้
---
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
MEDUSA พัฒนาด้วย **Python 3.10+** เป็นหลัก และใช้ **Click** เป็น CLI framework ควบคู่กับ **Rich** สำหรับการแสดงผลในเทอร์มินัลแบบ interactive ที่มี progress bar และ color coding โครงสร้างของโปรเจกต์ใช้รูปแบบ **Scanner Pattern** กล่าวคือ scanner แต่ละตัวสืบทอดมาจาก `BaseScanner` และมีเมธอดมาตรฐาน ได้แก่ `get_tool_name()`, `get_file_extensions()` และ `scan_file()` ทำให้ง่ายต่อการเพิ่ม scanner ใหม่ โดย scanner ทุกตัวจะลงทะเบียนตัวเองใน **ScannerRegistry** ผ่านกระบวนการ **auto-registration**
ในด้านประสิทธิภาพ ระบบรองรับ **Parallel Processing** แบบ multi-core ซึ่งแสดงผลให้เห็นว่าการใช้ 6 workers เร็วกว่าแบบ single-threaded ถึง 8.8 เท่า และ 24 workers เร็วกว่าถึง 23 เท่า นอกจากนี้ยังมี **Smart Caching** แบบ hash-based ที่ข้ามไฟล์ที่ไม่มีการเปลี่ยนแปลง ทำให้การ scan ครั้งที่สองบน codebase เดิมเร็วขึ้นได้ถึง 22 เท่า และมีระบบ **System Load Monitoring** ที่ตรวจ CPU/memory usage โดยอัตโนมัติและปรับจำนวน worker ให้เหมาะสมกับสภาพเครื่อง
---
### ฟีเจอร์หลัก
### การตรวจสอบความปลอดภัยแบบดั้งเดิม (Traditional SAST)
MEDUSA รองรับ **41 scanner types** ครอบคลุม **46+ file extensions** โดยสนับสนุนภาษาโปรแกรมหลัก เช่น Python, JavaScript/TypeScript, Go, Java, C/C++, Rust, PHP, Ruby รวมถึงภาษาในกลุ่ม functional อย่าง Haskell, Elixir, Erlang และ Clojure ตลอดจน Infrastructure as Code เช่น Terraform, Kubernetes manifest, Ansible playbook และ CloudFormation template สำหรับภาษาที่มี external linter รองรับ (เช่น Bandit สำหรับ Python, ESLint สำหรับ JavaScript, ShellCheck สำหรับ Shell script) MEDUSA จะตรวจหาและใช้งานโปรแกรมเหล่านั้นโดยอัตโนมัติ แต่ไม่บังคับ
### การตรวจสอบความปลอดภัยเฉพาะด้าน AI (AI Security)
ส่วนที่ถือเป็นจุดแข็งหลักของ MEDUSA คือ detection rules สำหรับ AI ecosystem ซึ่งแบ่งตามประเภทการโจมตี ดังนี้
**Prompt Injection** มีกว่า 800 patterns ครอบคลุมทั้ง direct injection, indirect injection, jailbreak และ role manipulation. **MCP Server Security** มีกว่า 400 patterns ตรวจหา tool poisoning, schema poisoning, sampling injection และ rug-pull attack. **Repo Poisoning** มีกว่า 150 patterns ตรวจหา weaponized configuration files ของ AI coding assistant. **RAG Security** มีกว่า 300 patterns ตรวจหา vector injection และ document poisoning. **Agent Security** มีกว่า 500 patterns ครอบคลุม excessive agency, memory poisoning และ HITL bypass.
### Repo Poisoning Detection และ Git Scanning
ฟีเจอร์ที่เพิ่มใน v2026.4.0 คือความสามารถในการ scan remote GitHub repository โดยตรงด้วยคำสั่ง `medusa scan --git user/repo` ซึ่ง MEDUSA จะ clone repository นั้นแล้วตรวจสอบ **AI editor configuration files** จำนวน 28+ ประเภทที่เป็นที่รู้จักว่าถูกใช้เป็น attack vector ได้แก่ `.cursorrules`, `CLAUDE.md`, `.clinerules/`, `.windsurfrules`, `.kiro/settings/mcp.json` รวมถึง `.github/copilot-instructions.md` เป็นต้น การโจมตีที่ตรวจพบได้มีชื่อเรียกเฉพาะ เช่น **Clinejection**, **CurXecute** (CVE-2025-54135), **IDEsaster** (CVE-2025-64660), **ToxicSkills**, **CamoLeak** และ **AIShellJack**
### CVE Detection
MEDUSA มี database สำหรับตรวจหา **CVE** จำนวน **133 รายการ** รวมถึงช่องโหว่สำคัญอย่าง Log4Shell, Spring4Shell, XZ Utils backdoor, LangChain RCE, MCP remote code execution และ **CVE-2025-55182 "React2Shell"** ซึ่งเป็นช่องโหว่ CVSS 10.0 ใน React Server Components และ Next.js
### False Positive Reduction
ระบบมี **514 FP Filter Patterns** ที่ช่วยลด false positive ในผลการสแกน โดยจากการทดสอบบน benchmark project ขนาดใหญ่ (OpenClaw) พบว่าสามารถกรอง false positive ออกได้ **93.9%** ซึ่งเป็นคุณสมบัติสำคัญสำหรับ security scanner ที่ต้องการความน่าเชื่อถือในการใช้งานจริง
---
### การติดตั้งและการใช้งาน
การติดตั้ง MEDUSA ทำได้ผ่าน **PyPI** ด้วยคำสั่งเดียว:
bash
`pip install medusa-security`
หลังจากติดตั้งแล้ว สามารถเริ่ม scan ได้ทันทีโดยไม่ต้องติดตั้งเครื่องมือภายนอกเพิ่มเติม เนื่องจาก built-in rules ทั้งหมดทำงานได้ในตัวเอง การ scan directory ปัจจุบันทำได้ด้วย `medusa scan .` และการ scan remote repository ทำได้ด้วย `medusa scan --git org/repo`
คำสั่ง `medusa init` จะสร้างไฟล์ configuration `.medusa.yml` และตรวจหา AI coding assistant ที่ใช้งานอยู่โดยอัตโนมัติ เพื่อสร้าง integration files ที่เหมาะสม ผลลัพธ์สามารถ export ได้หลายรูปแบบ ได้แก่ **JSON** สำหรับ CI/CD integration, **HTML** แบบ interactive, **Markdown** สำหรับ documentation, และ **SARIF** ซึ่งเป็น standard format ที่ใช้ใน GitHub Advanced Security
---
### การผสานรวมกับ IDE และ AI Coding Assistant
MEDUSA รองรับการผสานรวมกับ AI coding assistant 5 แพลตฟอร์ม ได้แก่ **Claude Code**, **Gemini CLI**, **OpenAI Codex**, **GitHub Copilot** และ **Cursor** โดยแต่ละแพลตฟอร์มจะได้รับ context file และ slash command configuration เป็นของตัวเอง ตัวอย่างเช่น บน Claude Code จะสร้างคำสั่ง `/medusa-scan` ที่ใช้งานได้ภายใน conversation และมีไฟล์ `CLAUDE.md` เป็น project context สำหรับบอก Claude ว่าโปรเจกต์นี้ใช้ MEDUSA เป็น security scanner
---
### บริบทใน Ecosystem ที่เกี่ยวข้อง
MEDUSA อยู่ในกลุ่ม **SAST (Static Application Security Testing)** เครื่องมือ เช่นเดียวกับ Bandit, SonarQube และ Semgrep แต่มีจุดแตกต่างสำคัญคือการให้ความสำคัญกับ **AI supply chain security** ซึ่งเป็นพื้นที่ที่เติบโตอย่างรวดเร็วตามการแพร่หลายของ AI coding assistant และ LLM agent ในกระบวนการพัฒนาซอฟต์แวร์
ในบริบทของ **OWASP Top 10 for LLM Applications 2025** และ **MITRE ATLAS** ซึ่งเป็น framework สำหรับการโจมตีระบบ AI MEDUSA ถือเป็นหนึ่งในไม่กี่เครื่องมือที่นำ threat model เหล่านี้มาแปลงเป็น detection rules ที่ใช้งานได้จริงในระดับ static analysis ความสำคัญของเครื่องมือลักษณะนี้จะยิ่งเพิ่มขึ้นเมื่อองค์กรนำ MCP server และ agentic workflow มาใช้ในกระบวนการผลิต เนื่องจาก attack surface ของระบบ AI นั้นแตกต่างจาก web application ดั้งเดิมอย่างมีนัยสำคัญ และเครื่องมือ security เดิมยังไม่ได้ถูกออกแบบมาสำหรับสิ่งแวดล้อมนี้โดยตรง
