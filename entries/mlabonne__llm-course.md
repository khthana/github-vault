---
url: "https://github.com/mlabonne/llm-course"
displayName: "LLM Course"
category: "LLM :: Learning & Resources"
tags:
  - "course"
  - "ai-engineering"
  - "notebooks"
  - "google-colab"
  - "fine-tuning"
  - "quantization"
summary: "หลักสูตรฟรีสำหรับเรียนรู้ Large Language Models (LLMs) ผ่าน roadmap และ Colab notebooks ตั้งแต่พื้นฐาน การสร้างและ fine-tune โมเดล ไปจนถึงการพัฒนาและ deploy แอปพลิเคชัน"
addedDate: "2026-12-30"
---

**LLM Course** คือหลักสูตรสำหรับเรียนรู้ **Large Language Models (LLMs)** ที่เผยแพร่ฟรีบน GitHub ในรูปแบบ **roadmap** ประกอบกับ **Colab notebooks** เนื้อหาแบ่งเป็นสามส่วน ได้แก่ ความรู้พื้นฐาน การสร้างโมเดลด้วยเทคนิคสมัยใหม่ และการพัฒนาแอปพลิเคชันที่ใช้ LLM ไปจนถึงการ deploy แต่ละหัวข้อสรุปแนวคิดสำคัญไว้สั้น ๆ แล้วรวบรวมแหล่งเรียนรู้ภายนอกสำหรับศึกษาต่อ เช่น บทความ วิดีโอ งานวิจัย และเอกสารของเครื่องมือ

## ผู้จัดทำ

หลักสูตรนี้จัดทำโดย **Maxime Labonne** (บัญชี GitHub `mlabonne`) ซึ่งเป็นผู้เขียน notebook และบทความจำนวนมากที่ใช้ประกอบเนื้อหา และเป็นผู้เขียนร่วมของหนังสือ **LLM Engineer's Handbook** ที่ต่อยอดจากหลักสูตรนี้ หนังสือดังกล่าวครอบคลุมการสร้างแอปพลิเคชัน LLM แบบ end-to-end ตั้งแต่การออกแบบจนถึงการ deploy ผู้จัดทำระบุว่าตัวหลักสูตรจะยังคงเปิดให้เรียนฟรีตลอดไป โดยการซื้อหนังสือเป็นช่องทางหนึ่งในการสนับสนุนผลงาน

## เนื้อหาและการจัดหมวด

### LLM Fundamentals

ส่วนพื้นฐานซึ่งเป็นทางเลือก ครอบคลุมคณิตศาสตร์สำหรับ machine learning (linear algebra, calculus, probability และ statistics), Python กับไลบรารีด้าน data science, **neural networks** และ **Natural Language Processing (NLP)**

### The LLM Scientist

ส่วนที่มุ่งเน้นการสร้าง LLM ให้มีคุณภาพดีที่สุดด้วยเทคนิคล่าสุด แบ่งเป็นหัวข้อดังนี้

- **LLM Architecture**: tokenization, attention mechanisms และ sampling techniques
- **Pre-Training Models**: การเตรียมข้อมูล, distributed training และการติดตามผลการฝึก
- **Post-Training Datasets**: chat templates, synthetic data generation และการกรองคุณภาพข้อมูล
- **Supervised Fine-Tuning**: full fine-tuning, **LoRA** และ **QLoRA** รวมถึงพารามิเตอร์สำคัญในการฝึก
- **Preference Alignment**: **DPO**, **GRPO** และ **PPO**
- **Evaluation**: automated benchmarks, human evaluation และ model-based evaluation
- **Quantization**: GGUF กับ llama.cpp, GPTQ, AWQ, SmoothQuant และ ZeroQuant
- **New Trends**: model merging, multimodal models, interpretability และ test-time compute

### The LLM Engineer

