---
url: "https://github.com/ResearAI/AutoFigure"
displayName: "AutoFigure"
category: "Claude :: Research"
tags:
  - "scientific-figures"
  - "diagrams"
  - "research-papers"
summary: "สร้าง scientific illustration คุณภาพระดับ publication-ready โดยอัตโนมัติ โดยรับ input เป็นข้อความบรรยาย (text description)"
addedDate: "2026-05-28"
---

**AutoFigure** คือระบบอัจฉริยะสำหรับสร้าง scientific illustration คุณภาพระดับ publication-ready โดยอัตโนมัติ โดยรับ input เป็นข้อความบรรยาย (text description) หรือไฟล์บทความวิจัย (PDF/Markdown) แล้วผลิต diagram หรือ figure ออกมาในรูปแบบ SVG หรือ mxGraph XML ซึ่งสามารถนำไปแก้ไขต่อใน draw.io ได้ทันที โปรเจกต์นี้ได้รับการตอบรับในระดับสากล โดยได้รับการตอบรับเข้าสู่การประชุมวิชาการ **ICLR 2026** (The Fourteenth International Conference on Learning Representations) ซึ่งถือเป็นหนึ่งในงานประชุม machine learning ที่ทรงอิทธิพลที่สุดในโลก
ผู้พัฒนาคือกลุ่มวิจัย **ResearAI** โดยทีมนักวิจัยหลักประกอบด้วย Minjun Zhu, Zhen Lin, Yixuan Weng และคณะ ซึ่งมีการระบุที่ติดต่อผ่านสถาบันในประเทศจีน (Hefei University of Technology) ณ เดือนมีนาคม 2026 ทีมได้เผยแพร่ paper ต่อเนื่องทั้งบน arXiv และ Hugging Face Daily Papers สะท้อนให้เห็นความเคลื่อนไหวของกลุ่มวิจัยที่ยังคงพัฒนาต่อเนื่องอย่างแข็งขัน

---

### สถาปัตยกรรมและเทคโนโลยีหลัก

สถาปัตยกรรมของ AutoFigure ตั้งอยู่บนหลักการของ **dual-agent Review-Refine loop** โดยแบ่งบทบาทออกเป็นสองส่วนที่ทำงานประสานกัน ส่วนแรกคือ **Generation Agent** ซึ่งทำหน้าที่รับ prompt และสร้าง SVG หรือ XML code ออกมาในรอบแรก ส่วนที่สองคือ **Evaluation Agent** ซึ่งทำหน้าที่ประเมินคุณภาพของผลลัพธ์ด้วยคะแนนระหว่าง 0–10 พร้อมระบุจุดบกพร่องที่ต้องปรับปรุง กระบวนการนี้วนซ้ำไปจนกว่าคะแนนจะถึงระดับที่กำหนด (ค่าเริ่มต้นคือ 9.0/10) หรือครบจำนวน iteration สูงสุด (ค่าเริ่มต้น 5 ครั้ง)
ในแง่ของ tech stack โปรเจกต์ใช้ **Python** เป็นแกนหลักของ SDK ฝั่ง backend ขับเคลื่อนด้วย **Flask** สำหรับ API server ขณะที่ frontend พัฒนาด้วย **Next.js** (TypeScript) ซึ่งครองสัดส่วนโค้ดมากที่สุดที่ 61% ของ codebase ทั้งหมด การ render SVG ให้เป็น PNG preview อาศัย **Playwright** และ Chromium เป็น headless browser engine
สำหรับ **LLM backend** ระบบรองรับ provider หลักสามราย ได้แก่ **OpenRouter**, **Google Gemini** (ผ่าน Google AI Studio) และ **Bianxie** ซึ่งเป็น proxy service สำหรับตลาดจีน โดย model ที่แนะนำสำหรับ text generation คือ `gemini-3.1-pro-preview` และสำหรับ image enhancement คือ `gemini-3.1-flash-image-preview` ค่าใช้จ่ายต่อการรันหนึ่งครั้งอยู่ที่ประมาณ \$0.50 ใช้ token ราว 30,000 tokens และใช้เวลาประมาณ 20 นาที

---

### ฟีเจอร์หลัก

**Text-to-Figure** คือฟีเจอร์พื้นฐานที่รับข้อความบรรยายรูปภาพแล้วสร้าง diagram ออกมาทันที รองรับประเภทเนื้อหาหลายแบบ ได้แก่ `paper`, `survey`, `blog`, และ `textbook` ซึ่งแต่ละ topic จะส่งผลต่อรูปแบบและความซับซ้อนของ diagram ที่สร้าง
**Paper-to-Figure** เป็นฟีเจอร์ที่มีความโดดเด่นอย่างมาก โดยมีโมดูล `extractor.py` ทำหน้าที่วิเคราะห์และสกัด methodology section ออกจากไฟล์ PDF หรือ Markdown โดยอัตโนมัติ จากนั้นจึงส่งต่อให้ generation pipeline สร้าง figure ที่สะท้อน workflow ของงานวิจัยนั้นโดยตรง ทำให้นักวิจัยไม่ต้องเขียน prompt เองทั้งหมดตั้งแต่ต้น
**Image Enhancement** คือ optional pipeline ที่นำ figure ที่ผ่าน Review-Refine loop แล้วมาผ่านกระบวนการ aesthetic beautification ด้วย generative AI image model อีกครั้ง รองรับการสร้างหลาย variant พร้อมกัน และมี input mode ที่แนะนำคือ `code2prompt` ซึ่งจะให้ LLM วิเคราะห์ SVG/XML code ก่อนแล้วสร้าง detailed prompt สำหรับ image model แทนการส่ง code โดยตรง
Output format รองรับทั้ง **SVG** สำหรับการใช้งานทั่วไป และ **mxGraph XML** สำหรับการแก้ไขต่อใน draw.io ซึ่งเป็น diagramming tool ที่ใช้กันอย่างแพร่หลายในวงวิชาการและอุตสาหกรรม

