---
url: "https://github.com/LearningCircuit/local-deep-research"
displayName: "Local Deep Research"
category: "Research & Writing"
tags:
  - "deep-research"
  - "research-assistants"
  - "local-llm"
  - "self-hosted"
  - "privacy"
summary: "AI-powered research assistant แบบ open-source"
addedDate: "2026-05-19"
---

**Local Deep Research** (LDR) คือ **AI-powered research assistant** แบบ open-source ที่ออกแบบให้ทำงานได้ทั้งบน infrastructure ส่วนตัวและ cloud โดยมีแนวคิดหลักคือการนำเสนอทางเลือกที่ให้ผู้ใช้ควบคุมข้อมูลได้อย่างสมบูรณ์ แทนที่บริการเชิงพาณิชย์อย่าง OpenAI Deep Research โปรเจกต์นี้ทำหน้าที่รับคำถามวิจัยที่ซับซ้อน ค้นหาข้อมูลจากแหล่งที่หลากหลายโดยอัตโนมัติ สังเคราะห์ผลลัพธ์ด้วย LLM และสร้างรายงานพร้อม citation อย่างเป็นระบบ ตัวโปรเจกต์รายงานประสิทธิภาพที่ประมาณ 95% บน **SimpleQA benchmark** เมื่อทดสอบกับ GPT-4.1-mini ร่วมกับ SearXNG ซึ่งจัดอยู่ในระดับที่สามารถเทียบเคียงกับระบบ AI research เชิงพาณิชย์ชั้นนำได้
### ผู้พัฒนาและชุมชน
โปรเจกต์นี้พัฒนาภายใต้ GitHub account **LearningCircuit** เผยแพร่ภายใต้ MIT License และมีผู้ร่วมพัฒนารวม 33 คน repository ได้รับความสนใจอย่างกว้างขวาง โดยมียอด star มากกว่า 4,000 และ fork กว่า 372 ครั้ง นับตั้งแต่เปิดตัว โปรเจกต์ถูกอ้างถึงในชุมชน Hacker News, LangChain Official, PyTorch Korea Forum รวมถึงสื่อเทคโนโลยีในหลายภาษา ณ ปัจจุบัน codebase มีมากกว่า 4,900 commits แสดงถึงพัฒนาการที่ต่อเนื่องและรวดเร็ว โดยทีมพัฒนาได้ออก release มากกว่า 124 เวอร์ชัน
### สถาปัตยกรรมและเทคโนโลยี
จากการวิเคราะห์ภาษาโปรแกรมภายใน repository พบว่า **Python** เป็นภาษาหลักที่ใช้ประมาณ 80.3% ของ codebase ตามด้วย JavaScript 14.3% และ HTML/CSS ที่เหลือ สะท้อนให้เห็นว่าระบบมีทั้ง backend ที่ประมวลผลด้วย Python และ frontend web interface ที่สร้างด้วย JavaScript
**stack หลัก** ประกอบด้วยหลายส่วน ได้แก่ **LangChain** ในฐานะ orchestration layer สำหรับเชื่อมต่อ LLM และ retriever ต่าง ๆ, **Ollama** เป็น runtime สำหรับรัน local model, **SearXNG** เป็น self-hosted meta search engine ที่รวมผลการค้นหาจากหลายแหล่ง, **FAISS** (Facebook AI Similarity Search) สำหรับ vector indexing ในการทำ semantic search บนเอกสารส่วนตัว และ **SQLCipher** สำหรับเข้ารหัสฐานข้อมูลด้วย **AES-256** ในระดับเดียวกับที่แอปพลิเคชัน Signal ใช้
ด้าน web interface ระบบใช้ **Flask** เป็น web framework ร่วมกับ **WebSocket** สำหรับแสดงความคืบหน้าของการวิจัยแบบ real-time ฝั่ง frontend ใช้ **Vite** เป็น build tool (ตรวจพบจาก `vite.config.js` และ `package.json`) ระบบมี **REST API** ที่รองรับ authentication ด้วย CSRF token และ per-user session management ทำให้สามารถ integrate เข้ากับระบบอื่นได้ผ่าน HTTP
โมเดลความปลอดภัยออกแบบในลักษณะ **zero-knowledge** กล่าวคือ ผู้ใช้แต่ละรายจะมีฐานข้อมูล SQLCipher ของตัวเองที่เข้ารหัสแยกจากกัน โดยไม่มีกลไก password recovery ซึ่งหมายความว่าแม้แต่ผู้ดูแลเซิร์ฟเวอร์ก็ไม่สามารถอ่านข้อมูลได้ นอกจากนี้ Docker image ทุกตัวได้รับการ sign ด้วย **Cosign** พร้อม SLSA provenance attestation และ SBOM (Software Bill of Materials) สำหรับ supply chain security
### กระบวนการทำงาน (Research Pipeline)
เมื่อผู้ใช้ส่งคำถาม ระบบจะดำเนินการตาม **iterative research loop** โดยอัตโนมัติ กระบวนการเริ่มจากการแตกคำถามหลักออกเป็น sub-queries จากนั้นค้นหาข้อมูลจากแหล่งต่าง ๆ พร้อมกัน ประเมินความเกี่ยวข้องของผลลัพธ์ ทำการค้นหาซ้ำในเชิงลึกหากจำเป็น และสุดท้ายสังเคราะห์ข้อมูลทั้งหมดออกมาเป็นรายงาน
ระบบรองรับ **research strategy** มากกว่า 20 รูปแบบ เช่น Quick Summary (เสร็จภายใน 30 วินาทีถึง 3 นาที), Detailed Research (วิเคราะห์เชิงลึก), Report Generation (พร้อม table of contents) และ Document Analysis (สำหรับเอกสารส่วนตัว) แต่ละ strategy กำหนดจำนวน iteration, depth ของการค้นหา และวิธีการสังเคราะห์ที่แตกต่างกัน
**knowledge base** ที่สะสมได้เป็นหนึ่งในจุดเด่นสำคัญ เมื่อระบบค้นพบแหล่งข้อมูลที่มีคุณค่า ผู้ใช้สามารถ download เข้า library ส่วนตัวได้โดยตรง ไม่ว่าจะเป็นบทความวิชาการจาก arXiv, บทความจาก PubMed หรือหน้าเว็บทั่วไป ระบบจะทำการ extract text, index และ embed เพื่อให้ค้นหาได้ใน session ถัดไป ทำให้ความรู้ของผู้ใช้สะสมและเชื่อมโยงกันได้เมื่อเวลาผ่านไป
### แหล่งข้อมูลและ Search Engine ที่รองรับ
ระบบรองรับแหล่งข้อมูลมากกว่า 10 ประเภท แบ่งออกเป็น free tier และ premium tier แหล่งข้อมูลฝั่ง **academic** ได้แก่ **arXiv**, **PubMed** และ **Semantic Scholar** ฝั่ง general web ใช้ **SearXNG** (self-hosted) หรือ **Wikipedia** ฝั่ง technical มี **GitHub** และ **Elasticsearch** รองรับด้วย ส่วน **Wayback Machine** สามารถค้นหาข้อมูลเชิงประวัติศาสตร์ได้ นอกจากนี้ยังรองรับ premium search engine อย่าง **Tavily** (AI-powered), **Google** ผ่าน SerpAPI หรือ Programmable Search Engine และ **Brave Search** ซึ่งให้ความสำคัญกับความเป็นส่วนตัว
### LLM ที่รองรับ
LDR รองรับ LLM ทั้งแบบ local และ cloud ในฝั่ง local model ผู้ใช้สามารถรัน **Llama 3**, **Mistral**, **Gemma**, **DeepSeek** และ model อื่น ๆ ผ่าน Ollama โดยการ inference ทั้งหมดเกิดขึ้นบนเครื่องของผู้ใช้โดยไม่มี API cost ในฝั่ง cloud รองรับ **OpenAI** (GPT-4, GPT-3.5), **Anthropic** (Claude 3), **Google** (Gemini) รวมถึงโมเดลกว่า 100 รายการผ่าน **OpenRouter**
### ฟีเจอร์ขั้นสูง
**LangChain Integration** ทำให้ LDR สามารถรับ retriever จากระบบภายนอกได้โดยตรง ไม่ว่าจะเป็น FAISS, Chroma, Pinecone, Weaviate หรือ Elasticsearch การ integrate ผ่าน Python API ทำได้ด้วย code เพียงไม่กี่บรรทัด เหมาะสำหรับองค์กรที่ต้องการเชื่อม LDR เข้ากับ knowledge base ที่มีอยู่แล้ว
**Research Subscriptions** เป็นฟีเจอร์ที่ให้ผู้ใช้ subscribe หัวข้อวิจัยและรับ digest อัตโนมัติตามตาราง daily หรือ weekly โดย AI จะ filter เฉพาะพัฒนาการที่เกี่ยวข้องและส่งออกในรูปแบบ markdown หรือ structured summary
**Analytics Dashboard** ช่วย track ต้นทุน (API cost), ประสิทธิภาพ และ usage metrics ซึ่งมีประโยชน์อย่างมากสำหรับองค์กรที่ต้องการ monitor การใช้งานในระดับ production
ระบบยังรองรับ **Adaptive Rate Limiting** ที่เรียนรู้ wait time ที่เหมาะสมสำหรับแต่ละแหล่งข้อมูลโดยอัตโนมัติ รวมถึงการ export ผลลัพธ์เป็น PDF หรือ Markdown และ research history ที่ searchable ได้
### การติดตั้ง
วิธีที่แนะนำสำหรับผู้ใช้ทั่วไปคือ **Docker** เนื่องจากจัดการ dependency ทั้งหมดโดยอัตโนมัติรวมถึง SQLCipher วิธีที่ง่ายที่สุดคือใช้ Docker Compose ซึ่งรัน LDR, SearXNG และ Ollama ครบชุดด้วยคำสั่งเดียว:
bash
`curl -O https://raw.githubusercontent.com/LearningCircuit/local-deep-research/main/docker-compose.yml && docker compose up -d`
สำหรับผู้ใช้ที่มี **NVIDIA GPU** บน Linux สามารถเพิ่ม GPU override compose file เพื่อเปิดใช้ hardware acceleration ได้ หลังจาก start ประมาณ 30 วินาที ระบบพร้อมใช้งานที่ `http://localhost:5000`
ผู้ใช้ที่ต้องการ integrate กับโปรเจกต์ Python สามารถ install ผ่าน pip ด้วยคำสั่ง `pip install local-deep-research` แต่ต้องติดตั้ง SQLCipher library ในระดับ system เพิ่มเติม หรือข้ามการเข้ารหัสได้ด้วย environment variable `LDR_ALLOW_UNENCRYPTED=true` สำหรับผู้ที่ใช้ **Unraid NAS server** มี template สำเร็จรูปใน community application รองรับด้วย
### บริบทใน Ecosystem
LDR เกิดขึ้นในกระแสของ **local AI** และ **privacy-first tooling** ที่เติบโตขึ้นหลังจากการเปิดตัว OpenAI Deep Research โดยวางตัวเองเป็นทางเลือก open-source ที่ผู้ใช้ควบคุมได้ทุกส่วน โปรเจกต์นี้พึ่งพา **Ollama** ซึ่งเป็น runtime สำหรับ local LLM ที่ได้รับความนิยมสูง, **SearXNG** ซึ่งเป็นหนึ่งในโซลูชัน self-hosted search ที่ mature ที่สุด และ **LangChain** ซึ่งเป็น framework มาตรฐานในวงการ LLM integration
ในแง่ของ **deep research agent** landscape LDR มีจุดยืนที่ต่างจาก framework เช่น GPT Researcher หรือ Perplexica ตรงที่เน้น security model ที่ครบถ้วนกว่า (per-user encrypted DB, supply chain attestation) และ knowledge base ที่สะสมได้ข้ามหลาย session รวมถึงมีระบบ benchmarking และ analytics ที่พร้อมสำหรับการใช้งานระดับองค์กร
การที่ LangChain อ้างถึงโปรเจกต์นี้อย่างเป็นทางการ และการถูกนำไปใช้ใน academic context โดย BSAIL Lab ของมหาวิทยาลัย Florida สะท้อนให้เห็นว่า LDR ได้รับการยอมรับทั้งจากชุมชนนักพัฒนาและวงการวิจัยในฐานะ research tool ที่มีความน่าเชื่อถือและใช้งานได้จริงในระดับ production