ส่วนที่มุ่งเน้นการสร้างแอปพลิเคชันที่ใช้ LLM ในระดับ production โดยมีหัวข้อต่าง ๆ รวมถึงการรัน LLM ผ่าน API หรือบนเครื่องของตนเอง, prompt engineering, structured output, การสร้าง vector storage, **Retrieval Augmented Generation (RAG)** ทั้งระดับพื้นฐานและขั้นสูง และ **agents** ซึ่งกล่าวถึง Model Context Protocol (MCP), Agent2Agent (A2A) และ framework สำหรับพัฒนา agent

### Notebooks

notebook ที่ผู้จัดทำเขียนเองจัดเป็นสี่กลุ่ม และเปิดใช้งานผ่าน **Google Colab** ได้ โดยหลายรายการมีบทความอธิบายประกอบ

- **Tools**: เครื่องมือที่ทำงานเฉพาะด้านโดยอัตโนมัติ เช่น LLM AutoEval สำหรับประเมินโมเดล, LazyMergekit สำหรับรวมโมเดล, LazyAxolotl สำหรับ fine-tuning และ AutoQuant สำหรับ quantization
- **Fine-tuning**: ตัวอย่างการปรับแต่งโมเดลตระกูล Llama, Mistral และ CodeLlama ด้วย Unsloth, Axolotl, ORPO, DPO และ QLoRA
- **Quantization**: ตั้งแต่แนวคิดเบื้องต้นจนถึงการใช้ GPTQ, GGUF และ ExLlamaV2
- **Other**: การรวมโมเดลด้วย MergeKit, การสร้าง Mixture of Experts, abliteration, การใช้ knowledge graphs และ decoding strategies

## เหมาะกับใคร

การแบ่งเนื้อหาเป็นสามส่วนรองรับเป้าหมายที่ต่างกัน ส่วน **LLM Scientist** เหมาะกับผู้ที่ต้องการสร้างหรือปรับแต่งโมเดล ส่วน **LLM Engineer** เหมาะกับผู้ที่ต้องการนำโมเดลไปสร้างแอปพลิเคชันและ deploy ผู้จัดทำแนะนำว่าไม่จำเป็นต้องเริ่มจากส่วนพื้นฐาน แต่ใช้เป็นแหล่งอ้างอิงเมื่อต้องการได้ และการเรียนเรื่องสถาปัตยกรรมของ LLM ไม่จำเป็นต้องรู้จัก Transformer ในเชิงลึก เพียงเข้าใจขั้นตอนหลักของการทำงาน ส่วน pre-training ไม่ใช่จุดเน้นของหลักสูตร เนื่องจากใช้ทรัพยากรการประมวลผลและค่าใช้จ่ายสูง

## บริบทในระบบนิเวศ

หลักสูตรนี้ทำหน้าที่เป็นแผนที่การเรียนรู้ที่เชื่อมแนวคิดเข้ากับเครื่องมือและแหล่งเรียนรู้ภายนอก โดยเน้นเรื่อง LLM โดยตรง ต่างจากหลักสูตรด้าน AI engineering ที่มีขอบเขตกว้างกว่า

- [AI Engineering From Scratch](https://github.com/rohitg00/ai-engineering-from-scratch) เป็นทางเลือกที่ให้ผู้เรียนเขียนอัลกอริทึมขึ้นเองก่อนใช้ framework และครอบคลุม computer vision กับ speech ด้วย
- [Open Source AI Engineering Roadmap](https://github.com/AgenticAiLabs/Ai-Engineering-Roadmap) เป็นทางเลือกที่จัดการเรียนเป็นลำดับขั้น มี checkpoint และ capstone project และให้น้ำหนักกับ Agentic AI
- [unslothai/notebooks](https://github.com/unslothai/notebooks) ใช้ฝึกปฏิบัติต่อจากหัวข้อ fine-tuning ได้ เนื่องจากรวม notebook ที่ใช้ Unsloth กับโมเดลและงานหลากหลายประเภท