---
url: "https://github.com/karpathy/nanochat"
displayName: "nanochat"
category: "LLM :: Models & Inference"
tags:
  - "llm-from-scratch"
  - "fine-tuning"
  - "reinforcement-learning"
  - "tokenization"
summary: "ชุดโค้ดขนาดเล็กสำหรับ train LLM ตั้งแต่ต้นจนจบบน GPU node เดียว ครอบคลุม tokenization, pretraining, finetuning, evaluation และ inference จนได้โมเดลที่สนทนาได้แบบ ChatGPT"
addedDate: "2026-04-26"
---

**nanochat** คือชุดโค้ดสำหรับทดลอง train **LLM** ที่เน้นความเรียบง่ายและแก้ไขต่อได้สะดวก ออกแบบให้ทำงานบน **GPU node** เดียว และครอบคลุมขั้นตอนหลักของการสร้าง LLM ทั้งหมด ได้แก่ tokenization, pretraining, finetuning, evaluation และ inference จุดประสงค์คือให้ train โมเดลขนาดเล็กของตนเองได้ตั้งแต่ต้นจนจบด้วยงบประมาณที่เข้าถึงได้ แล้วสนทนากับโมเดลนั้นได้ในลักษณะเดียวกับ ChatGPT

## ผู้พัฒนา

โครงการนี้พัฒนาโดย **Andrej Karpathy** เปิดตัวในเดือนตุลาคม 2025 และเผยแพร่ภายใต้ **MIT License** ชื่อโครงการมาจาก **nanoGPT** ซึ่งเป็นงานก่อนหน้าของผู้พัฒนาที่ครอบคลุมเฉพาะ pretraining นอกจากนี้ยังได้รับแรงบันดาลใจ แนวคิด และโค้ดบางส่วนของ pretraining จาก **modded-nanoGPT**

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

โค้ดส่วนใหญ่เขียนด้วย **PyTorch** แบบพื้นฐาน และจัดการ dependency ด้วย **uv** องค์ประกอบหลักมีดังนี้

- **โมเดล** เป็น Transformer แบบ **GPT**
- **Tokenizer** เป็นแบบ **BPE** ตามแนวทางของ GPT-4
- **Optimizer** ใช้ **AdamW** ร่วมกับ **Muon** รองรับทั้ง GPU ตัวเดียวและแบบ distributed
- **Inference engine** ใช้ **KV cache** เพื่อเพิ่มประสิทธิภาพ
- **Tool execution** ช่วยให้โมเดลเรียกใช้โค้ด Python เป็นเครื่องมือได้

โครงการไม่ได้ใช้ autocast ของ PyTorch แต่กำหนด **precision** อย่างชัดเจนผ่านค่ากลางเพียงค่าเดียว ซึ่งเลือกให้อัตโนมัติตาม hardware และกำหนดเองได้ผ่าน environment variable

## ฟีเจอร์หลัก

**ปรับขนาดด้วยค่าเดียว** ผู้ใช้กำหนดเพียง `--depth` ซึ่งเป็นจำนวน layer ของ Transformer จากนั้นระบบจะคำนวณ hyperparameter อื่นให้ เช่น ความกว้างของโมเดล จำนวน attention head, learning rate และระยะเวลา train เพื่อให้ได้โมเดลที่ใช้กำลังประมวลผลอย่างเหมาะสมในแต่ละขนาด

**Pipeline ครบวงจร** มี script แยกสำหรับการ train tokenizer, pretraining, **SFT** และ **reinforcement learning** รวมถึงการประเมินผลด้วยชุดทดสอบอย่าง ARC, GSM8K, MMLU และ HumanEval

**GPT-2 speedrun** โครงการมี leaderboard ที่วัดเวลาจริงในการ train โมเดลให้มีความสามารถระดับ GPT-2 บน node ที่มี H100 จำนวน 8 ตัว โดยใช้คะแนน **DCLM CORE** เป็นเกณฑ์ ผู้พัฒนาระบุว่าการ train ระดับนี้มีค่าใช้จ่ายต่ำกว่า 100 ดอลลาร์สหรัฐ เทียบกับประมาณ 43,000 ดอลลาร์สหรัฐในปี 2019

**โค้ดที่อ่านและแก้ไขได้** โครงการไม่ได้วางตัวเป็น framework ที่ปรับแต่งได้ทุกด้าน แต่เป็น baseline ชุดเดียวที่กระชับ จึงไม่มี configuration object ขนาดใหญ่หรือ model factory

## การติดตั้งและการใช้งาน

การติดตั้งเลือกได้ระหว่างชุดสำหรับ CUDA และชุดสำหรับ CPU หรือ MPS ตัวอย่างต่อไปนี้ใช้ CUDA โดย `speedrun.sh` รวมทุกขั้นตอนไว้ในไฟล์เดียวและออกแบบสำหรับ node ที่มี H100 จำนวน 8 ตัว เมื่อ train เสร็จจึงสนทนากับโมเดลผ่าน CLI

```bash
uv sync --extra gpu
source .venv/bin/activate
bash runs/speedrun.sh
python -m scripts.chat_cli
```

โค้ดทำงานบน GPU ตัวเดียวได้และให้ผลใกล้เคียงกัน แต่ใช้เวลานานขึ้นประมาณ 8 เท่า หาก GPU มี VRAM น้อยกว่า 80GB ต้องลด `--device-batch-size` เพื่อไม่ให้หน่วยความจำเต็ม ส่วน CPU และ Apple Silicon มี `runs/runcpu.sh` เป็นตัวอย่างที่ลดขนาดโมเดลลงมาก ซึ่งผู้พัฒนาระบุว่าไม่ควรคาดหวังผลลัพธ์ที่ดีจากวิธีนี้

## บริบทในระบบนิเวศ

[autoresearch](https://github.com/karpathy/autoresearch) นำโค้ด train ของ nanochat ฉบับย่อสำหรับ GPU ตัวเดียวไปให้ AI agent ทดลองปรับปรุงโดยอัตโนมัติ และผลจาก autoresearch ก็ปรากฏเป็นรายการใน leaderboard ของ nanochat ด้วย

[MiniMind](https://github.com/jingyaogong/minimind) เป็นทางเลือกที่ครอบคลุมตั้งแต่การ train tokenizer ไปจนถึง reinforcement learning เช่นกัน แต่มุ่งไปที่โมเดลหลักขนาด 64 ล้าน parameters ซึ่ง train บน GPU ตัวเดียวอย่าง RTX 3090 ได้ และออกแบบสถาปัตยกรรมให้สอดคล้องกับ Qwen3 ขณะที่ nanochat เน้นการปรับขนาดโมเดลด้วยค่า depth และใช้ความสามารถระดับ GPT-2 เป็นเป้าหมายหลัก