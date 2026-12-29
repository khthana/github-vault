---
url: "https://github.com/xlite-dev/LeetCUDA"
displayName: "LeetCUDA"
category: "Data & Machine Learning"
tags:
  - "gpu"
  - "tutorials"
summary: "รวบรวมเนื้อหาการเรียนรู้การเขียน CUDA kernel"
addedDate: "2026-05-12"
---

### LeetCUDA: Modern CUDA Learn Notes with PyTorch
### ภาพรวมและที่มาของโปรเจกต์
**LeetCUDA** คือ repository แบบ open-source ที่รวบรวมเนื้อหาการเรียนรู้การเขียน CUDA kernel อย่างเป็นระบบ โดยมีเนื้อหาครอบคลุมตั้งแต่ระดับพื้นฐานไปจนถึงระดับขั้นสูงสุดที่ใกล้เคียงกับ production-grade library ชั้นนำอย่าง cuBLAS และ FlashAttention ชื่อ "LeetCUDA" มีนัยยะคล้ายกับ LeetCode ซึ่งเป็นแพลตฟอร์มฝึกแก้โจทย์ algorithm แต่ในที่นี้หมายถึงการฝึกเขียน CUDA kernel ผ่านการลงมือปฏิบัติทีละ kernel อย่างเป็นลำดับขั้น
โปรเจกต์นี้พัฒนาโดย **DefTruth** และผู้ร่วมพัฒนาจำนวนมาก เผยแพร่ภายใต้ GPL-3.0 license และได้รับความนิยมอย่างสูง โดยมี star มากกว่า 10,000 และ fork เกือบ 1,000 ใน GitHub นับตั้งแต่เปิดตัวในปี 2025 โปรเจกต์ยังได้รับการ featured จาก HelloGitHub ซึ่งเป็นชุมชนรวบรวม open-source project ที่น่าสนใจของจีน สะท้อนถึงการยอมรับในระดับนานาชาติ
### วัตถุประสงค์และกลุ่มเป้าหมาย
LeetCUDA ออกแบบมาเพื่อตอบสนองความต้องการของนักพัฒนาที่ต้องการเรียนรู้การเขียน CUDA kernel อย่างลึกซึ้งในบริบทของ modern deep learning โดยเฉพาะผู้ที่มีพื้นฐาน Python และ PyTorch แล้ว แต่ต้องการก้าวไปสู่การเข้าใจและเขียน kernel ระดับ C++/CUDA ด้วยตนเอง แนวทางการสอนของโปรเจกต์ดำเนินไปแบบ **progressive learning** คือเรียงลำดับจาก kernel ที่เรียบง่าย เช่น elementwise operations ไปจนถึง kernel ที่ซับซ้อนที่สุดอย่าง HGEMM ด้วย Tensor Cores และ FlashAttention-2 ด้วย MMA PTX instructions ล้วน
### สถาปัตยกรรมและโครงสร้างของ Repository
โครงสร้างของ repository แบ่งออกเป็นหมวดหมู่หลักดังนี้ โฟลเดอร์ `kernels/` เป็นแกนกลางของโปรเจกต์ รวบรวม CUDA kernel มากกว่า 200 ตัวที่จัดกลุ่มตามประเภทการดำเนินการ โฟลเดอร์ `docs/` รวมเอกสารประกอบ และ `slides/` รวม presentation สำหรับการสอน นอกจากนี้ยังมี **HGEMM** และ **ffpa-attn** เป็น git submodule ที่เชื่อมโยงกับ repository แยกต่างหากที่พัฒนาขึ้นเฉพาะทาง
แต่ละ kernel ในโปรเจกต์ใช้ **workflow** มาตรฐาน 3 ขั้นตอน ได้แก่ การเขียน CUDA kernel ในภาษา C++/CUDA การสร้าง Python bindings ผ่าน PyTorch extension และการรัน unit tests เพื่อตรวจสอบความถูกต้องและประสิทธิภาพ ซึ่งช่วยให้ผู้เรียนเข้าใจกระบวนการนำ custom kernel ไปใช้งานจริงในระบบที่ใช้ PyTorch
### เทคโนโลยีและ API หลักที่ใช้
LeetCUDA เน้นการใช้ **Tensor Cores** ซึ่งเป็นหน่วยประมวลผลเฉพาะทางใน NVIDIA GPU สำหรับการคำนวณเมทริกซ์ โดยสอนการเข้าถึง Tensor Cores ผ่าน 3 ระดับ API ได้แก่ **WMMA** (Warp Matrix Multiply-Accumulate) ที่เป็น high-level API, **MMA PTX** ซึ่งเป็น low-level inline assembly ที่ให้การควบคุมสูงสุด และ **CuTe** ซึ่งเป็น abstraction layer จาก NVIDIA CUTLASS library ที่ช่วยจัดการ layout และ tiling อย่างมีโครงสร้าง
ในส่วนของ data type โปรเจกต์รองรับ **FP32**, **TF32**, **FP16 (half)**, **BF16** และ **FP8** (ทั้ง e4m3 และ e5m2 format) ครอบคลุมรูปแบบตัวเลขที่ใช้ใน modern LLM training และ inference ครบถ้วน เทคนิคการเพิ่มประสิทธิภาพที่ปรากฏในโปรเจกต์ประกอบด้วย **Vectorized Load/Store** (128-bit pack operations), **SMEM Swizzling** เพื่อลด bank conflicts, **Double Buffering** ด้วย register, **Copy Async** สำหรับ pipelining, **Multi-Stage Buffering**, และ **Warp/Block Swizzling** เพื่อปรับปรุง L2 cache locality
### ฟีเจอร์หลักและเนื้อหา Kernel
**HGEMM (Half-precision General Matrix Multiply)** คือ flagship feature ของโปรเจกต์ สามารถทำความเร็ว 98–100% ของ cuBLAS บน GPU รุ่น NVIDIA L20, RTX 4090 และ RTX 3080 Laptop ซึ่งถือเป็นผลลัพธ์ที่โดดเด่นมากสำหรับ hand-written kernel โดยนำเสนอการ implement ตั้งแต่ WMMA API จนถึง MMA PTX และ CuTe API พร้อมเทคนิค Block/Warp Swizzle และ Multi-Stage pipeline
**FlashAttention-2 ด้วย MMA PTX** เป็นอีกหนึ่งผลงานสำคัญ โดยสาธิตการ implement **Flash Attention** algorithm แบบ from scratch โดยไม่พึ่งพา library สำเร็จรูป เนื้อหาครอบคลุมหลายสายการพัฒนา ได้แก่ Split KV (แบบ FlashAttention-1), Split Q (แบบ FlashAttention-2 ที่เร็วกว่า), Shared KV SMEM (ลด SRAM ลงครึ่งหนึ่ง), Fully Shared QKV SMEM (ลด SRAM เหลือ 1 ใน 4 ของ FA2 ดั้งเดิม) และ Fine-grained QKV Tiling ที่สามารถขยาย head dimension ได้ถึง 1024 ผลการทดสอบแสดงให้เห็นว่า implementation บางรูปแบบสามารถทำได้เร็วกว่า FlashAttention-2 อย่างเป็นทางการ ถึง 1.5–2.1 เท่า บน GPU รุ่นต่าง ๆ
**200+ CUDA Kernels** จัดเรียงตามระดับความยาก ตั้งแต่ระดับ Easy สำหรับ elementwise operations อย่าง sigmoid, relu, gelu, swish, layer norm, rms norm, softmax และ rope encoding ไปจนถึงระดับ Medium สำหรับ warp/block reduce, dot product และ matrix transpose และระดับ Hard ถึง Hard++ สำหรับ SGEMV, SGEMM, HGEMM และ Flash Attention variants ทั้งหมดนี้มี Python bindings สำเร็จรูปให้ทดสอบได้ทันที โปรเจกต์ยังรวม kernel ที่เขียนด้วย **Triton** และ **CUTLASS** เพื่อเปรียบเทียบ paradigm การพัฒนา GPU kernel ที่หลากหลาย
นอกจาก kernel ยังมีบทความบล็อก (blogs) มากกว่า 100 บทความที่ครอบคลุมหัวข้อ LLM และ CUDA ซึ่งเชื่อมโยงกับ kernel แต่ละตัวเพื่อให้ผู้อ่านเข้าใจบริบททางทฤษฎีก่อนลงมือปฏิบัติ
### โปรเจกต์ย่อยที่เกี่ยวข้อง
LeetCUDA เชื่อมโยงกับ ecosystem ของ repository อื่นในกลุ่ม `xlite-dev` ที่ผู้พัฒนาคนเดียวกันสร้างขึ้น ได้แก่ **HGEMM** repository ที่แยกออกมาเฉพาะเรื่อง matrix multiplication อย่างละเอียด, **ffpa-attn** (Flash Prefill Attention) ที่เป็น refactored version ของ Fine-grained QKV Tiling สำหรับ large head dimension ซึ่งรายงานว่าเร็วกว่า SDPA (Scaled Dot-Product Attention) ของ PyTorch ถึง 1.8–3 เท่าในบางกรณี และ **Cache-DiT** ที่เป็น library สำหรับ Diffusion Transformer ซึ่งนำ context parallel attention มาใช้ใน image/video generation pipeline
### การติดตั้งและการใช้งาน
การติดตั้ง LeetCUDA ต้องมี NVIDIA GPU ที่รองรับ CUDA Compute Capability ในระดับที่รองรับ Tensor Cores (ตั้งแต่ Volta architecture ขึ้นไป, หรือ Ampere/Ada สำหรับ FP8) ผู้ใช้ clone repository พร้อม submodules ด้วยคำสั่ง `git clone --recursive` จากนั้นแต่ละ kernel มีระบบ build ของตัวเอง โดยส่วนใหญ่ใช้ทั้ง Makefile สำหรับ compile CUDA source และ `pip install` สำหรับ Python extension binding ซึ่งพึ่งพา PyTorch, CUDA Toolkit และ NVIDIA CUTLASS library โปรเจกต์ยังมีการกำหนด code formatting style ผ่าน `.clang-format` และ `.pre-commit-config.yaml` สำหรับผู้ที่ต้องการ contribute
### บริบทใน Ecosystem ของ GPU Computing
LeetCUDA เกิดขึ้นในช่วงเวลาที่ความต้องการนักพัฒนาที่เชี่ยวชาญ CUDA programming เพิ่มขึ้นอย่างรวดเร็ว เนื่องจากความต้องการ optimize LLM inference และ training ในระดับ kernel นั้นสูงมาก library หลักในอุตสาหกรรมอย่าง **cuBLAS**, **CUTLASS**, **Triton** และ **FlashAttention** มีความซับซ้อนสูงและเอกสารระดับเริ่มต้นมีจำกัด LeetCUDA จึงทำหน้าที่เป็น **learning bridge** ที่ช่วยให้นักวิจัยและวิศวกรที่มีพื้นฐาน Python/PyTorch สามารถเข้าใจ internals ของ GPU computing ในเชิงลึก และสามารถนำความเข้าใจนั้นไปพัฒนา custom kernel สำหรับงาน research หรือ production ได้อย่างมีประสิทธิภาพ
