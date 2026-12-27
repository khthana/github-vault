---
url: "https://github.com/trapoom555/claude-paperloom"
displayName: "claude-paperloom"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "plugins"
  - "obsidian"
  - "knowledge-graphs"
  - "research-papers"
summary: "Claude Code Plugin ที่ออกแบบมาเพื่อแก้ปัญหาการจัดการองค์ความรู้จากงานวิจัยจำนวนมาก"
addedDate: "2026-05-19"
---

**claude-paperloom** คือ **Claude Code Plugin** ที่ออกแบบมาเพื่อแก้ปัญหาการจัดการองค์ความรู้จากงานวิจัยจำนวนมากโดยอัตโนมัติ แนวคิดหลักของโปรเจกต์นี้คือการให้ผู้ใช้ป้อน URL, arXiv ID, DOI หรือไฟล์ PDF ของบทความวิจัย แล้วให้ระบบ AI วิเคราะห์ สรุป สกัด **atomic findings** และเชื่อมโยงบทความนั้นเข้ากับ knowledge graph ที่สะสมไว้ใน **Obsidian vault** โดยอัตโนมัติ โดยไม่ต้องพึ่งการจัดเรียงด้วยมือแม้แต่ขั้นตอนเดียว
ชื่อ "Paperloom" สื่อถึงการทอ (loom) ความสัมพันธ์ระหว่างบทความต่างๆ เข้าด้วยกันเป็นผืนเดียวกัน ซึ่งสอดคล้องกับเป้าหมายของโปรเจกต์ที่ต้องการให้กราฟเติบโตและดูแลตัวเองได้อย่างต่อเนื่อง (**self-maintaining**)
แรงบันดาลใจหลักของโปรเจกต์นี้อ้างอิงมาจาก **LLM Wiki pattern** ที่ Andrej Karpathy เสนอ ซึ่งเป็นแนวทางการจัดเก็บความรู้แบบ atomic fact สู่ระบบ wiki โดย claude-paperloom นำแนวคิดดังกล่าวมาปรับใช้กับบทความวิจัยโดยเฉพาะ พร้อมเพิ่มกลไก typed edge และ quality scoring
### ผู้พัฒนา
โปรเจกต์นี้พัฒนาโดย **Trapoom Ukarapol** (GitHub: trapoom555) นักศึกษาชาวไทยจากเชียงใหม่ที่สำเร็จการศึกษาระดับปริญญาโทสาขา Computer Science จาก **Tsinghua University** ประเทศจีน งานวิจัยและโปรเจกต์ก่อนหน้าของเขาครอบคลุมด้าน Machine Learning อาทิ text-to-3D generation และ LLM text embedding โดย claude-paperloom ถือเป็นโปรเจกต์ที่ได้รับความสนใจมากที่สุดในบัญชีของเขา โดยมีผู้ star แล้วกว่า 80 ราย ณ เวลาที่วิเคราะห์
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์เขียนด้วย **JavaScript** เป็นหลัก (94.3%) สำหรับส่วน orchestration และ slash-command และใช้ **Python** (5.5%) สำหรับ scripts ที่ทำหน้าที่ deterministic เช่น การดึงข้อมูล, การจับคู่ citation และการเขียนไฟล์ลง vault โดยออกแบบตามหลักการแบ่งหน้าที่ชัดเจน คือ **LLM ทำเฉพาะงานที่ต้องการ semantic judgment** ส่วน Python scripts ทำงานที่ reproducible และ deterministic ทั้งหมด
### โครงสร้างของ Plugin
Plugin แบ่งออกเป็นสี่ส่วนหลัก ได้แก่ **commands** ซึ่งเป็น slash-command orchestrators ที่บาง, **agents** ซึ่งเป็นไฟล์ prompt สำหรับ LLM subagents สี่ตัว, **scripts** ซึ่งเป็น Python scripts ที่เป็นเพียงผู้เดียวที่มีสิทธิ์เขียนข้อมูลลง vault และ **templates** ที่ใช้เป็นแม่พิมพ์สำหรับ Markdown files ทุกประเภท
### โมเดล AI ที่ใช้งาน
Plugin กำหนดค่าโมเดลผ่าน `plugin.json` โดยใช้โมเดลสองระดับ คือ **claude-haiku-4-5** สำหรับงานทั่วไปที่ต้องการ throughput สูง เช่น finding extraction, metadata extraction และ linking และ **claude-sonnet-4-6** สำหรับ `lite-drafter` ซึ่งเป็น agent ที่รับผิดชอบสร้าง critique ด้วย reasoning ที่ลึกกว่า นอกจากนี้ยังรองรับ **local model** ผ่าน Ollama โดยกำหนดตัวแปร `ANTHROPIC_BASE_URL` ให้ชี้ไปที่ local endpoint
### Vault Layout ใน Obsidian
ข้อมูลทั้งหมดถูกเก็บเป็นไฟล์ Markdown ใน Obsidian vault ที่มีโครงสร้างแบ่งเป็น `papers/` สำหรับบทความแต่ละเรื่อง, `findings/` สำหรับ atomic finding แต่ละรายการ, `authors/` และ `fields/` สำหรับ entity stubs, `views/` สำหรับ Dataview queries สำเร็จรูป และ `.sources/` สำหรับ cache ไฟล์ดิบที่ hash ด้วย sha256 การออกแบบเช่นนี้ทำให้ Obsidian Graph View แสดงกราฟทั้งหมดได้ทันทีโดยไม่ต้องพึ่ง application พิเศษใดๆ
### Ingest Pipeline: 4 LLM Calls Per Paper
หัวใจของระบบคือ **ingest pipeline** ที่ใช้ LLM เพียง 4 ครั้งต่อบทความหนึ่งเรื่อง ขั้นตอนที่เหลือทั้งหมดเป็น deterministic Python ซึ่งไม่มี token cost
ขั้นตอนแรกคือ **`fetch_paper.py`** ซึ่งทำหน้าที่ดึงบทความจาก URL, arXiv, DOI หรือ PDF แล้วตัดเนื้อหาออกเป็น 4 slices ที่มีขนาดต่างกัน ได้แก่ full text (สำหรับ citation matching เท่านั้น, ไม่ส่งให้ LLM), brief text (abstract + intro + conclusion ประมาณ 10–25%), findings text (abstract + intro + method + results + conclusion ประมาณ 40–60%) และ meta text (2 หน้าแรก) การตรวจจับ section ทำได้สามวิธีแบบ cascaded คือ PDF outline (TOC), font-size heading detection และ page-header regex เป็น fallback
จากนั้นในขั้นตอนที่สาม ระบบจะ **fan-out แบบ parallel** ด้วย LLM calls สองตัวพร้อมกัน คือ **`lite-drafter`** ที่รับ brief text แล้วสร้าง 4-section summary ในรูปแบบ JSON และ **`finding-extractor`** ที่รับ findings text แล้วสกัด atomic findings ทั้งหมดออกมา หลังจากนั้น **`metadata-extractor`** ใช้ LLM อีกหนึ่งครั้งเพื่อดึง title, authors, venue, date, fields และ quality scores จาก meta text
ขั้นตอนสุดท้ายที่ใช้ LLM คือ **`finding-linker`** ซึ่งรับ findings ใหม่พร้อม candidate findings จากใน vault ไม่เกิน 30 รายการที่ผ่านการ pre-filter มาแล้ว แล้วเสนอ **typed edges** ในรูปแบบ JSON กลับมา จากนั้น `apply_edges.py` (Python ล้วนๆ) จะเขียน edges เหล่านั้นลงไฟล์พร้อม mirror bidirectional และ aggregate ขึ้นระดับ paper
### ฟีเจอร์หลัก
### 4-Section Triage Summary พร้อม Critique
ทุกบทความที่ ingest จะได้รับ summary ที่แบ่งเป็นสี่ส่วน ได้แก่ Key Takeaways, Background, Main Idea & Summary และ **Critique** โดยเฉพาะ Critique สร้างโดย `claude-sonnet-4-6` ซึ่งเป็น reasoning model ทำให้ได้บทวิจารณ์ที่มีการคิดวิเคราะห์จริง ไม่ใช่เพียงการย่อ abstract ซ้ำอีกครั้ง
### Typed Edges และ Constant-Cost Linking
ระบบรองรับ relation types ห้าประเภทคือ **`supports`**, **`contradicts`**, **`extends`**, **`uses`** และ **`similar-to`** ซึ่ง aggregate เป็น paper-level edges เพิ่มเติมเช่น `cites` และ `builds-on` จุดที่โดดเด่นด้านประสิทธิภาพคือการ cap candidates ไว้ที่ไม่เกิน 30 รายการก่อนส่งให้ LLM ทำให้ **linking cost ไม่เพิ่มขึ้นตามขนาดของ vault** บทความที่ 100 จึงมีต้นทุนเท่ากับบทความที่ 10
### Deterministic Citation Matching
การจับคู่ reference จากบรรณานุกรมใช้กลยุทธ์สี่ชั้นแบบ cascade คือ arXiv ID, DOI, fuzzy title matching และ first-author + year โดย **LLM ไม่มีส่วนเกี่ยวข้องกับ reference list เลย** ทำให้ผลลัพธ์ reproducible และไม่มีค่าใช้จ่ายเพิ่มเติม
### Quality Scoring และ Pre-built Dataview Views
แต่ละบทความได้รับคะแนนในสามมิติ ได้แก่ credibility, experimental rigor และ reproducibility รวมเป็น `quality.overall` Vault มาพร้อม Dataview views สำเร็จรูปสำหรับการกรอง by-author, by-field, contradictions, high-credibility และ recent-papers รวมถึง view สำหรับ **cross-paper contradiction surfacing** แบบ bidirectional ซึ่งเป็น workflow ที่นักวิจัยมักต้องทำด้วยตนเอง
### คำสั่งสำหรับผู้ใช้
Plugin เปิดเผยสี่ slash-commands ผ่าน Claude Code ได้แก่ **`/paperloom:init`** สำหรับ scaffold vault ครั้งแรก (idempotent), **`/paperloom:ingest`** รับ URL/arXiv ID/DOI/PDF เพื่อเริ่ม pipeline และข้าม paper ที่มีอยู่แล้ว, **`/paperloom:query`** สำหรับค้นหาและสังเคราะห์คำตอบจาก vault พร้อม wikilink citations และ **`/paperloom:lint`** สำหรับตรวจสุขภาพ vault และเชื่อม findings ที่ใกล้เคียงกันด้วย `similar-to` โดยอัตโนมัติ
### การติดตั้งและ Quick Start
ความต้องการพื้นฐานคือ **Claude Code** (command line interface ของ Anthropic) และ **Python 3.11** สำหรับ scripts และ **Obsidian** สำหรับ vault visualization การติดตั้งเริ่มจากการ load plugin ผ่าน flag `--plugin-dir` ของ Claude Code จากนั้นสร้าง virtual environment ใน directory ของ plugin แล้วติดตั้ง dependencies สองรายการคือ `pyyaml` และ `pymupdf` ขั้นตอนแรกในการใช้งานจริงคือการรัน `/paperloom:init` เพื่อ scaffold vault ที่ `~/PaperLoom` (default) แล้วเปิด directory นั้นใน Obsidian พร้อม disable Restricted Mode เพื่อให้ Dataview plugin ทำงานได้
bash
`# 1. Load plugin<br>claude --plugin-dir /path/to/claude-paperloom<br><br># 2. ติดตั้ง Python dependencies<br>cd /path/to/claude-paperloom<br>python3.11 -m venv .venv<br>.venv/bin/pip install pyyaml pymupdf<br><br># 3. Scaffold vault<br>/paperloom:init<br><br># 4. Ingest บทความแรก<br>/paperloom:ingest https://arxiv.org/abs/1706.03762`
### บริบทใน Ecosystem
claude-paperloom อยู่ในจุดตัดระหว่าง ecosystem สามส่วน ส่วนแรกคือ **Claude Code plugin ecosystem** ซึ่งเป็นรูปแบบการขยายความสามารถของ Claude Code ที่ Anthropic เปิดให้ developer สร้าง custom commands และ agents ส่วนที่สองคือ **Obsidian ecosystem** ซึ่งเป็นชุมชนผู้ใช้ note-taking แบบ local-first ที่มีขนาดใหญ่และมีระบบ plugin/Dataview ที่แข็งแกร่ง และส่วนที่สามคือ **research knowledge management** หรือ PKM (Personal Knowledge Management) ที่มีผลิตภัณฑ์อย่าง Zotero, Notion และ ReadPaper แต่ claude-paperloom แตกต่างตรงที่นำ AI เข้ามาทำ semantic linking และ extraction โดยตรง ไม่ใช่เพียงเครื่องมือจัดเก็บ
ด้านการออกแบบ โปรเจกต์นี้ยึดหลัก **Obsidian-native** อย่างเคร่งครัด ทุกอย่างเป็น plain Markdown + YAML frontmatter + wikilinks ทำให้ vault สามารถใช้งานได้แม้ plugin หยุดพัฒนา และไม่มี vendor lock-in กับ service ใด สอดคล้องกับปรัชญา local-first ของ Obsidian ข้อจำกัดที่ยังอยู่นอกขอบเขตของ v0.1 ได้แก่ การ extract รูปภาพจากบทความ, การใช้ embeddings สำหรับ finding deduplication (ปัจจุบันใช้ normalized-string + Levenshtein ผ่าน `difflib`) และการ sync อัตโนมัติเมื่อ vault มีการเปลี่ยนแปลง
