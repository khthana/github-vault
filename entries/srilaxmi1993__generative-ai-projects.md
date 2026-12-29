---
url: "https://github.com/SriLaxmi1993/Generative-AI-Projects"
displayName: "Generative AI Projects"
category: "AI-Agent :: Learning & Resources"
tags:
  - "tutorials"
  - "multi-agent"
  - "agentic-rag"
  - "langgraph"
  - "autogen"
  - "low-code"
summary: "รวมโปรเจกต์ตัวอย่างสำหรับผู้เริ่มต้นเรียนรู้การสร้าง AI agent และผลิตภัณฑ์ Generative AI ด้วยการลงมือทำ ครอบคลุม single-agent, multi-agent, agentic RAG, MCP และ n8n"
addedDate: "2026-12-29"
---

**Generative AI Projects** เป็น repository ที่รวบรวมโปรเจกต์ตัวอย่างสำหรับเรียนรู้การสร้างผลิตภัณฑ์ **Generative AI** และ **AI agent** ด้วยการลงมือทำ โดยเน้นการปฏิบัติมากกว่าทฤษฎี แต่ละ folder เป็นโปรเจกต์ที่ศึกษาแยกกันได้ ครอบคลุมตั้งแต่ agent เดี่ยว ระบบ **multi-agent** และ **agentic RAG** ไปจนถึง agent แบบ low-code บน **n8n** เนื้อหาออกแบบสำหรับผู้เริ่มต้นและไม่ต้องมีความรู้ด้าน machine learning เชิงลึกมาก่อน

## ผู้จัดทำ

จัดทำโดย **Sri Laxmi** ซึ่งระบุตำแหน่งของตนว่าเป็น AI Product Manager ที่มีประสบการณ์สร้างและขยายผลิตภัณฑ์ Generative AI และเป็นผู้สร้าง Product Management Interview Expert GPT เป้าหมายของ repository คือช่วยให้ผู้เรียนพัฒนาทักษะด้าน GenAI ผ่านโปรเจกต์ที่ใช้งานได้จริง และเปิดรับ pull request จากผู้อื่น

## เนื้อหาและการจัดหมวด

โปรเจกต์ทั้งหมดอยู่ภายใต้ folder `agents/` และแบ่งตามลักษณะของงานได้ดังนี้

- **พื้นฐานของ agent:** Travel Agent แบบ single agent แสดงวิธีที่ agent หนึ่งตัววางแผนและตอบสนอง รวมถึงแนวคิดเรื่อง reasoning loop
- **งานวิจัยตลาดและคู่แข่ง:** Competitor Analysis Agent สรุปจุดแข็ง จุดอ่อน และการวางตำแหน่งของคู่แข่งในรูปแบบ structured output ส่วน Market Research Agent ทำงานวิจัยตลาด วิเคราะห์แนวโน้ม และสรุปข้อค้นพบโดยอัตโนมัติ
- **งานบริการลูกค้า:** Customer Support Agent ใช้ workflow ของ **LangGraph** จำแนกคำถามเป็นด้านเทคนิค การเรียกเก็บเงิน และเรื่องทั่วไป วิเคราะห์ sentiment ส่งคำถามไปยังส่วนที่รับผิดชอบ และส่งต่อกรณีที่มี sentiment เชิงลบให้เจ้าหน้าที่
- **ข่าวและสื่อ:** News TL;DR Agent ดึงข่าวจาก NewsAPI อ่านเนื้อหาจากหน้าเว็บด้วย web scraping แล้วสร้างบทสรุปสั้น โดยใช้ LangGraph ร่วมกับ async processing และการเรียก LLM พร้อมกันหลายรายการ ส่วน YouTube Trend Analysis Agent ดึงข้อมูลจาก YouTube มาวิเคราะห์แนวโน้ม
- **การถามตอบจากเอกสาร:** Agentic RAG ใช้ **LangChain** ผสาน LLM กับ vector search เพื่อตอบคำถามจากเอกสาร ครอบคลุมแนวคิดเรื่อง embeddings และ vector database
- **ระบบ multi-agent:** MCP Powered Travel Agent ให้ agent หลายตัวประสานงานและใช้เครื่องมือร่วมกันเพื่อวางแผนการเดินทาง ส่วน Research Team AutoGen ใช้ group chat ของ **AutoGen** ที่แบ่งบทบาทเป็น Admin, Planner, Developer, Executor และ QA กำหนดกฎการสลับผู้พูดอย่างชัดเจน และแสดงลำดับการโต้ตอบของ agent เป็นกราฟ
- **งานเฉพาะทางและ low-code:** Personal Finance Agent ช่วยทำความเข้าใจรายจ่ายและให้ข้อมูลเชิงลึกทางการเงิน ส่วน n8n Agents เป็นกลุ่ม agent ที่สร้างด้วย workflow ของ n8n

README เสนอลำดับการเรียนสำหรับผู้เริ่มต้น โดยเริ่มจาก Travel Agent แบบ single agent ตามด้วย Customer Support, Market Research, Competitor Analysis และ News TL;DR จากนั้นจึงไปสู่ Agentic RAG, Travel Agent แบบ multi-agent ที่ใช้ MCP, Research Team AutoGen และ n8n Agents ตามลำดับ

วิธีเรียนที่แนะนำคือ clone repository แล้วเลือกศึกษาทีละ folder อ่าน code ควบคู่กับ prompt รันโปรเจกต์ จากนั้นทดลองแก้ไข prompt และ logic เพื่อสังเกตผลที่เปลี่ยนไป

## เหมาะกับใคร

กลุ่มเป้าหมายที่ README ระบุไว้ ได้แก่ ผู้เริ่มต้นด้าน Generative AI, **product manager** ที่ต้องการเข้าใจ GenAI และ AI agent, นักพัฒนาที่เริ่มทำงานกับ LLM, RAG และ agent ตลอดจนผู้ที่ต้องการโปรเจกต์ที่รันได้จริง ผู้เรียนจะได้เห็นบทบาทของ LLM ในผลิตภัณฑ์จริง การทำงานของ RAG และวิธีที่ agent ใช้เครื่องมือ API และ workflow รวมถึงมุมมองการคิดแบบผู้สร้างผลิตภัณฑ์ GenAI

## บริบทในระบบนิเวศ

repository นี้อยู่ในกลุ่มแหล่งเรียนรู้การสร้าง AI agent จากตัวอย่าง โดยมีทางเลือกที่ใกล้เคียงกันดังนี้

- [AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners) มุ่งไปที่ผู้เริ่มต้นเช่นกัน แต่จัดเป็นหลักสูตรของ Microsoft ที่มีบทเรียนต่อเนื่องและให้ทั้งทฤษฎีกับแนวปฏิบัติ ขณะที่ Generative AI Projects จัดเนื้อหาเป็นโปรเจกต์แยกตามกรณีใช้งาน
- [Awesome LLM Apps](https://github.com/Shubhamsaboo/awesome-llm-apps) รวบรวมแอปพลิเคชันตัวอย่างด้าน RAG, AI agent และ multi-agent เช่นเดียวกัน แต่มีจำนวนและหมวดหมู่กว้างกว่ามาก รวมถึงงานด้านเสียงและ multimodal
- [AI-Agents-Projects-Tutorials](https://github.com/MARKTECHPOST-AI-MEDIA-INC/AI-Agents-Projects-Tutorials) เน้น Jupyter Notebook ที่เชื่อมกับบทความอธิบาย และครอบคลุมตั้งแต่ระดับเริ่มต้นถึงระดับ production รวมถึงหัวข้อ AI/ML อื่นนอกเหนือจาก agent