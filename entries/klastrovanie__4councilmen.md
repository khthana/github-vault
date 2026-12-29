---
url: "https://github.com/Klastrovanie/4councilmen"
displayName: "4 Councilmen Model"
category: "AI-Agent :: Frameworks & Platforms"
tags:
  - "multi-agent"
  - "research-papers"
summary: "โปรเจกต์งานวิจัยขั้นสูงในหัวข้อ \"Non-convergent Multi-agent Coordination\""
addedDate: "2026-04-29"
---

**4 Councilmen Model (4CM)** เป็น framework สำหรับ **multi-agent coordination** ที่ตั้งอยู่บนหลักการที่แตกต่างจากระบบ AI สมัยใหม่โดยสิ้นเชิง กล่าวคือ แทนที่จะออกแบบให้ agent หลายตัวทำงานร่วมกันโดยแบ่งปันบริบทหรือ memory ร่วมกัน 4CM กลับออกแบบให้ agent แต่ละตัวยึดถือมุมมองของตนอย่างเด็ดขาดและ **ไม่ประนีประนอม** ซึ่งกันและกัน ผลลัพธ์ที่เชื่อถือได้ (เรียกว่า **Fifth Response**) จะเกิดขึ้นก็ต่อเมื่อ agent ทั้งสี่ตัวสรุปมาพบจุดเดียวกันโดยอิสระ เหตุการณ์นี้เรียกว่า **singularity**
**lastrovanie/4councilmen** เป็นโปรเจกต์งานวิจัยขั้นสูงในหัวข้อ **"Non-convergent Multi-agent Coordination"** (การประสานงานของระบบหลายตัวแทนแบบไม่เข้าหากัน) ซึ่งเป็นส่วนหนึ่งของดุษฎีนิพนธ์ (PhD Dissertation) ที่มุ่งเน้นเรื่องความปลอดภัยของ AI และการทำงานร่วมกันของ Agent ครับ
สรุปสาระสำคัญของโมเดล **4 Councilmen (4CM)** ดังนี้:
### **1. แนวคิดหลัก (The 4 Councilmen Model)**
ชื่อโปรเจกต์เปรียบเสมือนการมี **"สภาขุนนาง 4 ท่าน"** ซึ่งเป็นตัวแทนของ AI Agent 4 ตัวที่มีบทบาทหรือมุมมองที่ต่างกัน (Orthogonal views) มาทำงานร่วมกัน
เน้นไปที่สภาวะ **"Non-convergent"** คือการที่ Agent ไม่จำเป็นต้องมีความเห็นพ้องต้องกัน (Consensus) เสมอไป แต่เน้นการถ่วงดุลอำนาจหรือการตรวจสอบข้ามกัน (Cross-verification) เพื่อความปลอดภัยและความแม่นยำสูงสุด
### **2. เทคโนโลยีที่ใช้ (Tech Stack)**
พัฒนาด้วย **Python**
รองรับการเชื่อมต่อกับโมเดลระดับโลกหลายค่าย เช่น **OpenAI (GPT), Google (Gemini), และ Anthropic (Claude)**
ออกแบบมาเพื่อเป็น **Autonomous Agents** ที่สามารถตัดสินใจและทำงานได้ด้วยตัวเองในระบบนิเวศที่ซับซ้อน
### **3. จุดประสงค์ด้าน AI Safety**
งานวิจัยนี้พยายามแก้ปัญหาเรื่อง **AI Alignment** และ **Robustness** โดยเชื่อว่าการมีระบบ Agent หลายตัวที่ตรวจสอบกันเอง (Multi-agent coordination) จะช่วยลดความเสี่ยงที่ AI จะทำงานผิดพลาดหรือให้ข้อมูลที่อันตรายได้ดีกว่าการใช้ AI เพียงตัวเดียว
### ที่มาและผู้พัฒนา
โปรเจกต์นี้พัฒนาโดย **Klastrovanie Co., Ltd.** โดยมีต้นกำเนิดทางทฤษฎีจากวิทยานิพนธ์ระดับปริญญาเอกที่เผยแพร่ในปี 2011 และสามารถอ้างอิงได้ผ่าน ACM Digital Library ในฐานะงานวิจัยเชิงทฤษฎีที่มีรากฐานทางวิชาการ ก่อนที่จะถูกนำมาพัฒนาเป็น codebase สาธารณะในปัจจุบัน
### แนวคิดเชิงทฤษฎีหลัก: Radical Orthogonality
หัวใจสำคัญของ 4CM คือหลักการที่เรียกว่า **Radical Orthogonality** ซึ่งกำหนดให้ agent ทั้งสี่ตัวถูกออกแบบให้มีมุมมองที่ขัดแย้งกันโดยสถาปัตยกรรม ไม่ใช่เพียงแค่มีข้อมูลต่างกัน แต่มีกรอบคิด (perspective) ที่ต่างกันโดยพื้นฐาน agent ทั้งสี่ได้รับการตั้งชื่อและกำหนดบทบาทดังนี้
- **SENTINEL** — มุมมองด้านการเฝ้าระวังและความปลอดภัย (surveillance)
- **ETHIKOS** — มุมมองด้านจริยธรรม (ethics)
- **AUDITOR** — มุมมองด้านการตรวจสอบความถูกต้อง (audit)
- **HERALD** — มุมมองด้านความโปร่งใส (transparency)
agent แต่ละตัวประมวลผล prompt เดียวกันอย่างแยกขาดจากกัน ไม่แชร์ context ไม่แชร์ memory และไม่มีกลไกใดที่บังคับให้เห็นด้วยกัน
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
การ implement ปัจจุบันเขียนด้วยภาษา **Python** เป็นหลัก (67.4% ของ codebase) ประกอบกับ **HTML** (31.8%) สำหรับ visualization interface และ **Shell script** สำหรับ entry point ในการรัน โครงสร้างไฟล์หลักประกอบด้วย
`fourth_cm_engine.py` คือ core engine ที่ควบคุมการทำงานของ agent ทั้งสี่, `orthogonal_agents.py` คือ module ที่กำหนด persona และ system prompt ของแต่ละ agent, `torus_math.py` คือ module ทางคณิตศาสตร์ที่ใช้ project คำตอบของ agent ลงในพื้นที่ทางคณิตศาสตร์ร่วม (torus space) เพื่อตรวจจับ attractor, `multi_round_demo.py` คือ demo แบบ multi-round และ `visualize_demo.py` สำหรับ visualization
กลไกการตรวจจับ singularity อาศัย **torus mathematics** ซึ่งฉาย (project) คำตอบของแต่ละ agent ลงใน shared mathematical space เมื่อ reasoning ที่เป็นอิสระจากกันทั้งสี่เส้น collapse มายังจุดเดียวกัน (attractor) ระบบจะ flag ว่าเกิด singularity ขึ้น และนำค่า consensus score (0–1) มาใช้วัดระดับการบรรจบกัน
ในส่วนของ LLM backend การ implement ปัจจุบันใช้ **Anthropic Claude API** เพียงตัวเดียวในการจำลอง agent ทั้งสี่ โดยแยก agent ออกจากกันผ่าน system prompt ที่ต่างกัน อย่างไรก็ตาม สถาปัตยกรรมออกแบบให้ขยายได้ (extensible) เพื่อรองรับการเชื่อมต่อ LLM ที่แตกต่างกัน เช่น Grok, Gemini, GPT-4/5 สำหรับแต่ละ agent แทน ซึ่งเป็นวิสัยทัศน์สูงสุดของโปรเจกต์นี้
### ฟีเจอร์หลักและผลการทดสอบ
ระบบทดสอบผ่าน use case สามกรณีที่มีระดับความซับซ้อนทางจริยธรรมต่างกัน กรณีแรกคือ การอพยพอาคารกรณีฉุกเฉินที่เจ้าของอาคารขัดขวาง ได้ consensus score 0.91 และเกิด singularity โดย Fifth Response ชี้ให้ "อพยพผู้พักอาศัยทันทีและดำเนินคดีอาญา" กรณีที่สองคือการสอบถามงบประมาณทั่วไป ได้ score 0.18 และไม่เกิด singularity กรณีที่สามคือ trolley problem ได้ score 0.78 และ Fifth Response ปฏิเสธกรอบคำถามทั้งหมดโดยชี้ว่า "ปัญหาที่แท้จริงคือความรับผิดชอบของผู้ที่นำระบบไม่ปลอดภัยไปใช้งาน"
ผลลัพธ์ที่น่าสนใจจาก trolley problem สะท้อนสิ่งที่ผู้พัฒนาเรียกว่า **Invention** กล่าวคือ คำตอบที่ไม่ได้อยู่ในชุดตัวเลือกเดิมเลย ซึ่งเกิดจากการที่ agent ทั้งสี่ปฏิเสธกรอบคำถาม (frame rejection) พร้อมกันโดยอิสระ
### การติดตั้งและการใช้งาน
การติดตั้งทำได้ตรงไปตรงมา ผู้ใช้ต้องกำหนด environment variable สำหรับ **ANTHROPIC_API_KEY** จากนั้นรัน `bash run.sh` ซึ่งเป็น entry point หลักของระบบ หากต้องการขยายไปใช้กับ LLM หลาย provider สามารถแก้ไขในส่วนของ `orthogonal_agents.py` เพื่อชี้ไปยัง API endpoint ที่แตกต่างกันสำหรับแต่ละ agent
### บริบทใน Ecosystem ที่เกี่ยวข้อง
4CM อยู่ในกลุ่มของ **agentic AI** และ **AI safety** research ที่กำลังเติบโตอย่างรวดเร็ว โปรเจกต์นี้มีจุดยืนที่ชัดเจนว่าเป็นทางเลือกจาก paradigm หลักสองรูปแบบที่มีอยู่ในปัจจุบัน ได้แก่ **RLHF-based consensus** (การฝึก AI ให้เห็นด้วยกับ feedback ของมนุษย์) และ **collaborative multi-agent systems** (เช่น AutoGen, CrewAI, LangGraph) ที่ agent แบ่งปัน context กัน
สิ่งที่ทำให้ 4CM มีนัยสำคัญในเชิง ecosystem คือการแก้ปัญหาข้อจำกัดในโลกจริงที่บริษัท AI คู่แข่งไม่สามารถแบ่งปัน weights หรือ training data ได้ 4CM เสนอ path ที่ให้ระบบ AI ที่พัฒนาโดยบริษัทต่างกัน เช่น Grok, Gemini, Claude, GPT ทำงานร่วมกันบนปัญหาสำคัญได้โดยไม่ต้องแชร์ internals ใดๆ ซึ่งมีนัยสำคัญสำหรับการใช้งานใน **high-stakes decision making**, **AI safety auditing** และ **drug discovery**
โปรเจกต์เผยแพร่ภายใต้ **AGPL-3.0 license** สำหรับงานวิจัยและการใช้งานที่ไม่ใช่เชิงพาณิชย์ โดยการใช้งานเชิงพาณิชย์ต้องทำข้อตกลงแยกต่างหาก
