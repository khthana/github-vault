---
url: "https://github.com/VoltAgent/awesome-claude-code-subagents"
displayName: "Awesome Claude Code Subagents"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "claude-code"
  - "subagents"
  - "awesome-list"
summary: "รวบรวม subagent สำเร็จรูปกว่า 131 รายการ สำหรับใช้งานร่วมกับ Claude Code"
addedDate: "2026-05-19"
---

**Awesome Claude Code Subagents** คือ repository แบบ curated collection ที่รวบรวม subagent สำเร็จรูปกว่า 131 รายการ สำหรับใช้งานร่วมกับ **Claude Code** ซึ่งเป็น command-line agentic coding tool ของ Anthropic โดยแต่ละ subagent ถูกออกแบบมาให้มีความเชี่ยวชาญเฉพาะด้าน (domain-specific expertise) เพื่อเสริมขีดความสามารถของ Claude Code ในงานพัฒนาซอฟต์แวร์ที่หลากหลาย repository นี้ได้รับความนิยมอย่างสูงโดยมีดาวกว่า 19,000 ดาวและ fork กว่า 2,200 ครั้งบน GitHub ภายในระยะเวลาอันสั้น ซึ่งสะท้อนให้เห็นถึงความต้องการของชุมชนนักพัฒนาที่ต้องการขยายขีดจำกัดของ agentic AI ในเวิร์กโฟลว์การพัฒนาซอฟต์แวร์
### ผู้พัฒนาและที่มา
โปรเจกต์นี้อยู่ภายใต้องค์กร **VoltAgent** ซึ่งเป็นทีมที่มุ่งเน้นการพัฒนา AI agent framework และ tooling สำหรับนักพัฒนา โดย VoltAgent ยังมีโปรเจกต์ในกลุ่มเดียวกันได้แก่ `awesome-agent-skills`, `awesome-codex-subagents`, และ `awesome-ai-agent-papers` ซึ่งรวมกันเป็น ecosystem ของ resource สำหรับนักพัฒนาที่ทำงานด้าน AI agents โดยเฉพาะ เนื้อหาใน repository นี้เกิดจากความร่วมมือของ maintainer และชุมชนนักพัฒนาจำนวนมากผ่านกระบวนการ pull request ภายใต้ MIT License
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
### โครงสร้างของ Subagent
แต่ละ subagent ใน repository นี้มิใช่ซอฟต์แวร์ที่ต้อง compile หรือ runtime ในความหมายดั้งเดิม หากแต่เป็น **Markdown file** ที่มี YAML frontmatter กำกับ ซึ่ง Claude Code อ่านและใช้เป็น system prompt สำหรับ context เฉพาะนั้น โครงสร้างมาตรฐานประกอบด้วย field ดังนี้
- `--<br>name: subagent-name<br>description: เงื่อนไขที่ควรเรียกใช้ agent นี้<br>tools: Read, Write, Edit, Bash, Glob, Grep<br>model: sonnet<br>--<br>[System prompt เชิงความเชี่ยวชาญ]`
### กลไก Independent Context Window
หลักการสำคัญที่ทำให้ subagent มีประโยชน์คือการที่แต่ละ subagent ทำงานบน **context window แยกส่วนเป็นอิสระ** ไม่ปะปนกับ context ของการสนทนาหลัก ทำให้ระบบไม่ถูก clutter ด้วยรายละเอียดเฉพาะงาน และยังช่วยให้ model ที่ทำหน้าที่เป็น subagent สามารถโฟกัสกับ prompt ที่ออกแบบมาโดยเฉพาะได้อย่างเต็มที่
### Smart Model Routing
ระบบรองรับการกำหนด Claude model ที่เหมาะสมในระดับ subagent แต่ละตัว โดยใช้หลักเกณฑ์ดังนี้ **Claude Opus** ถูกกำหนดให้กับงานที่ต้องการ deep reasoning เช่น `security-auditor`, `architect-reviewer`, และ `fintech-engineer` ส่วน **Claude Sonnet** ใช้สำหรับงานพัฒนาทั่วไปอย่าง `python-pro` และ `backend-developer` และ **Claude Haiku** ใช้กับงานรวดเร็วเช่น `documentation-engineer` และ `build-engineer` ซึ่งแนวทางนี้ช่วยสมดุลระหว่างคุณภาพและต้นทุนการใช้งาน API
### Granular Tool Permissions
**Tool assignment** ถูกออกแบบตามหลัก least-privilege ตัวอย่างเช่น reviewer และ auditor จะได้รับเพียง `Read, Grep, Glob` เพื่อวิเคราะห์โค้ดโดยไม่มีสิทธิ์แก้ไข ส่วน developer subagent จะได้รับ `Read, Write, Edit, Bash, Glob, Grep` เพื่อสร้างและรัน code ได้ครบถ้วน
### หมวดหมู่และฟีเจอร์หลัก
Repository จัดระเบียบ subagent ออกเป็น 10 หมวดหมู่หลัก ซึ่งแต่ละหมวดสามารถติดตั้งเป็น **Claude Code Plugin** ได้แยกกัน
**Core Development** (`voltagent-core-dev`) ครอบคลุมงานพัฒนาพื้นฐาน เช่น `api-designer`, `frontend-developer`, `fullstack-developer`, และ `microservices-architect` รวม 11 subagent
**Language Specialists** (`voltagent-lang`) เป็นหมวดที่มีขนาดใหญ่ที่สุด ครอบคลุม 30 subagent สำหรับ ecosystem เฉพาะ เช่น `typescript-pro`, `python-pro`, `rust-engineer`, `golang-pro`, `java-architect` รวมถึง framework เฉพาะทางอย่าง `nextjs-developer`, `django-developer`, และ `spring-boot-engineer`
**Infrastructure** (`voltagent-infra`) รวม 16 subagent สำหรับงาน DevOps และ cloud เช่น `kubernetes-specialist`, `terraform-engineer`, `cloud-architect`, และ `sre-engineer`
**Quality & Security** (`voltagent-qa-sec`) ประกอบด้วย subagent ด้าน QA และ security เช่น `penetration-tester`, `security-auditor`, `chaos-engineer`, และ `compliance-auditor`
**Data & AI** (`voltagent-data-ai`) รองรับงาน data engineering และ machine learning รวมถึง `llm-architect`, `mlops-engineer`, `nlp-engineer`, และ `reinforcement-learning-engineer`
**Meta & Orchestration** (`voltagent-meta`) เป็นหมวดที่มีความน่าสนใจเป็นพิเศษ ประกอบด้วย subagent ที่ทำหน้าที่ประสานงาน subagent อื่น ๆ เช่น `multi-agent-coordinator`, `workflow-orchestrator`, และ `codebase-orchestrator` ซึ่งช่วยให้สามารถสร้าง **multi-agent pipeline** ที่ซับซ้อนได้
### วิธีการติดตั้ง
ผู้ใช้สามารถเลือกวิธีติดตั้งได้ 4 แนวทาง วิธีที่แนะนำคือการใช้ **Claude Code Plugin marketplace** ด้วยคำสั่ง `claude plugin marketplace add VoltAgent/awesome-claude-code-subagents` ตามด้วย `claude plugin install <plugin-name>` โดยระบุชื่อหมวดหมู่ที่ต้องการ
สำหรับการติดตั้งแบบ manual นั้น ผู้ใช้ clone repository แล้วคัดลอก Markdown file ของ subagent ที่ต้องการไปยัง `~/.claude/agents/` สำหรับ global access หรือ `.claude/agents/` ภายใน project directory สำหรับการใช้งานเฉพาะโปรเจกต์ โดย subagent ระดับ project มี precedence สูงกว่า global เมื่อมีชื่อซ้ำกัน
นอกจากนี้ยังมี **interactive shell script** (`install-agents.sh`) ที่ช่วยให้ผู้ใช้ browse หมวดหมู่ เลือก subagent และติดตั้ง/ถอนการติดตั้งได้ผ่าน terminal รวมถึง **Agent Installer subagent** ซึ่งเป็น subagent พิเศษที่ให้ Claude Code ติดตั้ง subagent อื่นได้เองจากภายใน conversation
### เครื่องมือเสริม
Repository มี **subagent-catalog** เป็น Claude Code skill ที่ช่วยให้ผู้ใช้ค้นหาและดึง subagent definition ได้โดยตรงผ่านคำสั่ง เช่น `/subagent-catalog:search <query>` และ `/subagent-catalog:fetch <name>` ซึ่งสะดวกสำหรับการสำรวจ catalog โดยไม่ต้อง browse GitHub โดยตรง
### บริบทใน Ecosystem
โปรเจกต์นี้อยู่กลางกระแส **agentic AI development** ที่กำลังเติบโตอย่างรวดเร็วในปี 2025-2026 โดยสอดรับกับทิศทางของ Anthropic ที่ผลักดัน Claude Code ในฐานะ autonomous coding agent รูปแบบของ repository นี้ใกล้เคียงกับ **"awesome list"** แบบดั้งเดิมใน GitHub culture แต่มีมิติเพิ่มเติมในแง่ของ **prompt engineering** และ **agent design pattern** กล่าวคือ subagent แต่ละตัวมิใช่เพียงรายการ resource แต่เป็น artifact ที่นำไปใช้งานได้ทันที
ในเชิง ecosystem โปรเจกต์นี้สะท้อนแนวคิดของ **separation of concerns** ที่นำมาใช้ในบริบท AI agents โดยแทนที่จะให้ Claude Code ทำทุกอย่างด้วย context เดียว ระบบ subagent ช่วยให้สามารถกระจายงานไปยัง specialized agent ที่มี system prompt และ tool access ที่เหมาะสมที่สุดสำหรับงานนั้น ๆ ซึ่งสอดคล้องกับหลักการของ **multi-agent systems** ที่กำลังเป็นแนวทางหลักในการพัฒนา AI application ในยุคปัจจุบัน
<br>Sonnet 4.6Adaptive
