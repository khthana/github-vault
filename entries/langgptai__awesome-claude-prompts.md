---
url: "https://github.com/langgptai/awesome-claude-prompts"
displayName: "Awesome Claude Prompts"
category: "AI-Coding :: Learning & Resources"
tags:
  - "prompts"
  - "awesome-list"
  - "prompt-engineering"
summary: "รวบรวม prompt สำเร็จรูปสำหรับการใช้งานกับ Claude"
addedDate: "2026-05-19"
---

**Awesome Claude Prompts** เป็น repository ประเภท curated list ที่รวบรวม prompt สำเร็จรูปสำหรับการใช้งานกับ Claude ซึ่งเป็น AI assistant ของ Anthropic โดยมีจุดประสงค์หลักเพื่อช่วยให้ผู้ใช้ทั่วไปและนักพัฒนาสามารถดึงประสิทธิภาพสูงสุดออกจาก Claude ได้โดยไม่ต้องเริ่มเขียน prompt จากศูนย์ ลักษณะของโปรเจกต์นี้จัดอยู่ในรูปแบบ **"awesome list"** ซึ่งเป็นแนวทางที่แพร่หลายในชุมชน open source สำหรับการรวบรวมทรัพยากรที่มีคุณภาพไว้ในที่เดียว ณ เดือนพฤษภาคม 2026 repository นี้มีผู้ติดดาวมากกว่า 4,300 คน และถูก fork ไปแล้วกว่า 426 ครั้ง ซึ่งบ่งชี้ถึงการยอมรับในชุมชน AI อย่างมีนัยสำคัญ
### ผู้พัฒนาและที่มา
ผู้ริเริ่มโปรเจกต์คือ **yzfly** หรือที่รู้จักในชื่อ 云中江树 ซึ่งเป็นนักพัฒนาชาวจีนที่สังกัดองค์กร **langgptai** บน GitHub องค์กรดังกล่าวเป็นกลุ่มที่มุ่งเน้นการพัฒนา framework และทรัพยากรเพื่อการออกแบบ prompt อย่างมีโครงสร้าง โดยเป็นกลุ่มเดียวกับที่พัฒนา LangGPT ซึ่งเป็น framework สำหรับการเขียน prompt แบบ structured ในลักษณะ role-based repository นี้เปิดให้ community มีส่วนร่วมได้โดยตรง และมีการอ้างอิงถึง Anthropic's official Prompt Library รวมถึง Prompt Engineering Interactive Tutorial อย่างชัดเจน แสดงให้เห็นว่าผู้พัฒนาให้ความสำคัญกับการยึด official guidance เป็นพื้นฐาน
### โครงสร้างและสถาปัตยกรรมของ Repository
โครงสร้างไฟล์ของ repository มีความเรียบง่ายโดยเจตนา ประกอบด้วย `README.md` เป็นไฟล์หลักที่บรรจุ prompt collection ทั้งหมด โฟลเดอร์ `claudecode/` ที่เก็บ prompt เฉพาะทางสำหรับการใช้งาน Claude Code และโฟลเดอร์ `imgs/` สำหรับ assets ประกอบ ไม่มี source code หรือ dependency ใด ๆ เนื่องจากธรรมชาติของโปรเจกต์คือการรวบรวมข้อความ prompt ล้วน ๆ ทำให้ใช้งานได้โดยไม่ต้องติดตั้งอะไรเพิ่มเติม
### เนื้อหาและ Prompt Categories ที่ครอบคลุม
ด้วยจำนวน prompt มากกว่า 100 รายการที่ได้รับการจัดหมวดหมู่ไว้ใน README เนื้อหาครอบคลุมหลายมิติ ได้แก่
**ด้าน productivity และ automation** เช่น AutoGPT prompt ที่ทำให้ Claude ทำงานแบบ agentic loop ได้ด้วยตัวเอง และ Smart Dev prompt สำหรับงาน software engineering ที่กำหนดโครงสร้างการ output code อย่างละเอียด
**ด้าน prompt engineering** เช่น MetaPrompt จาก official Anthropic ที่ใช้ Claude เพื่อเขียน prompt สำหรับ Claude ด้วยกันเอง (meta-level prompting) รวมถึง prompt สำหรับแปลง GPT-4-style prompts ให้เหมาะกับ Claude โดยเน้นการใช้ **XML tags** ซึ่งเป็นเทคนิคที่ Anthropic แนะนำให้ใช้กับ Claude โดยเฉพาะ
**ด้าน business และ marketing** เช่น prompt สำหรับเขียน cold email, สร้าง SEO keywords, วิเคราะห์คู่แข่ง, เขียน landing page, และสร้างแคมเปญโฆษณา ซึ่งครอบคลุมการใช้งาน framework ทางการตลาดอย่าง AIDA และ Star-Story-Solution
**ด้าน education** เช่น AI Tutor แบบ Mr. Ranedeer ที่มีระบบ configuration สำหรับปรับระดับความยากและสไตล์การสอน รวมถึง MBTI Personality Analysis และ Socratic Tutor สำหรับวิชาคณิตศาสตร์
**ด้าน role-playing และ persona** รวมถึง prompt สำหรับ jailbreaking เช่น DAN (Do Anything Now) variant ที่ดัดแปลงมาสำหรับ Claude 2 โดยเฉพาะ ซึ่งเป็นหัวข้อที่มีความอ่อนไหวและ repository ได้รวมไว้เพื่อจุดประสงค์ด้านการศึกษาเกี่ยวกับขีดจำกัดของโมเดล
**ด้าน Claude Code** โดยเฉพาะ มีส่วนที่เผยแพร่ system prompt และ tool definitions แบบ verbatim ที่ถูก reverse-engineer มาจาก Claude Code เวอร์ชัน production ซึ่งเปิดเผยให้เห็นโครงสร้าง prompt ภายในรวมถึง tool เช่น `dispatch_agent`, `Bash`, `GlobTool`, `GrepTool`, `Edit`, `Replace` และ `StickerRequest`
### เทคนิค Prompt Engineering ที่นำเสนอ
สิ่งที่ทำให้ repository นี้มีคุณค่าในเชิงวิชาการคือการนำเสนอ pattern การเขียน prompt ที่หลากหลายในบริบทเดียว ตัวอย่างสำคัญได้แก่ การใช้ **XML tags** เพื่อแบ่ง section อย่างชัดเจน (เช่น `<document>`, `<report>`, `<question>`) ซึ่ง Anthropic ระบุว่าช่วยให้ Claude parse คำสั่งได้แม่นยำขึ้น การใช้ **prefilling** เพื่อควบคุม output format เช่น การให้โมเดล output ในรูปแบบ JSON โดยเปิดด้วยตัวอักษร `{` ก่อน การใช้ **inner monologue** ผ่าน `<thinking>` หรือ `<scratchpad>` tags เพื่อให้โมเดลใช้เหตุผลก่อนตอบ และการออกแบบ **multi-step workflow** ภายใน prompt เดียว เช่น prompt ของ AI Resume ที่แบ่งกระบวนการเป็นขั้นตอน 1-2 อย่างชัดเจน
นอกจากนี้ยังมีการนำเสนอ **CRISPE prompt framework** ผ่าน Meta Prompt ซึ่งเป็น framework ที่กำหนดให้ผู้เขียน prompt ระบุ Capacity, Role, Insight, Statement, Personality และ Experiment อย่างชัดเจน รวมถึง **LangGPT framework** ที่ใช้ Markdown-based structure ในการนิยาม role, profile, constraints, skills, workflow และ initialization ของ AI persona
### Claude Artifacts และการใช้งาน React
ส่วนที่น่าสนใจอีกส่วนหนึ่งคือ prompt สำหรับ **AI Resume** ซึ่งสั่งให้ Claude สร้าง interactive résumé ผ่าน **Claude Artifacts** feature โดยใช้ React component ที่มี Tailwind CSS สำหรับ styling และ lucide-react สำหรับ icons prompt นี้ระบุขนาด A4 (595px × 842px) อย่างตรง รวมถึงกำหนด color scheme ให้เลือกจาก 10 แบบแบบ random ซึ่งแสดงให้เห็นแนวทางการใช้ Claude เป็น full-stack code generator ในบริบทที่มีโครงสร้างชัดเจน
### บริบทในระบบนิเวศ (Ecosystem)
repository นี้จัดอยู่ในกลุ่ม **prompt engineering resources** สำหรับ Claude โดยเฉพาะ ซึ่งมีความแตกต่างจาก ChatGPT prompt collections ที่แพร่หลายก่อนหน้านี้ในแง่ที่เน้นเทคนิคเฉพาะของ Claude เช่น การใช้ XML tags และ long context window ซึ่งถือเป็นจุดขายของ Claude ในช่วงเวลาที่ repository นี้เริ่มต้น (Claude context window สูงถึง 100,000 tokens ในขณะที่ ChatGPT ยังมีข้อจำกัดมากกว่า)
ในแง่ของ ecosystem โปรเจกต์นี้อยู่ในกลุ่มเดียวกับ `Piebald-AI/claude-code-system-prompts` และ `davila7/claude-code-templates` ในแง่ที่ทั้งหมดเป็นความพยายาม community-driven เพื่อรวบรวมและแชร์ความรู้เกี่ยวกับการทำงานกับ Claude อย่างมีประสิทธิภาพ ความแตกต่างหลักคือ repository นี้มีขอบเขตกว้างกว่า ครอบคลุมตั้งแต่การใช้งานทั่วไปไปจนถึง coding workflow และ persona design
### การเข้าถึงและการใช้งาน
การใช้งาน repository นี้ไม่มีขั้นตอนการติดตั้งใด ๆ ผู้ใช้เพียง clone หรืออ่าน README.md แล้วนำ prompt text ไปใส่ใน Claude.ai, Claude API หรือ Claude Code ได้ทันที license ของโปรเจกต์เป็น MIT ทำให้สามารถนำไปใช้งานหรือดัดแปลงในเชิงพาณิชย์ได้อย่างเสรี community สามารถมีส่วนร่วมได้โดยการ edit README.md ผ่าน GitHub interface โดยตรง ซึ่งเป็น barrier to entry ที่ต่ำมากเมื่อเทียบกับ open source project ประเภทอื่น
