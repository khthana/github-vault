---
url: "https://github.com/iamleonie/workshop-agentic-search"
displayName: "workshop-agentic-search"
category: "RAG :: Learning & Resources"
tags:
  - "agentic-search"
  - "context-engineering"
  - "tutorials"
summary: "workshop เชิงปฏิบัติการในหัวข้อ Agentic Search for Context Engineering"
addedDate: "2026-05-03"
---

## From AI Agent GitHub: Workshop: Agentic Search for Context Engineering

**workshop-agentic-search** เป็น repository สำหรับ workshop เชิงปฏิบัติการในหัวข้อ **Agentic Search for Context Engineering** พัฒนาโดย **Leonie** (GitHub: `iamleonie`) ซึ่งเป็น Developer Advocate ที่มีความเชี่ยวชาญด้าน AI และ search technology โดยมีความเชื่อมโยงกับ Elastic อย่างชัดเจนจากแหล่งอ้างอิงในโปรเจกต์ที่ชี้ไปยัง Elastic Search Labs blog และ Elastic Agent Skills repository
เป้าหมายหลักของโปรเจกต์นี้คือการสอนให้ผู้เรียนเข้าใจและทดลองใช้เทคนิค **Agentic Search** หลากหลายรูปแบบ เพื่อนำไปใช้ในบริบทของ **Context Engineering** ซึ่งเป็นกระบวนการที่ AI agent ทำหน้าที่ดึงข้อมูลที่เกี่ยวข้องจากแหล่งต่าง ๆ มาประกอบเป็น context ก่อนส่งให้ LLM ตอบคำถาม แทนที่จะกำหนด context แบบ static ล่วงหน้า
### ผู้พัฒนาและที่มา
โปรเจกต์นี้จัดทำขึ้นเพื่อใช้ประกอบ workshop จริงในงานสัมมนาหรือ conference ด้าน AI engineering โดย dataset ที่ใช้เป็นตัวอย่างคือข้อมูลตารางการบรรยาย (schedule) จากงาน **AI Engineer Europe Conference** ที่เก็บในรูป `sessions.json` ซึ่งช่วยให้ผู้เรียนสามารถทดลองกับข้อมูลที่มีโครงสร้างจริงแทนข้อมูลสังเคราะห์ ภายใต้ Apache-2.0 License โปรเจกต์จึงเปิดให้นำไปใช้และดัดแปลงได้อย่างเสรี
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์ถูกจัดวางในรูปแบบ **Jupyter Notebooks** ทั้งหมด โดยใช้ภาษา Python เป็นฐาน และอาศัยชุด library หลักดังต่อไปนี้
**LangChain** (เวอร์ชัน 1.2.12) เป็น framework กลางที่ใช้ประสาน LLM กับ tool ต่าง ๆ โดยมี `langchain-core`, `langchain-openai`, `langchain-elasticsearch`, `langchain-community` และ `langchain-experimental` เป็น sub-package เสริม ทำให้ระบบสามารถสร้าง agent ที่เรียกใช้ tool ได้อย่างยืดหยุ่น
**Elasticsearch** (เวอร์ชัน 8.19.3) ทำหน้าที่เป็น **data store** หลักสำหรับ context source ประเภทฐานข้อมูล โดยรัน instance บนเครื่อง local ผ่าน Docker การ deploy ใช้ `start-local` script ของ Elastic ซึ่งติดตั้งทั้ง Elasticsearch และ Kibana ในคำสั่งเดียว นับเป็นการออกแบบที่ให้ผู้เรียน setup สภาพแวดล้อมได้รวดเร็วโดยไม่ต้องพึ่งพา cloud service
**LiteLLM** ถูกใช้เป็น abstraction layer สำหรับ LLM โดย default ใช้ OpenAI models แต่สามารถเปลี่ยนเป็น LLM provider อื่นที่รองรับ tool use ได้ ทำให้โปรเจกต์มี flexibility สูง
**Jina AI** เข้ามาในสองบทบาท ได้แก่ embedding API สำหรับ semantic search และ `jina-grep-cli` ซึ่งเป็น CLI tool สำหรับค้นหาข้อความในไฟล์บน filesystem โดยมีความสามารถเหนือกว่า `grep` ทั่วไปในแง่ของการเข้าใจความหมาย
### โครงสร้าง Notebooks และฟีเจอร์หลัก
Workshop แบ่งเนื้อหาออกเป็น 4 notebooks ตามลำดับความซับซ้อน
**Notebook 00 (Data Preparation)** ทำหน้าที่เตรียม context sources ทั้งสองประเภท ได้แก่ การ index ข้อมูล session ลงใน Elasticsearch cluster และการจัดเตรียมไฟล์ใน local filesystem เพื่อให้ notebooks ต่อมาใช้งานได้
**Notebook 01 (Vanilla Agentic Search)** สาธิต pattern พื้นฐานที่สุด โดย agent มี tool เดียวคือ **semantic search** ที่ query ข้อมูลจาก Elasticsearch ด้วย vector similarity ผู้เรียนจะเห็นว่า agent ตัดสินใจเรียก tool อย่างไร และนำผลลัพธ์มาสร้างคำตอบ
**Notebook 02 (Agentic Search with DB Query Tool)** ยกระดับขึ้นโดยเพิ่ม tool สำหรับรัน **ES\|QL** (Elasticsearch Query Language) ซึ่งเป็น query language ที่ Elastic พัฒนาขึ้นมาใหม่ ทำให้ agent สามารถ filter, aggregate และวิเคราะห์ข้อมูลเชิงโครงสร้างได้อย่างแม่นยำกว่าการค้นหาด้วย semantic เพียงอย่างเดียว นอกจากนี้ยังแนะนำแนวคิด **Agent Skills** ซึ่งเป็นชุด tool สำเร็จรูปจาก Elastic ที่ agent สามารถนำมา compose กันได้
**Notebook 03 (Agentic Search with Shell Tool)** เปลี่ยน context source จาก database มาเป็น **local filesystem** agent ใช้ shell tool ร่วมกับ `jina-grep-cli` เพื่อค้นหาเนื้อหาในไฟล์ที่อยู่บนเครื่อง notebook นี้มีวัตถุประสงค์เพื่อแสดงให้เห็น trade-off ของการใช้ shell tool เป็น universal search mechanism โดยมีบทความที่ผู้พัฒนาเขียนไว้ว่า shell tool ไม่ใช่ silver bullet สำหรับ context engineering
### แนวคิดเรื่อง Context Sources และ Trade-offs
หัวใจทางวิชาการของ workshop นี้อยู่ที่การวิเคราะห์ **trade-off** ระหว่าง search tool แต่ละประเภทเมื่อเทียบกันตาม context source สองประเภทหลัก ได้แก่ **data store** (Elasticsearch) และ **filesystem** (local files) การค้นหาด้วย semantic search ใน vector database ให้ความสามารถในการเข้าใจความหมายแต่จำเป็นต้อง index ข้อมูลไว้ล่วงหน้า ในขณะที่ query tool แบบ ES\|QL ให้ความแม่นยำสูงสำหรับข้อมูลมีโครงสร้างแต่ต้องการ agent ที่เข้าใจ query syntax ส่วน shell tool นั้น flexible มากแต่มีข้อจำกัดด้านความปลอดภัยและ determinism
### การติดตั้งและ Prerequisites
การเตรียม environment ทำตามลำดับห้าขั้นตอน เริ่มจากการสร้าง **Python virtual environment** ด้วย `python3 -m venv` จากนั้น install dependencies ทั้งหมดจาก `requirements.txt` ขั้นตอนที่สามคือการรัน **Elasticsearch local** ผ่าน Docker โดยใช้ `start-local` script จาก Elastic ซึ่งจะสร้าง container สองตัวคือ `es-local-dev` และ `kibana-local-dev` ขั้นตอนที่สี่คือการกำหนด environment variables ใน `.env` file ซึ่งครอบคลุม **OpenAI API key** สำหรับ LLM, **Jina API key** สำหรับ embedding (ได้ฟรีโดยไม่ต้องลงทะเบียน) และ **Elasticsearch credentials** ที่สร้างขึ้นระหว่าง setup และขั้นตอนสุดท้ายคือรัน data preparation notebook เพื่อ populate ข้อมูลลงใน Elasticsearch และ filesystem
### บริบทใน Ecosystem ที่เกี่ยวข้อง
โปรเจกต์นี้อยู่ในจุดบรรจบของกระแสสำคัญสามเรื่องในวงการ AI engineering ปัจจุบัน ประการแรกคือ **Context Engineering** ที่กำลังได้รับความสนใจอย่างมากในฐานะ discipline ที่แยกออกมาจาก prompt engineering โดยเน้นที่การออกแบบระบบดึงข้อมูลที่ agent ใช้ตัดสินใจ ประการที่สองคือ ecosystem ของ **Elastic** ที่ผลักดันการใช้ Elasticsearch ในบทบาท AI search backend ควบคู่กับ ES\|QL และ Agent Skills ซึ่งเป็น tooling ใหม่สำหรับ agentic systems ประการที่สามคือ **LangChain** ในฐานะ standard framework สำหรับสร้าง LLM-powered agents ที่ใช้ tool use pattern
สำหรับผู้ที่กำลังศึกษาหรือพัฒนาระบบ RAG และ agentic AI workshop นี้ให้มุมมองที่ครอบคลุมกว่า RAG แบบ conventional เพราะแทนที่จะ retrieve แบบ passive agent ในที่นี้สามารถเลือก tool และ strategy การค้นหาได้เองตามบริบทของคำถาม ซึ่งตรงกับทิศทางของ production AI systems ที่ต้องการความยืดหยุ่นในการ access ข้อมูลจากหลาย source พร้อมกัน

