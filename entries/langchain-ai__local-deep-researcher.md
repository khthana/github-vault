---
url: "https://github.com/langchain-ai/local-deep-researcher"
displayName: "Local Deep Researcher"
category: "Research & Writing"
tags:
  - "deep-research"
  - "local-llm"
  - "langchain"
summary: "โปรแกรมค้นหา Local แบบใช้ Agent"
addedDate: "2026-04-29"
---

## Local Deep Researcher คืออะไร
Local Deep Researcher เป็น fully local web research assistant ที่พัฒนาโดย LangChain AI ออกแบบมาให้ทำหน้าที่ค้นคว้าข้อมูลจากเว็บและเขียนรายงานสรุปแบบอัตโนมัติ โดยทำงานบนเครื่องของผู้ใช้เองทั้งหมด ใช้ LLM ที่โฮสต์ผ่าน Ollama หรือ LM Studio เป็นตัวขับเคลื่อน Repository นี้มี Star ประมาณ 8,400 และ Fork ประมาณ 870
แนวคิดของ Local Deep Researcher ได้รับแรงบันดาลใจจาก IterDRAG ซึ่งเป็นแนวทางที่แตกคำถามออกเป็นคำถามย่อย ค้นหาเอกสารสำหรับแต่ละคำถาม ตอบคำถามย่อย แล้วนำคำตอบนั้นไปต่อยอดค้นหาเอกสารเพิ่มเติมสำหรับคำถามถัดไป
---
## กระบวนการทำงาน
เมื่อผู้ใช้ป้อนหัวข้อที่ต้องการค้นคว้า ระบบจะทำงานเป็นวงรอบ (iterative cycle) ตามขั้นตอนดังนี้
ขั้นตอนแรก LLM จะวิเคราะห์หัวข้อที่ได้รับแล้วสร้าง web search query ที่เหมาะสม จากนั้นระบบจะใช้ search engine ค้นหาแหล่งข้อมูลที่เกี่ยวข้องจากเว็บ เมื่อได้ผลลัพธ์การค้นหากลับมา LLM จะสรุปสิ่งที่ค้นพบจากผลการค้นหาเหล่านั้นให้สอดคล้องกับหัวข้อที่ผู้ใช้กำหนด
หลังจากสรุปแล้ว ระบบจะเข้าสู่ขั้นตอน reflection ซึ่ง LLM จะตรวจสอบบทสรุปที่ได้เพื่อวิเคราะห์ว่ามีช่องว่างทางความรู้ (knowledge gaps) ตรงไหน จากนั้นจะสร้าง search query ใหม่เพื่อเติมเต็มช่องว่างเหล่านั้น แล้ววนกลับไปค้นหาอีกครั้ง กระบวนการนี้จะทำซ้ำตามจำนวนรอบที่ผู้ใช้กำหนด
ผลลัพธ์สุดท้ายคือไฟล์ markdown ที่ประกอบด้วยบทสรุปการค้นคว้าพร้อม citations อ้างอิงแหล่งที่มาทั้งหมดที่ใช้ในการสร้างบทสรุป แหล่งข้อมูลทั้งหมดที่รวบรวมระหว่างการค้นคว้าจะถูกบันทึกไว้ใน graph state ซึ่งสามารถดูได้ผ่าน LangGraph Studio
---
## สถาปัตยกรรมและเทคโนโลยีที่ใช้
Local Deep Researcher สร้างอยู่บน LangGraph ซึ่งเป็น framework สำหรับสร้าง agentic workflows ของ LangChain ระบบทำงานเป็น graph ที่มี nodes และ edges กำหนดลำดับการทำงาน ทำให้สามารถ visualize กระบวนการค้นคว้าทั้งหมดได้ผ่าน LangGraph Studio
ในส่วนของ LLM ระบบรองรับ Ollama และ LM Studio เป็นหลัก ผู้ใช้สามารถเลือกโมเดลได้ตามฮาร์ดแวร์ที่มี ตัวอย่างเช่น DeepSeek R1 ขนาด 14B ซึ่ง LangChain ใช้ในการสาธิต อย่างไรก็ตาม บางโมเดลเช่น DeepSeek R1 ขนาด 7B และ 1.5B อาจมีปัญหาในการสร้าง structured JSON output ซึ่งระบบมี fallback mechanism สำหรับจัดการกรณีเหล่านี้ นอกจากนี้ยังรองรับการใช้ tool calling แทน JSON mode สำหรับโมเดลที่ไม่รองรับ JSON mode เช่น gpt-oss models บน Ollama
---
## การติดตั้งและการ Deploy
การติดตั้งทำได้โดย clone repository แล้วใช้ uv สร้าง virtual environment และติดตั้ง dependencies จากนั้นรัน LangGraph server ผ่านคำสั่ง langgraph dev ซึ่งจะเปิด LangGraph Studio UI ในเบราว์เซอร์ ผู้ใช้ต้องรัน Ollama แยกต่างหากและตั้งค่า environment variable สำหรับ OLLAMA_BASE_URL
Dockerfile ที่ให้มาจะรันเฉพาะ LangGraph Studio กับ local-deep-researcher เป็น service เท่านั้น ไม่รวม Ollama ผู้ใช้สามารถระบุโมเดลที่ต้องการผ่าน environment variable LOCAL_LLM
สำหรับการ deploy มีหลายทางเลือก ทั้ง deploy บน LangGraph Platform หรือรันแบบ local ตามรายละเอียดใน Module 6 ของ LangChain Academy นอกจากนี้ยังมี TypeScript port ของโปรเจกต์นี้ที่พัฒนาโดย community แต่ไม่รองรับ Perplexity search
---
## ความสัมพันธ์กับ Open Deep Research
ควรแยกแยะระหว่าง Local Deep Researcher กับ Open Deep Research ซึ่งเป็นอีกโปรเจกต์หนึ่งของ LangChain AI เช่นกัน Open Deep Research เป็นเวอร์ชันที่ซับซ้อนกว่า รองรับ LLM providers หลายตัวผ่าน init_chat_model() API รองรับ MCP servers และมีระบบ multi-agent ที่ใช้โมเดลแยกตามหน้าที่ เช่น โมเดลสำหรับ summarization, research, compression และ final report writing ในขณะที่ Local Deep Researcher เน้นความเรียบง่ายและการทำงานแบบ fully local เป็นหลัก
