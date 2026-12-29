---
url: "https://github.com/Sumanth077/Hands-On-AI-Engineering"
displayName: "Hands-On AI Engineering"
category: "LLM :: Learning & Resources"
tags:
  - "ai-engineering"
  - "tutorials"
  - "ai-agents"
summary: "รวบรวมตัวอย่างแอปพลิเคชัน AI เชิงปฏิบัติไว้ในที่เดียว"
addedDate: "2026-04-30"
---

**Hands-On AI Engineering** คือ repository สาธารณะบน GitHub ที่รวบรวมตัวอย่างแอปพลิเคชัน AI เชิงปฏิบัติไว้ในที่เดียว จัดทำโดย **Sumanth P** (GitHub handle: Sumanth077) นักพัฒนาที่เชี่ยวชาญด้าน AI Engineering และ LLM applications โดยมีจุดประสงค์หลักเพื่อแสดงให้เห็นแนวทางการสร้างระบบ AI ที่พร้อมใช้งานจริงในระดับ production บน repository นี้มีตัวอย่างที่ครอบคลุมตั้งแต่ **Agentic RAG**, **Multi-Agent Systems** ไปจนถึง **Vision RAG** ซึ่งสะท้อนให้เห็นทิศทางที่สำคัญที่สุดของ AI Engineering ในปัจจุบัน ณ เวลาที่เขียนบทความนี้ repository ดังกล่าวได้รับ star มากกว่า 1,000 ครั้ง และมียอด fork สูงถึง 336 ครั้ง ซึ่งบ่งชี้ถึงความนิยมและประโยชน์ในวงกว้างของชุมชนนักพัฒนา
### ผู้พัฒนาและบริบทการสร้าง
Sumanth P เป็นนักพัฒนาที่มีพื้นฐานแข็งแกร่งด้าน LLM engineering และ AI infrastructure โดยบนโปรไฟล์สาธารณะของเขาปรากฏประสบการณ์เกี่ยวกับ fine-tuning, model serving, และการออกแบบ RAG pipelines สำหรับระบบขนาดใหญ่ นอกจาก Hands-On AI Engineering แล้ว เขายังดูแล repository ชื่อ `ai-engineering-toolkit` ซึ่งรวบรวมไลบรารีและ framework กว่า 100 รายการสำหรับ LLM engineers ด้วย กล่าวได้ว่าโปรเจกต์นี้สะท้อนแนวคิดของนักพัฒนาที่ต้องการถ่ายทอดองค์ความรู้เชิงปฏิบัติออกมาในรูปของ working code ที่ผู้อื่นสามารถนำไปต่อยอดได้ทันที
### สถาปัตยกรรมและโครงสร้างโปรเจกต์
repository นี้ไม่ได้เป็น monolithic application แต่มีโครงสร้างแบบ **multi-project collection** โดยแต่ละ subdirectory คือโปรเจกต์ standalone ที่มีแนวคิดและ stack ของตัวเอง ทุกส่วนเขียนด้วย **Python 100%** ซึ่งเป็นภาษาหลักของระบบนิเวศ LLM ในปัจจุบัน โครงสร้างที่ปรากฏบน repository ประกอบด้วย 5 โปรเจกต์หลัก ได้แก่
- `agentic_rag_with_o-3-mini_and_duckduckgo`
- `agentic_rag_with_qwen_and_firecrawl`
- `finagent`
- `multi_agent_financial_analyst`
- `vision_rag`
แนวทางนี้ทำให้ผู้ศึกษาสามารถเลือกเจาะลึกเฉพาะหัวข้อที่สนใจได้โดยตรง โดยไม่ต้องพึ่งพา codebase ส่วนอื่นในระบบ
### รายละเอียดโปรเจกต์ย่อยแต่ละส่วน
### Agentic RAG with o3-mini and DuckDuckGo
โปรเจกต์นี้สาธิตการสร้างระบบ **Agentic RAG** โดยใช้ **OpenAI o3-mini** ซึ่งเป็น reasoning model รุ่นใหม่ที่เน้นความสามารถด้านการวิเคราะห์เชิงตรรกะและความคุ้มทุนเชิงคำนวณ ร่วมกับ **DuckDuckGo Search API** เป็น external tool สำหรับค้นหาข้อมูลจากอินเทอร์เน็ตแบบ real-time แนวคิดหลักของ Agentic RAG คือการที่ agent สามารถตัดสินใจได้เองว่าจะ retrieve ข้อมูลจากแหล่งใด ในขั้นตอนใด และจะหยุดค้นหาเมื่อใด ต่างจาก naive RAG ที่ทำการ retrieve ครั้งเดียวแบบ static การผสาน o3-mini เข้ากับ tool use จึงทำให้ระบบมีความสามารถด้าน **multi-step reasoning** และ **iterative retrieval** ที่จำเป็นสำหรับคำถามซับซ้อน
### Agentic RAG with Qwen and Firecrawl
โปรเจกต์นี้แสดงทางเลือกฝั่ง open-source โดยใช้ **Qwen** ซึ่งเป็น LLM family ที่พัฒนาโดย Alibaba เป็น backbone model แทนที่จะพึ่งพา proprietary API และใช้ **Firecrawl** เป็น web scraping และ crawling service ที่ออกแบบมาสำหรับการป้อนข้อมูลเว็บเข้าสู่ระบบ LLM โดยเฉพาะ การรวมกันนี้เปิดโอกาสให้สร้าง Agentic RAG ที่ดึงข้อมูลจากหน้าเว็บ บล็อก และ documentation ได้แบบอัตโนมัติ พร้อมทั้งแสดงให้เห็นว่าระบบสามารถทำงานได้โดยอาศัย open-weight model ซึ่งเหมาะสมกับการ deploy ในสภาพแวดล้อมที่มีข้อจำกัดด้าน privacy หรือต้นทุน
### FinAgent
**FinAgent** เป็นโปรเจกต์ที่สร้าง AI agent เพื่อวิเคราะห์ข้อมูลทางการเงิน โดยออกแบบให้ agent สามารถเรียกใช้ tool ต่าง ๆ เช่น การดึงข้อมูลราคาหุ้น การอ่านรายงานทางการเงิน และการสรุปข้อมูลเชิงวิเคราะห์ได้แบบ end-to-end โปรเจกต์นี้สะท้อนแนวคิด **tool-augmented agent** ที่ LLM ทำหน้าที่เป็น reasoning core ขณะที่ tools ภายนอกทำหน้าที่ขยาย grounding ให้กับข้อมูลจริง
### Multi-Agent Financial Analyst
โปรเจกต์นี้ยกระดับจาก FinAgent เป็นสถาปัตยกรรม **Multi-Agent System** ซึ่งหมายความว่าระบบประกอบด้วย agent หลายตัวที่มีบทบาทแตกต่างกัน เช่น agent ที่ทำหน้าที่ดึงข้อมูลตลาด agent ที่วิเคราะห์งบการเงิน และ agent ที่สังเคราะห์ผลเพื่อเขียนรายงาน การแบ่งงานแบบ **role-based collaboration** นี้ทำให้ระบบจัดการกับปัญหาที่ซับซ้อนได้อย่างมีประสิทธิภาพมากกว่าการใช้ single agent แต่เพียงอย่างเดียว
### Vision RAG
**Vision RAG** คือโปรเจกต์ที่ขยาย RAG ออกไปสู่ domain ของ **multimodal AI** โดยระบบสามารถประมวลผลทั้งข้อมูลข้อความและภาพร่วมกันในกระบวนการ retrieval และ generation ซึ่งเป็นแนวทางที่สำคัญสำหรับกรณีที่เอกสารต้นฉบับมีทั้ง infographic, chart, diagram หรือ screenshot ที่ข้อความอย่างเดียวไม่สามารถอธิบายได้ครบถ้วน
### เทคโนโลยีและ Stack หลัก
ตลอดทุกโปรเจกต์ในคลังนี้สามารถสังเกตเห็น pattern ของ technology stack ที่ใช้ร่วมกันในระบบนิเวศ AI Engineering สมัยใหม่ ฝั่ง **LLM providers** ครอบคลุมทั้ง proprietary models อย่าง OpenAI (o3-mini, GPT series) และ open-weight models อย่าง Qwen จาก Alibaba ฝั่ง **orchestration** มีแนวโน้มใช้ framework อย่าง LangChain หรือ LlamaIndex สำหรับจัดการ pipeline ฝั่ง **retrieval** ใช้ vector store สำหรับ embedding-based search และฝั่ง **web tools** ใช้ทั้ง DuckDuckGo สำหรับการค้นหา และ Firecrawl สำหรับการดึงเนื้อหาเว็บ ทั้งหมดนี้ถูก package ในรูปแบบที่ผู้อ่านสามารถ clone และรัน example ได้โดยตรง
### การติดตั้งและการใช้งาน
เนื่องจากแต่ละ subdirectory เป็นโปรเจกต์ standalone กระบวนการติดตั้งโดยทั่วไปจึงเริ่มต้นจาก `git clone` repository ทั้งหมดหรือดึงเฉพาะ folder ที่ต้องการ จากนั้นติดตั้ง dependencies ผ่าน `pip install -r requirements.txt` ภายใน directory ที่เลือก และตั้งค่า **environment variables** สำหรับ API keys ที่จำเป็น ได้แก่ OpenAI API key, Firecrawl API key หรือ API endpoint ของ model ที่ต้องการใช้งาน ขึ้นอยู่กับโปรเจกต์ที่เลือก ทุกโปรเจกต์เผยแพร่ภายใต้ **MIT License** ซึ่งอนุญาตให้นำไปใช้ ดัดแปลง และเผยแพร่ต่อได้อย่างเสรี รวมถึงใช้ในเชิงพาณิชย์
### บริบทในระบบนิเวศ AI Engineering
Hands-On AI Engineering ตั้งอยู่ใน niche เดียวกับ repository ยอดนิยมอื่น ๆ เช่น `ai-engineering-hub` ของ patchy631 หรือ `agentic_ai_lab` ต่าง ๆ แต่มีจุดเด่นที่เน้นโปรเจกต์ขนาดกะทัดรัด เข้าใจง่าย และครอบคลุมเทคโนโลยีทั้งฝั่ง proprietary และ open-source ควบคู่กัน โปรเจกต์ในลักษณะนี้มีคุณค่าเชิงนิเวศสูงในแง่ที่เป็น **reference implementation** ให้กับนักพัฒนาที่ต้องการเริ่มต้นสร้างระบบ Agentic AI หรือ RAG ในสภาพแวดล้อมจริง โดยไม่ต้องเริ่มจากศูนย์ และยังเป็นตัวอย่างที่ดีของแนวปฏิบัติในปัจจุบันซึ่งมองว่า **agent ที่มีความสามารถด้าน tool use และ multi-step reasoning** คือทิศทางหลักที่จะแทนที่ static RAG pipeline ในระยะอันใกล้
