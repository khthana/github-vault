---
url: "https://github.com/VILA-Lab/Awesome-DLMs"
displayName: "Awesome Diffusion Language Models"
category: "LLM :: Learning & Resources"
tags:
  - "awesome-list"
  - "research-papers"
  - "diffusion-models"
summary: "รวมงานวิจัย โค้ด และทรัพยากรที่เกี่ยวข้องกับสาขา Diffusion Language Models (DLMs)"
addedDate: "2026-05-15"
---

**Awesome Diffusion Language Models (Awesome-DLMs)** คือ repository ประเภท "Awesome List" บน GitHub ที่ทำหน้าที่เป็นแหล่งรวบรวมงานวิจัย โค้ด และทรัพยากรที่เกี่ยวข้องกับสาขา **Diffusion Language Models (DLMs)** อย่างครอบคลุมและเป็นระบบ โปรเจกต์นี้เป็น official repository ที่ควบคู่มากับบทความ survey ชื่อ "A Survey on Diffusion Language Models" ซึ่งเผยแพร่บน arXiv ภายใต้หมายเลข 2508.10875 โดย repository มีจำนวน star สะสมกว่า 865 และถูกอ้างอิงโดยชุมชนวิจัยในฐานะหนึ่งในคอลเล็กชันที่ครบถ้วนและอัปเดตมากที่สุดในหัวข้อนี้
### ผู้พัฒนาและต้นสังกัด
repository นี้ดูแลโดย **VILA-Lab** ซึ่งย่อมาจาก Visual Intelligence and Learning Autonomy Laboratory กลุ่มวิจัยดังกล่าวมีผลงานทั้งในด้านการมองเห็นของคอมพิวเตอร์และ NLP รวมถึงมีผลงานวิจัยของตัวเองที่ถูกรวมไว้ในรายการ เช่น งาน Sink-Aware Pruning สำหรับ Diffusion LLMs ซึ่งบ่งชี้ว่าทีมงานไม่ได้เป็นเพียงผู้รวบรวม แต่ยังเป็นผู้ผลิตงานวิจัยในสายนี้โดยตรง
### พื้นฐานแนวคิด: Diffusion Language Models คืออะไร
เพื่อให้เข้าใจบริบทของ repository นี้ จำเป็นต้องทำความเข้าใจแนวคิดหลักก่อน โดยทั่วไปแล้ว **Large Language Models (LLMs)** ที่แพร่หลายในปัจจุบัน เช่น GPT หรือ LLaMA ใช้กลไก **autoregressive generation** คือการสร้าง token ทีละตัวจากซ้ายไปขวาตามลำดับ ในทางตรงกันข้าม **Diffusion Language Models** นำกระบวนการ diffusion ซึ่งเดิมใช้สำหรับการสร้างภาพ มาประยุกต์กับการสร้างข้อความ โดยมีสองแนวทางหลัก ได้แก่ **Continuous DLMs** ซึ่งดำเนินการ diffusion ในพื้นที่ continuous embedding ของข้อความ และ **Discrete DLMs** ซึ่งดำเนินการโดยตรงบน token ที่เป็น discrete เช่น การ mask และ unmask token หลายตัวพร้อมกัน
แนวทาง DLMs มีจุดแข็งหลักคือ **parallel decoding** ซึ่งทำให้สามารถสร้างข้อความหลาย token พร้อมกันในแต่ละ step แทนที่จะสร้างทีละ token จึงเปิดศักยภาพด้านความเร็วที่ autoregressive models ทำไม่ได้ตามหลักการ นอกจากนี้ DLMs ยังสามารถแก้ไข token ที่สร้างไปก่อนหน้าได้ระหว่าง denoising ซึ่งต่างจาก autoregressive ที่ commit กับ token ที่ผลิตแล้วอย่างถาวร
### โครงสร้างและเนื้อหาของ Repository
repository จัดระเบียบเนื้อหาผ่าน README.md ไฟล์เดียวที่มีหมวดหมู่ชัดเจน ดังนี้
**Playground** รวบรวม live demo ที่สามารถทดลองใช้งาน DLMs ได้ทันที ประกอบด้วย Seed Diffusion (จาก ByteDance), Mercury (จาก Inception Labs), LLaDA, MMaDA และ Dream ซึ่งให้ประสบการณ์ตรงกับการสร้างข้อความด้วย diffusion approach
**Must-Read** คัดสรรงานสำคัญที่ถือเป็นรากฐานของสาขา ได้แก่ **D3PM** (Structured Denoising Diffusion Models in Discrete State-Spaces) ซึ่งเป็นงานบุกเบิกด้าน discrete diffusion, **LLaDA** (Large Language Diffusion Models) ซึ่งเป็น large-scale discrete DLM, **Block Diffusion** ที่เสนอแนวทาง interpolation ระหว่าง autoregressive และ diffusion (ICLR 2025) และ **Fast-dLLM** จาก NVIDIA Labs ที่เปิดใช้งาน KV Cache และ parallel decoding บน diffusion LLMs
**Surveys** รวม survey papers ทั้งหมดในสาขาตั้งแต่ปี 2023 จนถึงปัจจุบัน ครอบคลุมทั้ง PeerJ Computer Science, IJCAI 2023 และ arXiv preprints รุ่นใหม่
**Diffusion Foundation** รวบรวมงาน foundational ของ diffusion ทั่วไปที่เป็นรากฐาน ได้แก่ DDPM (Denoising Diffusion Probabilistic Models, NeurIPS 2020), DDIM (ICLR 2021), Score-Based Generative Modeling ผ่าน SDEs (ICLR 2021) และ Rectified Flow (ICLR 2023) ซึ่งทั้งหมดเป็นรากฐานทางคณิตศาสตร์ที่ DLMs สร้างต่อยอด
**Discrete DLMs** เป็นหมวดที่มีความหนาแน่นของเนื้อหาสูงสุด ครอบคลุมงานวิจัยตั้งแต่ต้นปี 2025 จนถึงต้นปี 2026 รวมกว่า 50–60 รายการ ครอบคลุมประเด็นต่าง ๆ เช่น การ scale โมเดลไปถึงขนาด 100B พารามิเตอร์ (LLaDA 2.0), การปรับใช้กับ code generation (Stable-DiffCoder, Dream-Coder 7B), การขยาย context length ถึง 128K tokens (UltraLLaDA), การ watermarking, safety/alignment, RAG integration และ reasoning ด้วย Chain-of-Thought
**Continuous DLMs** และ **Multimodal DLMs** ครอบคลุมงานที่ดำเนินการ diffusion ใน embedding space และงานที่รวม modality ภาพกับข้อความเข้าด้วยกัน เช่น MMaDA
**Training Strategies, Inference Optimization และ Training Frameworks** รวมเทคนิคการ fine-tuning, RLHF/alignment สำหรับ DLMs, วิธีเร่งความเร็วการ inference และ frameworks สำหรับ training โดยเฉพาะ
**Benchmarks และ Applications** รวมชุดข้อมูลและ benchmark ที่ใช้ประเมิน DLMs ตลอดจนงานประยุกต์ในด้านต่าง ๆ
### Timeline และพัฒนาการทางประวัติศาสตร์
repository มีรูปภาพ timeline ที่สรุปพัฒนาการสำคัญของ DLMs แบ่งเป็นสามยุค งานยุคแรกมุ่งที่ continuous DLMs ซึ่งดำเนินการ diffusion บน latent space ต่อมาชุมชนวิจัยหันมาสนใจ discrete DLMs มากขึ้น โดยเฉพาะหลังจากการปรากฏของโมเดลอย่าง LLaDA ที่แสดงให้เห็นว่า discrete DLM สามารถแข่งขันกับ autoregressive models ได้ในหลายมิติ ในระยะหลังมีงานกลุ่ม multimodal DLMs ที่รวมการสร้างภาพและข้อความเข้าด้วยกันในกรอบ diffusion เดียวกัน
### ประเด็นวิจัยที่โดดเด่นและแนวโน้ม
จากเนื้อหาที่รวบรวมไว้ พบว่าชุมชนวิจัยกำลังมุ่งเน้นประเด็นหลายประการพร้อมกัน ในด้าน **efficiency** มีงานเช่น Fast-dLLM, SpecDiff-2 และ SparseD ที่พยายามเร่งความเร็ว inference ซึ่งเป็นจุดอ่อนสำคัญของ DLMs เมื่อเทียบกับ autoregressive models ในด้าน **reasoning** มีงานที่ศึกษาความสามารถด้าน Chain-of-Thought และ test-time scaling ในด้าน **safety** มีงานอย่าง DiffuGuard และงานศึกษา jailbreaking ที่ตรวจสอบว่า safety alignment ของ DLMs แตกต่างจาก autoregressive LLMs อย่างไร และในด้าน **scaling** มีงานที่ศึกษา scaling laws และการนำ Mixture of Experts (MoE) มาใช้กับ DLMs
### ลักษณะการดูแลและอัปเดต
repository นี้มีลักษณะ **living document** ที่อัปเดตอย่างต่อเนื่อง โดยมี commit ประวัติ 121 รายการ เนื้อหาในหมวด Discrete DLMs มีงานใหม่ถูกเพิ่มเข้ามาทุกสัปดาห์ เนื่องจากสาขานี้มีอัตราการเติบโตของงานวิจัยสูงมากโดยเฉพาะตั้งแต่ปี 2025 เป็นต้นมา งานที่เพิ่มเข้ามาล่าสุดในเดือนมีนาคม 2026 ยังคงแสดงให้เห็นถึงความต่อเนื่องในการดูแลรักษา
### บริบทในระบบนิเวศ (Ecosystem)
**Awesome-DLMs** อยู่ใน ecosystem ที่กว้างขึ้นของการวิจัย Non-Autoregressive Text Generation ซึ่งรวมถึง Awesome List อื่นเช่น Awesome-Text-Diffusion-Models (RUCAIBox), Awesome-Parallel-Text-Generation และ DLLM-Survey repository โปรเจกต์นี้เชื่อมโยงกับ Hugging Face Spaces สำหรับ demo ต่าง ๆ และมีความสัมพันธ์กับห้องปฏิบัติการวิจัยชั้นนำหลายแห่ง ได้แก่ ML-GSAI (LLaDA), ByteDance Seed (Seed Diffusion, Stable-DiffCoder), NVIDIA NVLabs (Fast-dLLM), PKU-SEC Lab และ HKUNLP (Dream-Coder)
ในแง่ความสำคัญทางวิชาการ DLMs ถูกมองว่าเป็นทางเลือกหนึ่งที่มีศักยภาพในระยะยาวต่อ autoregressive paradigm ที่ครองตลาดอยู่ในปัจจุบัน Awesome-DLMs จึงทำหน้าที่เป็นแผนที่งานวิจัยสำหรับนักวิจัยและวิศวกรที่ต้องการเข้าใจสถานะปัจจุบันและทิศทางการพัฒนาของสาขานี้โดยไม่ต้องสำรวจฐานข้อมูลงานวิจัยด้วยตนเอง
### การเข้าถึงและการใช้งาน
ไม่มีขั้นตอนการติดตั้งใด ๆ เนื่องจาก repository นี้เป็นเอกสารอ้างอิง ผู้ใช้งานเพียงเข้าถึง README.md ผ่าน GitHub web interface หรือ clone repository ลงเครื่องเพื่ออ่านแบบ offline ได้ทันที สำหรับผู้ที่ต้องการทดลองใช้ DLMs โดยตรงสามารถเข้าถึง demo ใน section Playground ได้ผ่าน browser โดยไม่ต้องติดตั้งซอฟต์แวร์ใด ๆ เพิ่มเติม
