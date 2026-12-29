---
url: "https://github.com/Zackriya-Solutions/meetily"
displayName: "Meetily"
category: "Voice & Audio"
tags:
  - "transcription"
  - "desktop-apps"
  - "local-first"
summary: "AI meeting assistant"
addedDate: "2026-05-09"
---

**Meetily** คือ AI meeting assistant แบบ open-source ที่ออกแบบมาบนแนวคิด **privacy-first** โดยสามารถบันทึก ถอดความ (transcribe) และสรุปเนื้อหาการประชุมได้ครบวงจรภายในเครื่องของผู้ใช้ โดยไม่มีการส่งข้อมูลใดออกไปยัง cloud เลยแม้แต่บิตเดียว โปรเจกต์นี้เปิดตัวในชื่อ meetily.ai และได้รับความนิยมอย่างรวดเร็วในชุมชน open-source โดยมียอด star บน GitHub เกิน 10,000 ภายในระยะเวลาไม่นาน สะท้อนถึงความต้องการของตลาดที่ต้องการเครื่องมือบันทึกการประชุมที่ให้ความสำคัญกับ **data sovereignty**
### ผู้พัฒนาและบริบทการเกิดขึ้น
โปรเจกต์นี้พัฒนาโดย **Zackriya Solutions** ซึ่งเป็น team วิศวกร AI ที่มีแรงจูงใจมาจากปัญหาเชิง compliance และความเป็นส่วนตัวของข้อมูลองค์กร เนื่องจากเครื่องมือบันทึกการประชุม cloud-based ที่มีอยู่ในตลาด เช่น Otter.ai หรือ Fireflies เก็บข้อมูลการสนทนาไว้บน server ของผู้ให้บริการ ซึ่งสร้างความเสี่ยงด้าน GDPR, HIPAA และกฎหมายความเป็นส่วนตัวอื่น ๆ โดยเฉพาะในกลุ่มผู้ใช้ระดับองค์กรในแวดวง legal, healthcare, defense และ finance ปัจจุบัน repository มี contributor ประมาณ 11 คน และมี fork เกือบ 1,000 ซึ่งบ่งชี้ว่าชุมชนมีการ adopt อย่างแข็งขัน
### สถาปัตยกรรมและเทคโนโลยีหลัก
Meetily สร้างขึ้นบน **Tauri** ซึ่งเป็น framework สำหรับพัฒนา desktop application แบบ cross-platform โดยใช้ web frontend ร่วมกับ Rust backend โครงสร้างโดยรวมจึงเป็น single self-contained application ที่มีขนาดไบนารีเล็กกว่า Electron อย่างมีนัยสำคัญ
ฝั่ง **backend** เขียนด้วย **Rust** (คิดเป็นประมาณ 45% ของ codebase) ประกอบด้วยห้าส่วนหลักได้แก่ Tauri Core ที่ทำหน้าที่เป็นตัวประสานระหว่าง frontend กับ logic ทั้งหมด, **Audio Engine** ที่จัดการการจับเสียงจากทั้ง microphone และ system audio พร้อม intelligent audio mixing และป้องกัน audio clipping, **Transcription Engine** ที่รัน speech-to-text model ในเครื่องโดยตรง, **Database** ซึ่งเป็น local **SQLite** สำหรับเก็บ metadata ของการประชุม transcript และ summary และ **Summary Engine** ที่เชื่อมต่อกับ LLM หลายแหล่งเพื่อสร้างสรุป
ฝั่ง **frontend** เขียนด้วย **Next.js** และ **TypeScript** (ประมาณ 30% ของ codebase) ทำหน้าที่เป็น UI สำหรับจัดการการประชุม แสดง transcript แบบ real-time และตั้งค่าระบบ โดยสื่อสารกับ Rust core ผ่าน **Tauri command system** นอกจากนี้ยังมีส่วน C++ (ประมาณ 10%) ที่เกี่ยวข้องกับการ integrate กับ Whisper.cpp และ llama-helper
### โมเดลการถอดความ: Whisper และ Parakeet
**Transcription Engine** เป็นหัวใจของ Meetily โดยรองรับโมเดลสองตัวหลัก ได้แก่ **Whisper** ของ OpenAI (ผ่าน whisper.cpp) ซึ่งเป็นโมเดล multilingual ที่รู้จักกันอย่างแพร่หลาย และ **Parakeet** ของ NVIDIA ซึ่ง repository อ้างว่าให้ความเร็วสูงกว่าถึง **4 เท่า** โดยทีมพัฒนาใช้ ONNX format ของ Parakeet ที่แปลงโดย istupakov จาก HuggingFace ทำให้สามารถ inference ได้โดยไม่ต้องพึ่ง PyTorch
ระบบรองรับ **GPU acceleration** แบบ cross-platform กล่าวคือ บน macOS ใช้ **Metal** และ **CoreML** (Apple Silicon), บน Windows และ Linux ใช้ **CUDA** สำหรับ NVIDIA และ **Vulkan** สำหรับ AMD/Intel โดย acceleration จะถูกเปิดใช้งานอัตโนมัติในขั้นตอน build โดยไม่ต้องตั้งค่าเพิ่มเติม
### การสรุปด้วย LLM และความยืดหยุ่นของ provider
Meetily ออกแบบให้ **Summary Engine** รองรับหลาย LLM provider เพื่อให้ผู้ใช้มีอิสระในการเลือก โดย provider หลักที่แนะนำคือ **Ollama** ซึ่งรัน LLM ในเครื่องได้โดยสมบูรณ์ นอกจากนั้นยังรองรับ **Claude** ของ Anthropic, **Groq**, **OpenRouter** และ endpoint ที่ compatible กับ OpenAI API ทำให้องค์กรที่มี private LLM infrastructure อยู่แล้วสามารถนำ Meetily เข้าใช้ได้ทันที
### ฟีเจอร์หลักและความสามารถ
ฟีเจอร์สำคัญของ Meetily ประกอบด้วย **real-time transcription** ที่แสดง transcript ขณะการประชุมดำเนินอยู่, ความสามารถในการ **import audio file** เพื่อถอดความย้อนหลัง (ยังอยู่ในสถานะ beta), ฟังก์ชัน **enhance** ที่อนุญาตให้ re-transcribe การประชุมที่บันทึกไว้ด้วยโมเดลหรือภาษาที่แตกต่างออกไป และ **professional audio mixing** ที่จับทั้งเสียง microphone และ system audio พร้อมกัน นอกจากนี้ยังมี **custom OpenAI-compatible endpoint** สำหรับองค์กรที่มี AI infrastructure ของตัวเอง
### ขั้นตอนการติดตั้ง
สำหรับ **macOS** และ **Windows** มีไฟล์ installer สำเร็จรูปใน Releases โดย macOS ใช้ไฟล์ `.dmg` แบบ drag-and-drop ส่วน Windows ใช้ `x64-setup.exe` แบบ standard installer สำหรับ **Linux** ยังไม่มี prebuilt binary จึงต้อง build จาก source ซึ่งต้องติดตั้ง Rust และ Node.js ก่อน จากนั้น clone repository แล้วรัน build script ทีมได้เตรียม documentation สำหรับ Linux build ไว้โดยเฉพาะ
### โมเดลธุรกิจและระบบนิเวศที่เกี่ยวข้อง
Meetily แบ่งออกเป็นสองชั้น ได้แก่ **Community Edition** ที่เป็น open-source ฟรีตลอดกาลภายใต้ MIT License และ **Meetily PRO** ซึ่งเป็น commercial tier ที่พัฒนาบน codebase แยกต่างหาก ให้บริการเพิ่มเติมเช่น custom summary template, PDF/DOCX export, auto-meeting detection, speaker identification, calendar integration และ GDPR compliance built-in รองรับการ self-host สำหรับทีม 2–100 คน รวมถึงมีแผน **Enterprise** สำหรับองค์กรขนาดใหญ่
ในเชิง ecosystem โปรเจกต์นี้อยู่ใน intersection ของสองกระแสที่กำลังเติบโตคือ **local-first AI** และ **privacy-preserving tooling** โดยใช้ประโยชน์จาก stack ที่กลายเป็นมาตรฐานในระบบนิเวศนี้ได้แก่ whisper.cpp, Ollama และ Tauri ซึ่งตอบสนองต่อข้อกังวลด้าน compliance ที่องค์กรระดับ enterprise ให้ความสำคัญมากขึ้นเรื่อย ๆ ในยุคที่ข้อมูลการประชุมถือเป็นทรัพย์สินทางปัญญาขององค์กร Meetily จึงเป็นตัวอย่างที่ชัดเจนของ **self-hosted AI tool** ที่ออกแบบมาเพื่อให้ผู้ใช้รักษา data sovereignty ได้อย่างสมบูรณ์ โดยไม่ต้องแลกกับประสิทธิภาพการใช้งาน
