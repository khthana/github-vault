---
url: "https://github.com/vllm-project/vllm"
displayName: "vLLM"
category: "LLM :: Models & Inference"
tags:
  - "inference"
  - "model-serving"
summary: "A high-throughput and memory-efficient inference and serving engine for LLMs"
addedDate: "2026-05-09"
---

### vLLM: High-Throughput and Memory-Efficient Inference and Serving Engine for LLMs
### ภาพรวมของโปรเจกต์
**vLLM** (Virtual Large Language Model) คือ open-source library และ serving engine สำหรับการ inference ของ Large Language Models (LLMs) ที่ออกแบบมาเพื่อตอบโจทย์ด้าน throughput สูงและการใช้หน่วยความจำอย่างมีประสิทธิภาพ โปรเจกต์นี้มีคำอธิบายสั้นๆ ว่า "Easy, fast, and cheap LLM serving for everyone" ซึ่งสะท้อนเจตนารมณ์หลักในการทำให้การ deploy LLMs ในระดับ production เป็นไปได้สำหรับทุกองค์กร โดยไม่ต้องพึ่งพาทรัพยากร compute ที่มากเกินจำเป็น
### ต้นกำเนิดและผู้พัฒนา
vLLM ริเริ่มพัฒนาโดยนักวิจัยจาก **Sky Computing Lab ที่ UC Berkeley** นำโดย Woosuk Kwon, Zhuohan Li, Siyuan Zhuang, Ying Sheng, Lianmin Zheng และ Ion Stoica ซึ่งเป็นกลุ่มเดียวกับที่พัฒนาโครงสร้างพื้นฐาน AI อื่นๆ อย่าง Ray และ Alpa โปรเจกต์นี้เปิดตัวสู่สาธารณะในปี 2023 พร้อมกับการตีพิมพ์บทความวิจัย "Efficient Memory Management for Large Language Model Serving with PagedAttention" ใน ACM SIGOPS 2023 นับจากนั้น vLLM ได้วิวัฒน์เป็นโปรเจกต์ที่ขับเคลื่อนโดยชุมชนขนาดใหญ่ โดยมีผู้ร่วมพัฒนากว่า **2,176 คน** จากทั้งภาคการศึกษาและอุตสาหกรรม ปัจจุบันมี star บน GitHub กว่า 70,000 และถูก fork กว่า 13,000 ครั้ง ซึ่งบ่งชี้ถึงความนิยมและการนำไปใช้งานอย่างแพร่หลายใน ecosystem การพัฒนา AI
### เทคโนโลยีหลัก: PagedAttention
นวัตกรรมสำคัญที่สุดของ vLLM คือ **PagedAttention** ซึ่งเป็น attention algorithm ที่ได้รับแรงบันดาลใจจากกลไก virtual memory และ paging ในระบบปฏิบัติการ ปัญหาเดิมของระบบ LLM serving คือการจัดการ **KV cache** (Key-Value cache) ซึ่งเป็นโครงสร้างข้อมูลที่เก็บ attention keys และ values ของ tokens ทั้งหมดระหว่าง autoregressive decoding KV cache มีขนาดใหญ่ (อาจสูงถึง 1.7 GB ต่อ sequence สำหรับ LLaMA-13B) และมีขนาดผันแปรตาม sequence length ส่งผลให้ระบบเดิมสูญเสียหน่วยความจำไป 60–80% จาก fragmentation และ over-reservation
PagedAttention แก้ปัญหานี้โดยแบ่ง KV cache ออกเป็น **block** ขนาดคงที่ ซึ่งสามารถจัดเก็บในตำแหน่งหน่วยความจำที่ไม่ต่อเนื่อง (non-contiguous memory) ได้ โดยใช้ block table ในการ map ระหว่าง logical blocks กับ physical blocks คล้ายกับกลไก page table ของ OS ผลลัพธ์คือ memory waste ลดลงเหลือต่ำกว่า 4% ซึ่งทำให้ระบบสามารถรัน request จำนวนมากพร้อมกันใน batch เดียวได้อย่างมีประสิทธิภาพ นอกจากนี้ PagedAttention ยังรองรับ **Copy-on-Write memory sharing** ทำให้ request หลายรายการที่ใช้ prompt เดียวกัน (เช่นใน parallel sampling หรือ beam search) สามารถแชร์ physical blocks ได้โดยตรง ช่วยลด memory overhead ได้สูงสุดถึง 55%
### สถาปัตยกรรมและการออกแบบระบบ
vLLM มีสถาปัตยกรรมแบบ layered ที่แยกส่วนการทำงานอย่างชัดเจน **LLM Engine** เป็น core component ที่จัดการ lifecycle ของ request ทั้งหมด รวมถึงการ scheduling และ memory management **Scheduler** ทำหน้าที่เลือก request ที่จะถูก process ในแต่ละ iteration โดยใช้กลยุทธ์ **Continuous Batching** ซึ่งแตกต่างจาก static batching ตรงที่สามารถเพิ่มหรือลด request ใน batch ได้แบบ dynamic โดยไม่ต้องรอให้ทุก request ใน batch เสร็จพร้อมกัน
ในระดับ execution, vLLM ใช้ **CUDA/HIP graph** เพื่อลด kernel launch overhead และรองรับ optimized CUDA kernels ที่รวม **FlashAttention** และ **FlashInfer** ไว้ด้วย ส่วน codebase หลักเขียนด้วย Python (87.5%) ร่วมกับ CUDA (6.7%) และ C++ (4.2%) สำหรับส่วนที่ต้องการ performance สูง
ระบบรองรับ **Speculative Decoding** ซึ่งเป็นเทคนิคที่ใช้ draft model ขนาดเล็กในการสร้าง candidate tokens ก่อน แล้วให้ model หลักตรวจสอบในขั้นเดียว ช่วยเพิ่ม throughput ในสถานการณ์ที่ output มีรูปแบบที่ predictable รวมถึงรองรับ **Chunked Prefill** ที่แบ่ง prefill phase ออกเป็น chunk เพื่อลด latency spike
### ฟีเจอร์หลัก
ด้าน **Quantization** vLLM รองรับวิธีการลด precision หลายรูปแบบ ได้แก่ GPTQ, AWQ, AutoRound, INT4, INT8 และ FP8 ซึ่งช่วยให้ deploy โมเดลขนาดใหญ่บน hardware ที่มีหน่วยความจำจำกัดได้
ด้าน **Distributed Inference** รองรับ parallelism หลายแบบในคราวเดียวกัน ได้แก่ Tensor Parallelism, Pipeline Parallelism, Data Parallelism และ Expert Parallelism (สำหรับ Mixture-of-Experts models) ทำให้สามารถ scale การทำงานข้าม GPU และข้าม node ได้
ด้าน **Multi-LoRA Support** vLLM รองรับการ serve adapter หลายตัวพร้อมกันบน base model เดียว ทำให้เหมาะสมกับการ deploy โมเดลที่ถูก fine-tune มาหลายเวอร์ชันในระบบเดียว
ด้าน **Prefix Caching** ระบบสามารถ cache KV ของ prefix ที่ใช้ซ้ำบ่อยๆ เช่น system prompt ยาวๆ ทำให้ไม่ต้อง recompute ในทุก request
ด้าน **OpenAI-compatible API Server** vLLM เปิด endpoint ที่เข้ากันได้กับ OpenAI API ทำให้แอปพลิเคชันที่เดิมใช้ OpenAI สามารถ migrate มาใช้ local model ได้โดยแทบไม่ต้องแก้ code
### โมเดลที่รองรับ
vLLM รองรับโมเดลประเภทหลักๆ ครบถ้วน ได้แก่ Transformer-based LLMs (Llama, Qwen, Mistral, DeepSeek), **Mixture-of-Experts (MoE)** models (Mixtral, DeepSeek-V2/V3), Embedding models (E5-Mistral) และ **Multi-modal LLMs** (LLaVA, Qwen-VL) โดยรองรับการโหลดโมเดลจาก Hugging Face Hub โดยตรง
### Hardware ที่รองรับ
แม้ว่าจะออกแบบมาสำหรับ NVIDIA GPU เป็นหลัก แต่ vLLM ยังรองรับ **AMD GPU** ผ่าน HIP, Intel CPU และ GPU, Google TPU, ARM CPU, PowerPC CPU รวมถึง hardware เฉพาะทางอย่าง Intel Gaudi, IBM Spyre และ Huawei Ascend ทำให้เป็นหนึ่งใน inference engine ที่มีความครอบคลุมด้าน hardware สูงที่สุดในปัจจุบัน
### การติดตั้ง
การติดตั้งพื้นฐานทำได้ผ่าน pip โดยตรง:
bash
`pip install vllm`
สำหรับ offline inference ใช้งานผ่าน Python API:
python
`from vllm import LLM<br><br>llm = LLM(model="meta-llama/Llama-3-8b")<br>outputs = llm.generate(["Hello, my name is"])`
สำหรับ online serving เปิด API server ด้วยคำสั่งเดียว:
bash
`python -m vllm.entrypoints.openai.api_server --model meta-llama/Llama-3-8b`
จากนั้นสามารถ query ผ่าน HTTP ในรูปแบบเดียวกับ OpenAI API ได้ทันที นอกจากนี้ยังมี Docker image และ Helm chart สำหรับการ deploy บน Kubernetes พร้อมรองรับ Prometheus metrics และ OpenTelemetry สำหรับ observability
### บริบทใน Ecosystem
vLLM ถือเป็นหนึ่งในองค์ประกอบสำคัญของ open-source LLM serving ecosystem โดยแข่งขันและเสริมกับเครื่องมืออื่นๆ เช่น **TGI (Text Generation Inference)** ของ Hugging Face, **TensorRT-LLM** ของ NVIDIA และ **DeepSpeed-MII** ของ Microsoft จุดแข็งของ vLLM คือความสมดุลระหว่าง ease of use, performance และ hardware flexibility ทำให้เป็นที่นิยมในงานวิจัยและ production deployment พร้อมกัน
ใน deployment stack, vLLM มักถูกใช้ร่วมกับ **Ray Serve** สำหรับ distributed serving, **LangChain** หรือ **LlamaIndex** สำหรับ RAG pipelines และ framework ระดับสูงอื่นๆ นอกจากนี้ยังมีการ integrate กับ **Amazon SageMaker** และ cloud platforms ต่างๆ โปรเจกต์ใช้สัญญาอนุญาต **Apache-2.0** ทำให้สามารถนำไปใช้ในเชิงพาณิชย์ได้อย่างเสรี และได้รับการสนับสนุนจากองค์กรชั้นนำอย่าง NVIDIA, AMD, Intel, Google และ IBM ซึ่งต่างส่ง contributor เข้ามาพัฒนาการรองรับ hardware ของตนเองในโปรเจกต์นี้