## From GitHub ที่น่าสนใจ: workshop-agentic-search

**workshop-agentic-search** คือ repository สำหรับ workshop เชิงปฏิบัติการในหัวข้อ **Agentic Search for Context Engineering** พัฒนาโดย **Leonie Monigatti** หรือที่รู้จักในชื่อ `iamleonie` ซึ่งเป็น Developer Advocate ที่ Elastic บริษัทผู้พัฒนา Elasticsearch เนื้อหาของ workshop นี้มุ่งอธิบายและสาธิตเทคนิคการค้นหาข้อมูลในรูปแบบ agentic สำหรับนำมาใช้ใน **context engineering** ซึ่งเป็นกระบวนการออกแบบและจัดการข้อมูลที่ป้อนเข้าสู่ LLM (Large Language Model) อย่างมีเหตุผลและประสิทธิภาพ
โปรเจกต์นี้เผยแพร่ภายใต้ Apache-2.0 license และมีลักษณะเป็น self-contained workshop ที่ประกอบด้วย Jupyter Notebook หลายชุด ไฟล์ข้อมูลตัวอย่าง และเอกสาร slide ประกอบ
### ผู้พัฒนาและบริบทการสร้าง
โปรเจกต์นี้สร้างขึ้นโดย Leonie Monigatti โดยมี blog post ประกอบที่ตีพิมพ์บน Elastic Search Labs ในหัวข้อ "The shell tool is not a silver bullet for context engineering" และ "Building effective database retrieval tools for context engineering" ซึ่งสะท้อนว่า workshop นี้เกิดจากงานวิจัยและบทความวิชาการที่ผู้เขียนได้ผลิตขึ้นในฐานะผู้เชี่ยวชาญด้าน search และ AI ของ Elastic การที่ Elastic มีส่วนเกี่ยวข้องโดยตรงทำให้ Elasticsearch และ **Elastic Agent Skills** เป็นเทคโนโลยีหลักในการสาธิต
### แนวคิดหลัก: Agentic Search และ Context Engineering
**Context Engineering** คือศาสตร์ที่เกี่ยวข้องกับการดึงข้อมูลจากแหล่งต่าง ๆ มาเป็น context ที่มีคุณภาพเพื่อเสริมความสามารถของ LLM ในการตอบคำถามหรือทำงานได้อย่างถูกต้อง ส่วน **Agentic Search** คือรูปแบบการค้นหาที่ agent สามารถตัดสินใจเลือกใช้ tool ที่เหมาะสม กำหนด query ด้วยตนเอง และวนซ้ำกระบวนการค้นหาจนกว่าจะได้ context ที่เพียงพอ แทนที่จะพึ่งพา retrieval แบบ static เพียงครั้งเดียว
workshop นี้เน้นให้ผู้เรียนเข้าใจว่า tool แต่ละประเภทมี **trade-off** ที่แตกต่างกัน และไม่มี tool ใดที่เหมาะสมกับทุกสถานการณ์ ซึ่งสอดคล้องกับหัวข้อ blog "shell tool is not a silver bullet"
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
ชุด dependency ที่ระบุใน `requirements.txt` บ่งบอกสถาปัตยกรรมของโปรเจกต์ได้ชัดเจน กล่าวคือ **LangChain** (เวอร์ชัน 1.2.12) ทำหน้าที่เป็น framework หลักสำหรับสร้าง agent และจัดการ tool use โดยใช้ `langchain-core`, `langchain-openai`, `langchain-elasticsearch`, `langchain-community` และ `langchain-experimental` เป็น sub-package ประกอบกัน
ฝั่ง LLM นั้น workshop ใช้ **OpenAI models** ผ่าน **LiteLLM** เป็นค่าเริ่มต้น แต่สามารถเปลี่ยนเป็น LLM ใด ๆ ที่รองรับ tool use ได้ เนื่องจาก LiteLLM ทำหน้าที่เป็น abstraction layer ที่ normalize API ของ model provider ต่าง ๆ
ฝั่ง data store นั้น **Elasticsearch** (เวอร์ชัน 8.19.3) ถูกใช้เป็น vector database และ search engine หลัก โดยรัน instance แบบ local ผ่าน Docker ด้วย script `start-local` ของ Elastic ส่วน **Jina AI** ถูกนำมาใช้ผ่าน API สำหรับงาน embedding และผ่าน CLI `jina-grep-cli` สำหรับการค้นหาบน filesystem
### โครงสร้าง Notebook และเนื้อหาการเรียนรู้
workshop แบ่งออกเป็น 4 notebook ตามลำดับการเรียน โดย `00_prepare_data.ipynb` เป็น notebook เตรียมข้อมูล ทำหน้าที่ index ข้อมูลลง Elasticsearch และจัดเตรียม local filesystem ข้อมูลที่ใช้คือ **ตารางกำหนดการของ AI Engineer Europe Conference** ในรูปแบบ JSON ซึ่งเป็นชุดข้อมูลจริงที่มีความซับซ้อนเพียงพอสำหรับการสาธิต
`01_vanilla_agentic_search.ipynb` นำเสนอ **Vanilla Agentic Search** โดย agent ใช้ **semantic search tool** เพื่อดึงข้อมูลจาก Elasticsearch cluster แบบ local นี่คือรูปแบบพื้นฐานที่สุดของ agentic search ซึ่ง agent ส่ง natural language query แล้วรับ document กลับมาเป็น context
`02_advanced_agentic_search.ipynb` ยกระดับด้วย **ESQL Query execution tool** ซึ่งให้ agent สร้างและรัน query ภาษา ES\|QL (Elasticsearch Query Language) ได้โดยตรง พร้อมกับแนะนำแนวคิด **Elastic Agent Skills** ซึ่งเป็น pre-built skill ที่ขยายความสามารถของ search tool ให้ครอบคลุมการใช้งานที่ซับซ้อนยิ่งขึ้น
`03_agentic_search_with_bash_tool.ipynb` สาธิตการใช้ **Shell tool** สำหรับค้นหาบน local filesystem โดยรวมกับ `jina-grep-cli` ซึ่งเป็น CLI tool ของ Jina AI สำหรับการค้นหาข้อความใน file ต่าง ๆ notebook นี้มีนัยสำคัญในแง่ที่ Leonie ได้เขียน blog ชี้ว่า shell tool แม้จะทรงพลัง แต่ก็ไม่ใช่คำตอบที่ดีที่สุดในทุกสถานการณ์
### การติดตั้งและความต้องการของระบบ
กระบวนการติดตั้งเริ่มจากการสร้าง **Python virtual environment** แล้วติดตั้ง dependency ทั้งหมดผ่าน `pip install -r requirements.txt` จากนั้นต้องตั้งค่า **Elasticsearch** แบบ local ผ่าน Docker โดยใช้ script `start-local` ของ Elastic ซึ่งจะสร้าง container ทั้ง Elasticsearch และ Kibana ขึ้นพร้อมกัน
ด้าน API key นั้น workshop ต้องการ 3 ประเภท ได้แก่ **LLM API key** (สำหรับ OpenAI หรือ provider อื่น), **Jina API key** (ซึ่งสามารถขอใช้ฟรีได้โดยไม่ต้องลงทะเบียน), และ **Elasticsearch credentials** (ที่ได้จากการตั้งค่า local instance) ค่าเหล่านี้ระบุผ่านไฟล์ `.env` ตามรูปแบบใน `.env.example`
### บริบทใน Ecosystem
โปรเจกต์นี้อยู่ในกระแสของ **Context Engineering** ซึ่งเป็นหัวข้อที่ได้รับความสนใจอย่างมากในชุมชน AI Engineering ในปี 2025 เป็นต้นมา เนื่องจากนักพัฒนาเริ่มตระหนักว่าคุณภาพของ context ที่ป้อนให้ LLM มีผลต่อผลลัพธ์มากกว่าการ fine-tune model ในบางกรณี
ในเชิง ecosystem workshop นี้เชื่อมโยงกับ **Elastic Agent Skills** repository ของ Elastic ที่รวบรวม pre-built skill สำหรับ agent อย่างเป็นระบบ รวมถึงสัมพันธ์กับ **LangChain** ซึ่งเป็น framework ที่ใช้สร้าง agentic pipeline และ **Jina AI** ในฐานะผู้ให้บริการ embedding และ search infrastructure
เมื่อเทียบกับ workshop หรือ tutorial RAG ทั่วไปที่มักเน้นเพียง pipeline การดึงข้อมูลแบบ static โปรเจกต์นี้มีจุดโดดเด่นตรงที่ชี้ให้เห็นว่า **ความสามารถในการเลือก tool** และ **การประเมิน trade-off** ระหว่าง semantic search, structured query, และ filesystem search เป็นทักษะสำคัญที่วิศวกร AI ในยุคปัจจุบันต้องเข้าใจอย่างลึกซึ้ง
