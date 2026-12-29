---
url: "https://github.com/LeoYeAI/agent-master-skills"
displayName: "OpenClaw Master Skills"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "openclaw"
  - "agent-skills"
summary: "รวบรวม skill สำหรับ OpenClaw"
addedDate: "2026-05-07"
---

**OpenClaw Master Skills** คือ repository ที่รวบรวม skill สำหรับ **OpenClaw** — open-source autonomous AI agent framework — ไว้ในที่เดียวในลักษณะ curated collection โดยได้รับการดูแลและอัปเดตเป็นรายสัปดาห์จากทีม **MyClaw.ai** ซึ่งเป็น third-party platform ที่สร้างบนฐานของ OpenClaw repository นี้มีสถิติ 1,200+ stars และ 359 forks บน GitHub ซึ่งสะท้อนให้เห็นถึงความนิยมในระบบนิเวศ OpenClaw ที่กำลังขยายตัวอย่างรวดเร็ว
---
### OpenClaw คืออะไร และ Skill ทำงานอย่างไร
เพื่อทำความเข้าใจโปรเจกต์นี้ จำเป็นต้องเข้าใจ OpenClaw ก่อน OpenClaw (เดิมชื่อ Clawdbot, Moltbot) คือ free and open-source autonomous AI agent ที่สามารถ execute tasks ผ่าน LLM โดยใช้ messaging platform เป็น user interface หลัก พัฒนาโดย Peter Steinberger นักพัฒนาชาวออสเตรีย และเปิดตัวครั้งแรกในเดือนพฤศจิกายน 2025 OpenClaw ทำงานร่วมกับ LLM ภายนอก เช่น Claude, DeepSeek หรือ GPT-4 และรองรับ messaging platform หลากหลายทั้ง Telegram, Discord, WhatsApp, Signal รวมถึงอื่น ๆ อีกกว่า 20 ช่องทาง [WikipediaWikipedia](https://en.wikipedia.org/wiki/OpenClaw)
OpenClaw skills คือ Markdown file ที่ประกอบด้วยคำแนะนำสำหรับ agent ในการทำงานเฉพาะด้านและการใช้เครื่องมือเฉพาะ แต่ละ skill คือ directory ที่มีไฟล์ `SKILL.md` พร้อม YAML frontmatter และ instruction เมื่อ skill พร้อมใช้งาน OpenClaw จะฉีด XML list ของ skill ที่มีอยู่เข้าไปใน system prompt โดยตรงผ่าน `formatSkillsForPrompt` กล่าวคือ skill ไม่ใช่ plugin ในแบบดั้งเดิม แต่เป็น **in-context instruction** ที่ฝังเข้าไปใน prompt ของ LLM เพื่อชี้นำพฤติกรรมของ agent [DigitalOcean](https://www.digitalocean.com/resources/articles/what-are-openclaw-skills)[OpenClaw](https://docs.openclaw.ai/tools/skills)
---
### ผู้พัฒนาและที่มา
**LeoYeAI** คือ GitHub account ที่ผูกกับ **MyClaw.ai** ซึ่งเป็น AI personal assistant platform ที่ให้บริการ OpenClaw agent บน dedicated server สำหรับผู้ใช้แต่ละราย repository นี้จึงเป็นทั้งผลงาน open-source และส่วนหนึ่งของกลยุทธ์ ecosystem building ของ MyClaw.ai เพื่อดึงดูด developer ให้เข้ามาใช้แพลตฟอร์มของตน
skill ในคอลเลกชันนี้ถูกรวบรวมมาจากแหล่งต้นทางที่หลากหลาย ได้แก่ Anthropic (ผ่าน `anthropics/skills`), Vercel, Expo, Supabase, GitHub Copilot team, รวมไปถึงชุมชน developer ชื่อดังเช่น Anthony Fu (`antfu/skills`) และ Jesse Storimer (`obra/superpowers`) นอกจากนี้ยังมี skill ที่ MyClaw.ai พัฒนาขึ้นเองเช่น `openclaw-guardian`
---
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โครงสร้างไฟล์ของ repository แบ่งเป็นสามส่วนหลัก ได้แก่ `skills/` ซึ่งเก็บ skill directory แต่ละตัว, `scripts/` ซึ่งเก็บ automation script สำหรับการ scan และ aggregate skill จากแหล่งต่าง ๆ, และ `.github/ISSUE_TEMPLATE/` ซึ่งใช้สำหรับ community submission workflow
ภาษาโปรแกรมที่ใช้ใน repository นี้ประกอบด้วย **Python** (90.8%) ซึ่งใช้สำหรับ automation script ในการ scrape และ validate skill, **Shell** (5.1%) สำหรับ deployment script, **JavaScript** (3.2%) และ **TypeScript** (0.9%)
ระบบ skill ใน OpenClaw รองรับการจัดลำดับความสำคัญ (precedence) โดย workspace skill มีสิทธิ์สูงสุด ตามด้วย project-agent, personal-agent, managed/local, bundled และ extra directories ตามลำดับ การออกแบบนี้ช่วยให้ผู้ใช้สามารถ override skill ที่ติดตั้งมาพร้อมระบบได้โดยไม่ต้องแก้ไขไฟล์ core [OpenClaw](https://docs.openclaw.ai/tools/skills)
---
### หมวดหมู่และ Skill หลักที่ครอบคลุม
คอลเลกชันนี้จัดหมวดหมู่ skill ออกเป็น 8 กลุ่มหลัก
**AI Tools** เป็นหมวดที่ใหญ่ที่สุด รวม skill เกี่ยวกับการสร้างเอกสาร (docx, pdf, pptx, xlsx), การสร้าง artifact ใน claude.ai, การทำ prompt engineering, การสร้าง MCP server และการ implement RAG pipeline
**Productivity** รวม skill จาก `obra/superpowers` ซึ่งเน้นกระบวนการพัฒนา software เช่น `test-driven-development`, `systematic-debugging`, `subagent-driven-development`, `dispatching-parallel-agents` และ `using-git-worktrees`
**Marketing** รวม skill จาก `coreyhaines31/marketingskills` ครอบคลุมตั้งแต่ copywriting, SEO, A/B testing, CRO (Conversion Rate Optimization), pricing strategy จนถึง launch planning
**Frontend** รวม skill จาก Vercel, antfu และ wshobson ครอบคลุม Next.js, Vue 3, React, Nuxt, Vite, Vitest, UnoCSS รวมถึง Vercel AI SDK
**Mobile** รวม skill จาก Expo team ครอบคลุมการพัฒนา React Native และ Expo app ตั้งแต่ CI/CD ไปจนถึงการ deploy ไปยัง App Store และ Play Store
**Backend, Database, Auth** รวม skill เกี่ยวกับ Node.js, Python, TypeScript, PostgreSQL, Supabase และ Better Auth
**DevOps** รวม skill จาก `github/awesome-copilot` ครอบคลุม git workflow, architecture blueprint generation, Chrome DevTools และการทำ code review อัตโนมัติ
**Web Automation** รวม skill เกี่ยวกับ browser automation ผ่าน Playwright (`browser-use`), web scraping ด้วย Firecrawl และการ audit website
---
### กลไกการอัปเดต
กระบวนการรวบรวม skill เป็นแบบอัตโนมัติและทำงานทุกสัปดาห์ script จะ scan แหล่งข้อมูลสามแห่งพร้อมกัน ได้แก่ skills.sh (top leaderboard skills), GitHub repository ที่ติด topic `openclaw-skill` และ ClaWHub (marketplace อย่างเป็นทางการของ OpenClaw) หลังจากนั้น skill ที่ผ่านการ validate และทดสอบแล้วจะถูก merge เข้า repository โดยอัตโนมัติ ผลลัพธ์ของแต่ละรอบจะถูกบันทึกใน `CHANGELOG.md` และ `RELEASES.md` [github](https://github.com/LeoYeAI/openclaw-master-skills)
---
### การติดตั้ง
การติดตั้ง skill จาก repository นี้ทำได้สองวิธี วิธีแรกคือผ่าน **ClaWHub CLI** ด้วยคำสั่ง `clawhub install openclaw-master-skills` ซึ่งเป็นวิธีที่สะดวกที่สุด วิธีที่สองคือการ clone repository แล้ว copy skill directory ที่ต้องการไปยัง `~/.openclaw/workspace/skills/<skill-name>` ด้วยตนเอง ซึ่งเหมาะสำหรับกรณีที่ต้องการเลือก skill เฉพาะบางรายการ
---
### บริบทในระบบนิเวศ (Ecosystem)
OpenClaw มี ecosystem ที่เติบโตอย่างรวดเร็ว โดยมีบริษัทเทคโนโลยีจีนอย่าง Tencent และ Z.ai ประกาศบริการที่สร้างบน OpenClaw ขณะที่นักพัฒนาจีนได้ปรับแต่งซอฟต์แวร์ให้ทำงานร่วมกับโมเดล DeepSeek และ super app อย่าง WeChat [Wikipedia](https://en.wikipedia.org/wiki/OpenClaw)
แพลตฟอร์ม ClaWHub ในปัจจุบันมี skill มากกว่า 5,400 รายการจากชุมชนนักพัฒนา ท่ามกลาง ecosystem ขนาดใหญ่นี้ **openclaw-master-skills** วางตำแหน่งตัวเองเป็น curated alternative ที่เน้นคุณภาพมากกว่าปริมาณ โดย skill ทุกตัวในคอลเลกชันนี้มาจากแหล่งที่มีชื่อเสียงในวงการ open-source เช่น Anthropic, Vercel, Expo และ Supabase [GitHub](https://github.com/VoltAgent/awesome-openclaw-skills)
อย่างไรก็ตาม ด้านความปลอดภัยเป็นประเด็นที่ต้องพิจารณา เนื่องจาก ClawHub มี skill จำนวนมากที่มีคุณภาพต่ำหรืออาจเป็นอันตราย การตรวจสอบไฟล์ `SKILL.md` และ script ก่อนติดตั้งทุกครั้งจึงเป็นสิ่งสำคัญ OpenClaw เองมีพันธมิตรกับ VirusTotal สำหรับการ scan skill เพื่อตรวจหาความเสี่ยงด้านความปลอดภัย [Composio](https://composio.dev/content/top-openclaw-skills)[GitHub](https://github.com/VoltAgent/awesome-openclaw-skills)
โดยรวมแล้ว **openclaw-master-skills** ทำหน้าที่เป็น **single-source-of-truth** สำหรับผู้ใช้ OpenClaw ที่ต้องการ skill คุณภาพสูงโดยไม่ต้องค้นหาเองจาก marketplace ขนาดใหญ่ ซึ่งสอดคล้องกับแนวคิดของ MyClaw.ai ในการทำให้ประสบการณ์การใช้งาน AI agent เป็นเรื่องที่เข้าถึงได้ง่ายและพร้อมใช้งานมากขึ้น
