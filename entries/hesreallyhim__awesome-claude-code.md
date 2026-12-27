---
url: "https://github.com/hesreallyhim/awesome-claude-code"
displayName: "Awesome Claude Code"
category: "AI-Coding :: Learning & Resources"
tags:
  - "claude-code"
  - "awesome-list"
  - "agent-skills"
  - "hooks"
  - "plugins"
summary: "รวบรวมและคัดสรรทรัพยากรคุณภาพสูงสำหรับเครื่องมือ Claude Code"
addedDate: "2026-05-19"
---

**awesome-claude-code** เป็น repository ประเภท **"awesome list"** ที่รวบรวมและคัดสรรทรัพยากรคุณภาพสูงสำหรับเครื่องมือ **Claude Code** ของ Anthropic ซึ่งเป็น command-line interface สำหรับ agentic coding โดย repository นี้ทำหน้าที่เป็นดัชนีกลาง (curated directory) ที่รวม skills, hooks, slash-commands, agent orchestrators, applications, และ plugins ที่พัฒนาโดยชุมชนนักพัฒนาทั่วโลก ความโดดเด่นของโปรเจกต์นี้สะท้อนให้เห็นจากตัวเลข **30.9k stars** และ **2.2k forks** บน GitHub ซึ่งแสดงถึงการยอมรับอย่างกว้างขวางในชุมชน AI-assisted development
### ผู้พัฒนาและกระบวนการ Governance
โปรเจกต์นี้ริเริ่มและดูแลโดยผู้ใช้ GitHub ที่ใช้ชื่อว่า **hesreallyhim** ซึ่งมีแนวทาง governance ที่ผิดแผกจากโปรเจกต์ open-source ทั่วไปอย่างชัดเจน กล่าวคือ **ไม่อนุญาตให้ contributor ภายนอกเปิด Pull Request โดยตรง** แต่ใช้กระบวนการที่ Claude Code เป็นผู้ submit PR แทน ผู้ที่ต้องการแนะนำทรัพยากรใหม่จะต้องสร้าง Issue ผ่าน template ที่กำหนดไว้ จากนั้นระบบอัตโนมัติและ Claude จะเป็นผู้ดำเนินการแก้ไข README และ submit การเปลี่ยนแปลงเข้า codebase แนวทางนี้เป็นการสาธิต **dogfooding** อย่างชัดเจน กล่าวคือการใช้ Claude Code ในการดูแลโปรเจกต์เกี่ยวกับ Claude Code เอง
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
แม้ว่า repository นี้จะมีลักษณะเป็นเอกสาร แต่ภายในมีโครงสร้างทางวิศวกรรมที่ค่อนข้างซับซ้อน โดย GitHub รายงานว่า **98.1% ของ codebase เป็น Python** และอีก 1.9% เป็น Makefile แสดงให้เห็นว่ามีระบบอัตโนมัติขนาดใหญ่ทำงานอยู่เบื้องหลัง
โครงสร้างไฟล์ภายใน repository ประกอบด้วยไดเรกทอรีหลัก ได้แก่ `.claude/commands` สำหรับ slash-commands ที่ Claude ใช้จัดการ repository เอง, `data/` สำหรับเก็บข้อมูลทรัพยากร, `scripts/` สำหรับ automation, `templates/` สำหรับ issue templates, `tests/` สำหรับ quality assurance, และ `tools/` สำหรับเครื่องมือสนับสนุน นอกจากนี้ยังมีไฟล์ **`THE_RESOURCES_TABLE.csv`** ซึ่งเป็น data source หลักที่ Python scripts ใช้ generate README และมีไฟล์ **`acc-config.yaml`** สำหรับกำหนดพฤติกรรมของระบบอัตโนมัติ ระบบยังใช้ **pre-commit hooks** ผ่าน `.pre-commit-config.yaml` เพื่อควบคุมคุณภาพก่อน commit
### หมวดหมู่ทรัพยากรหลัก
โปรเจกต์จัดหมวดหมู่ทรัพยากรออกเป็น 8 ประเภทหลัก ซึ่งแต่ละประเภทสอดคล้องกับมิติที่แตกต่างกันของการทำงานกับ Claude Code
**Agent Skills** คือ model-controlled configurations รูปแบบต่างๆ ที่ให้ Claude Code ทำงานเฉพาะทาง เช่น skills สำหรับ security auditing จาก Trail of Bits, DevOps automation, scientific research, และ mountaineering route research ซึ่งสะท้อนความหลากหลายของ use case ที่ชุมชนสร้างขึ้น
**Workflows & Knowledge Guides** รวม pattern และวิธีการทำงานระดับสูง เช่น **Ralph Wiggum** ซึ่งเป็นเทคนิคสำหรับรัน AI coding agents ในลูปอัตโนมัติจนกว่าจะทำงานสำเร็จ รวมถึง **RIPER Workflow** ที่แยกกระบวนการพัฒนาออกเป็นระยะ Research, Innovate, Plan, Execute, และ Review อย่างเข้มงวด
**Hooks** เป็นหนึ่งในประเภทที่มีนัยสำคัญทางเทคนิคมากที่สุด เนื่องจาก Hooks API ของ Claude Code อนุญาตให้รัน script ที่จุดต่างๆ ใน agentic lifecycle เช่น ก่อนและหลัง Claude เรียกใช้ tool ตัวอย่างทรัพยากรในหมวดนี้ ได้แก่ **TDD Guard** ที่บล็อกการเปลี่ยนแปลงไฟล์ที่ฝ่าฝืนหลัก TDD, **parry** ที่สแกนหา prompt injection attacks, และ **TypeScript Quality Hooks** ที่รัน ESLint และ Prettier อัตโนมัติ
**Slash Commands** คือ prompt ที่กำหนดเองสำหรับควบคุมพฤติกรรมของ Claude ใน task เฉพาะ เช่น `/commit` สำหรับ conventional commit, `/tdd` สำหรับบังคับ Red-Green-Refactor discipline, และ `/context-prime` สำหรับโหลด project context เข้าสู่ Claude ก่อนเริ่มทำงาน
**CLAUDE.md Files** คือไฟล์ที่โปรเจกต์ใช้ส่งข้อมูลบริบทและ guidelines ให้กับ Claude Code ทรัพยากรในหมวดนี้รวมตัวอย่างจากโปรเจกต์จริง เช่น Metabase, LangGraphJS, และ HASH ซึ่งแต่ละโปรเจกต์มีแนวทาง CLAUDE.md ที่แตกต่างกันตามบริบทเทคโนโลยีและทีม
**Tooling** ครอบคลุม applications ที่สร้างบน Claude Code อาทิ **ccflare** ซึ่งเป็น usage dashboard ที่แสดงการบริโภค token แบบ real-time, **Claude Squad** ที่จัดการ Claude Code instances หลายตัวพร้อมกัน, และ **Container Use** จาก Dagger ที่จัดการ development environments สำหรับ coding agents
**Status Lines** เป็นทรัพยากรสำหรับปรับแต่ง terminal status bar ของ Claude Code มีทั้งที่เขียนด้วย Rust สำหรับ performance สูงและรองรับ Git integration และ token usage tracking
**Alternative Clients** รวม UI ทางเลือกสำหรับโต้ตอบกับ Claude Code เช่น **crystal** ซึ่งเป็น desktop application สำหรับ orchestrate Claude Code agents และ **Omnara** ที่ sync sessions ข้ามอุปกรณ์
### การติดตั้งและการใช้งาน
repository นี้ไม่มีขั้นตอนการติดตั้งในแบบ software ทั่วไป เนื่องจากเป็น curated list ผู้ใช้เข้าถึงได้โดยตรงผ่าน README.md หรือผ่าน README ทางเลือกที่มีให้เลือก 4 รูปแบบ ได้แก่ **Awesome** (style มาตรฐาน), **Extra**, **Classic**, และ **Flat** เพื่อรองรับความต้องการการนำเสนอที่แตกต่างกัน
สำหรับผู้ที่ต้องการรัน tooling ของ repository เอง สามารถใช้ **Makefile** ที่มีมาพร้อม และ Python environment ที่กำหนดใน `pyproject.toml` โดยมี **`.python-version`** ระบุเวอร์ชัน Python ที่ใช้ และมี `pre-commit` framework สำหรับควบคุมคุณภาพของการ contribute
### บริบทใน Ecosystem ที่เกี่ยวข้อง
**Claude Code** ที่เป็น substrate ของโปรเจกต์นี้ คือ CLI tool ของ Anthropic สำหรับ agentic coding ที่ทำงานใน terminal โดยตรง มี primitives หลักได้แก่ Hooks API, Slash Commands, CLAUDE.md, Agent Skills, MCP (Model Context Protocol) integration, และ Sub-agents ซึ่งทั้งหมดนี้คือสิ่งที่ทรัพยากรใน awesome-claude-code มุ่งขยายขีดความสามารถ
ในแง่ ecosystem ที่กว้างขึ้น โปรเจกต์นี้อยู่ในกลุ่ม **AI-native development tools** ร่วมกับเครื่องมืออื่นเช่น Cursor, GitHub Copilot, และ Aider ทรัพยากรหลายรายการใน list ยังรองรับ multi-agent interoperability เช่น **Rulesync** ที่สามารถแปลง configuration ระหว่าง Claude Code และ agents ตัวอื่น และ **Claude Squad** ที่รัน Codex และ Aider ควบคู่กับ Claude Code ได้
**license** ที่ใช้คือ **Creative Commons CC BY-NC-ND 4.0** ซึ่งอนุญาตให้ fork และแจกจ่ายซ้ำได้พร้อม attribution แต่ห้ามดัดแปลงหรือใช้ในเชิงพาณิชย์ ทั้งนี้เพื่อปกป้อง license ของผู้เขียนทรัพยากรที่ถูกนำมารวบรวม ณ ขณะที่เขียนบทความนี้ repository มีประวัติมากกว่า **903 commits** และมี **Issues ที่เปิดอยู่ 99 รายการ** ซึ่งส่วนใหญ่เป็นคำแนะนำทรัพยากรใหม่ที่รอการประมวลผลโดยระบบอัตโนมัติ
