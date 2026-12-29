---
url: "https://github.com/The-Pocket/PocketFlow"
displayName: "PocketFlow"
category: "AI-Agent :: Frameworks & Platforms"
tags:
  - "llm-frameworks"
  - "ai-agents"
  - "multi-agent"
  - "minimalist"
summary: "100-line minimalist LLM framework"
addedDate: "2026-04-29"
---

### PocketFlow คืออะไร

**PocketFlow** เป็น open-source framework สำหรับพัฒนาระบบ LLM (Large Language Model) ที่ถูกออกแบบโดยยึดหลักความเรียบง่ายเป็นแกนกลาง ซึ่งแตกต่างอย่างสิ้นเชิงจาก framework กระแสหลักอย่าง LangChain หรือ CrewAI โดย codebase ทั้งหมดของ framework นี้ถูกบรรจุไว้ใน **source code เพียง 100 บรรทัด** โดยไม่มี dependency ภายนอกใดๆ และไม่ผูกมัดกับ vendor รายใดทั้งสิ้น ผลลัพธ์คือ package มีขนาดเพียง 56KB เทียบกับ LangChain ที่มีขนาดกว่า 166MB และ CrewAI ที่เกิน 173MB
tagline อย่างเป็นทางการของโปรเจกต์คือ "Let Agents build Agents" ซึ่งสะท้อนแนวคิดหลักว่า framework นี้ถูกออกแบบมาให้ง่ายพอที่ AI agents เช่น Cursor AI จะสามารถอ่าน เข้าใจ และเขียนโค้ดบน framework นี้ได้โดยอัตโนมัติ

---

### ผู้พัฒนาและที่มา

โปรเจกต์นี้พัฒนาโดยองค์กร **The-Pocket** บน GitHub โดยมี Zachary Huang (GitHub: zachary62) เป็น contributor หลัก ปัจจุบันมี contributors รวม 23 คน และได้รับความนิยมอย่างรวดเร็ว โดยมี stars บน GitHub ถึง **10,100+ ดาว** และมี forks มากกว่า **1,100 ครั้ง** ซึ่งถือเป็นตัวชี้วัดที่แข็งแกร่งสำหรับ framework ที่เพิ่งเกิดขึ้นมาในระยะเวลาไม่นาน โปรเจกต์อยู่ภายใต้สัญญาอนุญาต **MIT License** ซึ่งอนุญาตให้นำไปใช้งานในเชิงพาณิชย์ได้โดยไม่มีข้อจำกัด

---

### สถาปัตยกรรมและแนวคิดหลัก

หัวใจของ PocketFlow คือ **Graph-based abstraction** โดยมองกระบวนการทำงานของ LLM ทั้งหมดเป็น directed graph ที่ประกอบด้วยองค์ประกอบพื้นฐานสามประการ ได้แก่ **Node**, **Flow** และ **Shared Store**
**Node** ทำหน้าที่เป็นหน่วยการประมวลผลย่อย แต่ละ node รับผิดชอบงานชิ้นเดียวที่ชัดเจน เช่น การเรียก LLM, การดึงข้อมูลจากฐานข้อมูล, หรือการประมวลผลผลลัพธ์ โดยภายใน node หนึ่งๆ มีวงจรการทำงานสามขั้นตอน คือ `prep` (เตรียมข้อมูล), `exec` (ประมวลผลหลัก) และ `post` (จัดการผลลัพธ์)
**Flow** ทำหน้าที่เชื่อม node เข้าด้วยกันผ่าน **Actions** ซึ่งก็คือ labeled edges ในกราฟ ทิศทางการไหลของข้อมูลขึ้นอยู่กับผลลัพธ์ที่ node ส่งออกมา เช่น action "approve" อาจนำไปสู่ node ถัดไปที่แตกต่างกับ action "reject" ทำให้สามารถสร้างเส้นทางการตัดสินใจที่ซับซ้อนได้ภายใน graph เดียว
**Shared Store** ทำหน้าที่เป็น dictionary กลางที่ทุก node ภายใน flow สามารถอ่านและเขียนได้ร่วมกัน ซึ่งเป็นกลไกการสื่อสารระหว่าง node โดยไม่ต้องส่งข้อมูลผ่าน argument โดยตรง แนวทางนี้ทำให้ node แต่ละตัวมีความเป็น stateless ในตัวเอง แต่ยังสามารถแบ่งปัน context ร่วมกันได้
นอกจากนี้ framework ยังรองรับ **Batch Node/Flow** สำหรับงานที่ต้องประมวลผลข้อมูลจำนวนมาก, **Async Node/Flow** สำหรับการรอ asynchronous tasks และ **Parallel Node/Flow** สำหรับงาน I/O-bound ที่ต้องการ throughput สูง

---

### Design Patterns ที่รองรับ

