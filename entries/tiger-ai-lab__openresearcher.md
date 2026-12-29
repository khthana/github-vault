---
url: "https://github.com/TIGER-AI-Lab/OpenResearcher"
displayName: "OpenResearcher"
category: "LLM :: Models & Inference"
tags:
  - "deep-research"
  - "open-models"
  - "datasets"
  - "benchmarks"
  - "agentic-search"
  - "research-papers"
summary: "โมเดล agentic LLM ขนาด 30B-A3B สำหรับงาน deep research ที่ต้องค้นคว้าต่อเนื่องหลายขั้นตอน เปิดเผยทั้งโมเดล ชุดข้อมูล trajectory วิธี train และ framework สำหรับประเมินผล"
addedDate: "2026-12-29"
---

**OpenResearcher** คือ agentic large language model ขนาด 30B-A3B พร้อม pipeline แบบเปิดสำหรับงาน **long-horizon deep research** ซึ่งเป็นงานที่ agent ต้องค้นเว็บ เปิดอ่านหน้าเว็บ และดึงข้อมูลที่เกี่ยวข้องต่อเนื่องหลายขั้นตอนก่อนสรุปคำตอบ โปรเจกต์เปิดเผยทั้งข้อมูล โมเดล วิธี train และ framework สำหรับประเมินผล จึงใช้ได้ทั้งเป็น deep research agent ที่ deploy เอง และเป็นฐานสำหรับสร้างหรือวัดผลโมเดลประเภทเดียวกัน

## ผู้พัฒนา

โปรเจกต์เผยแพร่ภายใต้บัญชี GitHub **TIGER-AI-Lab** มีผู้พัฒนาหลักคือ Zhuofeng Li, Dongfu Jiang, Xueguang Ma, Haoxiang Zhang และ Ping Nie โดยมี Wenhu Chen และ Yu Zhang เป็นที่ปรึกษา แนวคิดและวิธีการเผยแพร่เป็นบทความบน arXiv ชื่อ "OpenResearcher: A Fully Open Pipeline for Long-Horizon Deep Research Trajectory Synthesis"

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

แกนของโปรเจกต์คือการสังเคราะห์ **trajectory** หรือบันทึกลำดับการค้นคว้าของ agent เพื่อนำไป train โมเดล ชุดข้อมูลมีประมาณ 96K trajectory ซึ่งมีความยาวได้มากกว่า 100 turn สร้างโดย **GPT-OSS-120B** ที่ใช้ browser tool แบบ native จากนั้นนำมา train เป็นโมเดล **OpenResearcher-30B-A3B** ด้วย **Megatron-LM**

ขั้นตอนสร้างข้อมูลใช้ **retriever** ที่ทีมสร้างขึ้นเอง ทำงานบน corpus เฉพาะขนาดประมาณ 11B token แทนการเรียก Search API ภายนอก ผู้พัฒนาระบุว่าวิธีนี้ช่วยลดต้นทุนและขยายปริมาณข้อมูลได้มาก

ส่วนการใช้งานโมเดลประกอบด้วยองค์ประกอบต่อไปนี้

- **vLLM** ใช้ serve โมเดล และเปิดหลาย server พร้อมกันเพื่อทำ load balancing ได้
- **Browser backend** มีสองแบบ คือ `local` ซึ่งค้นจาก search service แบบ BM25 หรือ dense ในเครื่อง และ `serper` ซึ่งค้นเว็บผ่าน Serper Google Search API
- **Qwen3-Embedding-8B** เป็น embedding model ของการค้นแบบ dense
- **Tevatron** เป็น dependency สำหรับ benchmark BrowseComp-Plus

## ฟีเจอร์หลัก

**สูตรการสร้างโมเดลแบบเปิด** ครอบคลุมชุดข้อมูล trajectory, corpus, โมเดล, วิธี distillation, โค้ดสำหรับ train และ log ของการประเมินผล ทำให้ศึกษาหรือทำซ้ำได้ตลอดกระบวนการ

