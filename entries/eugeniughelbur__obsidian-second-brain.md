---
url: "https://github.com/eugeniughelbur/obsidian-second-brain"
displayName: "obsidian-second-brain"
category: "Knowledge & Memory"
tags:
  - "obsidian"
  - "claude-code"
  - "agent-skills"
summary: "Claude Code skill ที่พัฒนาขึ้นเพื่อเชื่อมต่อ Claude Code CLI เข้ากับ Obsidian vault ให้กลายเป็นระบบ second brain ที่ขับเคลื่อนด้วย AI อย่างสมบูรณ์แบบ"
addedDate: "2026-05-09"
---

**obsidian-second-brain** คือ **Claude Code skill** ที่พัฒนาขึ้นเพื่อเชื่อมต่อ Claude Code CLI เข้ากับ Obsidian vault ให้กลายเป็นระบบ second brain ที่ขับเคลื่อนด้วย AI อย่างสมบูรณ์แบบ โดยมีชุดคำสั่งรวม 31 commands ครอบคลุมตั้งแต่การบันทึกความรู้ การสังเคราะห์ข้อมูล ไปจนถึงการดึงข้อมูลแบบ real-time จากแหล่งภายนอก ซึ่งแตกต่างจาก Obsidian plugin ทั่วไปตรงที่โปรเจกต์นี้ทำงานอยู่ **นอก** Obsidian โดยสิ้นเชิง กล่าวคือ Claude Code ทำหน้าที่อ่านและเขียนไฟล์ markdown ใน vault โดยตรงผ่าน shell โดยไม่ผ่าน Obsidian API แต่อย่างใด
โปรเจกต์นี้ได้รับแรงบันดาลใจโดยตรงจาก **Andrey Karpathy's LLM-Wiki pattern** ซึ่งเป็นแนวคิดการใช้ LLM เพื่อสร้างและดูแล personal knowledge base แต่ obsidian-second-brain ได้ขยายแนวคิดนั้นอย่างมีนัยสำคัญ โดยเปลี่ยนจากระบบ append-only ที่เพิ่ม page ใหม่ทุกครั้งที่มี source ใหม่ มาเป็นระบบที่ **เขียนทับและปรับปรุง page ที่มีอยู่** พร้อมกับแก้ไข contradiction อัตโนมัติและสังเคราะห์ pattern ข้ามแหล่งข้อมูลโดยไม่ต้องรอคำสั่งจากผู้ใช้
### ผู้พัฒนาและบริบท
ผู้พัฒนาคือ **Eugeniu Ghelbur** วิศวกรด้าน AI Automation ที่ทำงานอยู่ที่ Single Grain ซึ่งเผยแพร่โปรเจกต์นี้ในช่วงปลายเดือนเมษายน 2026 โดยออก release สองชุดติดต่อกันในวันเดียว คือ **v0.5.0** (research toolkit) และ **v0.6.0** (AI-first vault rule) โปรเจกต์อยู่ภายใต้ MIT License เผยแพร่บน GitHub พร้อมทั้งมี GitHub Pages site และ `llms.txt` เพื่อรองรับ AI search engine indexing โดยได้รับความสนใจอย่างรวดเร็ว โดยมีผู้เข้าชมกว่า 5,960 ครั้งจาก 2,692 unique visitors ภายในเวลา 14 วันหลังเปิดตัว
### สถาปัตยกรรมและเทคโนโลยี
ระบบโดยรวมสร้างขึ้นบนแนวคิด **4 layers** ที่ทำงานซ้อนกัน ได้แก่ Operations Layer (21 commands สำหรับการจัดการ vault), Thinking Layer (4 commands สำหรับ reasoning tools), Context Engine Layer (1 command สำหรับโหลด identity ของผู้ใช้), และ Research Toolkit Layer (5 commands สำหรับดึงข้อมูลจากภายนอก) นอกจากนี้ยังมี Always-on Layer ที่ทำงานอยู่เบื้องหลังตลอดเวลาโดยไม่ต้องมีการโต้ตอบจากผู้ใช้
ในส่วนของ **stack ด้านเทคนิค** โปรเจกต์นี้ใช้ Python เป็นภาษาหลักสำหรับ script และ bootstrap tool ในขณะที่ตัว commands เขียนอยู่ในรูปแบบ markdown command files ตามมาตรฐานของ Claude Code skill ระบบรองรับการเชื่อมต่อกับ **mcp-obsidian** MCP server (เพื่อเข้าถึง vault tools เช่น `get_file_contents`, `list_files_in_vault`, `search`, `append_content`, `write_file`) แต่หากไม่มี MCP ก็สามารถ fallback ไปใช้ standard file system tools ได้เนื่องจาก vault คือ plain markdown files ทั้งหมด
Research Toolkit พึ่งพา external API สามรายการ ได้แก่ **xAI Grok** (สำหรับ live X/Twitter access), **Perplexity Sonar** (สำหรับ web research พร้อม citation), และ **YouTube Data API v3** (สำหรับ metadata และ comment) โดย transcript ของ YouTube ดึงได้ฟรีผ่าน `youtube-transcript-api` โดยไม่ต้องใช้ API key
### AI-First Vault Design Principle
หนึ่งในแนวคิดที่โดดเด่นที่สุดของโปรเจกต์นี้คือ **AI-First Vault Rule** ซึ่งกำหนดว่า vault notes ถูกเขียนขึ้นเพื่อให้ future-Claude ดึงและ reason ได้อย่างมีประสิทธิภาพ ไม่ใช่สำหรับมนุษย์อ่าน note แต่ละ note จึงมีโครงสร้างที่ระบุไว้ชัดเจน ประกอบด้วย `## For future Claude` preamble ที่เขียนสรุปบริบทไว้ต้น note, machine-readable frontmatter ในรูปแบบ YAML, recency marker ต่อทุก claim (เช่น `as of 2026-03, source.com`), mandatory `[[wikilinks]]` เชื่อมกับ entity อื่น, และ source URL ที่อ้างอิงไว้ verbatim
โปรเจกต์ยังนำเสนอแนวคิด **bi-temporal facts** ซึ่งบันทึกทั้งช่วงเวลาที่ข้อมูลนั้นเป็นความจริง (valid time) และช่วงเวลาที่ vault ได้รับรู้ข้อมูลนั้น (transaction time) สร้าง audit trail ของการเปลี่ยนแปลงความเชื่อตามกาลเวลา
### ฟีเจอร์หลักและชุดคำสั่ง
**Operations Layer** ประกอบด้วยคำสั่งสำคัญอย่าง `/obsidian-save` ที่สแกน conversation ทั้งหมดและกระจาย decisions, tasks, people, และ ideas ไปยัง note ที่เหมาะสมอัตโนมัติ, `/obsidian-ingest` ที่รับ input ได้หลายรูปแบบ (URL, PDF, audio file, screenshot) และ **rewrite vault pages ที่เกี่ยวข้อง 5-15 หน้า** แทนการสร้าง note ใหม่เพียงอย่างเดียว, `/obsidian-reconcile` ที่ค้นหาและแก้ไข contradiction ใน vault อัตโนมัติ, `/obsidian-visualize` ที่สร้าง visual canvas map ของ vault ทั้งหมด และ `/obsidian-health` ที่ตรวจสอบสุขภาพของ vault โดยรวม
**Thinking Layer** มีลักษณะเฉพาะที่น่าสนใจยิ่งกว่า โดย `/obsidian-challenge` จะ spawn parallel agents สามตัวเพื่อค้นหา past failures, contradictions, และ reversed decisions จาก vault แล้วนำมา **โต้แย้งแนวคิดปัจจุบันของผู้ใช้ด้วยคำพูดของผู้ใช้เอง** ในขณะที่ `/obsidian-emerge` สแกน daily notes 30 วันล่าสุดเพื่อค้นหา pattern ที่ผู้ใช้ไม่เคยตั้งชื่อให้ และ `/obsidian-connect` เชื่อมสองโดเมนที่ดูไม่เกี่ยวข้องกันโดยค้นหา shared concepts ในกราฟ link ของ vault
**Context Engine** สรุปอยู่ที่คำสั่ง `/obsidian-world` เดียว ซึ่งใช้ **progressive token budgets (L0-L3)** โหลด identity ไฟล์, daily notes ล่าสุดสามวัน, และ board status เพื่อให้ Claude เข้าใจบริบทของผู้ใช้ได้ภายใน 10 วินาทีโดยไม่ต้องอธิบายซ้ำในทุก session โดยมีไฟล์ `CRITICAL_FACTS.md` ที่ออกแบบให้ใช้ token เพียง \~120 tokens เพื่อโหลด identity หลัก
### Scheduled Agents และ Background Automation
ระบบมี **autonomous agent** สี่ตัวที่ออกแบบให้ทำงานตามกำหนดเวลาโดยไม่ต้องมีการโต้ตอบจากผู้ใช้ ได้แก่ `morning agent` (08.00 น.) สำหรับสร้าง daily note พร้อม overdue tasks, `nightly agent` (22.00 น.) สำหรับปิดวัน, reconcile contradictions, synthesize pattern, และ heal orphan notes, `weekly agent` (วันศุกร์ 18.00 น.) สำหรับ weekly review, และ `health agent` (วันอาทิตย์ 21.00 น.) สำหรับตรวจสอบ vault โดยรวม นอกจากนี้ยังมี **background agent** ที่ trigger หลัง context compaction ทุกครั้ง เพื่ออ่าน session summary และ update vault โดยอัตโนมัติขณะที่ผู้ใช้ยังทำงานต่อ
### Vault Architecture และ Role Presets
โครงสร้าง vault มีสองรูปแบบหลัก คือ **wiki-style** ที่ออกแบบให้ Claude เป็น primary reader/writer โดยจัดแบ่งเป็น `raw/` (immutable source material), `wiki/` (Claude's workspace แบ่งย่อยเป็น entities, concepts, projects, daily, logs, reviews, tasks, decisions), `boards/`, และ `templates/` และรูปแบบ **obsidian-style** สำหรับผู้ที่ยังต้องการ browse vault ด้วยตนเองบ่อยๆ โดยจัดโครงสร้างตาม folder ที่คุ้นเคยอย่าง Daily/, Projects/, People/, Ideas/, Knowledge/ เป็นต้น
สำหรับ **role presets** มีให้เลือกสี่แบบตาม workflow ของผู้ใช้ ได้แก่ `executive` (สำหรับ founder, operator, manager มี kanban แบบ OKRs/Quarterly), `builder` (developer, engineer มี kanban แบบ Backlog/Sprint/Done), `creator` (writer, YouTuber, marketer มี kanban แบบ Ideas/Drafts/Published), และ `researcher` (academic, analyst มี kanban แบบ Reading/Processing/Synthesized) โดยแต่ละ preset สร้าง folder structure, templates, และ kanban boards ที่ตรงกับ workflow นั้นๆ โดยเฉพาะ
### การติดตั้ง
การติดตั้งขั้นพื้นฐานทำได้ด้วยคำสั่งเดียว โดย script จะ clone repository ไปยัง `~/.claude/skills/obsidian-second-brain` และ symlink slash commands เข้า `~/.claude/commands/` เพื่อให้ Claude Code โหลดได้อัตโนมัติในทุก session
bash
`curl -fsSL https://raw.githubusercontent.com/eugeniughelbur/obsidian-second-brain/main/scripts/quick-install.sh | bash`
หรือใช้วิธีสองขั้นตอน:
bash
`git clone https://github.com/eugeniughelbur/obsidian-second-brain ~/.claude/skills/obsidian-second-brain<br>bash ~/.claude/skills/obsidian-second-brain/scripts/setup.sh "/path/to/your/vault"`
หลังติดตั้งให้รัน `/obsidian-init` เพื่อให้ Claude สร้าง `_CLAUDE.md`, `index.md`, และ `log.md` จาก vault structure ที่มีอยู่ สำหรับ research toolkit ต้องตั้งค่า API keys ใน `~/.config/obsidian-second-brain/.env` และรัน `uv sync` เพื่อติดตั้ง Python dependencies ส่วนการอัปเดตในภายหลังทำได้เพียง `git pull` โดยไม่ต้องรัน script อื่นใดอีก
### บริบทใน Ecosystem
โปรเจกต์นี้อยู่ในจุดตัดของ ecosystem หลายกลุ่ม ในฝั่ง **Personal Knowledge Management (PKM)** เป็นส่วนขยายแนวคิด second brain ที่ใช้ Obsidian เป็น storage layer ซึ่งแตกต่างจาก Notion AI หรือ Mem ตรงที่ข้อมูลทั้งหมดอยู่ในรูป plain markdown บนเครื่องผู้ใช้ ไม่มี vendor lock-in ในฝั่ง **Claude Code skill ecosystem** โปรเจกต์นี้เป็น skill ที่เข้าไปอยู่ในรายการ `awesome-claude-code` และได้รับการนำเสนอใน SkillsLLM directory ซึ่งเป็น directory หลักของ Claude Code skills ในฝั่ง **agentic AI** โปรเจกต์สะท้อนแนวโน้มของ AI agents ที่ไม่เพียงแต่ตอบคำถาม แต่ยังทำหน้าที่เป็น **persistent knowledge operator** ที่ดูแลและพัฒนา knowledge base ของผู้ใช้อย่างต่อเนื่องแม้ในขณะที่ผู้ใช้ไม่ได้ใช้งาน ซึ่งสอดคล้องกับทิศทางของ agentic workflows ที่กำลังเติบโตอย่างรวดเร็วในปัจจุบัน

Pain ใหญ่ของคนใช้ AI ทุกวันนี้คือ เราคุยกับ Claude / ChatGPT ทุกวัน แต่ทุก session เหมือนเริ่มชีวิตใหม่ตลอด
ต้องอธิบาย context ซ้ำ
ต้องเล่าว่าเคยตัดสินใจอะไรไปแล้ว
ต้องคอยสรุป meeting เอง
ต้องเอา insight ไปแปะ Obsidian เอง
แล้วสุดท้าย vault ที่ควรเป็น second brain ก็กลายเป็น “โกดังโน้ต” ที่นอนนิ่ง ๆ
แต่ repo นี้เสนอภาพใหม่ครับ
Obsidian ไม่ได้เป็นแค่ที่เก็บความรู้ แต่กลายเป็น memory layer ให้ Claude Code
ง่าย ๆ คือ จาก “สมุดจด” → กลายเป็น “เพื่อนร่วมงานที่จำทุกอย่างได้”
.
1. มันเปลี่ยน Obsidian จาก passive note เป็น active knowledge system
ใน README เขาเปิดมาดุเลยว่า “Obsidian vault is dead weight. This skill makes it alive.”
และจุดที่นิวว่าโหดคือ มันไม่ได้แค่สร้างโน้ตใหม่แบบ AI summarizer ทั่วไป แต่มันพยายาม rewrite vault เดิมของเราให้ฉลาดขึ้น
เช่น เจอ YouTube ดี ๆ หนึ่งคลิป มันไม่ได้สรุปเป็นโน้ตเดียวแล้วจบ แต่มันอัปเดตหน้าคน หน้างาน หน้า project แก้ contradiction และสร้าง synthesis page ใหม่ได้
นี่คือ second brain ที่เริ่ม “คิดเป็นระบบ” มากขึ้นครับ
.
2. มันมี 31 commands สำหรับชีวิตคนทำงานจริง
ตัวอย่างที่นิวชอบมากคือ
- /obsidian-save
หลังประชุม Claude ดึง decision, person, task, idea แล้วเอาไปลง note ที่ถูกที่ให้เอง
- /obsidian-ingest meeting.m4a
โยนไฟล์เสียงเข้าไป แล้วให้ Claude transcribe, แยก speaker, ดึง action item, update daily note และ task board
- /obsidian-challenge
ก่อนตัดสินใจเรื่องใหญ่ ให้ Claude ค้น vault ว่าเราเคยพลาดอะไร เคยเปลี่ยนใจเรื่องไหน แล้วเอาคำพูดเก่าของเรามา challenge เราเอง
อันนี้โคตรน่ากลัวแต่มีประโยชน์มากครับ 555+
เพราะบางทีศัตรูของ productivity ไม่ใช่ข้อมูลไม่พอ แต่คือเราลืมบทเรียนของตัวเอง
.
3. Scheduled agents คือจุดที่ทำให้ vault “มีชีวิต” จริง ๆ
ใน repo เขาพูดถึง nightly agent ที่ทำ 5 phases ตอนเราหลับ เช่น ปิดวัน, reconcile contradiction, synthesize pattern ข้ามแหล่งข้อมูล, heal orphan notes และ rebuild index
ภาพคือ เรานอนหลับ แต่ knowledge base ตื่นมาจัดบ้านให้เรา
Vibe ดีย์มากครับ
![](https://static.xx.fbcdn.net/images/emoji.php/v9/tb0/1/16/1f3af.png)
อันนี้เหมือนมี junior researcher + librarian + project assistant อยู่ใน Obsidian คนเดียวกัน
และตอนเช้าใช้ /obsidian-daily เพื่อดึง calendar, overdue tasks และ overnight changes มาใส่ daily note ให้เราเริ่มวันแบบมี context
.
4. มันเชื่อม research workflow เข้ากับ vault-first thinking
คำสั่งที่นิวว่าน่าสนใจคือ /research-deep
แทนที่จะให้ AI ไป research ใหม่หมด มันเริ่มจากถามก่อนว่า “ใน vault เรารู้อะไรอยู่แล้ว?”
จากนั้นค่อย identify gaps แล้วส่ง Perplexity / Grok ไปค้นเฉพาะสิ่งที่ขาด ก่อนสังเคราะห์เป็น delta report ว่าอะไรใหม่ อะไรยืนยันของเดิม อะไรขัดแย้ง และควร update vault ตรงไหน
นี่คือ mindset ที่ดีมากครับ
เพราะ AI research ที่ดีไม่ควรเริ่มจากศูนย์ทุกครั้ง แต่มันควรต่อยอดจาก knowledge base ของเรา
.
5. แต่พลังแบบนี้ต้องมี guardrail
นิวว่าเครื่องมือนี้น่าตื่นเต้นมาก แต่ไม่ใช่ของที่ควรเปิด auto ทุกอย่างแบบไม่คิด
เพราะถ้า AI สามารถ rewrite vault ได้ มันก็สามารถ rewrite ความเข้าใจผิด ๆ ให้กระจายไปทั่ว vault ได้เหมือนกัน
สิ่งที่ควรมีคือ
- backup vault สม่ำเสมอ
- ตั้ง rule ใน CLAUDE.md ให้ชัด
- แยกพื้นที่ raw note กับ processed note
- review autonomous changes สำคัญ
- ระวังข้อมูลส่วนตัว ไฟล์เสียง meeting และ API keys
- เริ่มจาก vault ทดลองก่อน อย่าเพิ่งโยน vault ชีวิตจริงทั้งหมดเข้าไป
พูดง่าย ๆ คือ “ให้ AI เป็น librarian ได้ แต่อย่าเพิ่งให้เป็นเจ้าของห้องสมุด”
.
ส่วนตัวนิวว่า trend นี้ใหญ่มากครับ
ยุคแรกของ AI คือถาม-ตอบ
ยุคต่อมาคือ agent ทำงานแทน
แต่ยุคที่กำลังมา คือ agent ที่มี memory ของเราเอง และ memory นั้นไม่ใช่ chat history แต่เป็น knowledge system ที่เราควบคุมได้
Obsidian + Claude Code + Skill แบบนี้เลยน่าสนใจมากสำหรับคนทำ content, researcher, founder, dev และคนที่ต้องตัดสินใจจากข้อมูลซ้ำ ๆ ทุกวัน
ใครใช้ Obsidian อยู่แล้ว นิวว่า repo นี้ควรค่าแก่การลองใน vault ทดลองครับ
ปังมากครับอันนี้
![](https://static.xx.fbcdn.net/images/emoji.php/v9/tc6/1/16/1f680.png)
