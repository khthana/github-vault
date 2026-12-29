---
url: "https://github.com/dair-ai/Prompt-Engineering-Guide"
displayName: "Prompt Engineering Guide"
category: "LLM :: Learning & Resources"
tags:
  - "prompt-engineering"
  - "guide"
  - "context-engineering"
  - "ai-agents"
summary: "รวบรวมองค์ความรู้ด้าน prompt engineering สำหรับ LLM"
addedDate: "2026-05-19"
---

**Prompt Engineering Guide** เป็นโปรเจกต์ open-source ที่รวบรวมองค์ความรู้ด้าน **prompt engineering** สำหรับ Large Language Models (LLMs) ไว้อย่างเป็นระบบ ครอบคลุมตั้งแต่พื้นฐานการออกแบบ prompt ไปจนถึงเทคนิคขั้นสูง ได้แก่ **Retrieval-Augmented Generation (RAG)**, **AI Agents**, และ **Context Engineering** โปรเจกต์นี้ปรากฏบน GitHub เป็นครั้งแรกในเดือนธันวาคม 2022 และได้รับความสนใจจากชุมชนวิจัยและนักพัฒนาจนขึ้นอันดับ 1 บน Hacker News ในเดือนกุมภาพันธ์ 2023 ณ ปัจจุบันมียอดดาว (stars) มากกว่า **70,000** และ forks กว่า **7,500** นับเป็นหนึ่งใน repository ที่ได้รับการอ้างอิงมากที่สุดในสาขา generative AI
### ผู้พัฒนาและองค์กร
โปรเจกต์นี้ริเริ่มและดูแลโดย **Elvis Saravia** ในนามขององค์กร **DAIR.AI** (Democratizing AI Research) ซึ่งมีพันธกิจในการทำให้งานวิจัยด้าน AI เข้าถึงได้สำหรับทุกคน ปัจจุบันมีผู้ร่วมพัฒนา (contributors) รวมกว่า **193 คน** จากทั่วโลก นอกจากนี้ DAIR.AI ยังเปิดให้บริการ **DAIR.AI Academy** ซึ่งเป็นแพลตฟอร์มคอร์สออนไลน์แบบ self-paced ที่ต่อยอดจากเนื้อหาใน repository นี้ โดยครอบคลุมหัวข้อ prompt engineering, context engineering, และ AI Agents
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์นี้ถูกสร้างในรูปแบบของ **documentation website** โดยใช้ชุดเทคโนโลยีดังนี้
**Next.js** คือ React-based framework หลักที่ใช้สร้างเว็บไซต์ โดยมีไฟล์ `next.config.js` และ `next-env.d.ts` เป็นส่วนกำหนดค่า ร่วมกับ **Nextra** ซึ่งเป็น documentation theme สำหรับ Next.js ทำให้โครงสร้างหน้าเว็บสามารถสร้างจากไฟล์ **MDX** (Markdown + JSX) ได้โดยตรง ภาษาหลักที่ใช้ในโปรเจกต์คือ **MDX** (ประมาณ 94.8%) ตามด้วย **Jupyter Notebook** (4%) สำหรับ code examples และ **TypeScript** (1.1%) สำหรับ component และ configuration
การจัดการ package ใช้ **pnpm** เป็น package manager และ **middleware.js** ทำหน้าที่จัดการ routing สำหรับหลายภาษา ไฟล์ `theme.config.tsx` กำหนดหน้าตาและพฤติกรรมของ Nextra theme โครงสร้าง directory แบ่งออกเป็น `pages/` (เนื้อหาหลัก), `components/` (React components), `notebooks/` (Jupyter notebooks), `lecture/` (สไลด์บรรยาย), `guides/` และ `ar-pages/` (Arabic locale)
### เนื้อหาและฟีเจอร์หลัก
เนื้อหาของโปรเจกต์ครอบคลุมหมวดหมู่หลักหลายส่วน
**Prompting Techniques** คือแกนกลางของโปรเจกต์ ครอบคลุมเทคนิคที่มีฐานงานวิจัยรองรับ ไล่ตั้งแต่ **Zero-Shot Prompting** และ **Few-Shot Prompting** ขั้นพื้นฐาน ไปจนถึงเทคนิคขั้นสูงอย่าง **Chain-of-Thought (CoT) Prompting** ที่กระตุ้นให้โมเดลแสดงขั้นตอนการคิดก่อนตอบ, **Tree of Thoughts (ToT)** ที่ขยายแนวคิด CoT ให้ครอบคลุมการสำรวจหลาย reasoning paths พร้อมกัน, **ReAct** (Reasoning + Acting) ที่ผสาน reasoning กับ tool use, **Reflexion** ที่ให้โมเดลสะท้อนและแก้ไข output ของตนเอง และ **Meta Prompting** ที่ใช้ LLM ในการออกแบบ prompt สำหรับ LLM อื่น
**AI Agents** เป็นหมวดหมู่ใหม่ที่ถูกเพิ่มเข้ามา ครอบคลุมสถาปัตยกรรมของ agent, ความแตกต่างระหว่าง AI Workflows กับ AI Agents, **Context Engineering** ซึ่งเป็นแนวคิดที่กำลังได้รับความสนใจสูง ว่าด้วยการจัดการ information ที่ส่งเข้าสู่ context window ของโมเดลอย่างมีประสิทธิภาพ รวมถึง **Function Calling** และ **Deep Agents**
**Prompt Hub** คือส่วนที่รวบรวม prompt templates พร้อมใช้งาน แยกตามหมวดหมู่ ได้แก่ classification, coding, creativity, evaluation, information extraction, mathematics, question answering, reasoning, text summarization, truthfulness และ adversarial prompting ซึ่งรวมถึง prompt injection, prompt leaking และ jailbreaking
**Models** คือส่วนที่รวบรวมคู่มือการใช้งาน prompt engineering เฉพาะสำหรับ LLM แต่ละรุ่น เช่น GPT-4, ChatGPT, Claude 3, Gemini, LLaMA 3, Mistral, Mixtral, Grok-1 และ Phi-2 ซึ่งแต่ละโมเดลมีพฤติกรรมและข้อจำกัดที่แตกต่างกัน
**Risks & Misuses** ครอบคลุมประเด็นด้านความปลอดภัยและความน่าเชื่อถือ ได้แก่ adversarial prompting, factuality และ biases ที่อาจเกิดขึ้นจากการใช้ LLM
นอกจากนี้ยังมี **Notebooks** ซึ่งเป็น Jupyter notebooks ที่ใช้ประกอบการเรียน, **Lecture** ที่ประกอบด้วย video บรรยาย 1 ชั่วโมงพร้อม slides และ code notebook, และรายการ **Papers** ที่รวบรวมงานวิจัยด้าน prompt engineering แยกตามหมวด overviews, approaches, applications และ collections
### การรองรับหลายภาษา
โปรเจกต์รองรับการแปลเนื้อหาใน **13 ภาษา** ผ่านการมีส่วนร่วมของชุมชน โดยมีโครงสร้าง locale-based routing ที่จัดการผ่าน middleware.js และ directory เฉพาะสำหรับบางภาษา เช่น `ar-pages/` สำหรับภาษาอาหรับ
### การติดตั้งเพื่อรันในเครื่อง
สำหรับผู้ที่ต้องการรัน documentation website ในเครื่องท้องถิ่น ต้องการ **Node.js เวอร์ชัน 18.0.0 ขึ้นไป** จากนั้นติดตั้ง **pnpm** แล้วรันคำสั่ง `pnpm i next react react-dom nextra nextra-theme-docs` เพื่อติดตั้ง dependencies และใช้คำสั่ง `pnpm dev` เพื่อเปิด development server เว็บไซต์จะพร้อมใช้งานที่ `http://localhost:3000/`
### บริบทใน Ecosystem ที่เกี่ยวข้อง
โปรเจกต์นี้อยู่ในศูนย์กลางของ ecosystem ด้าน **generative AI** และ **LLM application development** โดยมีความเชื่อมโยงกับหลายส่วน ในด้านงานวิจัย เนื้อหาในโปรเจกต์อ้างอิงงานวิจัยที่มีผลกระทบสูงจากองค์กรอย่าง Google, OpenAI, Meta, Mistral AI และสถาบันการศึกษาต่างๆ ทำให้ทำหน้าที่เป็น **living survey** ของสาขา ในด้านการพัฒนาแอปพลิเคชัน เนื้อหาด้าน RAG, Function Calling, Context Caching และ AI Agents เชื่อมโยงโดยตรงกับ framework และเครื่องมือที่นักพัฒนาใช้งานจริง เช่น LangChain, LlamaIndex และ OpenAI API ในด้านการศึกษา โปรเจกต์นี้ถูกนำไปใช้โดยสถาบันการศึกษาและองค์กรต่างๆ จนมียอดผู้เรียนสะสมเกิน **3 ล้านคน** ภายในต้นปี 2024 และยังได้รับการกล่าวถึงในสื่อชั้นนำอย่าง Wall Street Journal และ Forbes
ในส่วนของการอ้างอิงทางวิชาการ โปรเจกต์มีไฟล์ `CITATION.cff` สำหรับการอ้างอิงในรูปแบบ BibTeX ซึ่งแสดงให้เห็นว่าผู้สร้างตั้งใจให้โปรเจกต์นี้ถูกอ้างอิงในงานวิจัยได้อย่างเป็นทางการ โดยเผยแพร่ภายใต้ **MIT License** ทำให้สามารถนำไปใช้ต่อยอดได้อย่างเสรี