**Deep research agent** รับคำถามแล้วค้นเว็บ เปิดอ่านหน้าเว็บ และดึงข้อมูลที่เกี่ยวข้องโดยอัตโนมัติ ผลลัพธ์มีทั้งคำตอบสุดท้ายและขั้นตอนการให้เหตุผลระหว่างทาง

**Framework สำหรับประเมินผล** รองรับ benchmark ด้าน deep research สี่ชุด

- **BrowseComp-Plus** ใช้ search service ในเครื่อง และแยกดูผลของ retriever กับ LLM agent ได้
- **BrowseComp** วัดความสามารถของ browsing agent
- **GAIA-text** เป็นส่วนที่มีเฉพาะข้อความของ GAIA
- **xbench-DeepResearch** เป็นชุดทดสอบภาษาจีน

ผู้พัฒนารายงานว่าโมเดลมี accuracy 54.8% บน BrowseComp-Plus สูงกว่า GPT-4.1, Claude-Opus-4, Gemini-2.5-Pro, DeepSeek-R1 และ Tongyi-DeepResearch

## การติดตั้งและการใช้งาน

ผู้พัฒนาใช้งาน repository นี้บน Linux กับ GPU NVIDIA A100 80GB จำนวน 8 ตัว และระบุว่าฮาร์ดแวร์แบบอื่นใช้ได้เช่นกันหากปรับ parameter ให้สอดคล้อง สภาพแวดล้อมที่ต้องเตรียมคือ Python 3.12, OpenJDK 21, `uv` และ Tevatron ซึ่งติดตั้งจาก source จากนั้นจึงติดตั้ง dependency ของโปรเจกต์และเตรียม benchmark

```bash
uv pip install -e .
bash setup.sh
cp .env.template .env
```

ไฟล์ `.env` ใช้เก็บ `SERPER_API_KEY` สำหรับค้นเว็บเมื่อเลือก backend `serper` และ `OPENAI_API_KEY` สำหรับให้คะแนนในขั้นประเมินผล ตัวอย่างต่อไปนี้เปิด vLLM server สองตัวบน GPU สี่ตัว รัน agent กับ GAIA แล้วประเมินผล

```bash
bash scripts/start_nemotron_servers.sh 2 8001 0,1,2,3
bash run_agent.sh results/gaia/OpenResearcher_serper 8001 2 gaia serper OpenResearcher/OpenResearcher-30B-A3B
python eval.py --input_dir results/gaia/OpenResearcher_serper
```

การถามคำถามเดี่ยวทำผ่าน Python ได้ด้วยฟังก์ชัน `run_one` ส่วนการ train โมเดลเองใช้ branch `openresearcher` ของ Megatron-LM ฉบับที่ทีมปรับแก้ ซึ่งมีคำแนะนำแยกไว้ต่างหาก

## บริบทในระบบนิเวศ

ข้อมูลของ OpenResearcher ถูกนำไปใช้กับ **Nemotron 3 Ultra** ของ NVIDIA และโปรเจกต์ยังถูกใช้สร้าง deep research trajectory ใน **NeMo Data Designer**

ด้านการใช้งานร่วมกัน OpenResearcher อาศัย [vLLM](https://github.com/vllm-project/vllm) ซึ่งเป็น inference และ serving engine ที่มี API server แบบ OpenAI-compatible เป็นชั้นที่ให้บริการโมเดลแก่ agent

ด้านทางเลือก [Local Deep Research](https://github.com/LearningCircuit/local-deep-research) เป็นผู้ช่วยวิจัยพร้อม web interface ที่ต่อกับ LLM ได้หลายราย ทั้งแบบ local และ cloud และสร้างรายงานพร้อม citation ส่วน OpenResearcher เน้นที่ตัวโมเดลซึ่ง train มาเพื่องาน deep research โดยเฉพาะ พร้อมข้อมูลและเครื่องมือสำหรับ train และวัดผล