---

### โครงสร้าง Codebase

โปรเจกต์แบ่งโครงสร้างออกเป็น 3 ส่วนหลัก ได้แก่ directory `autofigure/` ซึ่งเป็น Python SDK หลัก ประกอบด้วยไฟล์ `agent.py` (entry point หลักของระบบ), `generator.py` (pipeline สร้าง figure), `enhancer.py` (ส่วน enhancement) และ `extractor.py` (ส่วนสกัด methodology จาก PDF) ส่วน directory `frontend/` เก็บ Next.js web application และ directory `backend/` เก็บ Flask API server ที่เชื่อมต่อระหว่าง frontend กับ Python SDK

---

### การติดตั้งและการใช้งาน

การติดตั้งผ่าน Python SDK ทำได้ด้วยการ clone repository แล้วรัน `pip install -e .` ตามด้วย `playwright install chromium` เพื่อติดตั้ง headless browser สำหรับ render ผลลัพธ์ ต้องการ Python 3.8 ขึ้นไป ส่วนผู้ใช้ที่ต้องการ web interface สามารถรัน `./start.sh` แล้วเข้าถึงได้ที่ `http://localhost:6002`
การกำหนดค่าระบบทำผ่าน object `Config()` โดยพารามิเตอร์ที่จำเป็นขั้นต่ำคือ `generation_api_key` และ `generation_provider` โดยไม่จำเป็นต้องตั้งค่า methodology และ enhancement model แยกต่างหาก เพราะระบบจะ fallback ไปใช้ค่าจาก generation ให้โดยอัตโนมัติ

---

### FigureBench: Benchmark Dataset

ส่วนสำคัญที่ทำให้โปรเจกต์นี้มีคุณค่าทางวิชาการเกินกว่าแค่ tool คือการนำเสนอ **FigureBench** ซึ่งอ้างว่าเป็น large-scale benchmark ชุดแรกสำหรับการประเมินระบบสร้าง scientific illustration จาก long-form text โดยเฉพาะ dataset ประกอบด้วยตัวอย่างรวม 3,300 รายการ แบ่งเป็น 4 หมวด ได้แก่ Paper (3,200 รายการ, เฉลี่ย 12,732 tokens), Blog (20 รายการ), Survey (40 รายการ) และ Textbook (40 รายการ) ความซับซ้อนเฉลี่ยของ figure ที่ต้องสร้างอยู่ที่ประมาณ 5.3 components ต่อ figure ซึ่งสะท้อนระดับความยากที่ค่อนข้างสูง FigureBench เผยแพร่อยู่บน Hugging Face ภายใต้ชื่อ `WestlakeNLP/FigureBench` และสามารถโหลดได้ผ่าน Hugging Face `datasets` library

---

### บริบทในระบบนิเวศ

AutoFigure เป็นส่วนหนึ่งของ ecosystem tools ที่กลุ่ม ResearAI พัฒนาภายใต้วิสัยทัศน์ "AI for scientific research" ซึ่งครอบคลุมโปรเจกต์อื่น ๆ ได้แก่ **DeepScientist** (ระบบ autonomous scientific discovery แบบ end-to-end ก็ได้รับการยอมรับใน ICLR 2026 เช่นกัน), **AutoFigure-Edit** (รุ่นที่สองที่เน้น editable vector figure เผยแพร่บน arXiv ในเดือนมีนาคม 2026) และ **DeepReviewer-v2** (ระบบ peer review อัตโนมัติ)
AutoFigure-Edit ถือเป็น successor ที่น่าสนใจ เนื่องจากมี online platform ที่เปิดให้นักวิจัยใช้งานฟรีที่ deepscientist.cc โดยที่ทีมระบุว่า performance ดีกว่า AutoFigure รุ่นเดิมอย่างมีนัยสำคัญ
ในแง่ของ ecosystem กว้าง AutoFigure ตั้งอยู่บนจุดตัดระหว่าง **LLM-based code generation**, **agentic AI workflow** และ **scientific communication** โดยนำแนวคิด iterative self-refinement ที่พบในระบบ agentic AI ทั่วไปมาประยุกต์กับปัญหาเฉพาะทางของการสร้าง structured visualization สำหรับงานวิชาการ ซึ่งเป็น use case ที่มีความต้องการสูงแต่ยังไม่มีเครื่องมืออัตโนมัติที่ครบวงจรมาก่อน