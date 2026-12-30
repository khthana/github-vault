---
url: "https://github.com/ashishpatel26/500-AI-Agents-Projects"
displayName: "500+ AI Agent Projects & Use Cases"
category: "AI-Agent :: Learning & Resources"
tags:
  - "awesome-list"
  - "agent-frameworks"
  - "multi-agent"
  - "langgraph"
  - "autogen"
  - "use-cases"
summary: "แหล่งรวมโปรเจกต์และ use case ของ AI agent จัดตามอุตสาหกรรมและ framework (LangGraph, CrewAI, AutoGen, Agno) พร้อมลิงก์ไปยังโค้ด open-source และตัวอย่าง agent ที่รันได้ ใช้หาแนวคิด ศึกษาตัวอย่าง และเลือก framework"
addedDate: "2026-12-30"
---

**500+ AI Agent Projects & Use Cases** คือ repository ที่คัดสรรและรวบรวมโปรเจกต์ บทเรียน และ use case ของ **AI agent** จากหลายอุตสาหกรรม เช่น การแพทย์ การเงิน การศึกษา และ cybersecurity เนื้อหาประกอบด้วยลิงก์ไปยังโปรเจกต์ open-source ภายนอก หน้าอธิบาย use case รายอุตสาหกรรม และตัวอย่าง agent ที่รันได้ภายใน repository เอง จุดประสงค์คือแสดงให้เห็นว่า AI agent นำไปใช้กับงานจริงแบบใดได้บ้าง และชี้ไปยังโค้ดที่ใช้เป็นจุดเริ่มต้นในการพัฒนา

## ผู้จัดทำ

Repository อยู่ภายใต้บัญชี GitHub ชื่อ **ashishpatel26** เผยแพร่ด้วยสัญญาอนุญาต **MIT** และเปิดรับการมีส่วนร่วมจากชุมชน ทั้งการเพิ่ม agent ที่รันได้ การเพิ่มลิงก์ในตาราง การแก้ลิงก์เสีย และการปรับปรุงเอกสาร โดยมีข้อกำหนดของการส่งผลงานอยู่ใน `CONTRIBUTION.md`

## เนื้อหาและการจัดหมวด

เนื้อหาเข้าถึงได้จากสองมุมหลัก คือตามอุตสาหกรรมและตาม framework โดยมีตัวอย่างที่รันได้และคอร์สแยกไว้ในโฟลเดอร์ของตนเอง

**Use case รายอุตสาหกรรม** แต่ละอุตสาหกรรมมีหน้าของตนเอง ครอบคลุมตั้งแต่ Healthcare, Banking & Lending, Legal & Compliance และ Manufacturing ไปจนถึง Agriculture & Food, Telecom & Networks และ Software & DevOps แต่ละ use case อธิบายขั้นตอนการทำงานในปัจจุบัน หลักฐานประกอบ การออกแบบ agent และโปรเจกต์ open-source ที่เกี่ยวข้องหากพบ พร้อมระบุว่าตัวเลขที่อ้างถึงผ่านการตรวจสอบแล้วหรือไม่ ตัวเลขที่ยืนยันไม่ได้จะถูกนำออกและกำกับรายการนั้นว่า "Unconfirmed"

**โปรเจกต์ open-source ตามอุตสาหกรรม** เป็นตารางที่ระบุชื่อ อุตสาหกรรม คำอธิบายสั้น และลิงก์ไปยัง repository ต้นทาง ตัวอย่างเช่น MedRAX สำหรับการอ่านภาพเอกซเรย์ทรวงอก TradingAgents สำหรับการวิเคราะห์และตัดสินใจซื้อขาย และ OpenSRE สำหรับการสืบสวน incident

**ตัวอย่างตาม framework** แบ่งเป็นสี่กลุ่ม

- **CrewAI:** งานอัตโนมัติทางธุรกิจแบบ role-based เช่น การตอบอีเมล การให้คะแนน lead การสรรหาบุคลากร และการวางแผนการเดินทาง
- **AutoGen:** notebook ด้านการสร้างและรันโค้ด, group chat, sequential chat, nested chat, การใช้ tools, multimodal agent และการประเมินผล
- **Agno:** agent ขนาดเล็กสำหรับงานวิจัย การเงิน และการค้นหาผ่าน MCP
- **LangGraph:** workflow แบบ stateful เช่น hierarchical agent teams, plan-and-execute, reflection และ RAG หลายรูปแบบ ได้แก่ Adaptive RAG, Agentic RAG, Corrective RAG และ Self-RAG

**ตารางเปรียบเทียบ framework** เทียบ LangGraph, CrewAI, AutoGen, Agno และ LlamaIndex ในด้านงานที่เหมาะสม ความซับซ้อน และการรองรับ multi-agent, streaming และ local LLM พร้อมแนวทางเลือกโดยย่อ คือ Agno หรือ CrewAI สำหรับผู้เริ่มต้น LangGraph สำหรับ stateful graph และ RAG, AutoGen สำหรับ agent ที่เขียนโค้ดหรือทำวิจัย และ LlamaIndex สำหรับ document pipeline ระดับองค์กร

**ตัวอย่างที่รันได้** อยู่ในโฟลเดอร์ `agents/` แต่ละตัวแยกเป็นอิสระจากกัน มี `requirements.txt` และ `.env.example` ของตนเอง การใช้งานจึงทำได้โดย clone repository เข้าไปยังโฟลเดอร์ของ agent ที่ต้องการ ติดตั้ง dependency ใส่ API key แล้วรัน `agent.py` โดยไม่ต้องตั้งค่าทั้ง repository

**คอร์ส** อยู่ในโฟลเดอร์ `crewai_mcp_course/`

## เหมาะกับใคร

README ระบุกลุ่มเป้าหมายไว้สี่กลุ่ม ได้แก่ **นักพัฒนา** ที่กำลังสร้าง AI agent ตัวแรกหรือตัวถัดไป **นักวิจัย** ที่สำรวจภาพรวมของวงการ **ทีมงาน** ที่ประเมิน framework เพื่อใช้ใน production และ **นักศึกษา** ที่เรียนรู้สถาปัตยกรรมของ agent จากตัวอย่างจริง

## บริบทในระบบนิเวศ

จุดเน้นของ repository นี้คือการจับคู่ปัญหาของแต่ละอุตสาหกรรมกับแนวทางออกแบบ agent และโค้ดที่มีอยู่แล้ว ซึ่งต่างจากแหล่งรวมอื่นในกลุ่มใกล้เคียงกันดังนี้

- [Awesome LLM Apps](https://github.com/Shubhamsaboo/awesome-llm-apps) เก็บ source code ของแอปพลิเคชันที่นำไปรันได้ไว้ใน repository เป็นหลัก และครอบคลุมแอป LLM ในวงกว้าง ทั้ง RAG, multi-agent, voice และ multimodal
- [AI-Agents-Projects-Tutorials](https://github.com/MARKTECHPOST-AI-MEDIA-INC/AI-Agents-Projects-Tutorials) เน้น Jupyter Notebook ที่จัดตามหัวข้อทางเทคนิค เช่น memory, reasoning และการสื่อสารระหว่าง agent พร้อมบทความอธิบายประกอบ
- [Awesome AI Agents 2026](https://github.com/caramaschiHG/awesome-ai-agents-2026) เป็นดัชนีของผลิตภัณฑ์ framework และเครื่องมือ จึงเหมาะกับการเลือกเครื่องมือมากกว่าการหาตัวอย่าง use case