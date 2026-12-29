---
url: "https://github.com/deepseek-ai/DeepSeek-OCR-2"
displayName: "DeepSeek-OCR-2"
category: "Vision & OCR"
tags:
  - "ocr"
  - "open-models"
summary: "Visual Causal Flow"
addedDate: "2026-04-19"
---

## DeepSeek-OCR-2 คืออะไร
DeepSeek-OCR-2 เป็นโมเดล AI สำหรับงาน OCR (Optical Character Recognition) ที่พัฒนาโดย DeepSeek ซึ่งเป็นบริษัท AI สัญชาติจีนที่เป็นที่รู้จักจากโมเดล LLM ตระกูล DeepSeek-V2, V3 และ R1 ชื่อรองของโปรเจกต์คือ "Visual Causal Flow" ซึ่งสะท้อนแนวคิดทางทฤษฎีที่อยู่เบื้องหลังโมเดล Repository มี Star ประมาณ 2,600 และ Fork ประมาณ 217 เผยแพร่ภายใต้ Apache 2.0 License พร้อม paper วิชาการ (arXiv: 2601.20552) เปิดตัวเมื่อมกราคม 2026
เพื่อให้เข้าใจบริบท OCR คือเทคโนโลยีที่แปลงข้อความในรูปภาพให้เป็นข้อความดิจิทัลที่คอมพิวเตอร์สามารถประมวลผลได้ OCR แบบดั้งเดิมอาศัยเทคนิค computer vision พื้นฐาน แต่ DeepSeek-OCR-2 ใช้แนวทาง vision-language model ที่รวมการเข้าใจภาพและภาษาเข้าด้วยกัน ทำให้สามารถไม่เพียงอ่านตัวอักษร แต่ยังเข้าใจโครงสร้างของเอกสาร เช่น ตาราง หัวข้อ layout และลำดับการอ่าน แล้วแปลงทั้งหมดเป็น markdown ที่มีโครงสร้างได้
---
## ความสัมพันธ์กับ DeepSeek-OCR เวอร์ชันแรก
DeepSeek-OCR เวอร์ชันแรกเปิดตัวในปี 2025 ภายใต้ชื่อ "Contexts Optical Compression" (arXiv: 2510.18234) โดยมี Star ประมาณ 22,800 ซึ่งได้รับความนิยมอย่างมาก เวอร์ชันแรกใช้สถาปัตยกรรมที่ประกอบด้วย SAM+CLIP สำหรับ global/local context และ MoE DeepSeek-V2 decoder ขนาด 3B parameters โดยมี active parameters ประมาณ 570M ต่อ token
DeepSeek-OCR-2 เป็นเวอร์ชันต่อยอดที่ปรับปรุงจากเวอร์ชันแรก โดยเปลี่ยนแนวคิดหลักจาก "Contexts Optical Compression" มาเป็น "Visual Causal Flow" ซึ่งมุ่งสำรวจการ encode ภาพแบบที่ใกล้เคียงกับวิธีที่มนุษย์มองเห็นมากขึ้น (more human-like visual encoding) มีการปรับค่า image_size เริ่มต้นจาก 640 ในเวอร์ชันแรกเป็น 768 ในเวอร์ชัน 2
ผู้พัฒนาคือทีมเดียวกัน ได้แก่ Haoran Wei, Yaofeng Sun และ Yukun Li ทั้งสองเวอร์ชัน
---
## โหมดการทำงาน
DeepSeek-OCR-2 รองรับ 2 โหมดการทำงานหลัก ซึ่งเลือกผ่าน prompt ที่แตกต่างกัน
โหมดแรกคือ document mode ใช้ prompt ว่า `<image>\n<|grounding|>Convert the document to markdown.` โหมดนี้จะอ่านเอกสารพร้อมรักษาโครงสร้าง layout ไว้ด้วย เช่น หัวข้อ ย่อหน้า ตาราง สูตรคณิตศาสตร์ และลำดับการอ่าน จากนั้นแปลงทั้งหมดเป็น markdown ที่มีโครงสร้างสมบูรณ์ โหมดนี้เหมาะสำหรับเอกสารที่มี layout ซับซ้อน เช่น paper วิชาการ รายงาน หรือเอกสารที่มีตารางและรูปภาพ
โหมดที่สองคือ free OCR mode ใช้ prompt ว่า `<image>\nFree OCR.` โหมดนี้จะอ่านข้อความจากภาพโดยไม่สนใจ layout ให้ผลลัพธ์เป็นข้อความล้วน ๆ เหมาะสำหรับภาพที่ไม่มีโครงสร้างซับซ้อน หรือเมื่อต้องการแค่ข้อความโดยไม่สนใจการจัดหน้า
นอกจากนี้โมเดลยังรองรับ crop_mode ซึ่งจะตัดภาพเป็นส่วนย่อย ๆ เพื่อประมวลผลภาพขนาดใหญ่หรือภาพที่มีความละเอียดสูงได้ดีขึ้น โดยตั้งค่า base_size และ image_size สำหรับควบคุมขนาดของภาพที่ป้อนเข้าโมเดล
---
## วิธีการ Inference
โมเดลรองรับ inference 2 วิธีหลัก
วิธีแรกคือผ่าน Hugging Face Transformers ซึ่งเป็นวิธีที่ง่ายที่สุด โหลดโมเดลผ่าน AutoModel.from_pretrained ด้วยชื่อ 'deepseek-ai/DeepSeek-OCR-2' ใช้ flash_attention_2 สำหรับ attention implementation และรันใน bfloat16 precision บน CUDA GPU จากนั้นเรียก model.infer() พร้อมระบุ prompt, image_file และ output_path ผลลัพธ์จะถูกบันทึกเป็นไฟล์ markdown ใน output directory
วิธีที่สองคือผ่าน vLLM ซึ่งเป็น inference engine ที่ให้ประสิทธิภาพสูงกว่า โดยเฉพาะเมื่อต้องการ batch processing หลายภาพพร้อมกัน วิธีนี้ใช้ LLM class ของ vLLM พร้อม NGramPerReqLogitsProcessor ที่พัฒนาเฉพาะสำหรับ DeepSeek-OCR ซึ่งมี parameters สำหรับ ngram_size, window_size และ whitelist_token_ids สำหรับ tokens พิเศษเช่น `<td>` และ `</td>` ที่ใช้ในตาราง การตั้งค่าทำผ่านไฟล์ config.py ที่ระบุ INPUT_PATH, OUTPUT_PATH และ settings อื่น ๆ
---
## ข้อกำหนดด้านฮาร์ดแวร์และซอฟต์แวร์
DeepSeek-OCR-2 ต้องการ NVIDIA GPU ที่รองรับ CUDA เป็นหลัก โดยทดสอบบน Python 3.12.9 + CUDA 11.8 dependencies หลักได้แก่ PyTorch 2.6.0, Transformers 4.46.3, tokenizers 0.20.3, einops, addict, easydict และ flash-attn 2.7.3 สำหรับ vLLM ใช้เวอร์ชัน 0.8.5 โดยต้องดาวน์โหลด wheel file ที่ build สำหรับ CUDA 11.8 โดยเฉพาะ
สำหรับผู้ที่ไม่มี NVIDIA GPU มี fork ชื่อ Universal-DeepSeek-OCR-2 ที่ปรับโมเดลให้รองรับ inference บน CPU และ Apple Metal GPU (MPS) ได้ด้วย แม้จะช้ากว่า CUDA อย่างมาก นอกจากนี้ยังมี deepseek-ocr.rs ซึ่งเป็น implementation ใน Rust ที่รองรับทั้ง CPU, Apple Metal และ CUDA พร้อม DSQ quantization สำหรับลด memory footprint
---
## ตำแหน่งในระบบนิเวศ OCR
ทีมผู้พัฒนาได้กล่าวขอบคุณโมเดลและเครื่องมือหลายตัวที่เป็นแรงบันดาลใจและพื้นฐาน ได้แก่ DeepSeek-OCR เวอร์ชันแรก, Vary (vision-language model), GOT-OCR2.0 (General OCR Theory), MinerU (document parsing pipeline) และ PaddleOCR (open-source OCR ของ Baidu) DeepSeek-OCR-2 จัดอยู่ในกลุ่ม vision-language model ที่เชี่ยวชาญด้าน document understanding ซึ่งเป็นแนวทางที่แตกต่างจาก OCR แบบดั้งเดิมอย่าง Tesseract ที่อาศัย rule-based text detection โมเดลในกลุ่มนี้ไม่เพียงอ่านตัวอักษร แต่ยัง "เข้าใจ" เอกสารในเชิงโครงสร้างและความหมาย ทำให้สามารถแปลงเอกสารที่มี layout ซับซ้อนเป็น structured output ได้อย่างแม่นยำ
