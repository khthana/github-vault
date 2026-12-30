---
url: "https://github.com/supertone-oss-archive/supertonic"
displayName: "Supertonic"
category: "Voice & Audio"
tags:
  - "text-to-speech"
  - "open-models"
  - "local-first"
  - "onnx"
  - "multilingual"
summary: "ระบบ Text-to-Speech แบบ on-device รองรับ 31 ภาษา ทำงานผ่าน ONNX Runtime โดยไม่ต้องใช้ cloud หรือ GPU มีตัวอย่างสำหรับหลายภาษาโปรแกรมและแพลตฟอร์ม ปัจจุบันถูก archive และยุติการพัฒนาแล้ว"
addedDate: "2026-05-23"
---

**Supertonic** คือระบบ **Text-to-Speech (TTS)** แบบ open-weight ที่สังเคราะห์เสียงพูดหลายภาษาบนอุปกรณ์โดยตรงผ่าน **ONNX Runtime** โดยไม่ต้องเรียก cloud API ออกแบบมาสำหรับงานที่ต้องการ latency ต่ำ ความเป็นส่วนตัว และการทำงานแบบ offline ทั้งบน desktop, browser, mobile และอุปกรณ์ edge ภายใน repository มีตัวอย่าง inference สำหรับหลายภาษาโปรแกรม ส่วน model weights เผยแพร่แยกบน Hugging Face ปัจจุบัน repository **ถูก archive แล้ว** และเก็บไว้เพื่อการอ้างอิงเท่านั้น

## สถานะของโปรเจกต์

การพัฒนาและการ support สิ้นสุดลงแล้ว จึงไม่มีการอัปเดต แก้ bug หรือออก security patch อีก และไม่มีการติดตาม issue หรือ pull request ทั้ง source code และ model weights ของ Supertonic 1, 2 และ 3 ถูกเก็บรักษาไว้ภายใต้ชื่อ `supertone-oss-archive` บน GitHub และ Hugging Face

Archive นี้ไม่รวม hosted demo และบริการ **Voice Builder** ซึ่งใช้สร้างเสียงเฉพาะบุคคล โดยประกาศวันที่ 23 กรกฎาคม 2026 ระบุว่า Voice Builder จะเข้าถึงไม่ได้หลังวันที่ 31 สิงหาคม 2026

## ผู้พัฒนา

Supertonic พัฒนาโดย **Supertone Inc.** เทคโนโลยีหลักของระบบอธิบายไว้ในงานวิจัยสี่ฉบับบน arXiv ซึ่งมี Hyeongju Kim และ Juheon Lee เป็นผู้ร่วมเขียนทุกฉบับ

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

สถาปัตยกรรมหลักมาจากงานวิจัย **SupertonicTTS** ซึ่งประกอบด้วย speech autoencoder และโมดูล text-to-latent ที่ใช้ **flow matching** ร่วมกับเทคนิคจากงานวิจัยอีกสามฉบับ ได้แก่

- **Length-Aware RoPE (LARoPE)**: ปรับปรุงการจัดแนวระหว่างข้อความกับเสียงพูดใน cross-attention
- **Self-Purifying Flow Matching**: ช่วยให้ train โมเดลได้อย่างทนทานเมื่อ label มี noise หรือไม่น่าเชื่อถือ
- **RobustSpeechFlow**: เพิ่มความทนทานและคุณภาพของการสังเคราะห์เสียงด้วย contrastive flow matching ที่อาศัย augmentation

โมเดล train ด้วย PyTorch และเผยแพร่ในรูปแบบ ONNX โดย **Supertonic 3** มีขนาดประมาณ 99 ล้าน parameter ส่วนการทำงานใน browser ใช้ onnxruntime-web ผ่าน **WebGPU** หรือ **WebAssembly**

## ฟีเจอร์หลัก

