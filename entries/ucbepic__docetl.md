---
url: "https://github.com/ucbepic/docetl"
displayName: "DocETL"
category: "RAG :: Frameworks & Tools"
tags:
  - "document-understanding"
  - "data-pipelines"
summary: "DocETL: Powering Complex Document Processing Pipelines"
addedDate: "2026-05-04"
---

### DocETL: ระบบประมวลผลเอกสารด้วย LLM แบบ Agentic
### ภาพรวมและที่มาของโปรเจกต์
**DocETL** คือระบบโอเพนซอร์สสำหรับสร้างและรัน **data processing pipeline** ที่ขับเคลื่อนด้วย Large Language Model (LLM) โดยเน้นที่การประมวลผลเอกสารที่มีความซับซ้อนสูง ชื่อย่อ ETL นั้นมาจากแนวคิด Extract-Transform-Load ในงาน data engineering แต่ DocETL ขยายแนวคิดนั้นออกไปสู่โดเมนของ **unstructured data** ที่ต้องการการตีความด้วย LLM แทนที่จะเป็น rule-based transformation ทั่วไป
โปรเจกต์นี้พัฒนาโดยสมาชิกจาก **EPIC Data Lab** (Effective Programming, Interaction, and Computation with Data) และกลุ่ม **Data Systems and Foundations** ของ **University of California, Berkeley** ซึ่งมีงานวิจัยที่มุ่งพัฒนา low-code และ no-code interface สำหรับงาน data ที่ใช้เทคนิค predictive programming ขั้นสูง DocETL ได้รับการตีพิมพ์เป็นงานวิชาการบน arXiv (2410.12189) ปัจจุบัน repository มีดาว GitHub มากกว่า 3,700 ดาว และมี fork กว่า 385 รายการ แสดงถึงการยอมรับอย่างกว้างขวางในชุมชนนักวิจัยและวิศวกร
### ปัญหาที่ DocETL แก้ไข
ในการทำงานกับเอกสารจำนวนมาก เช่น สัญญาทางกฎหมาย เอกสารทางการแพทย์ transcript การประชุม หรืองานวิชาการ ผู้ใช้มักเผชิญกับข้อจำกัดหลายประการ ได้แก่ เอกสารที่มีความยาวเกิน **context window** ของ LLM, ความยากในการออกแบบ prompt ที่ให้ผลลัพธ์ถูกต้องสม่ำเสมอ, และความต้องการที่จะ chain การประมวลผลหลายขั้นตอนเข้าด้วยกันอย่างมีประสิทธิภาพ DocETL แก้ปัญหาเหล่านี้ผ่านแนวคิด **declarative pipeline** ที่ผู้ใช้อธิบายว่า "ต้องการทำอะไร" ด้วย YAML โดยไม่ต้องเขียน code ควบคุมการ orchestration เอง
### สถาปัตยกรรมและเทคโนโลยีหลัก
DocETL แบ่งโครงสร้างออกเป็นสองส่วนหลักที่ทำงานร่วมกัน ได้แก่ **backend** ที่เขียนด้วย Python (คิดเป็นประมาณ 64.6% ของ codebase) และ **frontend** ที่เขียนด้วย TypeScript/Next.js (35.1%)
ในฝั่ง backend ระบบใช้ **LiteLLM** เป็น abstraction layer กลางสำหรับการเรียก LLM ซึ่งทำให้รองรับ provider มากกว่า 100 ราย รวมถึง OpenAI, Anthropic, Azure OpenAI, และ AWS Bedrock โดยไม่ต้องเปลี่ยน code หลัก prompt ใน operator แต่ละตัวใช้ **Jinja2 template** ซึ่งช่วยให้ผู้ใช้สามารถ inject ข้อมูลจาก field ต่าง ๆ ของ dataset เข้าไปใน prompt ได้อย่างยืดหยุ่น ระบบยังมีกลไก **caching** สำหรับ LLM call ทุกครั้ง โดยเก็บผลลัพธ์ไว้ใน local disk เพื่อลดค่าใช้จ่ายและเวลาในการรันซ้ำ
ในฝั่ง frontend มีแอปพลิเคชันชื่อ **DocWrangler** ซึ่งเป็น interactive playground ที่ช่วยให้ผู้ใช้ทดลองเขียน pipeline แบบ iterative พร้อมเห็นผลลัพธ์แบบ real-time ระบบทั้งหมดสามารถรันผ่าน **Docker Compose** ได้ด้วยคำสั่งเดียว
### Operator ประเภทต่าง ๆ
หัวใจของ DocETL คือชุด **operator** ที่แบ่งออกเป็นสองกลุ่มหลัก กลุ่มแรกคือ **LLM-Powered Operators** ซึ่งได้แก่ Map, Reduce, Filter, Parallel Map, Resolve, Equijoin, Rank, Extract และ Cluster กลุ่มที่สองคือ **Auxiliary Operators** ซึ่งได้แก่ Split, Gather, Unnest, Sample, TopK และ Code ซึ่งไม่ใช้ LLM แต่ทำหน้าที่ช่วยจัดการข้อมูล
**Map operator** ทำหน้าที่แปลงแต่ละ item ใน dataset อย่างอิสระ เช่น สกัด insight จากเอกสารทีละฉบับ ส่วน **Reduce operator** รวบรวม item หลายชิ้นที่มี key เดียวกันเข้าด้วยกัน เช่น สรุปทุก clause ที่มี type เดียวกันจากสัญญาทั้งหมด **Resolve operator** มีความพิเศษตรงที่ออกแบบมาเพื่อ **entity resolution** โดยระบุว่า item ใดในชุดข้อมูลอ้างถึงสิ่งเดียวกัน เช่น ชื่อบุคคลที่สะกดต่างกันแต่หมายถึงคนเดียวกัน **Split operator** ตัดเอกสารยาวออกเป็น chunk ขนาดเล็กเพื่อให้พอดีกับ context limit และ **Gather operator** ทำหน้าที่ตรงกันข้ามโดยรวบรวม context จาก chunk ข้างเคียงกลับมาก่อนประมวลผล ทำให้ LLM ยังคงเข้าใจบริบทได้แม้เอกสารถูกตัดแบ่งแล้ว
### ระบบ Validation และ Gleaning
DocETL ให้ความสำคัญกับคุณภาพของ output อย่างมาก โดยมีกลไก **validation** สองระดับ ระดับแรกคือ basic validation ที่ผู้ใช้เขียน Python expression เพื่อตรวจสอบ output เช่น ตรวจว่ามีผลลัพธ์อย่างน้อย 2 รายการ หากตรวจไม่ผ่านระบบจะ retry การเรียก LLM โดยอัตโนมัติ
ระดับที่สองคือ **Gleaning** ซึ่งเป็น advanced validation ที่ใช้ LLM อีกตัวทำหน้าที่ตรวจสอบและให้ feedback กับ output ก่อนส่งกลับไปให้ LLM หลักปรับปรุง กระบวนการนี้ทำงานแบบ iterative จนกว่าผลลัพธ์จะผ่านเกณฑ์หรือถึงจำนวนรอบสูงสุดที่กำหนด ผู้ใช้ยังสามารถใช้ model ที่ถูกกว่าสำหรับ validation และ model ที่แม่นยำกว่าสำหรับ generation เพื่อสมดุลระหว่างค่าใช้จ่ายและคุณภาพ
### ระบบ Optimization อัตโนมัติ
หนึ่งในจุดเด่นที่สำคัญที่สุดของ DocETL คือ **optimizer** ที่ช่วยปรับปรุง pipeline โดยอัตโนมัติ ระบบ optimizer รุ่นปัจจุบันที่แนะนำให้ใช้คือ **MOAR (Multi-Objective Agentic Rewrites)** ซึ่งใช้ **Monte Carlo Tree Search (MCTS)** สำรวจ optimization space เพื่อหา **Pareto-optimal solution** ที่สมดุลระหว่าง accuracy และ cost
MOAR optimizer ทำงานผ่าน AI agent สองประเภท ได้แก่ **Generation Agent** ที่สร้าง alternative plan สำหรับแต่ละ operation เช่น การแตก map operation เดียวออกเป็น split → map → reduce หลายขั้นตอน และ **Validation Agent** ที่ประเมินและเปรียบเทียบผลลัพธ์ของแต่ละ plan ผลลัพธ์ที่ได้คือชุดของ pipeline configuration หลายแบบที่ทำ trade-off ต่างกัน ผู้ใช้เลือกแบบที่เหมาะสมกับความต้องการได้
### Output Schema และ Type System
output ของทุก LLM-Powered Operator ต้องระบุ **schema** อย่างชัดเจน โดยรองรับ type พื้นฐาน เช่น string, integer, number, boolean, list, object และ enum ระบบจะ parse output จาก LLM ให้อยู่ในรูปแบบที่ structured ตาม schema ที่กำหนด ซึ่งทำให้ output ของแต่ละขั้นตอนสามารถ chain ต่อเป็น input ของขั้นตอนถัดไปได้อย่างน่าเชื่อถือ
### การติดตั้งและการใช้งาน
DocETL รองรับการติดตั้งสองแบบหลัก แบบแรกคือการติดตั้ง Python package สำหรับใช้งานจาก command line หรือ Python code โดยรองรับ Python 3.10 ขึ้นไป และต้องการเพียง API key ของ LLM ที่ต้องการใช้
`pip install docetl`
แบบที่สองคือการรัน DocWrangler UI playground ผ่าน Docker ซึ่งเหมาะสำหรับการพัฒนาและทดสอบ pipeline โดยผู้ใช้สร้างไฟล์ `.env` สองไฟล์ ได้แก่ ไฟล์หนึ่งสำหรับ backend Python server และอีกไฟล์หนึ่ง (`website/.env.local`) สำหรับ frontend TypeScript แล้วรันด้วยคำสั่ง `make docker` ระบบจะเปิด UI ที่ `http://localhost:3000` โดยอัตโนมัติ
สำหรับผู้ที่ใช้ **Claude Code** มีเส้นทาง quickstart พิเศษที่ทำให้สามารถอธิบาย data processing task เป็นภาษาธรรมชาติ แล้วให้ Claude Code สร้างและรัน pipeline ให้โดยอัตโนมัติผ่าน built-in skill
### บริบทใน Ecosystem และการประยุกต์ใช้
DocETL อยู่ในกลุ่มของเครื่องมือที่เรียกรวมว่า **LLM-powered data pipelines** ซึ่งเติบโตขึ้นพร้อมกับการแพร่หลายของ foundation model แนวคิดหลักของ DocETL แตกต่างจากเครื่องมือประเภท RAG (Retrieval-Augmented Generation) ทั่วไปตรงที่ DocETL ไม่ได้ออกแบบมาเพื่อตอบคำถามแบบ real-time แต่เน้นที่การประมวลผล **batch document collection** อย่างเป็นระบบ จุดเด่นของ DocETL เมื่อเทียบกับการเขียน Python script ตรง ๆ คือการมี optimizer อัตโนมัติ, ระบบ validation ที่ครบวงจร, และ caching ที่ช่วยประหยัดค่า API
domain การประยุกต์ใช้ที่โดดเด่น ได้แก่ การวิเคราะห์สัญญาทางกฎหมาย, การประมวลผลเอกสารทางการแพทย์, การสกัดข้อมูลจากงานวิจัย, การวิเคราะห์ transcript การประชุมหรือการดีเบต และการสกัด theme จาก YouTube transcript ซึ่งตรงกับลักษณะของ dataset ที่มีเอกสารจำนวนมากที่ต้องการการวิเคราะห์เชิงความหมายในลักษณะเดียวกันทั้งชุด
