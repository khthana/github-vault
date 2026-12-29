---
url: "https://github.com/llmsresearch/paperbanana"
displayName: "PaperBanana"
category: "Research & Writing"
tags:
  - "scientific-figures"
  - "diagrams"
  - "multi-agent"
  - "gemini"
summary: "สร้าง diagram และ figure ทางวิชาการโดยอัตโนมัติ"
addedDate: "2026-05-23"
---

**PaperBanana** เป็น open-source implementation ของ framework สำหรับสร้าง diagram และ figure ทางวิชาการโดยอัตโนมัติ โดยอ้างอิงจากงานวิจัย *"PaperBanana: Automating Academic Illustration for AI Scientists"* ที่เผยแพร่ใน arXiv (arXiv:2601.23265) ซึ่งมีผู้เขียนจาก Google Research และ Peking University ได้แก่ Dawei Zhu, Rui Meng, Yale Song, Xiyu Wei, Sujian Li, Tomas Pfister และ Jinsung Yoon อย่างไรก็ตาม repository นี้เป็น **unofficial community-driven reimplementation** ที่ไม่ได้รับการรับรองจากผู้เขียนต้นฉบับหรือ Google Research แต่อย่างใด
โปรเจกต์ดำเนินการภายใต้ organization `llmsresearch` บน GitHub มีสถานะเป็น public repository ภายใต้ **MIT License** และได้รับความสนใจจากชุมชนอย่างมีนัยสำคัญ โดยมีจำนวน star ประมาณ 1.4k และ fork กว่า 216 ครั้ง นับตั้งแต่ออก release แรกในช่วงต้นปี 2026 ตัวซอฟต์แวร์เขียนด้วย **Python** ทั้งหมด และรองรับ Python 3.10 ขึ้นไป พร้อมเผยแพร่บน PyPI อย่างเป็นทางการ
### ปัญหาที่โปรเจกต์มุ่งแก้ไข
การสร้าง methodology diagram คุณภาพสูงสำหรับบทความวิชาการด้าน AI เป็นงานที่ต้องอาศัยทักษะการออกแบบและเวลาจำนวนมาก PaperBanana มุ่งทำให้กระบวนการนี้เป็นแบบอัตโนมัติ โดยรับ input เป็นข้อความอธิบาย methodology ของงานวิจัย แล้วสร้าง diagram คุณภาพระดับตีพิมพ์ออกมาโดยตรง นอกจากนี้ยังสามารถสร้าง **statistical plot** จากข้อมูลเชิงตัวเลขในรูปแบบ CSV หรือ JSON ได้ด้วย
### สถาปัตยกรรมและการออกแบบ pipeline
หัวใจของระบบคือ **two-phase multi-agent pipeline** ที่ประกอบด้วย agent เฉพาะทางสูงสุด 7 ตัว ทำงานต่อเนื่องกันดังนี้
**Phase 0 — Input Optimization** (เปิดใช้ด้วย flag `--optimize`) เป็นขั้นตอนเสริมที่ประกอบด้วย agent คู่ขนานสองตัว ได้แก่ **Context Enricher** ซึ่งแปลงข้อความ methodology ดิบให้เป็นรูปแบบที่พร้อมสำหรับการสร้าง diagram โดยระบุ component, flow, grouping และ I/O อย่างชัดเจน และ **Caption Sharpener** ซึ่งแปลง caption ที่คลุมเครือให้เป็น visual specification ที่แม่นยำ
**Phase 1 — Linear Planning** ประกอบด้วย agent สามตัวทำงานเรียงลำดับ โดย **Retriever** ทำหน้าที่ค้นหา reference diagram ที่เกี่ยวข้องมากที่สุดจากชุด diagram ตัวอย่าง 13 ชิ้นที่คัดสรรมาครอบคลุมโดเมนต่าง ๆ ได้แก่ agent/reasoning, vision/perception, generative/learning และ science/applications จากนั้น **Planner** สร้างคำอธิบายเชิงข้อความของ diagram เป้าหมายผ่านกระบวนการ in-context learning และ **Stylist** ปรับแต่ง description ให้สอดคล้องกับ visual style guideline แบบ NeurIPS รวมถึง color palette, layout และ typography
**Phase 2 — Iterative Refinement** คือกระบวนการวนซ้ำระหว่าง **Visualizer** ที่แปลง description เป็น image จริง และ **Critic** ที่ประเมินคุณภาพของ image ที่ได้เทียบกับ source context แล้วสร้าง description ที่ปรับปรุงแล้วสำหรับรอบถัดไป ค่าเริ่มต้นกำหนดไว้ที่ 3 รอบ แต่สามารถเปิดใช้โหมด `--auto` ที่จะวนซ้ำจนกว่า Critic จะพึงพอใจ
### Provider และ model ที่รองรับ
ระบบถูกออกแบบให้ยืดหยุ่นด้านการเลือก AI provider โดยรองรับ **VLM** (Vision Language Model) สำหรับขั้นตอน planning และ critique ผ่าน OpenAI (`gpt-5.2`), Google Gemini (`gemini-2.0-flash`), และ OpenRouter ส่วน **image generation** รองรับ OpenAI (`gpt-image-1.5`), Google Gemini (`gemini-3-pro-image-preview`), และ OpenRouter เช่นกัน นอกจากนี้ยังรองรับ Azure OpenAI / Foundry endpoint ผ่านการตั้งค่า `OPENAI_BASE_URL` จุดที่น่าสนใจคือ Google Gemini มี free tier ให้ใช้งาน ทำให้นักวิจัยสามารถเริ่มต้นใช้งานได้โดยไม่มีค่าใช้จ่าย
### ฟีเจอร์หลัก
**Methodology Diagram Generation** เป็นฟีเจอร์แกนกลาง สามารถรับ input ได้ทั้งจากไฟล์ข้อความและ PDF (พร้อม optional dependency PyMuPDF) พร้อมรองรับการเลือกหน้าเฉพาะด้วย flag `--pdf-pages`
**Statistical Plot Generation** ผ่าน command `paperbanana plot` สร้าง plot คุณภาพสูงจากข้อมูล CSV หรือ JSON โดยรับ communicative intent เป็น text และนำ multi-agent refinement เดิมมาประยุกต์ใช้
**Batch Generation** ผ่าน command `paperbanana batch` และ `paperbanana plot-batch` ช่วยให้สามารถสร้าง diagram หรือ plot จำนวนมากพร้อมกันจาก manifest file รูปแบบ YAML หรือ JSON โดยระบบจะสรุปผลลัพธ์ใน `batch_report.json`
**Composite Figure** ผ่าน command `paperbanana composite` ทำหน้าที่ประกอบหลาย panel เข้าด้วยกันเป็น figure เดียวพร้อม label แบบ (a), (b), (c) โดยไม่จำเป็นต้องเรียก API ใด ๆ
**Paper Orchestration** ผ่าน command `paperbanana orchestrate` รับ paper ทั้งฉบับแล้ววางแผนและสร้าง figure package ครบชุด รองรับการ resume จาก checkpoint เมื่อเกิดการหยุดกลางคัน
**VLM-as-Judge Evaluation** ผ่าน command `paperbanana evaluate` ประเมินคุณภาพของ diagram ที่สร้างขึ้นเทียบกับ human reference ใน 4 มิติ ได้แก่ **Faithfulness**, **Readability**, **Conciseness** และ **Aesthetics**
**PaperBanana Studio** เป็น local web UI ที่สร้างด้วย Gradio เข้าถึงได้ผ่าน `paperbanana studio` ที่ port 7860 โดย default รวมฟีเจอร์ทั้งหมดของ CLI ไว้ในหน้าจอเดียว
### การติดตั้งและการใช้งาน
การติดตั้งพื้นฐานทำผ่าน pip ด้วยคำสั่ง `pip install paperbanana` สำหรับผู้ที่ต้องการใช้ฟีเจอร์เสริมต้องติดตั้ง optional extras เพิ่มเติม เช่น `paperbanana[studio]` สำหรับ Gradio UI หรือ `paperbanana[pdf]` สำหรับการรองรับ PDF input ผ่าน PyMuPDF และ `paperbanana[mcp]` สำหรับ MCP server การตั้งค่า API key ทำผ่าน `.env` file หรือผ่าน interactive wizard ด้วย `paperbanana setup`
ตัวอย่างการใช้งานพื้นฐานในการสร้าง diagram:
bash
`paperbanana generate \<br>  --input my_method.txt \<br>  --caption "Overview of our encoder-decoder framework" \<br>  --optimize --auto`
ผลลัพธ์จะถูกบันทึกในโฟลเดอร์ `outputs/run_<timestamp>/` พร้อมไฟล์ `final_output.png` และ metadata ของทุก iteration
### การผสานรวมกับ IDE ผ่าน MCP Server
โปรเจกต์นี้มี **MCP (Model Context Protocol) server** ในตัว สามารถใช้งานร่วมกับ Claude Code, Cursor หรือ MCP-compatible client ใด ๆ ได้โดยตรง โดยเปิดเผย 4 tools ได้แก่ `generate_diagram`, `generate_plot`, `evaluate_diagram` และ `evaluate_plot` นอกจากนี้ยังมี **Claude Code skills** 3 ชุดที่เก็บอยู่ใน `.claude/skills/` สำหรับ workflow `/generate-diagram`, `/generate-plot` และ `/evaluate-diagram` ซึ่งสอดคล้องกับ SKILL.md format ที่ Anthropic กำหนด
### บริบทใน ecosystem
PaperBanana อยู่ในจุดตัดระหว่างกระแส **agentic AI** กับ **research automation** ซึ่งกำลังเติบโตอย่างรวดเร็ว การที่โปรเจกต์รองรับ MCP server และ Claude Code skills แสดงให้เห็นว่าผู้พัฒนามองภาพว่าเครื่องมือนี้จะทำงานร่วมกับ AI coding agent ในฐานะ tool ที่ agent สามารถเรียกใช้ได้โดยตรงระหว่างกระบวนการเขียนบทความ รูปแบบนี้สอดคล้องกับทิศทางของ workflow ที่นักวิจัย AI เริ่มใช้ agent ช่วยทำงานซ้ำ ๆ ในกระบวนการตีพิมพ์ ความยืดหยุ่นด้าน provider ที่รองรับทั้ง OpenAI, Gemini และ Azure ทำให้โปรเจกต์นี้ไม่ผูกติดกับระบบนิเวศใดเป็นพิเศษ และการรองรับ free tier ของ Gemini ก็ช่วยลดอุปสรรคในการเริ่มต้นใช้งานสำหรับนักวิจัยที่มีงบประมาณจำกัดได้อย่างมีนัยสำคัญ
