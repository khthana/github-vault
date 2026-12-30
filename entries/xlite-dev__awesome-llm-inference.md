---
url: "https://github.com/xlite-dev/Awesome-LLM-Inference"
displayName: "Awesome-LLM-Inference"
category: "LLM :: Learning & Resources"
tags:
  - "awesome-list"
  - "research-papers"
  - "inference"
  - "quantization"
  - "model-serving"
  - "kv-cache"
summary: "awesome list รวมงานวิจัยด้าน LLM/VLM inference พร้อมลิงก์ paper และโค้ด จัดหมวดตามเทคนิค เช่น quantization, attention, KV cache, continuous batching, parallelism และการแยก prefill กับ decoding"
addedDate: "2026-12-30"
---

**Awesome-LLM-Inference** คือ curated list ที่รวบรวมงานวิจัยด้าน **LLM inference** และ **VLM inference** พร้อมลิงก์ไปยัง paper และโค้ดของแต่ละงาน ใช้สำหรับค้นหาและติดตามเทคนิคที่ทำให้การรันโมเดลภาษาขนาดใหญ่เร็วขึ้นหรือใช้ทรัพยากรน้อยลง ตั้งแต่ระดับ attention kernel และ quantization ไปจนถึงการออกแบบระบบ serving ที่ทำงานบนหลาย GPU และหลาย node

## ผู้จัดทำ

รายการนี้เผยแพร่โดยบัญชี GitHub **xlite-dev** ส่วนข้อมูลอ้างอิงแบบ BibTeX ใน README ระบุผู้จัดทำว่า xlite-dev, liyucheng09 และคณะ โดยลงปี 2024 และ README แสดงสัญญาอนุญาตเป็น **GPLv3.0**

README ยังแนะนำ repository อื่นของบัญชีเดียวกัน ได้แก่ **Awesome-DiT-Inference** ซึ่งเป็นรายการด้าน diffusion inference และ **LeetCUDA** ซึ่งเป็นบันทึกการเรียนรู้ CUDA นอกจากนี้ งานของ xlite-dev เองคือ **FFPA** (Flash Prefill Attention) ก็อยู่ในหมวด attention ของรายการด้วย

## เนื้อหาและการจัดหมวด

เนื้อหาหลักอยู่ใน README ในรูปแบบตารางแยกตามหัวข้อ แต่ละแถวระบุเดือนและปีของงาน ชื่องานพร้อมหน่วยงานต้นสังกัด ลิงก์ไปยัง paper, เอกสาร หรือ blog ลิงก์ไปยังโค้ด และ **ระดับการแนะนำ** เป็นจำนวนดาว งานที่ไม่มี paper หรือโค้ดจะมีเครื่องหมายเตือนในช่องนั้น และงานชิ้นเดียวกันอาจปรากฏในหลายหมวดได้ เช่น Mooncake และ FlashAttention-3

หัวข้อทั้งหมดแบ่งเป็นกลุ่มกว้าง ๆ ได้ดังนี้

- **ภาพรวมและงานเด่น:** หัวข้อ LLM/VLM ที่กำลังได้รับความสนใจ, งานของ DeepSeek และ Multi-head Latent Attention (MLA) และ survey ด้าน algorithm กับการประเมินผล
- **ระบบและการ serving:** framework สำหรับ train และ inference, continuous/in-flight batching, parallelism แบบหลาย GPU และหลาย node และการแยก prefill ออกจาก decoding
- **การบีบอัดโมเดล:** quantization ของ weight และ activation, structured pruning, knowledge distillation และ weight sparsity
- **Attention และหน่วยความจำ:** sparse attention และ attention ที่คำนึงถึง IO/FLOPs, การจัดการ KV cache, long context และการบีบอัด prompt หรือ context
- **การเร่ง decoding:** early exit และ parallel decoding/sampling
- **สถาปัตยกรรมและ hardware:** Mixture-of-Experts (MoE), สถาปัตยกรรมที่ไม่ใช่ Transformer, inference บน CPU, NPU, FPGA และอุปกรณ์พกพา และการคูณ matrix (GEMM) บน Tensor Cores
- **หัวข้ออื่น:** VLM, position embedding และการประยุกต์ใช้ LLM inference

ตัวอย่างงานในหมวด framework ได้แก่ vLLM, SGLang, TensorRT-LLM, llama.cpp, LMDeploy และ MLC-LLM ส่วนหมวด quantization มีงานอย่าง GPTQ, AWQ, SmoothQuant และ BitNet ขณะที่หมวด parallelism ครอบคลุม DeepSpeed-ZeRO, Megatron-LM, Ring Attention และ DeepSpeed Ulysses

นอกจากตารางแล้ว repository ยังมี script ชื่อ `download_pdfs.py` สำหรับดาวน์โหลดไฟล์ PDF ของงานในรายการ โดย README ระบุว่าโค้ดนี้สร้างด้วย Doubao AI

```bash
python3 download_pdfs.py
```

## เหมาะกับใคร

สำหรับผู้เริ่มต้น โครงการจัดทำเอกสาร **Awesome LLM Inference for Beginners** เป็น PDF ความยาว 500 หน้า ครอบคลุมหัวข้อพื้นฐาน เช่น FlashAttention, PagedAttention, FlexGen, LLM.int8(), SmoothQuant, AWQ, ZeroQuant, RoPE และ Continuous Batching ส่วนตารางใน README เหมาะกับการค้นงานวิจัยเฉพาะเทคนิค เพราะแยกตามหัวข้อและมีลิงก์ไปยังโค้ดเมื่อมีการเผยแพร่

## บริบทในระบบนิเวศ

รายการนี้เน้นงานวิจัยเบื้องหลังเทคนิค inference มากกว่าการเป็นเครื่องมือสำหรับใช้งานโดยตรง [vLLM](https://github.com/vllm-project/vllm) เป็นตัวอย่างของ inference engine ที่นำเทคนิคในรายการไปใช้จริง ทั้ง PagedAttention, continuous batching, FlashAttention และ quantization แบบ GPTQ กับ AWQ โดย paper ของ vLLM เองก็อยู่ในหมวด framework

[Awesome Open Source AI](https://github.com/tonyzedginidze/awesome-opensource-ai) เป็น curated list ที่มีหมวด inference engine และ serving เช่นกัน แต่รวบรวมโปรเจกต์ open-source ตลอดทั้ง AI stack ตั้งแต่ framework และ foundation model ไปจนถึง MLOps ขณะที่ Awesome-LLM-Inference จำกัดขอบเขตที่ inference และจัดเรียงตามงานวิจัยของแต่ละเทคนิค