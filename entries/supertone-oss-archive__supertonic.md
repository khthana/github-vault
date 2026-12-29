---
url: "https://github.com/supertone-oss-archive/supertonic"
displayName: "Supertonic"
category: "Voice & Audio"
tags:
  - "text-to-speech"
summary: "Lightning-Fast, On-Device, Multilingual TTS"
addedDate: "2026-05-23"
---

**Supertonic** คือระบบ **Text-to-Speech (TTS)** แบบ on-device ที่ออกแบบมาเพื่อประสิทธิภาพสูงสุดบนฮาร์ดแวร์ที่มีทรัพยากรจำกัด โดยไม่ต้องพึ่งพา cloud API ใดๆ ทั้งสิ้น ระบบประมวลผลเสียงพูดทั้งหมดบนอุปกรณ์เอง จึงรับประกันความเป็นส่วนตัวและขจัด latency ที่เกิดจากการส่งข้อมูลผ่านเครือข่าย โปรเจกต์นี้ถือเป็น SDK และชุดตัวอย่างสำหรับการนำโมเดล TTS ไปใช้งานจริงบนแพลตฟอร์มหลากหลาย โดย model weights เผยแพร่ผ่าน Hugging Face Hub แยกออกมา
### ผู้พัฒนา
Supertonic พัฒนาโดย **Supertone Inc.** บริษัทด้าน AI Speech Technology สัญชาติเกาหลีใต้ ทีมหลักประกอบด้วยนักวิจัยที่เชี่ยวชาญด้าน speech synthesis ได้แก่ Hyeongju Kim, Jinhyeok Yang, Yechan Yu, Seunghun Ji, Jacob Morton, Frederik Bous, Joon Byun และ Juheon Lee ซึ่งได้ตีพิมพ์ผลงานทางวิชาการรองรับสถาปัตยกรรมนี้บน arXiv หลายฉบับ repository มีสถิติ 2.7k stars และ 238 forks ณ ปัจจุบัน สะท้อนการยอมรับจากชุมชน open-source ในวงกว้าง
### สถาปัตยกรรมและเทคโนโลยีหลัก
สถาปัตยกรรมของ Supertonic มีองค์ประกอบหลักสามส่วนที่อธิบายไว้ในงานวิจัย **SupertonicTTS** ได้แก่ **Speech Autoencoder**, **Flow Matching-based Text-to-Latent Module**, และโมดูลสนับสนุนต่างๆ ที่ออกแบบเพื่อความเบาและรวดเร็ว โมเดลมีขนาดเพียง **66 ล้าน parameter** ซึ่งถือว่าเล็กมากเมื่อเทียบกับระบบ TTS ทั่วไป
เทคโนโลยีสำคัญที่ใช้มีสองรายการหลัก ประการแรกคือ **Flow Matching** ซึ่งเป็นเทคนิค generative modeling ที่ train ด้วย **Self-Purifying Flow Matching** เพื่อให้ทนทานต่อ noisy training labels ประการที่สองคือ **Length-Aware Rotary Position Embedding (LARoPE)** ซึ่งปรับปรุง cross-attention alignment ระหว่าง text และ speech sequence ให้แม่นยำยิ่งขึ้น
ฝั่ง inference นั้น โปรเจกต์ใช้ **ONNX Runtime** เป็น cross-platform inference engine หลัก ทำให้โมเดลที่ผ่านการ export เป็น ONNX สามารถรันได้บนทุก runtime ที่รองรับ ONNX โดยไม่ต้องพึ่ง PyTorch framework ในเวลา deploy อีกต่อไป นอกจากนี้ยังรองรับ **WebGPU** และ **WebAssembly** สำหรับ browser inference ผ่าน onnxruntime-web ด้วย
### ฟีเจอร์หลักและประสิทธิภาพ
จุดเด่นที่สำคัญที่สุดของ Supertonic คือ **ความเร็วในการสังเคราะห์เสียง** ซึ่งทำลายสถิติระบบ TTS ทั่วไป บน Apple M4 Pro โดยใช้ CPU เพียงอย่างเดียว ระบบสามารถทำ **Real-time Factor (RTF) ต่ำถึง 0.012** หมายความว่าใช้เวลาเพียง 12 มิลลิวินาทีต่อการสังเคราะห์เสียง 1 วินาที และเมื่อใช้ **WebGPU** RTF ลดลงไปอีกเหลือ 0.006 ส่วนบน NVIDIA RTX 4090 นั้น RTF ต่ำถึง 0.001 ซึ่งหมายถึงการสังเคราะห์เสียงที่เร็วกว่า real-time ถึง 167 เท่า เมื่อเปรียบเทียบกับ cloud API อย่าง ElevenLabs Flash v2.5 ที่มี RTF ประมาณ 0.057–0.133 และ OpenAI TTS-1 ที่ประมาณ 0.201–0.471 ความแตกต่างด้านความเร็วชัดเจนอย่างมาก
ฟีเจอร์ที่โดดเด่นอีกประการคือ **Natural Text Handling** โดยไม่ต้องผ่าน text normalization pipeline ภายนอก ระบบอ่านนิพจน์ซับซ้อนได้ถูกต้อง เช่น สกุลเงินแบบย่อ (\$5.2M → "five point two million dollars"), เวลา (4:45 PM), วัน-เดือนแบบย่อ (Wed, Apr), หมายเลขโทรศัพท์พร้อม extension, และหน่วยทางเทคนิค (2.3h, 30kph) ซึ่งการทดสอบเปรียบเทียบพบว่าระบบ TTS อื่นทั้งหมดที่ทดสอบ ไม่ว่าจะเป็น ElevenLabs, OpenAI, Gemini, หรือ Microsoft ล้วนจัดการกรณีเหล่านี้ได้ไม่ถูกต้อง
ด้าน **Multilingual Support** เวอร์ชัน v2 (เปิดตัวมกราคม 2026) รองรับ 5 ภาษา ได้แก่ อังกฤษ (en), เกาหลี (ko), สเปน (es), โปรตุเกส (pt) และฝรั่งเศส (fr)
### การรองรับหลาย Platform และภาษาโปรแกรม
repository จัดโครงสร้างแบบ **polyglot SDK** โดยแบ่ง directory ตามภาษา/platform ได้แก่ `py/` (Python + ONNX Runtime), `nodejs/` (Node.js), `web/` (WebGPU/WASM), `java/` (JVM), `cpp/` (C++), `csharp/` (.NET), `go/` (Go), `swift/` (macOS), `ios/` (native iOS), `rust/` (Rust) และ `flutter/` (cross-platform) ซึ่งทุก implementation ล้วน share model เดียวกันในรูป ONNX format ทำให้ model weight ไม่ต้องแปลงซ้ำสำหรับแต่ละ runtime
### การติดตั้งและการใช้งาน
การติดตั้งเริ่มต้นจากการ clone repository หลัก จากนั้นดาวน์โหลด ONNX model weights จาก Hugging Face โดยต้องติดตั้ง **Git LFS** ก่อน เนื่องจาก model file มีขนาดใหญ่และจัดเก็บผ่าน Git LFS
bash
`git clone https://github.com/supertone-inc/supertonic.git<br>git clone https://huggingface.co/Supertone/supertonic-2 assets`
สำหรับ Python นั้นสามารถใช้ผ่าน PyPI package `supertonic` ที่ install ด้วย `pip install supertonic` ได้โดยตรง ส่วนภาษาอื่นๆ แต่ละ directory มีชุดคำสั่งสำหรับ build และ run เป็นของตัวเอง output เป็นไฟล์ audio ในรูปแบบ **16-bit WAV** และรองรับ **batch inference** เพื่อเพิ่ม throughput
นอกจากนี้ยังมีบริการ **Voice Builder** (เปิดตัวมกราคม 2026) ที่ให้ผู้ใช้อัดเสียงตัวเองแล้วแปลงเป็น TTS voice model แบบ edge-native พร้อม deploy ได้ทันที
### บริบทใน Ecosystem
Supertonic อยู่ในกลุ่ม **on-device / edge TTS** ซึ่งเป็นทางเลือกที่ต่างจาก cloud TTS API ทั้งในด้านความเป็นส่วนตัวและค่าใช้จ่าย โปรเจกต์มี ecosystem ของ third-party ที่สร้างบน Supertonic อยู่หลายรายการ อาทิ **TLDRL** (Chrome extension อ่านเว็บเพจเป็นเสียง), **Read Aloud** (open-source browser extension ยอดนิยม), **PageEcho** (iOS e-book reader), และ **Transformers.js** ของ Hugging Face ที่เพิ่ม support สำหรับ Supertonic ใน PR แล้ว
ในเชิง licensing นั้น source code เผยแพร่ภายใต้ **MIT License** ส่วน model weights เผยแพร่ภายใต้ **OpenRAIL-M License** ซึ่งมีข้อกำหนดด้านการใช้งานอย่างมีความรับผิดชอบ (responsible use) แนบมาด้วย ซึ่งเป็นรูปแบบที่พบบ่อยใน open model ยุคใหม่ที่ต้องการสร้างสมดุลระหว่างการเปิดเผยและการควบคุมการนำไปใช้ในทางที่ผิด
