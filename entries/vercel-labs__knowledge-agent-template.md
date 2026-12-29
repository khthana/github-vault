---
url: "https://github.com/vercel-labs/knowledge-agent-template"
displayName: "Knowledge Agent Template"
category: "RAG :: Frameworks & Tools"
tags:
  - "templates"
  - "ai-agents"
  - "agentic-search"
summary: "open-source template สำหรับสร้าง AI agent โดยใช้กลไก file-system search เป็นแกนหลัก"
addedDate: "2026-05-02"
---

**Knowledge Agent Template** คือ open-source template สำหรับสร้าง AI agent ที่ทำงานบน knowledge base โดยใช้กลไก **file-system search** เป็นแกนหลัก แทนที่จะพึ่งพา vector database หรือ embedding pipeline ตามแนวทาง RAG ดั้งเดิม โปรเจกต์นี้พัฒนาและเผยแพร่โดย **Vercel Labs** ซึ่งเป็นหน่วยงานวิจัยและทดลองเทคโนโลยีของ Vercel โดยเผยแพร่ภายใต้ MIT License จึงนำไปใช้และดัดแปลงได้อย่างเสรีทั้งในเชิงการศึกษาและเชิงพาณิชย์
แนวคิดหลักของโปรเจกต์นี้คือ agent สามารถค้นหาข้อมูลในไฟล์ต่าง ๆ ด้วยคำสั่ง Unix พื้นฐานอย่าง `grep`, `find`, และ `cat` ภายใน sandbox ที่แยกออกจากกัน ผลลัพธ์ที่ได้จึงมีความ **deterministic** และ **explainable** สูง กล่าวคือสามารถตรวจสอบย้อนกลับได้ว่า agent อ่านไฟล์ใดและรันคำสั่งอะไร ซึ่งตรงข้ามกับระบบ embedding ที่ผลการค้นหามักขึ้นอยู่กับ similarity score ที่ไม่โปร่งใส
---
### ผู้พัฒนาและบริบทการเผยแพร่
โปรเจกต์นี้สังกัดภายใต้ **vercel-labs** organization บน GitHub ซึ่ง Vercel ใช้เป็นพื้นที่สำหรับทดลองและเผยแพร่ template ที่แสดงให้เห็นความสามารถของ platform ตนเอง ณ ต้นปี 2026 repository มี 24 stars และ 3 forks ซึ่งบ่งชี้ว่าอยู่ในช่วงเผยแพร่ใหม่ แต่ประวัติ commit สะท้อนถึงการพัฒนาอย่างต่อเนื่องถึง 199 commits แล้ว
---
### สถาปัตยกรรมและการออกแบบระบบ
ระบบแบ่งออกเป็นสามชั้นหลัก ได้แก่ application layer, sandbox layer, และ content layer
ใน **application layer** โปรเจกต์ใช้ **Nuxt** (full-stack Vue framework) เป็นแกนของ web application ทั้งหมด รวมถึง chat UI, REST API, และ bot integrations ไว้ในแอปพลิเคชันเดียวกัน ฐานข้อมูลหลักใช้ **SQLite** ผ่าน **NuxtHub** ซึ่งเป็น deployment platform ของ Nuxt ที่ให้บริการ database, KV store, และ blob storage บน Cloudflare Workers การสืบค้นฐานข้อมูลใช้ **Drizzle ORM** เพื่อ type safety ส่วน authentication ดำเนินการผ่าน **Better Auth** ซึ่งรองรับ GitHub OAuth
ใน **sandbox layer** คือหัวใจของสถาปัตยกรรม agent โดย **Vercel Sandbox** คือ isolated execution environment ที่ agent ใช้รันคำสั่ง shell เพื่อค้นหาข้อมูล ระบบออกแบบ **sandbox pool** ไว้ล่วงหน้า เพื่อให้การเริ่มต้น conversation ใหม่ไม่ต้องรอสร้าง sandbox จากศูนย์ หากมี sandbox ว่างอยู่จะเชื่อมต่อภายใน 100ms หรือหากต้องสร้างใหม่จาก pre-built snapshot จะใช้เวลา 1–3 วินาที Sandbox ทำงานในโหมด read-only และบล็อกคำสั่งอันตราย
ใน **content layer** แหล่งข้อมูล (sources) เช่น GitHub repository หรือ YouTube transcript จะถูก sync ไปเก็บไว้ใน **snapshot repository** บน GitHub ผ่าน **Vercel Workflow** ซึ่งเป็น durable workflow execution service เมื่อ agent ต้องการค้นหา ระบบจะ clone snapshot repo นี้เข้าไปใน sandbox จากนั้น agent จึงรันคำสั่ง shell เพื่อค้นหาเนื้อหา
---
### Package Structure
โปรเจกต์จัดโครงสร้างเป็น **monorepo** โดยใช้ **Turborepo** ประกอบด้วยสามส่วนหลัก ได้แก่ `@savoir/sdk` ซึ่งเป็น AI SDK-compatible tools ที่ expose `bash` และ `bash_batch` tools ให้ agent ใช้งาน, `@savoir/agent` ซึ่งเป็น agent core ประกอบด้วย router, prompts, tools, และ type definitions, และ `apps/app` ซึ่งเป็น Nuxt application หลักที่รวม chat UI, API, และ bot adapters ไว้ด้วยกัน
ชื่อภายใน (internal name) ของ SDK และ core package คือ **Savoir** ซึ่งเป็นคำภาษาฝรั่งเศสแปลว่า "ความรู้"
---
### ฟีเจอร์หลัก
**File-Based Search โดยไม่ใช้ Embeddings** คือจุดแตกต่างที่เด่นชัดที่สุด ระบบนี้ไม่มี vector database, chunking pipeline, หรือ embedding model แต่อย่างใด agent ใช้เพียงคำสั่ง shell มาตรฐานในการค้นหาเนื้อหาข้ามหลาย source พร้อมกัน ข้อได้เปรียบคือไม่มี infrastructure overhead และผลลัพธ์ตรวจสอบได้ชัดเจน
**Smart Complexity Router** ทำหน้าที่จำแนกความซับซ้อนของคำถามที่เข้ามา ตั้งแต่ trivial จนถึง complex แล้ว route ไปยัง model ที่เหมาะสม คำถามง่ายส่งไปยัง model ที่เร็วและราคาถูก คำถามซับซ้อนส่งไปยัง model ที่ทรงพลังกว่า กลไกนี้ช่วยควบคุมต้นทุนโดยอัตโนมัติ
**Multi-Platform Bot Architecture** ช่วยให้ agent ตัวเดียวกันทำงานได้บนหลาย platform โดยไม่ต้องเขียน logic ซ้ำ รองรับ GitHub Issues/PRs และ Discord ตั้งแต่ต้น และสามารถเพิ่ม platform ใหม่ได้ด้วย adapter file เพียงไฟล์เดียว
**Built-in Admin Panel** มาพร้อมกับ interface สำหรับดู usage statistics, error logs, user management, source configuration, และการควบคุม content sync โดยไม่ต้องต่อ external monitoring tool ใด ๆ
**AI-Powered Admin Agent** เป็น agent ภายในที่มีสิทธิ์เข้าถึง tools อย่าง `query_stats`, `query_errors`, `run_sql`, และ `chart` เพื่อตอบคำถามเกี่ยวกับระบบเองในรูปแบบภาษาธรรมชาติ เช่น "มี error อะไรเกิดขึ้นใน 24 ชั่วโมงที่ผ่านมา?"
**Real-Time Tool Visualization** แสดงให้ผู้ใช้เห็นในแบบ real-time ว่า agent กำลังอ่านไฟล์ใด รันคำสั่งอะไร และแต่ละขั้นตอนใช้เวลานานเท่าใด ช่วยให้ระบบไม่เป็น black box
---
### การติดตั้งและ Environment Variables
สำหรับการ deploy บน Vercel สามารถทำได้ผ่านปุ่ม "Deploy with Vercel" ที่ clone repository และตั้งค่า environment variables โดยอัตโนมัติ สำหรับ self-hosting ใช้ **Bun** เป็น package manager และ runtime โดยรันคำสั่ง `bun install` และ `bun run dev`
Environment variables ที่จำเป็นต้องมีได้แก่ `BETTER_AUTH_SECRET` สำหรับ signing sessions, `GITHUB_CLIENT_ID` และ `GITHUB_CLIENT_SECRET` สำหรับ OAuth authentication, และ `AI_GATEWAY_API_KEY` ซึ่งเป็น key ของ **Vercel AI Gateway** ที่ทำหน้าที่เป็น proxy กลางในการเรียก LLM ต่าง ๆ นอกจากนี้ยังมี optional variables สำหรับ GitHub snapshot repository และ GitHub token
---
### การปรับแต่งและขยายระบบ
โปรเจกต์ออกแบบมาเพื่อเป็น **reusable template** อย่างชัดเจน โดยมีระบบ customization ที่ครอบคลุมทั้งการเปลี่ยนชื่อและ icon ของ instance, การเพิ่ม content sources (GitHub repos, YouTube channels, custom APIs), การเพิ่ม custom AI tools, การเพิ่ม bot adapters, การปรับแต่ง AI prompts, และการ theme UI นอกจากนี้ใน directory `.agents/skills/` มี skill files สำหรับ AI-assisted customization เช่น `add-tool`, `add-source`, `add-bot-adapter`, และ `rename-project` ซึ่งหมายความว่าผู้ใช้สามารถสั่ง AI agent ให้ทำการ customize โปรเจกต์แทนการแก้ไข code ด้วยตนเอง
---
### บริบทใน Ecosystem ที่เกี่ยวข้อง
โปรเจกต์นี้เชื่อมโยงกับ ecosystem ของ Vercel อย่างลึกซึ้งหลายชั้น ได้แก่ **Vercel AI SDK** ซึ่งเป็น standard สำหรับ AI model integration ในโลก JavaScript/TypeScript ที่ทำให้ tools ของโปรเจกต์นี้สามารถนำไปใช้กับ LLM ใดก็ได้ที่รองรับ AI SDK, **Vercel Sandbox** ที่ให้ isolated execution environment สำหรับรัน shell commands, **Vercel Workflow** ที่ใช้ sync content แบบ scheduled และ durable, และ **NuxtHub** ที่ให้ managed SQLite บน Cloudflare edge
ในแง่ของการเปรียบเทียบกับแนวทาง RAG ทั่วไป โปรเจกต์นี้เสนอ **alternative paradigm** ที่ตัดความซับซ้อนของ embedding pipeline ออกทั้งหมด ซึ่งเหมาะกับกรณีที่ knowledge base มีขนาดเหมาะสมพอที่คำสั่ง `grep` จะยังทำงานได้มีประสิทธิภาพ ข้อจำกัดคือความสามารถในการค้นหาเชิงความหมาย (semantic search) ยังน้อยกว่าระบบ embedding แต่ชดเชยด้วยความโปร่งใส, predictability, และการไม่ต้องดูแล vector infrastructure ใด ๆ เลย
