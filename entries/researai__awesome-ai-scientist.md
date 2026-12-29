---
url: "https://github.com/ResearAI/Awesome-AI-Scientist"
displayName: "AI Researcher Ecosystem"
category: "Research & Writing"
tags:
  - "awesome-list"
  - "research-papers"
  - "research-automation"
  - "ai-agents"
  - "benchmarks"
  - "peer-review"
summary: "awesome list รวมงานวิจัย เครื่องมือ และ benchmark ด้านการใช้ AI ทำงานวิจัยทางวิทยาศาสตร์ จัดหมวดตามขั้นตอนการวิจัย ตั้งแต่การสืบค้นความรู้ การสร้าง idea การตรวจสอบสมมติฐาน ไปจนถึงการ review บทความ"
addedDate: "2026-12-29"
---

**AI Researcher Ecosystem** คือ curated list ที่สำรวจงานวิจัยเกี่ยวกับ **AI scientist**, AI researcher และ AI engineer รวมถึงงานวิจัยที่ขับเคลื่อนด้วย AI โดยรวบรวมบทความวิชาการ เครื่องมือ framework และ benchmark ไว้ในที่เดียว และจัดหมวดตามขั้นตอนของกระบวนการวิจัย เพื่อให้เห็นภาพรวมว่า AI เข้ามาช่วยหรือทำงานแทนนักวิจัยในขั้นตอนใดได้บ้าง

## ผู้จัดทำ

repository อยู่ภายใต้บัญชี GitHub ชื่อ **ResearAI** โดย README ระบุว่าเว็บไซต์ **AI-Researcher.net** เป็นของผู้จัดทำเอง ซึ่งให้บริการเครื่องมืออย่าง **DeepReviewer**, **CycleResearcher** และ **AutoSurvey** เครื่องมือเหล่านี้จึงปรากฏอยู่ในรายการร่วมกับผลงานของกลุ่มอื่นด้วย

## เนื้อหาและการจัดหมวด

ส่วนต้นของ README สรุปภาพรวมเป็น **Research Automation Stack** ซึ่งแบ่งงานวิจัยออกเป็นห้าชั้น ได้แก่ Knowledge Building, Idea Generation, Experimentation, Paper Writing และ Paper Review พร้อมตัวอย่างเทคโนโลยีในแต่ละชั้น จากนั้นกล่าวถึงทิศทางใหม่สามด้าน คือ **end-to-end research agent** ที่พยายามทำงานวิจัยหลายขั้นตอนโดยอัตโนมัติ รูปแบบการทำงานร่วมกันระหว่างมนุษย์กับ AI และการใช้ AI ตรวจสอบความถูกต้องและการทำซ้ำของผลวิจัย

ถัดมาเป็นข่าวสารในวงการ และรายชื่อโครงการที่แยกเป็นเครื่องมือ open source เช่น AI-Scientist, AutoSurvey, CoScientist และ PaperRobot กับแพลตฟอร์มเชิงพาณิชย์ เช่น Elicit, Consensus และ SciSpace

เนื้อหาหลักคือรายการบทความวิชาการ ซึ่งแบ่งเป็นห้าหมวด

- **Knowledge Acquisition** ครอบคลุมการค้นหา คัดกรอง สกัด และสรุปความรู้จากเอกสารวิชาการ โดยแยกวิธีในยุคก่อน LLM เช่น SciBERT และ BioBERT ออกจากวิธีในยุค LLM เช่น PaperQA และ LitLLM
- **Idea Generation** รวมวิธีสร้างสมมติฐานและ idea งานวิจัย เช่น SciMON และ Chain of Ideas พร้อมงานที่ศึกษาวิธีประเมิน idea เหล่านั้น
- **Verification and Falsification** ว่าด้วยการทดลองและการตรวจสอบสมมติฐาน รวมถึงการสร้างโค้ดสำหรับงานวิจัย และ benchmark เช่น MLE-bench, PaperBench และ CORE-Bench
- **Review System** รวมงานด้าน **peer review** ตั้งแต่การจับคู่บทความกับผู้ประเมิน ไปจนถึงการใช้ LLM สร้าง review เช่น ReviewRobot และ AgentReview
- **Evolution** ว่าด้วยการพัฒนาตนเองของระบบ แบ่งเป็น Dynamic Planning และ Autonomous Learning

หมวดส่วนใหญ่แยกบทความด้าน **วิธีการ** ออกจากบทความด้าน **การประเมินผล** นอกจากห้าหมวดนี้ สารบัญยังมีส่วน Survey, Benchmarks และ Community

แต่ละรายการมี link ไปยังบทความ และบางรายการมี link ไปยังโค้ด จุดที่ต่างจากรายชื่อบทความทั่วไปคือการแนบ **review** ของบทความไว้ด้วย หากบทความมี review แบบเปิดจะเชื่อมไปยัง OpenReview ส่วนบทความบางส่วนที่ไม่มี review แบบเปิดจะเชื่อมไปยังบทวิเคราะห์ที่ **DeepReviewer** สร้างขึ้น โดยใช้ป้ายกำกับ **AI Review** เพื่อแยกจาก review แบบเปิด และรายการที่ไม่มีทั้งสองแบบจะระบุว่า No Review

## เหมาะกับใคร

รายการนี้เหมาะกับนักวิจัยที่ต้องการสำรวจว่ามีเครื่องมือหรือวิธีการใดช่วยงานในแต่ละขั้นตอนของการวิจัย และผู้ที่พัฒนาหรือศึกษาระบบ **research automation** ซึ่งต้องการค้นบทความตามขั้นตอนที่สนใจ หมวดด้านการประเมินผลยังใช้เป็นจุดเริ่มต้นในการหา benchmark สำหรับวัดความสามารถของ AI agent ในงานวิจัยได้

## บริบทในระบบนิเวศ

[Awesome-Agent-Papers](https://github.com/luo-junyu/Awesome-Agent-Papers) เป็นคลังบทความเกี่ยวกับ agent เช่นกัน แต่ครอบคลุม **LLM-based agent** โดยทั่วไป และจัดหมวดตามองค์ประกอบและความสามารถของ agent เช่น Planning, Memory, การใช้เครื่องมือ และ multi-agent system ส่วน AI Researcher Ecosystem จำกัดขอบเขตอยู่ที่งานวิจัยทางวิทยาศาสตร์และจัดหมวดตามขั้นตอนการวิจัย จึงรวมงานที่ไม่ใช่ agent ไว้ด้วย เช่น language model เฉพาะทางด้านวิทยาศาสตร์และงานศึกษาระบบ peer review