- **รองรับ 31 ภาษา**: เช่น อังกฤษ ญี่ปุ่น เกาหลี เวียดนาม และอินโดนีเซีย แต่ไม่มีภาษาไทยในรายการ หากไม่ทราบภาษาของข้อความ สามารถกำหนด `lang="na"` เพื่อประมวลผลโดยไม่ระบุภาษาได้
- **ทำงานได้โดยไม่ต้องใช้ GPU**: ผู้พัฒนาสาธิตการทำงานบน Raspberry Pi และ e-reader ที่ไม่ได้เชื่อมต่อเครือข่าย
- **Expression tags**: มี inline tag 10 แบบ เช่น `<laugh>`, `<breath>` และ `<sigh>` สำหรับเพิ่มลักษณะการพูดที่เป็นธรรมชาติ
- **การอ่านข้อความซับซ้อน**: อ่านจำนวนเงิน หมายเลขโทรศัพท์ และหน่วยทางเทคนิคได้โดยไม่ต้องทำ pre-processing
- **เสียงคุณภาพ 44.1kHz**: สร้างไฟล์ WAV แบบ 16-bit โดยตรง และรองรับ batch inference

เมื่อเทียบกับ Supertonic 2 รุ่นที่ 3 ลดปัญหาการอ่านซ้ำและอ่านข้าม เพิ่มความคล้ายคลึงของเสียงผู้พูด และขยายจาก 5 เป็น 31 ภาษา โดยยังใช้ ONNX interface ที่เข้ากันได้กับรุ่นเดิม อย่างไรก็ตาม repository นี้เน้นการใช้เสียงที่กำหนดไว้แล้ว และไม่มี pipeline อย่างเป็นทางการสำหรับ **voice cloning**

## การติดตั้งและการใช้งาน

ตัวอย่างหลักใช้ Python 3.11 โดยดาวน์โหลดโมเดลจาก archive มาไว้ใน `assets/` ก่อน วิธีนี้ไม่ต้องใช้ Git LFS หรือ login เข้า Hugging Face

```bash
git clone https://github.com/supertone-oss-archive/supertonic.git
cd supertonic
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install huggingface_hub
hf download supertone-oss-archive/supertonic-3 \
  --revision aafc6e32416a594460b32413efc49d7fe4ce6d46 \
  --local-dir assets
python -m pip install -r py/requirements.txt
cd py
python example_onnx.py --n-test 1 --text "Hello from Supertonic." --lang en
```

ไฟล์ WAV จะอยู่ใน `py/results/` และเมื่อดาวน์โหลด dependency กับโมเดลครบแล้ว การสังเคราะห์เสียงไม่ต้องใช้เครือข่าย บน Windows ให้ activate environment ด้วย `.venv\Scripts\Activate.ps1`

นอกจาก Python ยังมีตัวอย่างสำหรับ Node.js, browser, Java, C++, C#, Go, Swift, iOS, Rust และ Flutter ซึ่งแยกตาม directory และใช้ไฟล์ใน `assets/` ชุดเดียวกัน ส่วน Python package `supertonic` รุ่นเก่าอาจยังดาวน์โหลดโมเดลจาก namespace เดิม README จึงแนะนำให้ระบุ `model_dir` และกำหนด `auto_download=False`

Sample code ใช้ **MIT License** ส่วนตัวโมเดลใช้ **OpenRAIL-M License**

## บริบทในระบบนิเวศ

Supertonic อยู่ในกลุ่ม TTS ขนาดเล็กที่เน้นการทำงานบนอุปกรณ์ และมีโปรเจกต์อื่นนำไปใช้ เช่น browser extension **Read Aloud**, แอปอ่านหนังสือ **PageEcho** และ **Transformers.js** ของ Hugging Face

ทางเลือกในกลุ่มโมเดล TTS แบบเปิด ได้แก่ [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) ซึ่งมีขนาด 0.6B และ 1.7B parameter แนะนำให้ใช้กับ NVIDIA GPU และรองรับ voice cloning กับการออกแบบเสียงด้วยคำบรรยาย ส่วน [VibeVoice](https://github.com/microsoft/VibeVoice) ครอบคลุมทั้ง TTS และ speech recognition โดยมีรุ่น Realtime ขนาด 0.5B parameter ที่รองรับ streaming text input