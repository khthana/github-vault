---
url: "https://github.com/mukul975/Anthropic-Cybersecurity-Skills"
displayName: "Anthropic-Cybersecurity-Skills"
category: "Cyber Security :: Tools"
tags:
  - "agent-skills"
  - "security"
summary: "open-source database ของ cybersecurity skills จำนวน 754 skills"
addedDate: "2026-05-06"
---

**Anthropic-Cybersecurity-Skills** คือ open-source database ของ cybersecurity skills จำนวน **754 skills** ที่ถูกออกแบบมาเพื่อให้ AI agents สามารถปฏิบัติงานด้านความมั่นคงปลอดภัยสารสนเทศได้ในระดับ senior security analyst โดยครอบคลุม **26 security domains** และทุก skill ถูก map เข้ากับ framework อุตสาหกรรมพร้อมกันถึง 5 ชุด ได้แก่ MITRE ATT&CK, NIST CSF 2.0, MITRE ATLAS, MITRE D3FEND และ NIST AI RMF ซึ่งทำให้โปรเจกต์นี้เป็น open-source skills library เพียงแห่งเดียวที่มี unified cross-framework coverage ครบถ้วนในลักษณะนี้
แม้ชื่อโปรเจกต์จะขึ้นต้นด้วยคำว่า "Anthropic" แต่สิ่งสำคัญที่ต้องทำความเข้าใจคือ นี่คือ independent community project ที่ไม่มีความสัมพันธ์กับบริษัท Anthropic PBC โดยตรง ผู้สร้างโปรเจกต์คือ **Mahipal Jangra** ซึ่งใช้ GitHub username ว่า `mukul975` ส่วนคำว่า "Anthropic" ในชื่อโปรเจกต์อ้างอิงถึง Agent Skills open standard ที่ Anthropic เป็นผู้ริเริ่ม ไม่ใช่ตัวบริษัทโดยตรง [Hermes Atlas](https://hermesatlas.com/projects/mukul975/Anthropic-Cybersecurity-Skills)
### มาตรฐานที่รองรับ: agentskills.io
พื้นฐานสำคัญของโปรเจกต์นี้คือการสร้างบน **agentskills.io open standard** ซึ่งถูกพัฒนาโดย Anthropic และเปิดเป็น open standard ในช่วงปลายปี 2025 โดยformat นี้เดิมพัฒนาโดย Anthropic ปล่อยเป็น open standard และได้รับการ adopt โดย agent products จำนวนมากที่กำลังเพิ่มขึ้นเรื่อย ๆ และเปิดรับ contribution จาก ecosystem ที่กว้างขึ้น [Inference](https://inference.sh/blog/skills/agent-skills-overview)[Agentskills](https://agentskills.io/home)
ภายในเวลาเพียงสองเดือนหลัง Anthropic เผยแพร่ open standard นี้ OpenAI ก็ได้เพิ่ม skills support เข้าไปใน ChatGPT และ Codex CLI tool แสดงให้เห็นถึง adoption velocity ที่รวดเร็วในวงการ AI agent [Inference](https://inference.sh/blog/skills/agent-skills-overview)
### สถาปัตยกรรมและโครงสร้างไฟล์
แก่นกลางของ Agent Skills คือ folder ที่มีไฟล์ SKILL.md อยู่ภายใน ไฟล์นี้ประกอบด้วย metadata (ขั้นต่ำคือ name และ description) พร้อม instructions ที่บอก agent ว่าจะทำงานเฉพาะนั้นอย่างไร Skills ยังสามารถรวม scripts, reference materials, templates และทรัพยากรอื่น ๆ ได้ด้วย [Agentskills](https://agentskills.io/home)
โครงสร้างของแต่ละ skill ใน repository มีรูปแบบดังนี้
`skills/cybersecurity/{skill-name}/<br>├── SKILL.md          # Skill definition with YAML frontmatter<br>├── references/<br>│   ├── standards.md  # เลข standard จริง, CVE refs, NIST/MITRE links<br>│   └── workflows.md  # Deep technical procedure reference<br>├── scripts/<br>│   └── process.py    # Helper script สำหรับ practitioner<br>└── assets/<br>    └── template.md   # Filled-in checklist/report template`
หัวใจสำคัญของสถาปัตยกรรมนี้คือแนวคิด **progressive disclosure** ซึ่งแต่ละ skill ใช้ token ประมาณ \~30 tokens ในการ scan (frontmatter เท่านั้น) และ 500–2,000 tokens ในการโหลดเต็ม (complete workflow) โดย progressive disclosure architecture นี้ช่วยให้ agents สามารถค้นหาใน 754 skills ทั้งหมดได้ในรอบเดียวโดยไม่เปลือง context window [Hermes Atlas](https://hermesatlas.com/projects/mukul975/Anthropic-Cybersecurity-Skills)
กลไกการทำงานจริงเมื่อ user ส่ง prompt มาเช่น "Analyze this memory dump for signs of credential theft" นั้นagent จะ scan frontmatter ของทุก skill (\~30 tokens ต่อ skill) เพื่อระบุ 12 skills ที่เกี่ยวข้องโดยการ match tags, description และ domain จากนั้นโหลด top 3 matches ที่พิจารณาแล้วว่าตรงที่สุด [github](https://github.com/mukul975/Anthropic-Cybersecurity-Skills)
### Security Domains ที่ครอบคลุม
โปรเจกต์ครอบคลุม domains หลักในวงการ cybersecurity ได้แก่ Web Application Security, Network Security, Penetration Testing, Red Teaming, **Digital Forensics & Incident Response (DFIR)**, Malware Analysis, Threat Intelligence, Cloud Security, Container Security, Identity & Access Management, Cryptography, Vulnerability Management, Compliance & Governance, Zero Trust Architecture, **OT/ICS Security** และ DevSecOps เป็นต้น โดย domains ที่ยังต้องการ contribution เพิ่มเติมในขณะนี้คือ Deception Technology และ Compliance & Governance
### การ Map กับ Framework อุตสาหกรรม
จุดเด่นที่ทำให้โปรเจกต์นี้แตกต่างจาก skills library อื่น ๆ คือการ mapping ครบ 5 framework พร้อมกัน ได้แก่
**MITRE ATT&CK** ซึ่งเป็น knowledge base ของ adversary tactics และ techniques ที่ใช้กันแพร่หลายที่สุดในโลก, **NIST CSF 2.0** ซึ่งเป็น Cybersecurity Framework เวอร์ชันล่าสุดจาก National Institute of Standards and Technology, **MITRE ATLAS** ซึ่งเป็น framework ที่เน้นเรื่อง adversarial threats ต่อ AI/ML systems โดยเฉพาะ, **MITRE D3FEND** ซึ่งเป็น defensive technique knowledge graph และ **NIST AI RMF** ซึ่งเป็น AI Risk Management Framework สำหรับการจัดการความเสี่ยงของระบบ AI
### การติดตั้งและการใช้งาน
การเพิ่ม skills library นี้เข้าสู่ AI agent สามารถทำได้สองวิธีหลัก
bash
`# วิธีที่ 1: ผ่าน npx (แนะนำ)<br>npx skills add mukul975/Anthropic-Cybersecurity-Skills<br><br># วิธีที่ 2: Git clone โดยตรง<br>git clone https://github.com/mukul975/Anthropic-Cybersecurity-Skills.git`
หลังติดตั้งแล้ว รองรับการทำงานทันทีกับ Claude Code, GitHub Copilot, OpenAI Codex CLI, Cursor, Gemini CLI และ platform อื่น ๆ ที่รองรับ agentskills.io standard โดยไม่ต้องตั้งค่าเพิ่มเติม [github](https://github.com/mukul975/Anthropic-Cybersecurity-Skills)
### บริบทใน Ecosystem
ทุก platform ที่รองรับ agentskills.io standard สามารถโหลด skills เหล่านี้ได้โดยไม่ต้องตั้งค่าใด ๆ ซึ่งเป็นประโยชน์อย่างมากในแง่ของ portability เพราะ security team สามารถ build knowledge base ครั้งเดียวแล้ว deploy ข้าม agent platform ได้ทุกชุด [Hermes Atlas](https://hermesatlas.com/projects/mukul975/Anthropic-Cybersecurity-Skills)
การ adoption curve ที่น่าสนใจคือ ภายในสองเดือนหลัง Anthropic เผยแพร่ open standard นี้ OpenAI ได้เพิ่ม skills support เข้าไปอย่างเงียบ ๆ ทั้งใน ChatGPT และ Codex CLI tool ซึ่งสะท้อนว่า cross-platform compatibility คือคุณค่าหลักที่ทำให้ skills มีประโยชน์ [Inference](https://inference.sh/blog/skills/agent-skills-overview)
โปรเจกต์นี้เผยแพร่ภายใต้ **Apache 2.0 License** และรับ contribution จากชุมชน โดยทุก pull request จะได้รับการ review ด้านความถูกต้องเชิงเทคนิคและ agentskills.io standard compliance ภายใน 48 ชั่วโมง ซึ่งทำให้ repository นี้เป็นตัวอย่างที่ดีของ community-driven AI-native knowledge base ที่เติบโตอย่างต่อเนื่องในยุค AI agents