PocketFlow ไม่ได้ implement design patterns เหล่านี้ไว้ล่วงหน้าในตัว framework แต่แสดงให้เห็นว่า graph abstraction พื้นฐาน 100 บรรทัดนั้น **เพียงพอที่จะสร้างทุก pattern** ด้วยตนเอง ได้แก่:
**Agent pattern** ให้ LLM ตัดสินใจว่าจะใช้ tool ใด และวนซ้ำจนกว่างานจะสำเร็จ โดย node แต่ละตัวรับบทบาทเป็น reasoning step และ action ในกราฟทำหน้าที่เป็น branch ไปยัง tool ต่างๆ
**Workflow pattern** เชื่อมต่อ node หลายตัวเป็น pipeline เช่น outline → draft → style ซึ่งเหมาะกับงานที่มีลำดับขั้นตอนชัดเจน
**RAG (Retrieval-Augmented Generation) pattern** แยก node สำหรับการ embed query, ค้นหาใน vector database และ generate คำตอบออกจากกัน ทำให้ควบคุมแต่ละขั้นตอนได้อย่างอิสระ
**Map-Reduce pattern** ใช้ BatchNode ในการกระจายงานไปประมวลผลพร้อมกัน แล้วรวบรวมผลลัพธ์ใน reduce step ซึ่ง PocketFlow รายงานว่าให้ความเร็วเพิ่มขึ้น 3-8 เท่าในบางกรณี
**Multi-Agent pattern** สร้างระบบที่ agent หลายตัวสื่อสารกันแบบ asynchronous ผ่าน shared store หรือ message queue

---

### ฟีเจอร์เด่นและจุดยืนในการออกแบบ

จุดยืนที่น่าสังเกตของ PocketFlow คือการตัดสินใจ **ไม่รวม utility functions ใดๆ ไว้ใน framework** ซึ่งรวมถึง LLM wrapper, embedding client, vector database client, และ web search client ทีมพัฒนาให้เหตุผลสามประการหลัก ได้แก่ ความไม่เสถียรของ vendor API ที่เปลี่ยนแปลงบ่อย, ความต้องการความยืดหยุ่นในการเลือก vendor หรือ self-hosted model และการเพิ่มประสิทธิภาพเฉพาะทางเช่น prompt caching ที่ทำได้ง่ายกว่าเมื่อไม่มี abstraction ซ้อนทับ framework จึงให้ **code examples** แทน โดยผู้ใช้นำไปปรับแต่งเองตามความต้องการ
แนวทางการพัฒนาที่ทีมส่งเสริมคือ **Agentic Coding** ซึ่งหมายถึงกระบวนการที่มนุษย์ออกแบบสถาปัตยกรรมของ agent system ในระดับสูง แล้วให้ AI agents อย่าง Cursor AI เป็นผู้เขียน implementation code ซึ่งเป็นไปได้เพราะ framework มีขนาดเล็กพอที่ AI จะ fit ทั้งหมดลงใน context window และเข้าใจโครงสร้างได้ทั้งหมด

---

### การติดตั้งและการใช้งาน

การติดตั้ง PocketFlow ทำได้สองวิธี วิธีแรกผ่าน pip ด้วยคำสั่ง `pip install pocketflow` และวิธีที่สองคือการ copy source code ทั้งหมดซึ่งมีเพียง 100 บรรทัดไปไว้ในโปรเจกต์โดยตรง ซึ่งวิธีหลังมีประโยชน์ในกรณีที่ต้องการ modify หรือ debug framework ในระดับลึก
repository มาพร้อมกับ **cookbook** ที่รวม tutorial ครอบคลุมตั้งแต่ระดับ beginner จนถึง advanced เช่น basic chatbot, structured output extraction, research agent, RAG pipeline, multi-agent coordination, Text2SQL, voice chat (ผ่าน VAD/STT/TTS) และ WebSocket streaming รวมถึงการ integrate กับ **MCP (Model Context Protocol)** และ **A2A (Agent-to-Agent) protocol** ซึ่งเป็น standard การสื่อสารระหว่าง agent ที่กำลังเติบโตในวงการ

---

### บริบทใน Ecosystem และการเปรียบเทียบ

ใน ecosystem ของ LLM frameworks ในปัจจุบัน PocketFlow วางตัวเองในตำแหน่งที่ตรงข้ามกับ LangChain อย่างชัดเจน โดย LangChain มี abstraction จำนวนมาก, wrapper สำหรับ vendor หลายสิบราย และ codebase ขนาด 405,000 บรรทัด ในขณะที่ PocketFlow เชื่อว่า **graph abstraction เพียงชั้นเดียวเพียงพอ** สำหรับทุก use case ของ LLM application
โปรเจกต์ยังขยาย ecosystem ออกไปสู่หลายภาษาโปรแกรมมิ่ง ได้แก่ TypeScript, Java, C++, Go, Rust และ PHP โดยแต่ละภาษาเป็น repository แยกต่างหาก ซึ่งแสดงให้เห็นว่าแนวคิด graph-based LLM abstraction นี้ไม่ได้ผูกกับ Python โดยเฉพาะ
ในบริบทของ **Agentic AI** ที่กำลังขยายตัว โดยเฉพาะการออกแบบระบบที่ agents หลายตัวทำงานร่วมกัน PocketFlow นำเสนอ minimal surface area ที่ทำให้นักพัฒนาและ AI agents เข้าใจ execution path ได้อย่างโปร่งใส ซึ่งเป็นคุณสมบัติที่มีความสำคัญมากขึ้นเรื่อยๆ เมื่อ agentic systems มีความซับซ้อนและต้องการ debuggability ที่ดี