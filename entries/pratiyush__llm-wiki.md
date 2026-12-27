---
url: "https://github.com/Pratiyush/llm-wiki"
displayName: "llmwiki"
category: "Claude :: Research"
tags:
  - "llm-wiki"
  - "knowledge-management"
  - "coding-agents"
  - "obsidian"
summary: "แปลง transcript ที่ \"นอนหลับ\" เหล่านั้นให้กลายเป็น static knowledge base ที่ค้นหาได้ มีการเชื่อมโยงระหว่างหน้า และสามารถ deploy ได้ทั้งแบบ local และบน GitHub Pages"
addedDate: "2026-05-19"
---

**llmwiki** เป็น Python package แบบ open-source ที่พัฒนาโดย **Pratiyush Kumar Singh** (GitHub: Pratiyush) โดยมีแนวคิดหลักมาจาก **Andrej Karpathy** นักวิจัย AI ชื่อดัง ซึ่งได้เสนอแนวทางการจัดการ knowledge base ด้วย LLM ไว้ใน public gist ของตน โปรเจกต์นี้อยู่ภายใต้ MIT License และปัจจุบันอยู่ที่เวอร์ชัน **v0.4.0** โดยมีผู้พัฒนาเพียงคนเดียวและมีประวัติ commit ทั้งสิ้น 31 commits
แนวคิดพื้นฐานของโปรเจกต์ตั้งอยู่บนข้อเท็จจริงว่า เครื่องมือ coding agent อย่าง Claude Code, Codex CLI และ Cursor ล้วนบันทึก session transcript ทุกครั้งที่ใช้งานลงดิสก์ในรูปแบบ `.jsonl` ผู้ใช้ส่วนใหญ่สะสม transcript เหล่านี้เป็นจำนวนมากโดยไม่เคยนำกลับมาใช้ประโยชน์อีก llmwiki แปลง transcript ที่ "นอนหลับ" เหล่านั้นให้กลายเป็น **static knowledge base** ที่ค้นหาได้ มีการเชื่อมโยงระหว่างหน้า และสามารถ deploy ได้ทั้งแบบ local และบน GitHub Pages
### สถาปัตยกรรมและ Design Philosophy
โปรเจกต์นี้นำโครงสร้าง **3-layer Karpathy pattern** มาใช้เป็นแกนหลัก ซึ่งแบ่งชั้นข้อมูลออกเป็น Raw Sources, Wiki Layer และ Schema Layer ตามลำดับ
**Layer 1 (Raw Sources)** เก็บ session transcript ที่แปลงจาก `.jsonl` มาเป็น Markdown ในไดเรกทอรี `raw/` โดยไฟล์เหล่านี้ถือว่า immutable คือไม่มีการแก้ไขภายหลัง **Layer 2 (Wiki Layer)** คือส่วนที่ LLM (ผ่าน coding agent ของผู้ใช้เอง เช่น Claude Code) ทำหน้าที่ ingest raw sources และสร้าง wiki pages ที่มีโครงสร้างแบ่งเป็นหมวดหมู่ ได้แก่ `sources/`, `entities/`, `concepts/`, `syntheses/`, `comparisons/` และ `questions/` โดยหน้าต่าง ๆ ใช้รูปแบบ `[[wikilinks]]` เชื่อมโยงกัน **Layer 3 (Schema)** คือไฟล์คำสั่งอย่าง `CLAUDE.md` และ `AGENTS.md` ที่บอก coding agent ถึงวิธีการ ingest และ query wiki
จากนั้น `llmwiki build` จะ compile ทั้งหมดออกมาเป็น static HTML พร้อม AI-consumable exports ในไดเรกทอรี `site/`
### เทคโนโลยีที่ใช้
ด้านการพัฒนา โปรเจกต์ใช้ **Python 3.9+** เป็นหลักและยึดหลัก **stdlib first** อย่างเคร่งครัด กล่าวคือ dependency บังคับมีเพียง `markdown` library เท่านั้น ส่วน `pygments` (syntax highlighting) และ `pypdf` (PDF ingestion) เป็น optional dependency ที่ติดตั้งเพิ่มได้ตามต้องการ Syntax highlighting บนหน้า HTML ใช้ **highlight.js** โหลดจาก CDN ณ เวลา render ฝั่ง client ซึ่งทำให้ไม่มี dependency ที่ต้องติดตั้งเพิ่มเติม โปรเจกต์ไม่ใช้ npm, database หรือ external server ใด ๆ ทำให้สามารถทำงานได้แบบ **fully offline**
### ฟีเจอร์หลัก
### Human-readable Interface
static site ที่ build ได้ออกมานั้นมีฟีเจอร์ด้าน UX ครบครัน ได้แก่ **global search** แบบ fuzzy match ด้วย command palette (Cmd+K), dark mode ที่รู้จัก system preference, **activity heatmap** บนหน้าแรก, hover-to-preview สำหรับ wikilinks, collapsible tool-result sections, breadcrumb navigation, reading progress bar และ keyboard shortcuts ครอบคลุม (เช่น `/` สำหรับ search, `g h/p/s` สำหรับ nav) นอกจากนั้นยังมี filter bar บนตาราง sessions ที่กรองตาม project, model, date และ text ได้
### AI-consumable Exports
ตั้งแต่ v0.4 โปรเจกต์ generate machine-readable files คู่ขนานกับทุกหน้า HTML ได้แก่ `.txt` (plain text) และ `.json` (structured metadata) นอกจากนี้ยังมี site-level exports อีกหลายรูปแบบ ได้แก่ `llms.txt` ตามมาตรฐาน llmstxt.org, `llms-full.txt` (plain-text dump ทั้งหมด สำหรับ paste เข้า LLM context โดยตรง), `graph.jsonld` (JSON-LD graph ตาม Schema.org), `sitemap.xml`, `rss.xml`, `robots.txt` แบบ AI-friendly และ `ai-readme.md`
### MCP Server
llmwiki มี **MCP (Model Context Protocol) server** ในตัว ใช้ stdio transport โดยไม่ต้องพึ่ง SDK ภายนอก มี 7 tools ระดับ production ได้แก่ `wiki_query`, `wiki_search`, `wiki_list_sources`, `wiki_read_page`, `wiki_lint`, `wiki_sync` และ `wiki_export` ซึ่งช่วยให้ MCP clients อย่าง Claude Desktop, Cline, Cursor หรือ ChatGPT desktop สามารถ query wiki ของผู้ใช้ได้โดยตรง
### Adapter System
สถาปัตยกรรมของ llmwiki ออกแบบให้ **agent-agnostic** คือ core converter ไม่ผูกติดกับ agent ใดโดยเฉพาะ การรองรับ agent แต่ละตัวทำผ่าน adapter ที่แยกจากกัน adapters ที่อยู่ใน production status แล้ว ได้แก่ Claude Code, Codex CLI และ Obsidian (ทั้งแบบ input และ output) ส่วน Cursor, Gemini CLI และ PDF อยู่ในสถานะ scaffold ที่ใช้ได้แต่ยังไม่ครบ feature การเพิ่ม adapter ใหม่ทำได้โดย subclass `BaseAdapter` และ implement `SUPPORTED_SCHEMA_VERSIONS`
### Privacy และ Redaction
โปรเจกต์ยึดหลัก **privacy by default** โดยจะ redact username, API keys, tokens และ email ออกก่อนที่ข้อมูลจะเข้าสู่ wiki server bind เฉพาะ localhost (`127.0.0.1:8765`) และไม่มี telemetry หรือ cloud call ใด ๆ ผู้ใช้สามารถกำหนด regex pattern เพิ่มเติมสำหรับ redaction ได้ใน config และใช้ `.llmwikiignore` ในรูปแบบเดียวกับ `.gitignore` เพื่อยกเว้น project หรือ session ที่ต้องการ
### การติดตั้งและใช้งาน
การติดตั้งบน macOS/Linux เริ่มด้วยการ clone repository แล้วรัน `./setup.sh` ซึ่ง script จะจัดการสร้างไดเรกทอรี `raw/`, `wiki/`, `site/`, ติดตั้ง package และตรวจจับ coding agents ที่มีอยู่โดยอัตโนมัติ สำหรับ Windows มี `setup.bat` ให้ใช้แทน นอกจากนั้นตั้งแต่ v0.3 รองรับการติดตั้งผ่าน `pip install -e .` พร้อม optional extras ได้แก่ `[pdf]`, `[dev]` และ `[all]`
CLI มีคำสั่งหลักได้แก่ `llmwiki sync` (แปลง `.jsonl` เป็น Markdown), `llmwiki build` (สร้าง static HTML), `llmwiki serve` (เปิด local server), `llmwiki watch` (file watcher แบบ debounce) และ `llmwiki eval` (ประเมินคุณภาพเชิงโครงสร้าง 7 ข้อ คะแนน /100) โดยทุก subcommand มี shell/batch script ห่อหุ้มไว้สำหรับการใช้งาน one-click
### บริบทใน Ecosystem
llmwiki วางตัวอยู่ในจุดตัดของ 3 ecosystem ได้แก่ **agentic coding tools** (Claude Code, Codex CLI, Cursor), **personal knowledge management** (PKM) ที่ได้รับอิทธิพลจาก Obsidian และ Zettelkasten และ **LLM-native tooling** ที่กำลังเติบโตรอบ ๆ มาตรฐานอย่าง MCP และ llmstxt.org
จุดที่แตกต่างจาก implementation อื่น ๆ ใน space เดียวกัน (เช่น SamurAIGPT/llm-wiki-agent หรือ lucasastorian/llmwiki) คือความเน้นเรื่อง **dual-format output** ที่ออกแบบมาให้ทั้งมนุษย์และ AI agent ใช้งานได้ควบคู่กัน การเลือก stdlib-first เป็น dependency policy ทำให้โปรเจกต์มีความ portable สูงและง่ายต่อการ audit ความปลอดภัย ซึ่งสอดคล้องกับ use case ที่ต้องการ privacy
Roadmap ที่วางแผนไว้จนถึง v0.8 ครอบคลุมการเพิ่ม optional **local LLM synthesis ผ่าน Ollama** (v0.5), การ publish บน PyPI อย่างเป็นทางการ (v0.6), **structured model-profile schema** สำหรับ benchmark comparison (v0.7) และ **analytics/visualization** เชิง session metrics ในรูปแบบ SVG ล้วน (v0.8) ซึ่งสะท้อนทิศทางที่ชัดเจนว่าโปรเจกต์มุ่งสู่การเป็นเครื่องมือ **personal AI memory infrastructure** ที่ครบวงจรสำหรับนักพัฒนาที่ทำงานกับ coding agents เป็นประจำ
**llmwiki** เป็น Python package แบบ open-source ที่พัฒนาโดย **Pratiyush Kumar Singh** (GitHub: Pratiyush) โดยมีแนวคิดหลักมาจาก **Andrej Karpathy** นักวิจัย AI ชื่อดัง ซึ่งได้เสนอแนวทางการจัดการ knowledge base ด้วย LLM ไว้ใน public gist ของตน โปรเจกต์นี้อยู่ภายใต้ MIT License และปัจจุบันอยู่ที่เวอร์ชัน **v0.4.0** โดยมีผู้พัฒนาเพียงคนเดียวและมีประวัติ commit ทั้งสิ้น 31 commits
แนวคิดพื้นฐานของโปรเจกต์ตั้งอยู่บนข้อเท็จจริงว่า เครื่องมือ coding agent อย่าง Claude Code, Codex CLI และ Cursor ล้วนบันทึก session transcript ทุกครั้งที่ใช้งานลงดิสก์ในรูปแบบ `.jsonl` ผู้ใช้ส่วนใหญ่สะสม transcript เหล่านี้เป็นจำนวนมากโดยไม่เคยนำกลับมาใช้ประโยชน์อีก llmwiki แปลง transcript ที่ "นอนหลับ" เหล่านั้นให้กลายเป็น **static knowledge base** ที่ค้นหาได้ มีการเชื่อมโยงระหว่างหน้า และสามารถ deploy ได้ทั้งแบบ local และบน GitHub Pages
### สถาปัตยกรรมและ Design Philosophy
โปรเจกต์นี้นำโครงสร้าง **3-layer Karpathy pattern** มาใช้เป็นแกนหลัก ซึ่งแบ่งชั้นข้อมูลออกเป็น Raw Sources, Wiki Layer และ Schema Layer ตามลำดับ
**Layer 1 (Raw Sources)** เก็บ session transcript ที่แปลงจาก `.jsonl` มาเป็น Markdown ในไดเรกทอรี `raw/` โดยไฟล์เหล่านี้ถือว่า immutable คือไม่มีการแก้ไขภายหลัง **Layer 2 (Wiki Layer)** คือส่วนที่ LLM (ผ่าน coding agent ของผู้ใช้เอง เช่น Claude Code) ทำหน้าที่ ingest raw sources และสร้าง wiki pages ที่มีโครงสร้างแบ่งเป็นหมวดหมู่ ได้แก่ `sources/`, `entities/`, `concepts/`, `syntheses/`, `comparisons/` และ `questions/` โดยหน้าต่าง ๆ ใช้รูปแบบ `[[wikilinks]]` เชื่อมโยงกัน **Layer 3 (Schema)** คือไฟล์คำสั่งอย่าง `CLAUDE.md` และ `AGENTS.md` ที่บอก coding agent ถึงวิธีการ ingest และ query wiki
จากนั้น `llmwiki build` จะ compile ทั้งหมดออกมาเป็น static HTML พร้อม AI-consumable exports ในไดเรกทอรี `site/`
### เทคโนโลยีที่ใช้
ด้านการพัฒนา โปรเจกต์ใช้ **Python 3.9+** เป็นหลักและยึดหลัก **stdlib first** อย่างเคร่งครัด กล่าวคือ dependency บังคับมีเพียง `markdown` library เท่านั้น ส่วน `pygments` (syntax highlighting) และ `pypdf` (PDF ingestion) เป็น optional dependency ที่ติดตั้งเพิ่มได้ตามต้องการ Syntax highlighting บนหน้า HTML ใช้ **highlight.js** โหลดจาก CDN ณ เวลา render ฝั่ง client ซึ่งทำให้ไม่มี dependency ที่ต้องติดตั้งเพิ่มเติม โปรเจกต์ไม่ใช้ npm, database หรือ external server ใด ๆ ทำให้สามารถทำงานได้แบบ **fully offline**
### ฟีเจอร์หลัก
### Human-readable Interface
static site ที่ build ได้ออกมานั้นมีฟีเจอร์ด้าน UX ครบครัน ได้แก่ **global search** แบบ fuzzy match ด้วย command palette (Cmd+K), dark mode ที่รู้จัก system preference, **activity heatmap** บนหน้าแรก, hover-to-preview สำหรับ wikilinks, collapsible tool-result sections, breadcrumb navigation, reading progress bar และ keyboard shortcuts ครอบคลุม (เช่น `/` สำหรับ search, `g h/p/s` สำหรับ nav) นอกจากนั้นยังมี filter bar บนตาราง sessions ที่กรองตาม project, model, date และ text ได้
### AI-consumable Exports
ตั้งแต่ v0.4 โปรเจกต์ generate machine-readable files คู่ขนานกับทุกหน้า HTML ได้แก่ `.txt` (plain text) และ `.json` (structured metadata) นอกจากนี้ยังมี site-level exports อีกหลายรูปแบบ ได้แก่ `llms.txt` ตามมาตรฐาน llmstxt.org, `llms-full.txt` (plain-text dump ทั้งหมด สำหรับ paste เข้า LLM context โดยตรง), `graph.jsonld` (JSON-LD graph ตาม Schema.org), `sitemap.xml`, `rss.xml`, `robots.txt` แบบ AI-friendly และ `ai-readme.md`
### MCP Server
llmwiki มี **MCP (Model Context Protocol) server** ในตัว ใช้ stdio transport โดยไม่ต้องพึ่ง SDK ภายนอก มี 7 tools ระดับ production ได้แก่ `wiki_query`, `wiki_search`, `wiki_list_sources`, `wiki_read_page`, `wiki_lint`, `wiki_sync` และ `wiki_export` ซึ่งช่วยให้ MCP clients อย่าง Claude Desktop, Cline, Cursor หรือ ChatGPT desktop สามารถ query wiki ของผู้ใช้ได้โดยตรง
### Adapter System
สถาปัตยกรรมของ llmwiki ออกแบบให้ **agent-agnostic** คือ core converter ไม่ผูกติดกับ agent ใดโดยเฉพาะ การรองรับ agent แต่ละตัวทำผ่าน adapter ที่แยกจากกัน adapters ที่อยู่ใน production status แล้ว ได้แก่ Claude Code, Codex CLI และ Obsidian (ทั้งแบบ input และ output) ส่วน Cursor, Gemini CLI และ PDF อยู่ในสถานะ scaffold ที่ใช้ได้แต่ยังไม่ครบ feature การเพิ่ม adapter ใหม่ทำได้โดย subclass `BaseAdapter` และ implement `SUPPORTED_SCHEMA_VERSIONS`
### Privacy และ Redaction
โปรเจกต์ยึดหลัก **privacy by default** โดยจะ redact username, API keys, tokens และ email ออกก่อนที่ข้อมูลจะเข้าสู่ wiki server bind เฉพาะ localhost (`127.0.0.1:8765`) และไม่มี telemetry หรือ cloud call ใด ๆ ผู้ใช้สามารถกำหนด regex pattern เพิ่มเติมสำหรับ redaction ได้ใน config และใช้ `.llmwikiignore` ในรูปแบบเดียวกับ `.gitignore` เพื่อยกเว้น project หรือ session ที่ต้องการ
### การติดตั้งและใช้งาน
การติดตั้งบน macOS/Linux เริ่มด้วยการ clone repository แล้วรัน `./setup.sh` ซึ่ง script จะจัดการสร้างไดเรกทอรี `raw/`, `wiki/`, `site/`, ติดตั้ง package และตรวจจับ coding agents ที่มีอยู่โดยอัตโนมัติ สำหรับ Windows มี `setup.bat` ให้ใช้แทน นอกจากนั้นตั้งแต่ v0.3 รองรับการติดตั้งผ่าน `pip install -e .` พร้อม optional extras ได้แก่ `[pdf]`, `[dev]` และ `[all]`
CLI มีคำสั่งหลักได้แก่ `llmwiki sync` (แปลง `.jsonl` เป็น Markdown), `llmwiki build` (สร้าง static HTML), `llmwiki serve` (เปิด local server), `llmwiki watch` (file watcher แบบ debounce) และ `llmwiki eval` (ประเมินคุณภาพเชิงโครงสร้าง 7 ข้อ คะแนน /100) โดยทุก subcommand มี shell/batch script ห่อหุ้มไว้สำหรับการใช้งาน one-click
### บริบทใน Ecosystem
llmwiki วางตัวอยู่ในจุดตัดของ 3 ecosystem ได้แก่ **agentic coding tools** (Claude Code, Codex CLI, Cursor), **personal knowledge management** (PKM) ที่ได้รับอิทธิพลจาก Obsidian และ Zettelkasten และ **LLM-native tooling** ที่กำลังเติบโตรอบ ๆ มาตรฐานอย่าง MCP และ llmstxt.org
จุดที่แตกต่างจาก implementation อื่น ๆ ใน space เดียวกัน (เช่น SamurAIGPT/llm-wiki-agent หรือ lucasastorian/llmwiki) คือความเน้นเรื่อง **dual-format output** ที่ออกแบบมาให้ทั้งมนุษย์และ AI agent ใช้งานได้ควบคู่กัน การเลือก stdlib-first เป็น dependency policy ทำให้โปรเจกต์มีความ portable สูงและง่ายต่อการ audit ความปลอดภัย ซึ่งสอดคล้องกับ use case ที่ต้องการ privacy
Roadmap ที่วางแผนไว้จนถึง v0.8 ครอบคลุมการเพิ่ม optional **local LLM synthesis ผ่าน Ollama** (v0.5), การ publish บน PyPI อย่างเป็นทางการ (v0.6), **structured model-profile schema** สำหรับ benchmark comparison (v0.7) และ **analytics/visualization** เชิง session metrics ในรูปแบบ SVG ล้วน (v0.8) ซึ่งสะท้อนทิศทางที่ชัดเจนว่าโปรเจกต์มุ่งสู่การเป็นเครื่องมือ **personal AI memory infrastructure** ที่ครบวงจรสำหรับนักพัฒนาที่ทำงานกับ coding agents เป็นประจำ
