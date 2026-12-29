---
url: "https://github.com/UNITES-Lab/GoA"
displayName: "Graph-of-Agents"
category: "AI-Agent :: Frameworks & Platforms"
tags:
  - "multi-agent"
  - "research-papers"
summary: "framework สำหรับการประสานงานระหว่าง Large Language Models (LLMs) หลายตัวในรูปแบบโครงสร้างกราฟ"
addedDate: "2026-05-03"
---

**Graph-of-Agents** หรือ **GoA** คือ framework สำหรับการประสานงานระหว่าง Large Language Models (LLMs) หลายตัวในรูปแบบโครงสร้างกราฟ โดยมีเป้าหมายเพื่อยกระดับประสิทธิภาพการอนุมาน (inference) ในช่วงเวลา test-time ผ่านการให้โมเดลหลายตัวทำงานร่วมกันอย่างมีโครงสร้าง โปรเจกต์นี้เป็น official implementation ของงานวิจัยชื่อ "Graph-of-Agents: A Graph-based Framework for Multi-Agent LLM Collaboration" ซึ่งได้รับการตอบรับให้นำเสนอใน **ICLR 2026** และเผยแพร่บน arXiv เมื่อเดือนเมษายน 2568
---
### ผู้พัฒนาและสังกัด
งานวิจัยนี้มีผู้เขียนร่วม 8 คน ได้แก่ Sukwon Yun, Jie Peng, Pingzhi Li, Wendong Fan, Jie Chen, James Zou, Guohao Li และ Tianlong Chen ซึ่งล้วนเป็นนักวิจัยจากสถาบันชั้นนำอย่าง Stanford University และสถาบันอื่นในเครือข่ายวิชาการระดับสากล repository นี้อยู่ภายใต้ GitHub organization ชื่อ **UNITES-Lab** ซึ่งเน้นงานวิจัยด้าน AI และ machine learning เผยแพร่ในรูปแบบ open-source ภายใต้ MIT License
---
### ปัญหาที่ GoA แก้ไข
ในปัจจุบัน LLM มีจำนวนและความหลากหลายเพิ่มขึ้นอย่างรวดเร็ว โดยแต่ละโมเดลมักมีความชำนาญเฉพาะด้าน เช่น คณิตศาสตร์ การแพทย์ กฎหมาย หรือการเขียนโค้ด framework ก่อนหน้านี้อย่าง **Mixture-of-Agents (MoA)** พยายามรวมผลลัพธ์จากหลายโมเดล แต่ยังมีจุดอ่อนสามประการคือ (1) ไม่มีกลไก **คัดเลือก agent** ที่เหมาะสมกับคำถามแต่ละข้อ จึงใช้โมเดลทุกตัวโดยไม่จำแนก (2) ขาดการสื่อสารที่มีทิศทางระหว่าง agent และ (3) การรวมคำตอบ (aggregation) ไม่มีโครงสร้างที่ชัดเจน GoA ถูกออกแบบมาเพื่อแก้ไขทั้งสามจุดนี้โดยตรง
---
### สถาปัตยกรรมและกระบวนการทำงาน
GoA จำลอง agent แต่ละตัวในฐานะ **node** บนกราฟ และจำลองความสัมพันธ์ระหว่าง agent เป็น **edge** ที่มีทิศทาง กระบวนการทำงานแบ่งออกเป็นห้าขั้นตอนหลัก
**ขั้นแรก — Node Sampling** ระบบจะใช้ **model card** ของแต่ละโมเดลซึ่งระบุ domain ความชำนาญและลักษณะเฉพาะ เพื่อคัดเลือกเฉพาะโมเดลที่เกี่ยวข้องกับคำถามนั้น ๆ แทนที่จะเรียกใช้ทุกโมเดลพร้อมกัน พารามิเตอร์ `--top_k` ควบคุมจำนวน agent ที่จะถูกคัดเลือก
**ขั้นที่สอง — Edge Construction** หลังจากที่ agent ที่ถูกเลือกตอบคำถามแล้ว ระบบจะประเมินความสอดคล้องระหว่างคำตอบของแต่ละคู่โมเดล แล้วสร้าง edge ที่มีน้ำหนักเพื่อแสดงลำดับความเกี่ยวข้อง (relevance ordering) โมเดลที่มี edge score ต่ำกว่าค่า threshold จะถูกตัดออกจากกราฟ
**ขั้นที่สาม — Directed Message Passing** ระบบส่งต่อข้อมูล (message passing) จาก agent ที่มีความเกี่ยวข้องสูงไปยัง agent ที่มีความเกี่ยวข้องต่ำกว่า เพื่อช่วยให้โมเดลที่มีความชำนาญน้อยกว่าปรับปรุงคำตอบของตนเอง จากนั้นจึงส่งข้อมูลในทิศทางย้อนกลับ (reverse message passing) เพื่อให้โมเดลที่มีความเกี่ยวข้องสูงสามารถกลั่นกรองคำตอบของตนได้อีกครั้ง
**ขั้นที่สี่ — Graph Pooling** คำตอบที่ผ่านการ message passing แล้วจะถูกรวมเข้าด้วยกันผ่าน graph-based pooling ซึ่งรองรับสองวิธีคือ **max pooling** และ **mean pooling** เพื่อสังเคราะห์เป็นคำตอบสุดท้ายเพียงหนึ่งเดียว
---
### เทคโนโลยีที่ใช้
GoA ถูกพัฒนาด้วยภาษา **Python** (คิดเป็น 99% ของ codebase) และพึ่งพา **vLLM** เป็น inference engine หลักสำหรับ serve โมเดลแต่ละตัวในรูปแบบ REST API บนพอร์ตที่แยกกัน การสื่อสารระหว่างระบบกับ LLM ทำผ่าน HTTP endpoint ตามมาตรฐาน OpenAI-compatible API (`/v1/completions`) ซึ่งทำให้รองรับโมเดลจาก HuggingFace ได้หลากหลาย
ในการทดลองดั้งเดิมของผู้พัฒนา ใช้ GPU **6 × NVIDIA A6000** สำหรับ serve โมเดลพร้อมกันจำนวน 6 ตัว ประกอบด้วย Qwen/Qwen2.5-7B-Instruct (general), Qwen/Qwen2.5-Coder-7B-Instruct (coding), Mathstral-7B (mathematics), Bio-Medical-Llama-3-8B (biomedical), finance-Llama3-8B (finance) และ Saul-7B (legal)
---
### ฟีเจอร์หลักและผลการประเมิน
GoA รองรับ benchmark ที่หลากหลายทั้งแบบ multi-domain ได้แก่ **MMLU**, **MMLU-Pro**, **GPQA** และแบบ domain-specific ได้แก่ **MATH**, **AIME24**, **HumanEval**, **MedMCQA** ซึ่งครอบคลุมทั้งคณิตศาสตร์ การแพทย์ และการเขียนโปรแกรม ผลการทดลองแสดงให้เห็นว่า GoA ที่ใช้เพียง **3 agent** ที่คัดเลือกแล้ว ให้ประสิทธิภาพสูงกว่า baseline อย่าง MoA ที่ใช้ agent ทั้ง 6 ตัวพร้อมกัน ชี้ให้เห็นว่าการคัดเลือก agent ที่ตรงเป้าและโครงสร้างการสื่อสารที่ชัดเจนมีผลมากกว่าการเพิ่มจำนวน agent
---
### โครงสร้างโปรเจกต์
codebase ของ GoA มีโครงสร้างที่กระชับ โดย `modules.py` เป็นแกนกลางของ pipeline ทั้งหมดซึ่งเก็บ prompt template และ graph operation ต่าง ๆ `utils.py` รวบรวม utility function สำหรับ LLM call, parsing และการประเมินผล `endpoint.py` เก็บ configuration ของโมเดลแต่ละตัว และ `generate_model_card.py` เป็นเครื่องมือที่ดึงข้อมูลโมเดลจาก HuggingFace โดยอัตโนมัติเพื่อสร้าง model card พร้อมวาง
---
### การติดตั้งและการเริ่มต้นใช้งาน
การติดตั้งเริ่มด้วยการสร้าง conda environment ด้วย Python 3.10 และติดตั้ง dependencies ผ่าน `requirements.txt` จากนั้น serve โมเดลแต่ละตัวด้วย vLLM บน GPU และพอร์ตที่แยกกัน แล้วเรียกใช้ `main.py` พร้อมระบุ argument ที่ต้องการ เช่น dataset, จำนวน top_k, meta_llm ที่ใช้ควบคุม node sampling และ graph pooling method การเพิ่มโมเดลใหม่ทำได้โดยรัน `generate_model_card.py` กับ model ID จาก HuggingFace แล้วเพิ่ม entry ที่ได้เข้าใน `endpoint.py` จากนั้น serve โมเดลนั้นด้วย vLLM และระบุชื่อโมเดลใน argument `--reference_models`
---
### บริบทใน Ecosystem
GoA อยู่ในกลุ่มงานวิจัยที่เรียกว่า **test-time compute scaling** ซึ่งเป็นแนวทางที่ให้ความสำคัญกับการเพิ่มคุณภาพของการอนุมานในขณะ inference แทนการฝึกโมเดลใหม่ โดยมีความสัมพันธ์กับแนวคิด **Mixture-of-Experts (MoE)** ในระดับสถาปัตยกรรมโมเดล และ **Mixture-of-Agents (MoA)** ในระดับ framework นอกจากนี้ยังเชื่อมโยงกับการวิจัยด้าน **Graph Neural Networks (GNNs)** โดยนำแนวคิด message passing มาปรับใช้กับโดเมน multi-agent LLM ซึ่งแตกต่างจากงานก่อนหน้าที่มักใช้โครงสร้าง chain หรือ tree GoA จึงเป็นหนึ่งในงานแรก ๆ ที่นำ **โครงสร้างกราฟแบบมีทิศทาง** มาใช้เป็นกลไกหลักในการประสานงานระหว่าง LLM โดยที่ความสัมพันธ์ระหว่าง agent ถูกสร้างขึ้นแบบ dynamic จากเนื้อหาของคำตอบ ไม่ใช่กำหนดตายตัวล่วงหน้า
