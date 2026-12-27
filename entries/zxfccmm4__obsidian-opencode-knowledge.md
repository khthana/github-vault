---
url: "https://github.com/zxfccmm4/Obsidian-OpenCode-Knowledge"
displayName: "Obsidian-OpenCode-Knowledge"
category: "Claude :: Knowledge & Memory"
tags:
  - "obsidian"
  - "knowledge-management"
  - "opencode"
  - "local-first"
summary: "deployment template สำหรับสร้างระบบจัดการความรู้ส่วนบุคคลแบบ local-first"
addedDate: "2026-05-19"
---

**Obsidian-OpenCode-Knowledge** คือ **deployment template** สำหรับสร้างระบบจัดการความรู้ส่วนบุคคลแบบ local-first โดยบูรณาการ **Obsidian** ซึ่งเป็น note-taking application ที่จัดเก็บข้อมูลในรูปแบบ Markdown บนเครื่องผู้ใช้ เข้ากับ **OpenCode** ซึ่งเป็น AI coding agent ที่ทำงานผ่าน terminal โดยตรง จุดประสงค์หลักคือให้ผู้ใช้สามารถสนทนากับ AI เพื่อบันทึก ค้นหา จัดระเบียบ และตรวจสอบคุณภาพของ knowledge base ผ่านภาษาธรรมชาติ โดยไม่ต้องเขียนโค้ดแม้แต่บรรทัดเดียว ข้อมูลทั้งหมดถูกเก็บไว้บนเครื่องของผู้ใช้เท่านั้น ไม่มีการส่งข้อมูลขึ้น cloud ใดๆ
repository นี้ตีพิมพ์ภายใต้ **MIT License** มี 61 stars และ 6 forks ณ ขณะที่วิเคราะห์ ผู้พัฒนาใช้ username **zxfccmm4** บน GitHub และเขียน documentation หลักเป็นภาษาจีน พร้อมมี README ภาษาอังกฤษคู่กัน บ่งชี้ว่ากลุ่มเป้าหมายหลักคือผู้ใช้ในตลาดจีน แต่ออกแบบให้รองรับการใช้งานสากลได้
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
สถาปัตยกรรมของโปรเจกต์ประกอบด้วยสามองค์ประกอบหลักที่ทำงานร่วมกัน ได้แก่ **Obsidian** ทำหน้าที่เป็น frontend สำหรับการแสดงผลและแก้ไขโน้ต, **OpenCode** ทำหน้าที่เป็น AI agent layer ที่รับคำสั่งภาษาธรรมชาติและดำเนินการกับไฟล์ใน vault, และ **knowledge base rules** ที่บรรจุอยู่ใน `AGENTS.md` ซึ่งกำหนดพฤติกรรมของ AI ในการจัดการโน้ตตามรูปแบบที่กำหนดไว้
**OpenCode** เป็น open-source AI agent ที่รัน LLM ผ่าน terminal และเชื่อมต่อกับ Obsidian ผ่าน plugin ชื่อ `opencode-obsidian` ซึ่งเปิด local HTTP server ที่ port 14096 เพื่อให้ Obsidian ส่งคำสั่งมายัง OpenCode และรับผลลัพธ์กลับไปแสดงใน sidebar สถาปัตยกรรมนี้ทำให้ทุกการประมวลผล AI เกิดขึ้นในลักษณะ local-to-local โดย API call จะออกไปยัง LLM provider ที่ผู้ใช้เลือก แต่ไฟล์ข้อมูลทั้งหมดไม่ออกจากเครื่อง
ส่วนที่สามคือ **OpenCLI** ซึ่งเป็น dependency สำคัญสำหรับฟีเจอร์ social media ingestion โดย OpenCLI เป็นเครื่องมือที่แปลงเว็บไซต์ให้กลายเป็น command-line interface โดยรองรับ adapter กว่า 87 เว็บไซต์ รวมถึง 小红书 (Xiaohongshu), Douyin, Twitter/X, Weibo, Bilibili และ WeChat Public Accounts ระบบนี้ทำงานผ่าน Chrome browser โดยใช้ session ที่ผู้ใช้ login ไว้แล้ว จึงไม่ต้องกำหนด credential ใหม่
codebase ทั้งหมดเขียนด้วย **Shell script** (100%) โดยไม่มี application code ภาษาอื่น สิ่งที่ repository นี้จัดหาให้จึงเป็น template, configuration files, AI skill definitions และ deployment automation มากกว่าจะเป็นซอฟต์แวร์ที่พัฒนาขึ้นใหม่
### ฟีเจอร์หลัก
### Ingest (การนำเข้าข้อมูล)
ผู้ใช้สามารถส่งเนื้อหา ไม่ว่าจะเป็นบทความ ลิงก์ PDF หรือข้อความอิสระ ให้กับ AI ผ่าน chat interface ใน Obsidian แล้ว AI จะดำเนินการอัตโนมัติสามขั้นตอน ได้แก่ บันทึกวัตถุดิบลงใน directory `raw/` โดยไม่แก้ไข จัดทำโน้ตที่มีโครงสร้างบันทึกลงใน `wiki/` และอัปเดต global index พร้อม operation log โดยอัตโนมัติ
### Social Ingest (การนำเข้าจาก social media)
ฟีเจอร์นี้ถือเป็นจุดเด่นที่แตกต่างจาก note-taking tools ทั่วไป เมื่อผู้ใช้นำเนื้อหาที่ดึงมาจาก social media ผ่าน OpenCLI มาส่งให้ AI จะวิเคราะห์เนื้อหาและจัดหมวดหมู่ตาม **knowledge domain** ที่กำหนดไว้ 7 ประเภท ได้แก่ Consumer Research, Skills & Methods, Industry Insights, Lifestyle, Perspectives, Creative Inspiration และ Resource Collections นอกจากนี้ AI ยังประเมิน **credibility** ของเนื้อหา เช่น ตรวจสอบว่าเป็นโฆษณาแฝงหรือมีรายละเอียดการทดสอบจริงหรือไม่ และหากมีหลายบทความในหัวข้อเดียวกัน AI จะรวมเนื้อหาเหล่านั้นเป็นบทความเดียวโดยอัตโนมัติ
### Query (การค้นหา)
ผู้ใช้สามารถถามคำถามเกี่ยวกับเนื้อหาใน knowledge base ผ่านภาษาธรรมชาติโดยตรง เช่น สรุปสิ่งที่ตนเองเขียนเกี่ยวกับหัวข้อหนึ่ง หรือเปรียบเทียบแนวคิดที่บันทึกไว้ในโน้ตสองไฟล์
### Lint (การตรวจสอบคุณภาพ)
ฟีเจอร์ตรวจสุขภาพ knowledge base ที่รันด้วยคำสั่ง `lint wiki` ซึ่ง AI จะตรวจสอบความสมบูรณ์ของ global index เปรียบเทียบกับไฟล์จริง ตรวจ internal link ที่เสียหาย ค้นหา orphan page ที่ไม่มีไฟล์อื่นอ้างอิงถึง และตรวจสอบความขัดแย้งของข้อเท็จจริงข้ามบทความ
### AI Skill System
ภายใน vault template มีโฟลเดอร์ `.opencode/skill/` ที่บรรจุ **skill definition** 9 รายการ ซึ่งเป็นไฟล์ Markdown ที่บอก OpenCode ว่าต้องทำอะไรในแต่ละสถานการณ์ ได้แก่ `obsidian-cli` สำหรับการจัดการไฟล์ใน vault, `obsidian-markdown` สำหรับการสร้าง Markdown ที่มีโครงสร้างถูกต้อง, `defuddle` สำหรับดึงเนื้อหาจากเว็บเพจ, `smart-search` สำหรับกำหนด search strategy, `opencli-browser` สำหรับ browser automation และ `opencli-autofix` สำหรับซ่อม adapter ที่ใช้งานไม่ได้ ระบบนี้คล้ายกับแนวคิด **AGENTS.md** ใน Claude Code ecosystem ที่ใช้ Markdown เป็น runtime instruction สำหรับ AI agent
### โครงสร้าง Vault Template
เมื่อติดตั้งแล้ว vault จะมีโครงสร้างดังนี้ root ของ vault มีไฟล์ `AGENTS.md` ซึ่งเป็น rule file หลักที่กำหนดพฤติกรรมทั้งสี่ด้านคือ Ingest, Query, Lint และ Social Ingest และไฟล์ `AI_CONFIG.md` ที่ผู้ใช้สามารถแก้ไขได้เพื่อปรับแต่ง knowledge domain, trigger word, ภาษาของ output และ lint options directory `raw/` ใช้เก็บวัตถุดิบที่ AI จะไม่แก้ไข directory `wiki/` คือที่อยู่ของโน้ตที่ผ่านการ curate แล้ว พร้อมด้วย `index.md` และ `log.md` ที่ AI ดูแลรักษาให้
### กระบวนการติดตั้ง
โปรเจกต์ออกแบบกระบวนการติดตั้งสองรูปแบบ รูปแบบแรกและเป็น concept ที่น่าสนใจคือ **AI-assisted deployment** ซึ่งผู้ใช้เพียงส่ง URL ของ `GUIDE_FOR_AI.md` ให้กับ AI assistant ใดก็ได้ (ChatGPT, Claude, GLM ฯลฯ) แล้ว AI จะอ่าน deployment guide และดำเนินการติดตั้งทั้งหมดโดยอัตโนมัติผ่าน terminal โดยไม่ต้องให้ผู้ใช้เข้าใจกระบวนการด้านเทคนิค `GUIDE_FOR_AI.md` จึงถูกออกแบบให้เป็น **machine-readable instruction** ที่ AI agent อื่นสามารถอ่านและปฏิบัติตามได้โดยตรง ซึ่งเป็นแนวคิดที่สะท้อนทิศทางของ agentic computing ในปัจจุบัน
รูปแบบที่สองคือการติดตั้งด้วยตนเองสามขั้นตอน ได้แก่ clone repository, รัน `setup.sh` บน macOS (ปัจจุบันรองรับ macOS เป็นหลัก Linux ใช้ได้บางส่วน Windows ต้องใช้ WSL) และเปิด vault folder ที่สร้างขึ้นใน Obsidian สคริปต์จะตรวจสอบ Node.js ≥ 18, ติดตั้ง Homebrew หากยังไม่มี, install `opencode-ai` และ `@jackwener/opencli` ผ่าน npm, copy vault template ไปยังปลายทาง และสร้างไฟล์ `~/.config/opencode/opencode.json` พร้อมกำหนด AI provider ตามที่ผู้ใช้เลือก
สำหรับ AI provider ระบบรองรับ 6 ตัวเลือก ได้แก่ Zhipu GLM (แนะนำสำหรับผู้ใช้จีน), Anthropic (Claude), OpenAI (GPT), Google Gemini, OpenRouter และ DeepSeek โดยแต่ละ provider ต้องกำหนดค่าใน `opencode.json` ในรูปแบบ JSON configuration ที่ระบุ model, API key และ base URL
ขั้นตอนที่ต้องทำด้วยมือหลังจากรัน script คือการติดตั้ง Obsidian plugin `opencode-obsidian` ผ่าน **BRAT** (Beta Reviewers Auto-update Tester) ซึ่งเป็น plugin manager สำหรับ Obsidian community plugin ที่ยังไม่ผ่าน official review โดยชี้ไปที่ repository `mtymek/opencode-obsidian`
### บริบทใน Ecosystem
โปรเจกต์นี้อยู่ในจุดตัดของ ecosystem หลายกลุ่ม กลุ่มแรกคือ **Personal Knowledge Management (PKM)** ที่มี Obsidian เป็นแกนกลาง แนวคิดการใช้ AI จัดการ note-taking นี้ได้รับ inspiration จาก `helloianneo/obsidian-ai-second-brain` ซึ่ง README ระบุเอาไว้ กลุ่มที่สองคือ **AI coding agent** ecosystem โดย OpenCode เทียบเคียงได้กับ Claude Code หรือ Aider ในแง่ที่เป็น agent ที่ทำงานกับไฟล์ใน terminal ผ่านคำสั่งภาษาธรรมชาติ กลุ่มที่สามคือ **social media scraping** ที่ขับเคลื่อนด้วย OpenCLI ซึ่งเป็น tool แยกต่างหากที่ทำให้ workflow การนำเข้าข้อมูลจาก platform ปิดอย่าง Xiaohongshu และ Douyin เป็นไปได้
ลักษณะสำคัญที่ทำให้โปรเจกต์นี้แตกต่างจาก note-taking assistant ทั่วไปคือ **ความเป็น local-first อย่างสมบูรณ์** และ **การใช้ Markdown file เป็น both storage และ instruction medium** กล่าวคือทั้ง `AGENTS.md`, `AI_CONFIG.md` และ skill files ใน `.opencode/skill/` ล้วนเป็น Markdown ที่ AI อ่านเป็น context ในการตัดสินใจ ซึ่งสอดคล้องกับ pattern ที่ปรากฏใน agentic framework สมัยใหม่ที่ใช้ไฟล์ข้อความธรรมดาเป็น runtime configuration แทน GUI หรือ database
โปรเจกต์อยู่ในช่วงเริ่มต้น (12 commits, ไม่มี official release) และมุ่งเป้าไปที่ผู้ใช้ที่ไม่มีพื้นฐานเทคนิค โดยเฉพาะในตลาดจีนที่ social media platform หลักอย่าง Xiaohongshu และ Douyin มีบทบาทสำคัญในการสร้างและกระจาย knowledge content ความสามารถในการดูดซับ (ingest) เนื้อหาจาก platform เหล่านี้เข้ามาอยู่ใน structured local knowledge base จึงเป็นจุดขายหลักที่แตกต่างจากโซลูชันอื่นในตลาด
