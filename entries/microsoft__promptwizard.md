---
url: "https://github.com/microsoft/PromptWizard"
displayName: "PromptWizard"
category: "LLM :: Prompt Engineering"
tags:
  - "prompt-optimization"
  - "prompt-engineering"
  - "in-context-learning"
  - "synthetic-data"
summary: "Framework สำหรับปรับปรุง prompt โดยอัตโนมัติ ให้ LLM สร้าง วิจารณ์ และแก้ไขทั้งคำสั่งและตัวอย่างใน prompt แบบวนรอบ ใช้ได้ทั้งกรณีที่มีและไม่มีข้อมูลฝึก"
addedDate: "2026-12-30"
---

**PromptWizard** คือ framework สำหรับ **prompt optimization** ที่ปรับปรุง prompt ให้เหมาะกับงานเฉพาะโดยอัตโนมัติ อาศัยกลไกแบบ **self-evolving** ซึ่งให้ LLM สร้าง วิจารณ์ และแก้ไข prompt กับตัวอย่างของตนเองผ่าน feedback แบบวนรอบ จุดมุ่งหมายคือปรับทั้งคำสั่ง (instruction) และตัวอย่างใน prompt (**in-context learning examples**) ไปพร้อมกัน เพื่อให้ LLM ทำงานนั้นได้ดีขึ้น

## ผู้พัฒนา

โปรเจกต์เผยแพร่ภายใต้บัญชี GitHub ชื่อ **microsoft** และมีบทความแนะนำบนบล็อกของ Microsoft Research งานวิจัยที่รองรับคือ paper บน arXiv ชื่อ *PromptWizard: Task-Aware Prompt Optimization Framework* เขียนโดย Eshaan Agarwal, Joykirat Singh, Vivek Dani, Raghav Magazine, Tanuja Ganu และ Akshay Nambi

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

PromptWizard ติดตั้งเป็น package ของ **Python** และเรียกใช้ LLM ผ่าน API โดยรองรับ **OpenAI** และ **Azure OpenAI** กระบวนการปรับปรุงแบ่งเป็นสองระยะ

**ระยะที่ 1 การปรับคำสั่งแบบวนรอบ** เริ่มจากคำอธิบายงานและคำสั่งตั้งต้น แล้วให้ LLM ดัดแปลง (**mutate**) เป็นคำสั่งหลายรูปแบบ จากนั้นเลือก prompt ที่ให้ผลดีที่สุด และใช้ส่วน **critique** ให้ข้อเสนอแนะเพื่อแก้ไขต่อในรอบถัดไป

**ระยะที่ 2 การปรับคำสั่งและตัวอย่างตามลำดับ** คัดตัวอย่างที่หลากหลายจากข้อมูลฝึก แยกเป็นตัวอย่างเชิงบวกและเชิงลบตามผลที่ได้จาก prompt ปัจจุบัน แล้วใช้ผลการวิจารณ์สร้าง **synthetic examples** ที่แก้จุดอ่อนของ prompt นั้น ตัวอย่างที่ได้จะถูกนำกลับมาใช้ปรับ prompt อีกครั้ง

## ฟีเจอร์หลัก

- **Feedback-driven Refinement**: ปรับปรุง prompt และตัวอย่างอย่างต่อเนื่องจากผลการวิจารณ์ของ LLM เอง
- **Critique and Synthesize**: สร้างตัวอย่างสังเคราะห์ที่หลากหลายและสอดคล้องกับงาน พร้อมปรับ prompt กับตัวอย่างควบคู่กัน
- **Chain of Thought (CoT)**: สร้างลำดับการให้เหตุผลโดยละเอียด ร่วมกับตัวอย่างเชิงบวก เชิงลบ และตัวอย่างสังเคราะห์
- **Task intent และ expert persona**: เพิ่มเจตนาของงานและบทบาทผู้เชี่ยวชาญลงใน prompt เพื่อให้ตรงกับงานมากขึ้น

การใช้งานแบ่งเป็นสามกรณีตามข้อมูลที่มี ได้แก่ การปรับ prompt โดยไม่ใช้ตัวอย่าง การสร้างตัวอย่างสังเคราะห์แล้วนำมาใช้ปรับ prompt และการปรับ prompt ด้วยข้อมูลฝึก

