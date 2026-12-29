---
url: "https://github.com/brianpetro/obsidian-smart-connections"
displayName: "Obsidian Smart Connections"
category: "Knowledge & Memory"
tags:
  - "obsidian"
  - "embeddings"
  - "plugins"
summary: "plugin สำหรับ Obsidian ที่ใช้ AI embeddings"
addedDate: "2026-05-02"
---

**Smart Connections** คือ plugin สำหรับ Obsidian ที่ใช้ **AI embeddings** เพื่อค้นหาและแสดงความเชื่อมโยงเชิงความหมาย (semantic relationship) ระหว่าง notes ภายใน vault โดยอัตโนมัติ เป้าหมายหลักคือการแก้ปัญหาที่นักวิจัย นักเขียน และผู้ใช้ PKM (Personal Knowledge Management) มักเผชิญ นั่นคือการมี notes จำนวนมากที่ถูกสร้างขึ้นแต่ไม่ได้รับการเชื่อมโยงกันอย่างมีประสิทธิภาพ ทำให้ข้อมูลและข้อความเชิงลึกสูญหายไปในกองของ notes ที่ไม่ได้เชื่อมโยงกัน plugin นี้ทำงานโดยสร้าง vector embeddings จาก notes ทั้งหมดใน vault แล้วใช้ความใกล้เคียงเชิงคณิตศาสตร์ในปริภูมิเวกเตอร์ (vector space) เพื่อระบุว่า notes ใดมีความหมายใกล้เคียงกัน แม้จะใช้คำศัพท์ต่างกันก็ตาม
### ผู้พัฒนาและประวัติโครงการ
โปรเจกต์นี้พัฒนาโดย **Brian Petro** ซึ่งเริ่มต้นจากความต้องการส่วนตัวในการจัดการ notes ของตัวเอง ก่อนที่จะพัฒนาขึ้นเป็น open-source project ที่ได้รับการสนับสนุนจากชุมชน Obsidian ปัจจุบัน repository มี **4,600+ stars** และมี contributors รวม 8 ราย โดยมี releases สะสมกว่า 368 versions นับตั้งแต่เผยแพร่ครั้งแรก ซึ่งสะท้อนการพัฒนาที่ต่อเนื่องและยาวนาน version ล่าสุดคือ **v4.1.8** ออกเมื่อมกราคม 2026 Smart Connections เป็น plugin ที่เป็นอิสระจาก Obsidian โดยสมบูรณ์ ไม่ได้เป็น product ของบริษัท Obsidian แต่อย่างใด
### สถาปัตยกรรมและเทคโนโลยี
### Smart Environment
หัวใจสำคัญของโปรเจกต์คือ **Smart Environment** ซึ่งเป็น shared backend layer ที่ทำหน้าที่เป็น indexing และ data management core สำหรับ Smart Plugins ทั้งหมดในระบบนิเวศ Smart Environment ดูแลการสร้างและรักษา embedding index ของ notes ทั้งหมดใน vault คอยฟัง events จาก Obsidian เพื่ออัปเดต index แบบ real-time และเป็นจุดศูนย์กลางเดียวในการจัดการ model, source, และ exclusion rules ข้อมูลทั้งหมดของ Smart Environment ถูกจัดเก็บอยู่ในโฟลเดอร์ **`.smart-env/`** ใน vault ในรูปแบบไฟล์ `.ajson` ซึ่งเป็น JSON format ที่ออกแบบมาให้มนุษย์และ LLM อ่านได้โดยตรง
### Local Embedding Model
โดย default plugin ใช้ **TaylorAI/bge-micro-v2** ซึ่งเป็น embedding model ขนาดเล็กที่ทำงานบนอุปกรณ์ผ่าน **transformers.js** โดยไม่ต้องส่งข้อมูลออกไปยัง cloud ใดๆ model นี้สร้าง vector ขนาด **384 dimensions** สำหรับแต่ละ note หรือ block ผู้ใช้สามารถเปลี่ยนไปใช้ model อื่นได้ผ่านการตั้งค่า Smart Environment รวมถึง model ที่ host ผ่าน **Ollama** สำหรับ local inference หรือ API ของ cloud providers ต่างๆ เช่น OpenAI, Google Gemini, Anthropic Claude, และ Meta Llama 3 รวมกว่า 100+ model
### Stack เทคโนโลยี
codebase เขียนด้วย **JavaScript** เป็นหลัก (86%) ร่วมกับ **CSS** (14%) ใช้ **esbuild** เป็น bundler และออกแบบโดยยึดหลัก minimal dependencies อย่างเคร่งครัด การที่โค้ดแทบทั้งหมดเขียนขึ้นเองโดยไม่พึ่งพา third-party dependencies ขนาดใหญ่เป็นการตัดสินใจเชิงหลักการ (principle) เพื่อลดความเสี่ยงจาก supply chain attacks และเพื่อให้สามารถ audit โค้ดได้ง่ายขึ้น
### ฟีเจอร์หลัก
### Connections View
ฟีเจอร์พื้นฐานที่สำคัญที่สุดคือ **Connections View** ซึ่งเป็น sidebar panel ที่แสดง notes ที่มีความใกล้เคียงเชิงความหมายกับ note ที่กำลังแก้ไขอยู่ในขณะนั้น ผลลัพธ์ที่แสดงจะมี **relevance score** แสดงอยู่ด้วย โดยคำนวณจาก cosine similarity ระหว่าง embedding vectors ผู้ใช้สามารถ drag ผลลัพธ์เข้าไปใน note ปัจจุบันเพื่อสร้าง link ได้โดยตรง รวมถึงสามารถ hover เพื่อดู preview ของ note นั้นได้ โดยมีฟังก์ชันเสริมเช่น pin (ตรึง) หรือ hide (ซ่อน) ผลลัพธ์บางรายการตามต้องการ
### Lookup View
**Lookup View** ทำหน้าที่เป็น semantic search engine ส่วนตัวสำหรับ vault ผู้ใช้พิมพ์ query ที่ต้องการ จากนั้นระบบจะแปลง query นั้นเป็น embedding vector แล้วค้นหา notes ที่ใกล้เคียงที่สุดในเชิงความหมาย ซึ่งแตกต่างจาก full-text search ทั่วไปตรงที่ note ที่ประกอบด้วยคำเดียวกับ query ไม่จำเป็นต้องถูกจัดอันดับสูงกว่า note ที่มีเนื้อหาในความหมายเดียวกันแต่ใช้คำศัพท์ต่างกัน
### Smart Context
ฟีเจอร์ **Smart Context** ช่วยให้ผู้ใช้รวบรวม content จาก connections ทั้งหมดแล้ว copy ไปเป็น context สำหรับ AI chat tools ภายนอก เช่น ChatGPT, Claude หรือ Gemini ได้ในคลิกเดียว ซึ่งเป็นการเชื่อมระหว่าง Personal Knowledge Management กับ LLM workflows ภายนอก
### Connections Pro (ฟีเจอร์ระดับสูง)
นอกจาก core features ที่ให้บริการฟรีแล้ว ยังมี **Connections Pro** ซึ่งเป็น paid tier สำหรับผู้สนับสนุนโปรเจกต์ ประกอบด้วย **Inline Connections** ที่แสดง badge บน editor โดยตรงเพื่อบอกจำนวน semantic matches ของแต่ละ block, **Footer Connections** ที่แสดงอยู่ตลอดเวลาขณะพิมพ์, การตั้งค่า **Configurable Scoring and Ranking** ที่ให้เลือก algorithm และเพิ่ม reranking stage, และ **Bases Integration** ที่เพิ่ม function `score_connection` และ `list_connections` เข้าไปใน Obsidian Bases เพื่อแสดง similarity column ใน table view ได้
### การติดตั้งและเริ่มต้นใช้งาน
กระบวนการติดตั้งออกแบบมาให้มี friction ต่ำที่สุด โดยผู้ใช้เพียงเปิด Obsidian แล้วไปที่ **Settings → Community plugins → Browse** จากนั้นค้นหา "Smart Connections" แล้ว install และ enable ทันที หลังจากนั้น local embedding model จะเริ่มสร้าง index ของ notes ทั้งหมดใน vault ในพื้นหลังโดยอัตโนมัติ โดยไม่ต้องกรอก API key หรือติดตั้ง application เพิ่มเติมใดๆ ทั้งสิ้น ระบบรองรับทั้ง desktop และ **mobile** (iOS/Android)
สำหรับการ sync ระหว่างอุปกรณ์ แนะนำให้ใช้ Obsidian Sync เป็นหลัก หากใช้ third-party sync tools เช่น Syncthing ควร exclude โฟลเดอร์ `.smart-env/` ออกจาก sync pattern เพื่อหลีกเลี่ยง conflict ของ embedding data
### หลักการออกแบบ: Privacy-first และ Local-first
ความโดดเด่นที่แยก Smart Connections ออกจาก AI plugins อื่นๆ อย่างชัดเจนคือการยึดมั่นใน **privacy-first design** เป็นหลักการพื้นฐาน ไม่ใช่ optional feature embeddings ทั้งหมดถูกสร้างและจัดเก็บบนเครื่องของผู้ใช้ ข้อมูลไม่ถูกส่งออกไปยัง server ใดๆ โดย default การเชื่อมต่อ internet จำเป็นก็ต่อเมื่อผู้ใช้เลือกใช้ cloud-based embedding model อย่างตั้งใจเท่านั้น โดยรูปแบบ data storage ที่เลือกใช้ (plain JSON) ยังช่วยให้ผู้ใช้ที่มีทักษะด้าน IT นำ embedding data ไปประมวลผลต่อด้วยตัวเองได้
### บริบทในระบบนิเวศ (Smart Ecosystem)
Smart Connections เป็นส่วนหนึ่งของระบบนิเวศที่ใหญ่กว่า ซึ่งเรียกรวมว่า **Smart Ecosystem** ที่ Brian Petro พัฒนาขึ้นทั้งหมด โดยมี plugin หลักอื่นๆ ได้แก่ **Smart Chat** (plugin แยกต่างหากสำหรับ chat กับ notes โดยใช้ LLM) และ **Smart Context** (สำหรับรวบรวม notes เพื่อสร้าง context bundle) ทั้งหมดนี้ใช้ **Smart Environment** เป็น shared core ร่วมกัน ทำให้ผู้ใช้ที่ใช้หลาย plugin พร้อมกันจัดการ model และ configuration ในที่เดียวได้
ในบริบทของ Obsidian plugin ecosystem, Smart Connections โดดเด่นเหนือ Obsidian's built-in "Unlinked Mentions" ตรงที่ไม่ต้องพึ่งการ matching ด้วยคำเหมือนกัน และแตกต่างจาก plugin เชิง generative เช่น Text Generator ตรงที่มุ่งเน้นการ "ค้นพบ" สิ่งที่มีอยู่แล้วใน vault มากกว่าการสร้างเนื้อหาใหม่ ทำให้เหมาะสำหรับนักวิจัย นักศึกษาระดับบัณฑิตศึกษา และ knowledge workers ที่มี vault ขนาดใหญ่และต้องการระบบที่ช่วย surface insight จาก notes เก่าๆ โดยอัตโนมัติ
