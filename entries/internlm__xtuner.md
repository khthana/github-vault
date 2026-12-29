---
url: "https://github.com/InternLM/xtuner"
displayName: "XTuner"
category: "LLM :: Models & Inference"
tags:
  - "fine-tuning"
summary: "Next-Generation Training Engine สำหรับ Ultra-Large MoE Models"
addedDate: "2026-05-11"
---

### XTuner: Next-Generation Training Engine สำหรับ Ultra-Large MoE Models
### ภาพรวมของโปรเจกต์
**XTuner** คือ training engine สำหรับ Large Language Model (LLM) ที่พัฒนาโดยทีม **InternLM** จากสถาบัน Shanghai AI Laboratory ประเทศจีน โดยเผยแพร่ภายใต้ Apache License 2.0 เป้าหมายหลักของโปรเจกต์นี้คือการจัดหา infrastructure สำหรับการ pre-training, supervised fine-tuning (SFT) และ reinforcement learning ของโมเดลขนาดใหญ่มากในระดับ ultra-scale โดยเฉพาะอย่างยิ่งโมเดลสถาปัตยกรรม **Mixture-of-Experts (MoE)** ซึ่งเป็นสถาปัตยกรรมที่กลายเป็น mainstream ในงานวิจัยปัจจุบัน ณ เดือนพฤษภาคม 2026 repository มีจำนวน star อยู่ที่ 5.1k และ fork ราว 414 ครั้ง สะท้อนให้เห็นถึงการยอมรับจากชุมชนนักวิจัยและวิศวกร
ประวัติของ XTuner แบ่งออกเป็นสองช่วงอย่างชัดเจน ในยุคแรก (XTuner Legacy) เน้นการ fine-tuning LLM ทั่วไปด้วยเทคนิคอย่าง LoRA และ QLoRA บน hardware ที่จำกัด แต่เมื่อเดือนกันยายน 2025 ทีมพัฒนาได้ประกาศ **XTuner V1** ซึ่งเป็นการออกแบบระบบใหม่ทั้งหมดเพื่อตอบสนองต่อการเปลี่ยนแปลงของ landscape การฝึกสอนโมเดลขนาดใหญ่ในยุคปัจจุบัน
### ผู้พัฒนาและบริบทองค์กร
XTuner อยู่ภายใต้ organization **InternLM** ซึ่งเป็นกลุ่มวิจัยและพัฒนา open-source ที่ได้รับการสนับสนุนจาก Shanghai AI Laboratory โปรเจกต์นี้เชื่อมโยงโดยตรงกับ ecosystem ของโมเดล InternLM และ InternVL ซึ่งเป็น vision-language model series ที่มีชื่อเสียงในแวดวงวิจัย AI ของจีน การพัฒนา XTuner V1 สะท้อนให้เห็นถึงความตั้งใจที่จะสร้าง training backend ที่ใช้งานได้กับโมเดลหลากหลายจากผู้พัฒนาต่างๆ ไม่ใช่เฉพาะโมเดลในตระกูล InternLM
### สถาปัตยกรรมและเทคโนโลยีหลัก
### การออกแบบที่แตกต่างจาก 3D Parallelism แบบดั้งเดิม
จุดเด่นที่สำคัญที่สุดของ XTuner V1 คือการหลีกเลี่ยง **3D Parallelism** แบบดั้งเดิม ซึ่งประกอบด้วย Tensor Parallelism, Pipeline Parallelism และ Data Parallelism ร่วมกัน แนวทางนี้มักมีความซับซ้อนสูงในการ configure และให้ประสิทธิภาพที่ไม่เหมาะสมสำหรับ MoE workload แทนที่ด้วยกลยุทธ์ใหม่ที่อิงหลัก **Fully Sharded Data Parallelism (FSDP)** เป็นแกนกลาง โดยอ้างว่าสามารถบรรลุ throughput ที่สูงกว่า 3D parallel scheme แบบเดิมสำหรับโมเดล MoE ขนาดเกิน 200B parameters ได้เป็นครั้งแรก
### Dropless Training
**Dropless Training** คือเทคนิคหลักที่ทำให้ XTuner V1 แตกต่างจากคู่แข่ง ใน MoE architecture แบบดั้งเดิม expert routing จะ drop token ที่เกิน capacity ของแต่ละ expert ทำให้เกิด information loss XTuner V1 ออกแบบ parallelism strategy ให้สามารถฝึกสอนโมเดล MoE ขนาด 200B parameters โดยไม่จำเป็นต้องใช้ **Expert Parallelism** เลย และสำหรับโมเดล 600B parameters ต้องการ Expert Parallelism เพียง intra-node (ภายใน node เดียว) เท่านั้น ซึ่งลดความซับซ้อนของ network communication ระหว่าง node ลงอย่างมีนัยสำคัญ
### Long Sequence Support
ระบบถูกออกแบบให้รองรับ **long sequence training** โดยสามารถฝึกสอน MoE 200B parameters บน sequence length ขนาด 64k tokens โดยไม่ต้องพึ่ง sequence parallelism ด้วยการนำเทคนิค memory optimization ขั้นสูงมาใช้ นอกจากนี้ยังรองรับ **DeepSpeed Ulysses** sequence parallelism สำหรับกรณีที่ต้องการ scale ออกไปไกลกว่านั้น ซึ่งให้ maximum sequence length ที่สเกลเป็น linear ตามจำนวน GPU ที่เพิ่มขึ้น
### Hardware Support
ที่น่าสนใจอย่างยิ่งคือ XTuner V1 ให้ความสำคัญกับ **Ascend NPU** (hardware ของ Huawei) อย่างจริงจัง โดยอ้างว่าสามารถบรรลุ training efficiency บน Ascend A3 Supernode ที่สูงกว่า NVIDIA H800 ซึ่งสะท้อนถึงบริบทของการพัฒนาภายในระบบนิเวศ AI ของจีนที่ต้องการลดการพึ่งพา NVIDIA hardware
### โมเดลที่รองรับ
XTuner V1 รองรับการฝึกสอนโมเดลสำคัญหลายตัวทั้งบน GPU (FP8 และ BF16) และ NPU (BF16) ได้แก่ **Intern S1**, **Intern VL** (multimodal), **Qwen3 Dense**, **Qwen3 MoE** รวมถึงโมเดลที่กำลังอยู่ระหว่างการพัฒนา support ได้แก่ **DeepSeek V3**, **KIMI K2** และ **GPT OSS** ความหลากหลายนี้แสดงให้เห็นว่า XTuner วางตัวเองเป็น training infrastructure ระดับ ecosystem ไม่ใช่เพียงเครื่องมือสำหรับโมเดลในตระกูลใดตระกูลหนึ่ง
### Algorithm และ Training Paradigm ที่รองรับ
### Pre-training และ Supervised Fine-tuning
XTuner รองรับทั้ง **Multimodal Pre-training** สำหรับ vision-language model และ **Multimodal Supervised Fine-tuning** ที่ optimize สำหรับ instruction following โดยมี Trainer API ที่ document ไว้อย่างละเอียด รองรับการกำหนดค่าผ่าน config file, custom dataset pipeline และ chat template ที่ flexible
### Reinforcement Learning
ด้านการฝึกสอนด้วย reinforcement learning ปัจจุบัน implement **GRPO (Group Relative Policy Optimization)** ซึ่งเป็น algorithm ที่ได้รับความนิยมสูงหลังการเผยแพร่ DeepSeek-R1 และยังมีแผนพัฒนา **MPO (Mixed Preference Optimization)**, **DAPO (Dynamic Sampling Policy Optimization)** และ **Multi-turn Agentic RL** ในอนาคต ซึ่งแสดงให้เห็นถึงทิศทางที่ต้องการรองรับการฝึกสอน agent ที่ซับซ้อน
### การติดตั้งและใช้งาน
XTuner สามารถติดตั้งผ่าน PyPI ได้โดยตรงด้วยคำสั่ง `pip install xtuner` ซึ่งเป็นวิธีที่เหมาะสำหรับการใช้งานทั่วไป นอกจากนี้ยังมี **Dockerfile** ให้ในรูปแบบ container image สำหรับ deployment ในสภาพแวดล้อม production และมี script `image_build.sh` สำหรับสร้าง image ด้วยตนเอง โครงสร้างโปรเจกต์ประกอบด้วยโฟลเดอร์หลักอย่าง `xtuner/` สำหรับ source code, `examples/` สำหรับตัวอย่าง, `docs/` สำหรับเอกสาร และ `autotest/` สำหรับ automated testing
### Inference Engine Integration
XTuner V1 วางแผนรองรับการ integrate กับ inference framework ชั้นนำได้แก่ **LMDeploy**, **vLLM** และ **SGLang** ซึ่งทำให้ workflow จาก training ไปยัง deployment สมบูรณ์โดยไม่จำเป็นต้องเปลี่ยน ecosystem นอกจากนี้ยังแนะนำให้ใช้ **GraphGen** สำหรับการสร้าง synthetic data เพื่อ fine-tuning
### ที่มาและการยืมแนวคิด
XTuner V1 ได้รับแรงบันดาลใจและต่อยอดจากหลายโปรเจกต์สำคัญในวงการ ด้าน training engine ได้แก่ **Torchtitan** (PyTorch-native training platform), **DeepSpeed** (Microsoft), **MindSpeed** (Ascend/Huawei) และ **Megatron-LM** (NVIDIA) ส่วนด้าน reinforcement learning อ้างอิงจาก **veRL** (Volcano Engine), **SLIME** (Tsinghua), **AReaL** (Ant Group) และ **OpenRLHF** การผสมผสานแนวคิดจากทั้ง NVIDIA, Microsoft และ Huawei ecosystem พร้อมกันนี้สะท้อนให้เห็นถึงความพยายามสร้าง training engine ที่ hardware-agnostic อย่างแท้จริง
### บริบทใน Ecosystem
XTuner อยู่ในตำแหน่งที่แตกต่างจาก fine-tuning framework ยอดนิยมอย่าง **LLaMA-Factory** หรือ **Axolotl** ซึ่งมุ่งเน้นความสะดวกในการ fine-tuning โมเดลขนาดกลางบน consumer hardware XTuner V1 วางเป้าหมายที่การฝึกสอนโมเดลระดับ **100B-1T parameters** บน multi-node GPU/NPU cluster ในระดับ industrial training infrastructure จึงเหมาะสมกับกลุ่มเป้าหมายที่เป็นองค์กรวิจัยหรือบริษัทที่ต้องการ pre-train หรือ fine-tune MoE model ขนาดใหญ่มากด้วยทรัพยากรระดับ supercomputer มากกว่านักวิจัยรายบุคคลที่ทำงานบน hardware จำกัด
