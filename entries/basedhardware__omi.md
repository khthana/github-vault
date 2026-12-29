---
url: "https://github.com/BasedHardware/omi"
displayName: "Omi"
category: "Voice & Audio"
tags:
  - "transcription"
  - "personal-assistants"
summary: "open-source AI wearable"
addedDate: "2026-05-02"
---

ได้เลย ข้อมูลครบพอแล้ว ขอเขียนบทความภาษาไทยได้เลย
---
### ภาพรวมโปรเจกต์
**Omi** คือ open-source AI wearable ที่ถูกพัฒนาโดยบริษัท **BasedHardware** โดยมีจุดมุ่งหมายหลักคือการ capture บทสนทนาในชีวิตประจำวันผ่านอุปกรณ์ที่สวมใส่ได้ จากนั้นส่งผ่าน Bluetooth เข้าสู่ระบบ AI ที่ทำหน้าที่ถอดความ (transcription) สรุปเนื้อหา สกัด action items และจดจำบริบทจากบทสนทนาโดยอัตโนมัติ โปรเจกต์นี้เผยแพร่ภายใต้ **MIT License** และเปิดให้สาธารณชนเข้าถึงทุกส่วนประกอบ ทั้ง hardware design, firmware, mobile app และ backend อย่างครบถ้วน ณ ปัจจุบันมีผู้ติดดาวใน GitHub กว่า **7,900 ดาว** และมีการ fork มากกว่า **1,400 ครั้ง** สะท้อนให้เห็นถึงฐานชุมชนนักพัฒนาที่เข้มแข็ง
ก่อนหน้านี้ โปรเจกต์เคยใช้ชื่อ **Friend** ก่อนเปลี่ยนมาเป็น Omi ซึ่งปัจจุบันวางตำแหน่งตัวเองในฐานะ "the world's leading open-source AI wearable" และนำเสนอผลิตภัณฑ์ฮาร์ดแวร์สองรูปแบบหลักผ่านช่องทางการจำหน่ายโดยตรง ได้แก่ **Omi DevKit** ในรูปแบบสร้อยคอ (necklace) และ **OmiGlass** ในรูปแบบแว่นตาอัจฉริยะ (smart glasses) นอกจากนี้ยังรองรับการ DIY อย่างสมบูรณ์สำหรับผู้ที่ต้องการสร้างฮาร์ดแวร์ขึ้นเอง
---
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์ Omi แบ่งออกเป็นหลาย layer ที่ทำงานร่วมกัน ครอบคลุมตั้งแต่ระดับ firmware ไปจนถึง cloud backend และ web frontend
**ระดับ Firmware และ Hardware** อุปกรณ์หลัก Omi ใช้ชิป **nRF** (Nordic Semiconductor) โดยทำงานบน **Zephyr RTOS** และเขียน firmware ด้วย **C/C++** ซึ่งเป็น real-time operating system ที่เหมาะกับงาน embedded ที่มีข้อจำกัดด้านพลังงาน สำหรับ OmiGlass ใช้ชิป **ESP32-S3** ซึ่งมีความสามารถด้านการประมวลผลสัญญาณที่สูงขึ้นเหมาะกับอุปกรณ์ที่ต้องการ display และฟีเจอร์เพิ่มเติม ทั้งสองรุ่นส่งข้อมูลเสียงมายัง smartphone ผ่าน **Bluetooth Low Energy (BLE)**
**ระดับ Mobile App** แอปพลิเคชันสำหรับผู้ใช้งานพัฒนาด้วย **Flutter** (ภาษา Dart) ซึ่งเป็น cross-platform framework ทำให้รองรับทั้ง iOS และ Android จาก codebase เดียวกัน ปัจจุบัน Dart คิดเป็น 37.1% ของ codebase ทั้งหมด ถือเป็น layer ที่มีขนาดใหญ่ที่สุดในโปรเจกต์ app มีหน้าที่ทำ BLE pairing จัดการ real-time audio streaming ไปยัง backend แสดงผล transcript และ memory รวมถึงรองรับระบบ plugin marketplace
**ระดับ Backend** ใช้ **Python** ร่วมกับ **FastAPI** เป็น web framework หลัก ระบบนิเวศของ backend มีความซับซ้อนสูงและรวมเทคโนโลยีหลายอย่างเข้าด้วยกัน ได้แก่ **Firebase** สำหรับ authentication และ real-time database, **Pinecone** สำหรับ vector database ที่ใช้เก็บ memory embeddings, **Redis** สำหรับ caching และ real-time pub/sub, **Deepgram**, **Speechmatics** และ **Soniox** ซึ่งเป็น speech-to-text services ที่รองรับ, **LangChain** สำหรับจัดการ LLM orchestration, **Silero VAD** (Voice Activity Detection) สำหรับตรวจสอบช่วงที่มีเสียงพูดจริง และ **OpenAI-compatible APIs** ที่ทำให้สามารถสลับ LLM provider ได้อย่างยืดหยุ่น
**ระดับ Web** มี **Next.js** (TypeScript) สำหรับระบบ AI Personas web application และมี **Rust** คิดเป็น 2.2% ของ codebase ซึ่งน่าจะใช้ในส่วนที่ต้องการประสิทธิภาพสูง
---
### ฟีเจอร์หลัก
ฟีเจอร์แกนกลางของ Omi คือ **Live Transcription** ที่ทำงานแบบ real-time รองรับ speaker identification เพื่อแยกแยะว่าใครพูดอะไร ระบบจะประมวลผลเสียงผ่าน VAD ก่อน เพื่อลด noise และส่งเฉพาะ segment ที่มีเสียงพูดจริงไปยัง STT service
**AI Memory** คือระบบที่ทำให้ Omi แตกต่างจาก voice recorder ทั่วไปอย่างมีนัยสำคัญ หลังจาก transcription สมบูรณ์ ระบบจะใช้ LLM สกัดข้อมูลสำคัญ เช่น ชื่อบุคคล นัดหมาย การตัดสินใจ และ action items จากนั้นแปลงเป็น embeddings เก็บใน Pinecone เพื่อให้ค้นหาและ retrieve กลับมาได้ในภายหลัง ผู้ใช้จึงสามารถ query ความทรงจำจากบทสนทนาในอดีตได้ในรูปแบบภาษาธรรมชาติ
**App Marketplace** เป็นระบบ plugin ที่เปิดให้นักพัฒนาภายนอกสร้าง app เพื่อขยายความสามารถของ Omi โดยแบ่งออกเป็นสองประเภทหลัก ประเภทแรกคือ **Prompt-Based Apps** ที่ไม่ต้องการ server ผู้พัฒนาเพียงกำหนด prompt เพื่อปรับพฤติกรรมของ AI ในการสรุปบทสนทนาหรือตอบสนองต่อ query ประเภทที่สองคือ **Integration Apps** ที่ใช้ webhook รับข้อมูลจาก Omi เพื่อ relay ไปยังบริการภายนอก เช่น Slack, Notion, GitHub, Zapier และอื่น ๆ รวมกว่า 22 integrations
ระบบยังรองรับ **Real-Time Audio Streaming** สำหรับนักพัฒนาที่ต้องการประมวลผล raw audio bytes เอง เช่น สร้าง custom STT pipeline หรือวิเคราะห์ audio features เฉพาะทาง
---
### การรองรับ Developer Ecosystem
Omi มีความมุ่งมั่นอย่างชัดเจนในการสร้าง developer ecosystem โดยมี **SDKs** รองรับสามแพลตฟอร์มหลัก ได้แก่ React Native, Swift และ Python ทำให้นักพัฒนาสามารถนำ Omi เข้าสู่แอปพลิเคชันที่มีอยู่แล้วได้ไม่ยาก
โปรเจกต์ยังรองรับ **Model Context Protocol (MCP)** ซึ่งเป็น standard ใหม่สำหรับการเชื่อมต่อ AI agents กับเครื่องมือและข้อมูลภายนอก ทำให้ Omi สามารถทำงานร่วมกับ AI development tools เช่น Claude, Cursor และอื่น ๆ ในระบบนิเวศของ agentic AI ได้
**REST API** แบบเปิดรองรับการเข้าถึง memories, action items และ conversations ผ่าน API key พร้อมระบบ OAuth authentication สำหรับ integration apps ที่ต้องการสิทธิ์เข้าถึงข้อมูลผู้ใช้อย่างปลอดภัย
---
### การติดตั้งและเริ่มต้นใช้งาน
สำหรับผู้ใช้ทั่วไป เส้นทางที่ง่ายที่สุดคือการซื้อ **Omi DevKit 2** จาก omi.me และดาวน์โหลดแอปจาก App Store หรือ Google Play เพื่อเชื่อมต่อผ่าน Bluetooth ได้ทันที
สำหรับนักพัฒนาที่ต้องการ run ระบบบน local สามารถ clone repository และใช้ script ที่มีให้
bash
`git clone https://github.com/BasedHardware/omi.git<br>cd omi/app<br>bash setup.sh ios    # หรือ android`
ส่วน backend ต้องการการตั้งค่า environment variables สำหรับบริการต่าง ๆ เช่น Firebase credentials, Pinecone API key, Deepgram key และ OpenAI API key สำหรับผู้ที่ต้องการ self-host ระบบทั้งหมด ซึ่งรองรับได้เต็มรูปแบบตามหลักการ **Privacy First** ของโปรเจกต์
สำหรับผู้ที่ต้องการ DIY ฮาร์ดแวร์ ทาง BasedHardware ได้จัดทำ Buying Guide, Assembly Guide และ Firmware Flashing Guide ไว้ใน documentation อย่างครบถ้วน
---
### บริบทใน Ecosystem และนัยสำคัญ
Omi อยู่ในกลุ่ม **ambient computing** และ **life-logging technology** ที่กำลังเติบโตอย่างรวดเร็ว โดยมีจุดยืนที่ชัดเจนในการเป็น open-source alternative ของผลิตภัณฑ์เชิงพาณิชย์เช่น Limitless Pendant หรือ Rewind ซึ่งเป็น proprietary solutions ในกลุ่มเดียวกัน
ในมิติของ AI architecture โปรเจกต์นี้สะท้อน trend สำคัญหลายอย่าง ได้แก่ การ offload การประมวลผลหนักไปยัง cloud แทนการประมวลผลบนอุปกรณ์ (edge processing) การใช้ vector database สำหรับ semantic memory ที่เหนือกว่าการค้นหาแบบ keyword และการออกแบบระบบให้รองรับ LLM หลาย provider ผ่าน OpenAI-compatible interface ซึ่งสอดคล้องกับทิศทางของ ecosystem ที่หลีกเลี่ยง vendor lock-in
การที่โปรเจกต์มีทั้ง hardware, firmware, mobile app, backend และ SDK ใน monorepo เดียว ทำให้เห็นภาพรวมของ full-stack IoT + AI system ได้อย่างสมบูรณ์ และยังเป็นแหล่งศึกษาการออกแบบระบบ real-time audio processing pipeline ที่ปลายทางเชื่อมกับ LLM-based reasoning ได้อย่างมีคุณค่าในเชิงวิชาการ
