---
url: "https://github.com/ALwrity/ALwrity"
displayName: "ALwrity — AI-Powered Digital Marketing Platform"
category: "Media & Content"
tags:
  - "social-media"
  - "generative-ai"
summary: "ALwrity - AI-first Digital Marketing Platform. AI Content Strategy and Planning, Multimodal content generation, Publishing, Analytics, AI SEO, Connect & Manage Social Accounts. Marketing OS - WIP"
addedDate: "2026-04-19"
---

## ALwrity คืออะไร
ALwrity เป็น open-source AI Digital Marketing Platform ที่ออกแบบมาเพื่อให้ผู้ใช้สามารถสร้าง ปรับแต่ง และเผยแพร่เนื้อหาคุณภาพสูงข้ามแพลตฟอร์มต่าง ๆ ได้ในกระบวนการเดียว ตั้งแต่การวางกลยุทธ์ การค้นคว้าข้อมูล การสร้างเนื้อหา การตรวจสอบคุณภาพ ไปจนถึงการเผยแพร่ พัฒนาโดย AJaySi บน GitHub ปัจจุบันยังอยู่ในสถานะ Work In Progress (WIP) ตัว repository หลักใช้ชื่อ AI-Writer สำหรับ clone
จุดเด่นของ ALwrity คือการเป็นแพลตฟอร์มแบบ self-hosted ที่ให้ความสามารถระดับ enterprise แก่ solopreneurs และทีมขนาดเล็ก โดยไม่มีค่าสมาชิกรายเดือน ผู้ใช้เป็นเจ้าของข้อมูลทั้งหมด และสามารถควบคุมระบบได้เต็มที่ แนวทางการทำงานเน้น guided flow ที่พาผู้ใช้ผ่านขั้นตอน research → outline → write → optimize → publish โดยไม่ต้องมีทักษะ prompt engineering
---
## โมดูลหลักของแพลตฟอร์ม
ALwrity ประกอบด้วยโมดูลการทำงานจำนวนมากที่ครอบคลุมการผลิตเนื้อหาเกือบทุกรูปแบบ
**SEO Dashboard** ทำหน้าที่วิเคราะห์ SEO, จัดการ metadata และเชื่อมต่อกับ Google Search Console เพื่อให้ข้อมูลเชิงลึกพร้อมเครื่องมือ optimization ครบชุด
**Story Writer** เป็นเครื่องมือเขียนเรื่องที่ทำงานเป็นเฟส ตั้งแต่ Setup (ตั้ง premise) → Outline → Writing → Export พร้อมระบบ phase navigation และการรวม multimedia เข้าด้วยกัน
**LinkedIn Writer** สร้างเนื้อหาสำหรับ LinkedIn ที่มีการ ground ข้อมูลจาก Google พร้อม citations และ quality metrics รองรับทั้ง posts, articles, carousels และ scripts
**Instagram Editor** สร้างเนื้อหาหลายรูปแบบสำหรับ Instagram ทั้ง Feed, Stories และ Reels โดยมีการ integrate กับ CopilotKit
**Podcast Maker** สร้างเนื้อหาเสียงด้วย AI ครอบคลุมตั้งแต่การค้นคว้า การเขียน script ไปจนถึงการสังเคราะห์เสียง (voice synthesis)
**Video Studio** สร้างวิดีโอแบบครบวงจร โดย integrate กับ WaveSpeed AI พร้อมโมดูลย่อยหลายตัว
**YouTube Studio** วางแผนเนื้อหา YouTube ด้วย AI ทั้งการวางแผน การสร้าง scene และการ optimize
**Content Calendar** วางแผนและจัดตารางเนื้อหาข้ามแพลตฟอร์มทั้งหมดด้วย AI
**ALwrity Researcher** ค้นคว้าข้อมูลแบบ intent-driven ที่รวมแหล่งข้อมูลหลายแหล่งเข้าด้วยกันและให้ผลลัพธ์แบบ structured
---
## ระบบ Persona และ Brand Voice
ALwrity มีระบบ Persona ที่สร้าง core writing persona จากข้อมูลที่ผู้ใช้กรอกในขั้นตอน onboarding จากนั้นปรับ persona นี้ให้เข้ากับแต่ละแพลตฟอร์มโดยอัตโนมัติ เช่น เนื้อหาสำหรับ Facebook จะมีโทนต่างจากเนื้อหาสำหรับ LinkedIn ระบบนี้ป้องกันปัญหา "AI sameness" ที่เนื้อหาจาก AI มักจะมีโทนเสียงเหมือนกันหมดไม่ว่าจะอยู่บนแพลตฟอร์มไหน โดยมี brand voice validation engine ที่บังคับใช้ tone controls และ structural guidelines เพื่อรักษาเอกลักษณ์ของแบรนด์ในทุกชิ้นเนื้อหา
---
## AI Models และ Search Providers ที่รองรับ
ด้าน AI Models รองรับ OpenAI, Google Gemini/Imagen, Hugging Face, Anthropic และ Mistral โดย backend มีระบบ auto-selection ที่เลือก provider ตามค่า GPT_PROVIDER และ API keys ที่มีอยู่ ค่า default ใช้ Gemini เป็นหลัก และ fallback ไปที่ Hugging Face หากไม่มี key ของ Gemini
ด้าน search และ research providers รองรับ Exa, Tavily และ Serper สำหรับค้นหาข้อมูลจากเว็บเพื่อให้เนื้อหามี grounding ที่ดี มี citation tracking สำหรับติดตามแหล่งอ้างอิง และมีระบบ retrieval เพื่อให้เนื้อหาที่สร้างขึ้นมีความถูกต้องตามข้อเท็จจริง
---
## ความปลอดภัยและการ Integrate
ด้านความปลอดภัย ALwrity มี JWT authentication, OAuth2, rate limiting และระบบ monitoring/logging ด้าน integrations เชื่อมต่อกับ Google Search Console สำหรับ SEO Dashboard และ LinkedIn สำหรับการสร้างเนื้อหาแบบ grounded
---
## ระบบนิเวศของ ALwrity
นอกจาก repository หลักแล้ว ผู้พัฒนายังสร้าง repository ย่อยจำนวนมากที่เป็นเครื่องมือเฉพาะทาง แต่ละตัวเป็น Streamlit app ขนาดเล็กที่ทำงานเฉพาะอย่าง ได้แก่ alwrity-linkedin สำหรับสร้าง LinkedIn posts, alwrity-captions สำหรับสร้าง Instagram captions, alwrity-faq สำหรับสร้าง FAQ แบบ SEO-optimized พร้อม schema markup, alwrity_yt_script สำหรับเขียน YouTube scripts รวมถึง repository สำหรับ copywriting formulas หลายสูตร เช่น AIDA (Attention-Interest-Desire-Action), STAR (Situation-Task-Action-Result), ACCA (Awareness-Comprehension-Conviction-Action) และ Emotional Triggers นอกจากนี้ยังมี alwrity-essay สำหรับสร้างเรียงความตามระดับการศึกษาและประเภทที่ต้องการ
---
## การติดตั้ง
การติดตั้งแบ่งเป็นสองส่วน ส่วน backend ใช้ Python โดย clone repository แล้ว pip install -r requirements.txt ส่วน frontend ใช้ Node.js โดยรัน npm install ผู้ใช้ต้องตั้งค่า API keys ในไฟล์ environment ตาม provider ที่ต้องการใช้ โดยอย่างน้อยต้องมี GEMINI_API_KEY หรือ HF_TOKEN สำหรับ AI model และอาจเพิ่ม keys ของ search providers ตามต้องการ
