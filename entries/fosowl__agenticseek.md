---
url: "https://github.com/Fosowl/agenticSeek"
displayName: "AgenticSeek: Private, Local Manus Alternative."
category: "AI-Agent :: Apps & Assistants"
tags:
  - "personal-assistants"
  - "local-llm"
  - "browser-automation"
summary: "open-source autonomous AI agent"
addedDate: "2026-05-03"
---

### AgenticSeek: Autonomous AI Agent ที่รันได้บนเครื่องโดยสมบูรณ์
### ภาพรวมของโปรเจกต์
**AgenticSeek** คือ open-source autonomous AI agent ที่ออกแบบให้รันได้บนฮาร์ดแวร์ของผู้ใช้งานเองอย่างสมบูรณ์ โดยไม่ต้องพึ่งพา cloud API ใดๆ โปรเจกต์นี้วางตัวเป็น **"Fully Local Alternative to Manus AI"** ซึ่งหมายความว่ามันทำงานในลักษณะเดียวกับ Manus ในฐานะ agentic system ที่สามารถค้นหาข้อมูลบนเว็บ เขียนและรันโค้ด รวมถึงวางแผนและดำเนินงานที่ซับซ้อนได้โดยอัตโนมัติ แต่ข้อแตกต่างสำคัญคือข้อมูลทั้งหมดประมวลผลบนเครื่องของผู้ใช้ ไม่มีการส่งข้อมูลออกสู่ภายนอก และไม่มีค่าใช้จ่ายรายเดือนจากการเรียกใช้ API
โปรเจกต์เริ่มต้นจากงาน side project ของนักพัฒนาชาวฝรั่งเศสชื่อ **Fosowl** (Martin) ที่ตั้งอยู่ในปารีส ร่วมกับนักพัฒนาอีกสองคน ได้แก่ antoineVIVIES และผู้ร่วมพัฒนาจาก open-source community อีกกว่า 26 ราย โปรเจกต์ไม่ได้มาจากบริษัทหรือองค์กรใดๆ และไม่มีการระดมทุน แต่ได้รับความสนใจจากชุมชนจนติด GitHub Trending และสะสม star ได้กว่า 24,900 ดาว พร้อม fork อีกกว่า 2,800 ราย ณ ต้นปี 2026
### ผู้พัฒนาและบริบทการเกิดขึ้น
ปัจจัยสำคัญที่ทำให้ AgenticSeek เกิดขึ้นและได้รับความนิยมคือกระแส reasoning model รุ่นใหม่ที่มีขนาดเล็กลงแต่ประสิทธิภาพสูงขึ้นอย่างเห็นได้ชัด โดยเฉพาะกลุ่ม **DeepSeek-R1** และ **Qwen** ซึ่งสามารถรันได้บน consumer GPU ที่มี VRAM ตั้งแต่ 12 GB ขึ้นไป ทำให้ vision ของการมี autonomous agent ที่ทำงานได้โดยสมบูรณ์บนเครื่องส่วนตัวเป็นไปได้จริงในทางปฏิบัติ
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
สถาปัตยกรรมของ AgenticSeek ประกอบด้วยหลายส่วนงานที่ทำงานร่วมกันผ่าน **Docker Compose** ซึ่งทำให้ deployment มีความเป็นระเบียบและแยก concern ของแต่ละ service ได้ชัดเจน
**Backend** เขียนด้วย Python (81.4% ของ codebase) และเปิดเป็น REST API ผ่าน `api.py` ส่วน **Frontend** พัฒนาด้วย JavaScript/CSS และให้บริการที่ `localhost:3000` โดยสามารถเข้าถึงผ่าน web browser ทั่วไป นอกจากนี้ยังรองรับการใช้งานในรูปแบบ **CLI** ผ่าน `cli.py` สำหรับผู้ที่ต้องการ interface แบบ terminal
ส่วนงานที่น่าสนใจเป็นพิเศษคือโมดูล **`llm_router`** ซึ่งทำหน้าที่เป็น intelligent dispatcher โดยวิเคราะห์คำขอของผู้ใช้แล้วเลือก agent ที่เหมาะสมที่สุดสำหรับงานนั้นๆ โดยอัตโนมัติ เช่น routing ไปยัง coding agent สำหรับงานเขียนโค้ด หรือ browsing agent สำหรับงานค้นหาข้อมูลบนเว็บ และ **`llm_server`** ที่เป็น server component สำหรับรัน LLM บนเครื่องระยะไกลและ expose endpoint ให้เครื่องอื่นเชื่อมต่อมาใช้งาน
ระบบค้นหาข้อมูลใช้ **SearxNG** ซึ่งเป็น open-source meta-search engine ที่รันใน Docker container แยกต่างหาก พร้อม **Redis** เป็น backend สำหรับ caching และ session management ส่วน web automation ใช้ **Selenium** ร่วมกับ **undetected-chromedriver** เพื่อลดโอกาสถูกตรวจจับว่าเป็น bot ระหว่างการ browse เว็บ
### ฟีเจอร์หลัก
**Web Browsing Autonomously** คือความสามารถให้ agent ค้นหาข้อมูลบนอินเทอร์เน็ต อ่านเนื้อหาเว็บ ดึงข้อมูลที่ต้องการ และแม้แต่กรอกฟอร์มเว็บได้โดยอัตโนมัติ แม้ว่าฟีเจอร์กรอกฟอร์มจะยังอยู่ในสถานะ experimental
**Autonomous Coding Assistant** เป็นความสามารถเขียน debug และรันโค้ดในภาษา Python, C, Go, Java และภาษาอื่นๆ ได้โดยไม่ต้องมีการดูแลจากผู้ใช้ตลอดเวลา
**Multi-Agent Planning** ระบบสามารถแบ่งงานที่ซับซ้อนออกเป็น subtask แล้วกระจายให้ agent หลายตัวทำงานร่วมกัน ตัวอย่างที่แสดงใน demo เช่น การค้นหาโปรเจกต์บน GitHub อ่านรายละเอียด requirement แล้วเปิด ZIP file ของ CV ผู้สมัครเพื่อจับคู่ทักษะ
**Voice Interface** รองรับทั้ง speech-to-text และ text-to-speech สำหรับการโต้ตอบด้วยเสียง โดยมีระบบ trigger word ที่ตั้งชื่อ agent ได้เอง อย่างไรก็ตาม ฟีเจอร์นี้ยังอยู่ในสถานะ experimental และรองรับเฉพาะใน CLI mode เท่านั้น
**Session Management** ระบบสามารถบันทึกและกู้คืน session จากการใช้งานก่อนหน้าได้ผ่านการตั้งค่า `save_session` และ `recover_last_session` ในไฟล์ `config.ini`
### การรองรับ LLM Provider
AgenticSeek ออกแบบให้มีความยืดหยุ่นสูงในการเลือก LLM provider โดยรองรับทั้ง local provider และ cloud API ในฝั่ง local นั้นรองรับ **Ollama**, **LM Studio** และ server ใดๆ ที่ expose OpenAI-compatible API เช่น llama.cpp นอกจากนี้ยังมี **custom server mode** ที่ให้ผู้ใช้ deploy `llm_server` บนเครื่องที่มีสเปคสูงกว่า แล้วให้ laptop หรือเครื่องอื่นเชื่อมต่อมาใช้งาน GPU ของเครื่องนั้นผ่าน network
สำหรับ cloud API รองรับ OpenAI, Google Gemini, DeepSeek, Hugging Face, TogetherAI และ OpenRouter แต่ทีมพัฒนาระบุชัดเจนว่า model ที่ optimized สำหรับระบบนี้คือกลุ่ม reasoning model เช่น **DeepSeek-R1** และ **Magistral** เนื่องจาก prompt engineering ทั้งหมดถูกออกแบบมาให้เหมาะกับ model เหล่านี้
### ข้อกำหนดด้านฮาร์ดแวร์
ทีมพัฒนาระบุ hardware requirement ตาม model size ดังนี้: model ขนาด 7B ต้องการ VRAM 8 GB แต่ไม่แนะนำเนื่องจากประสิทธิภาพต่ำและเกิด hallucination บ่อย, ขนาด 14B ต้องการ VRAM 12 GB (เช่น RTX 3060) เหมาะสำหรับงานทั่วไป, ขนาด 32B ต้องการ VRAM 24 GB ขึ้นไป (เช่น RTX 4090) ซึ่งทำงานได้ดีกับงานส่วนใหญ่, และขนาด 70B ขึ้นไปต้องการ VRAM 48 GB ซึ่งเหมาะสำหรับ use case ขั้นสูง
### กระบวนการติดตั้ง
การติดตั้งในรูปแบบที่แนะนำ (Docker-based) เริ่มจากการ clone repository แล้วกำหนดค่าในไฟล์ `.env` ซึ่งครอบคลุม URL ของ SearxNG, Redis, working directory ที่ agent จะอ่าน/เขียนไฟล์ได้, และ port ของ LLM service จากนั้นแก้ไขไฟล์ `config.ini` เพื่อระบุ `provider_name` และ `provider_model` ที่ต้องการใช้ แล้วจึงรันสคริปต์ `start_services.sh full` บน macOS/Linux หรือ `start_services.cmd full` บน Windows ระบบจะดึง Docker image ที่จำเป็นทั้งหมดและเริ่มบริการโดยอัตโนมัติ โดยผู้ใช้สามารถเข้าใช้งานผ่าน web interface ที่ `http://localhost:3000`
สำหรับ CLI mode จะต้อง install dependencies บน host machine ก่อนผ่านสคริปต์ `install.sh` แล้วจึงรัน `cli.py` โดยตรง ซึ่ง mode นี้รองรับฟีเจอร์ voice input/output ที่ยังไม่รองรับใน web interface
### บริบทในระบบนิเวศที่เกี่ยวข้อง
AgenticSeek ตั้งอยู่ในจุดตัดของสองกระแสหลักใน AI ecosystem ในปัจจุบัน กระแสแรกคือการพัฒนา **local LLM** ที่มีประสิทธิภาพสูงพอสำหรับ agentic task โดยเฉพาะ DeepSeek-R1, Qwen 2.5 และ Magistral ซึ่งทำให้ผู้ใช้ทั่วไปสามารถรัน reasoning model ได้บนฮาร์ดแวร์ที่เข้าถึงได้ กระแสที่สองคือการเติบโตของ **agentic AI framework** ที่มุ่งให้ AI ดำเนินงานที่ต้องใช้หลายขั้นตอนได้อย่างอัตโนมัติ ซึ่ง AgenticSeek แข่งขันในกลุ่มเดียวกับ **OpenManus**, **AutoGPT** และ **CrewAI** แต่มีจุดขายที่ชัดเจนคือการ **privacy-first** และการไม่พึ่งพา cloud
จุดสำคัญที่ทำให้ AgenticSeek แตกต่างจาก framework อื่นคือการ integrate ระบบค้นหาผ่าน SearxNG ที่เป็น private meta-search engine มาด้วยในตัว ทำให้ไม่ต้องพึ่งพา Google Search API หรือ Bing API ซึ่งมีค่าใช้จ่ายและอาจเก็บ log การค้นหา นับเป็นการ close the loop ของ privacy ได้ครบทุก layer ตั้งแต่ LLM inference ไปจนถึง search backend
โปรเจกต์นี้ยังอยู่ในสถานะ **"Active Work in Progress"** อย่างชัดเจน ทีมพัฒนาระบุว่าบาง feature เช่น voice interface และ form filling ยังอยู่ในขั้น experimental และ agent routing system อาจยังไม่ได้เลือก agent ที่เหมาะสมที่สุดในทุกกรณี อย่างไรก็ตาม ด้วย community ที่กำลังเติบโตและฐาน contributor ที่ขยายตัวอย่างต่อเนื่อง AgenticSeek จัดเป็น open-source project ที่น่าจับตามองอย่างยิ่งในฐานะทางเลือกสำหรับผู้ที่ต้องการ autonomous AI agent ที่เคารพความเป็นส่วนตัวของข้อมูล