README รายงานว่า PromptWizard ให้ผลเหนือกว่าวิธีอื่นอย่างสม่ำเสมอในชุดงาน **instruction induction** เมื่อวัดด้วย performance profile curve

## การติดตั้งและการใช้งาน

การติดตั้งทำโดย clone repository สร้าง virtual environment แล้วติดตั้งแบบ development mode ตัวอย่างต่อไปนี้ใช้กับ macOS และ Linux ส่วน Windows ให้เปิด environment ด้วย `venv\Scripts\activate`

```bash
git clone https://github.com/microsoft/PromptWizard
cd PromptWizard
python -m venv venv
source venv/bin/activate
pip install -e .
```

การตั้งค่าแบ่งเป็นสองไฟล์ คือ `.env` สำหรับข้อมูลการเชื่อมต่อ API และ `promptopt_config.yaml` สำหรับ hyperparameter ของการปรับปรุง ค่าที่สำคัญมีดังนี้

- `task_description`, `base_instruction` และ `answer_format`: คำอธิบายงาน คำสั่งตั้งต้น และรูปแบบคำตอบ
- `mutate_refine_iterations` และ `mutation_rounds`: จำนวนรอบของการดัดแปลงและแก้ไขคำสั่ง
- `seen_set_size`: จำนวนข้อมูลฝึกที่ใช้ โดยแนะนำช่วง 20 ถึง 50 รายการ
- `few_shot_count`: จำนวนตัวอย่างใน prompt สุดท้าย
- `generate_reasoning`: กำหนดว่าจะสร้างเหตุผลประกอบตัวอย่างหรือไม่ ปิดได้เมื่อต้องการ prompt ที่สั้นลง

ชุดข้อมูลของผู้ใช้ต้องอยู่ในรูปแบบ `.jsonl` แต่ละรายการมี field `question` และ `answer` จากนั้นสร้าง class ที่สืบทอดจาก `DatasetSpecificProcessing` เพื่อกำหนดวิธีดึงคำตอบและตรวจเทียบกับเฉลย งานที่คำตอบเป็นตัวเลขเทียบค่าได้โดยตรง ส่วนคำตอบที่เป็นประโยคหรือย่อหน้าควรประเมินด้วย **LLM-as-a-judge**

Repository มี notebook สาธิตทั้งสามกรณีการใช้งาน และตัวอย่างสำหรับชุดข้อมูล **GSM8k**, **SVAMP**, **AQUARAT** และ **BBII** ซึ่งผู้พัฒนาระบุว่าใช้เวลาปรับ prompt เฉลี่ยราว 20 ถึง 30 นาที ทั้งยังระบุว่า prompt ที่ได้มักมีรายละเอียดมาก และการตรวจแก้โดยผู้ใช้ช่วยปรับให้เหมาะกับงานได้อีก

## บริบทในระบบนิเวศ

PromptWizard อยู่ในกลุ่มเครื่องมือที่ปรับปรุงข้อความซึ่งป้อนให้ LLM โดยใช้ผลการทำงานเป็นตัวชี้นำ

[SkillOpt](https://github.com/microsoft/SkillOpt) ใช้การปรับข้อความแบบวนรอบเช่นกัน แต่สิ่งที่ปรับคือ **skill document** ของ agent และรับการแก้ไขเฉพาะเมื่อคะแนนบนชุด held-out validation ดีขึ้น ขณะที่ PromptWizard ปรับคำสั่งและตัวอย่างใน prompt สำหรับงานหนึ่ง ๆ

[PromptForge](https://github.com/insaaniManav/prompt-forge) เป็น workbench ผ่านหน้าเว็บสำหรับร่าง วิเคราะห์ และทดสอบ prompt ด้วย test suite ที่สร้างอัตโนมัติ พร้อมคลังจัดเก็บ prompt ส่วน PromptWizard เป็น framework ที่ทำงานผ่านโค้ดและไฟล์ตั้งค่า และเน้นการค้นหา prompt ที่ดีขึ้นจากข้อมูลของงาน