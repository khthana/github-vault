---
url: "https://github.com/charlie947/social-media-skills"
displayName: "social-media-skills"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "social-media"
summary: "Claude Skills สำหรับการสร้างและบริหารจัดการ content บนแพลตฟอร์ม social media ต่าง ๆ"
addedDate: "2026-05-25"
---

**ocial-media-skills** เป็น repository สาธารณะที่เผยแพร่ชุด **Claude Skills** สำหรับการสร้างและบริหารจัดการ content บนแพลตฟอร์ม social media ต่าง ๆ โดยอาศัย AI agent เป็นแกนกลางของระบบ ผู้พัฒนาคือ **Charlie Hills** นักการตลาดและ content creator ชาวอังกฤษที่มีฐานผู้ติดตามรวมกว่า 350,000 คนบน LinkedIn, Instagram, Substack, X และ YouTube ซึ่งอ้างว่ามียอดชมเนื้อหาสะสมเกิน 100 ล้านครั้งต่อปี repository นี้คือการ open-source ระบบงานภายในของเขาเองให้ผู้อื่นนำไปใช้ได้ ณ ปัจจุบัน repository ได้รับ star ไปกว่า 860 รายการและถูก fork ไปแล้วกว่า 223 ครั้ง
### แนวคิดของ Skills ใน Claude Ecosystem
ใน ecosystem ของ Claude Code และ Claude Desktop นั้น **Skills** คือไฟล์ markdown ที่มีโครงสร้างเฉพาะซึ่งทำหน้าที่เป็น "คำสั่งเชิงความรู้เฉพาะทาง" ให้แก่ AI agent โดย Claude จะอ่าน Skill เหล่านี้เมื่อตรวจพบว่างานที่ผู้ใช้ร้องขอตรงกับ **trigger phrase** ที่กำหนดไว้ใน YAML frontmatter ของ `SKILL.md` แต่ละไฟล์ หลักการคือ Skill แต่ละรายการจะมีสถาปัตยกรรมภายในประกอบด้วย section สำคัญ ได้แก่ auto-start directive, ขั้นตอนการรวบรวม input, กระบวนการประมวลผลหลัก, รูปแบบ output ที่ชัดเจน และ rules ที่กำหนด non-negotiables เช่น ข้อกำหนดด้านภาษา ความยาว และสิ่งที่ห้ามทำ
repository นี้จึงมิใช่ซอฟต์แวร์แบบดั้งเดิม หากแต่เป็นชุด **prompt engineering artifacts** ที่ออกแบบมาสำหรับโครงสร้างพื้นฐานของ Claude โดยเฉพาะ
### สถาปัตยกรรมของระบบ
ระบบออกแบบในลักษณะ **hierarchical dependency** โดยมี `voice-builder` เป็น foundation skill ที่ทุก skill อื่นต้องอ่านผลลัพธ์ก่อนที่จะเริ่มทำงาน กระบวนการเริ่มจากการสัมภาษณ์ผู้ใช้และวิเคราะห์ตัวอย่างงานเขียน 3–5 ชิ้น เพื่อสังเคราะห์เป็นสองไฟล์ข้อมูลหลัก คือ **`about-me.md`** ซึ่งเก็บข้อมูลบริบทของผู้ใช้ และ **`voice.md`** ซึ่งบันทึก "เอกลักษณ์เสียง" ในการเขียนของผู้ใช้แต่ละคน ทุก skill ที่อยู่ถัดลงมาในลำดับชั้นจะดึงสองไฟล์นี้มาเป็น context ก่อนเสมอ เพื่อให้ output ที่ผลิตออกมาสอดคล้องกับ tone และ style ของผู้ใช้คนนั้นโดยเฉพาะ
นอกจากนี้ ระบบยังรองรับ **external service integration** ผ่านสองช่องทางหลัก ได้แก่ **Apify** ซึ่งเป็น web scraping platform ที่ใช้ดึงข้อมูลประวัติ post และข้อมูลจาก Instagram Reels และ **Gemini API (Google AI)** โดยเฉพาะ Gemini 2.5 Flash ที่ใช้สำหรับ video analysis และการสร้าง image prompt สำหรับ infographic และ carousel
### Skills ที่มีและฟีเจอร์หลัก
โปรเจกต์แบ่ง skills ออกเป็น 6 กลุ่มตามหน้าที่ กลุ่มแรกคือ **Voice Foundation** ได้แก่ `voice-builder` ที่กล่าวแล้ว และ `newsletter-voice` ที่เพิ่มกฎเฉพาะสำหรับการเขียน newsletter บนชั้นของ voice-builder อีกครั้ง
กลุ่มที่สองคือชุด **LinkedIn Skills** ซึ่งครอบคลุมทั้ง pipeline ตั้งแต่ต้นน้ำถึงปลายน้ำ ประกอบด้วย `profile-optimizer` สำหรับ rebuild profile ทั้งหมด, `post-writer` สำหรับ draft post ในสไตล์ของผู้ใช้, `graphic-designer` ที่เลือกอัตโนมัติระหว่าง HTML/CSS graphic กับ AI infographic ตามเนื้อหา, `post-formatter` ที่ใช้ framework การเขียนสำเร็จรูปอย่าง PAS, AIDA, BAB, STAR หรือ SLAY, `hook-generator` สำหรับสร้าง hook 6 แบบต่อหัวข้อ, `post-scorer` ที่ดึงประวัติ post ผ่าน Apify มาเทียบกับ draft เพื่อให้คะแนน, `content-matrix` ที่สร้างตาราง content idea ในสไตล์ Justin Welsh แบบ 4×8 และ `niche-research` ที่ขับ Claude for Chrome ให้ crawl Reddit, X และ Google เพื่อรวบรวม 20 เรื่องสำคัญใน niche ของผู้ใช้ในช่วง 7 วันที่ผ่านมา
กลุ่มที่สามคือ **Instagram Reels** ซึ่ง `reels-scripting` จะใช้ Apify ดึงข้อมูล Reel ที่มีผลงานโดดเด่น จากนั้นส่งให้ Gemini วิเคราะห์ video และเขียน script ใหม่ในสไตล์ของผู้ใช้ที่ aligned กับ newsletter
กลุ่มที่สี่คือ **YouTube** ผ่าน `youtube-thumbnail` ที่แปลง title ของวิดีโอเป็น prompt สำหรับให้ Gemini สร้าง thumbnail
กลุ่มที่ห้าคือ **Community** ซึ่ง `pinned-comment` สร้าง comment แบบ meme-style สำหรับ pin พร้อม image prompt
กลุ่มสุดท้ายคือ **Analytics** ผ่าน `analytics-dashboard` ที่แปลง LinkedIn Analytics export เป็น interactive React dashboard และเสนอ recommendation 5 ข้อจากข้อมูล
### เทคโนโลยีและ Ecosystem ที่เกี่ยวข้อง
ระบบทำงานภายใน **Claude Code** หรือ **Claude Desktop** ซึ่งรองรับ Skills architecture ตามที่ Anthropic ออกแบบ ในส่วนของ image generation นั้น skills อย่าง `gemini-infographic`, `gemini-carousel`, `quote-post` และ `youtube-thumbnail` จะผลิตเพียง prompt สำเร็จรูปที่ผู้ใช้นำไปรันใน Gemini chat แยกต่างหาก ไม่ได้เรียก image generation API โดยตรง จึงไม่จำเป็นต้องตั้งค่า Google AI API key สำหรับ skills เหล่านี้
ส่วน `analytics-dashboard` ผลิต React component ออกมาโดยตรง ซึ่งหมายความว่า Claude Code จะ generate โค้ด React และรัน dashboard ใน browser สำหรับการตรวจสอบ
สิ่งที่น่าสังเกตจากมุมของ SKILL.md format คือ skills ในโปรเจกต์นี้ใช้กลไก `AskUserQuestion` ซึ่งเป็น tool call ภายใน Claude สำหรับรวบรวม input แบบ interactive ก่อนเริ่มงานแต่ละ skill ทำให้ประสบการณ์ผู้ใช้มีลักษณะคล้าย form-driven workflow มากกว่า free-form prompting
### การติดตั้ง
โปรเจกต์รองรับ 5 วิธีติดตั้ง วิธีแรกคือผ่าน **Claude Code plugin marketplace** ด้วยคำสั่ง `/plugin marketplace add charlie947/social-media-skills` ตามด้วย `/plugin install social-media-skills` วิธีที่สองคือ **clone และ copy** ด้วย `git clone` แล้ว copy เนื้อหาใน `skills/` ไปยัง `~/.claude/skills/` วิธีที่สามคือ **individual skill upload** ผ่าน Claude Desktop โดย zip skill folder แล้วอัปโหลดผ่าน UI วิธีที่สี่คือ **git submodule** สำหรับผู้ที่ต้องการฝังระบบนี้เข้าไปใน repository ของตนเอง และวิธีสุดท้ายคือ **fork และปรับแต่ง** ซึ่งเหมาะสำหรับผู้ที่ต้องการเปลี่ยน voice rules ให้เป็นของตนเองแล้ว clone fork นั้นไปใช้
สำหรับ environment variables ที่จำเป็น skills ที่ใช้ Apify ต้องการ `APIFY_API_TOKEN` และ skills ที่ใช้ Gemini สำหรับ video analysis ต้องการ `GOOGLE_AI_API_KEY`
### บริบทใน Ecosystem ที่กว้างขึ้น
โปรเจกต์นี้เป็นส่วนหนึ่งของกระแส **Skills-as-Configuration** ที่กำลังเติบโตในชุมชน Claude Code ในปี 2025–2026 ซึ่งนักพัฒนาและ practitioners ต่าง package ความรู้เฉพาะทางของตนลงในรูปแบบ SKILL.md และเผยแพร่เป็น open-source ผ่าน GitHub โปรเจกต์ที่เกี่ยวข้องที่มีโครงสร้างคล้ายกันในระบบนิเวศเดียวกัน ได้แก่ `anthropics/skills` (official skill catalog ของ Anthropic), `VoltAgent/awesome-agent-skills` และ `obra/superpowers` ซึ่งล้วนใช้แนวทาง markdown-based skill definition เช่นเดียวกัน
จุดที่ทำให้ social-media-skills โดดเด่นกว่า repository อื่นในกลุ่มเดียวกันคือ **ความสมบูรณ์ของ workflow end-to-end** ตั้งแต่การสร้าง voice profile ของผู้ใช้ ไปจนถึงการผลิต content หลายรูปแบบ วิเคราะห์ผลลัพธ์ และวนกลับมาปรับปรุง strategy โดยยึดหลักการว่า newsletter คือ **source of truth** ที่ content ทุกรูปแบบบน platform อื่นล้วนกระจายออกมาจากจุดเดียวนี้
