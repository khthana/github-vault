---
url: "https://github.com/lsdefine/GenericAgent"
displayName: "GenericAgent"
category: "AI-Agent :: Frameworks & Platforms"
tags:
  - "self-evolving-agents"
  - "agent-frameworks"
summary: "autonomous agent framework ขนาดเล็ก"
addedDate: "2026-05-02"
---

**GenericAgent** คือ autonomous agent framework ขนาดเล็กที่เขียนด้วยภาษา Python ออกแบบมาเพื่อให้ LLM (Large Language Model) ใดก็ตามสามารถควบคุมเครื่องคอมพิวเตอร์ในระดับ system-level ได้อย่างอิสระ ครอบคลุมตั้งแต่ browser, terminal, filesystem, keyboard/mouse, screen vision ไปจนถึงการควบคุมอุปกรณ์ Android ผ่าน ADB จุดเด่นที่ทำให้โครงการนี้แตกต่างจาก agent framework อื่น ๆ คือ **ปรัชญาการออกแบบที่ไม่กำหนด skill ไว้ล่วงหน้า** แต่ให้ agent เรียนรู้และสะสมความสามารถจากการใช้งานจริงแทน
### ผู้พัฒนาและที่มา
โครงการนี้พัฒนาโดยผู้ใช้ GitHub ในชื่อ **lsdefine** และเผยแพร่สู่สาธารณะครั้งแรกเมื่อวันที่ 11 มกราคม 2026 ภายใต้ MIT License โดยผู้พัฒนาอ้างว่าเนื้อหาทั้งหมดในตัว repository นี้ ตั้งแต่การติดตั้ง Git, การรัน `git init` ไปจนถึง commit message ทุกรายการ ถูกดำเนินการโดย GenericAgent ทั้งสิ้น โดยผู้พัฒนาไม่ได้เปิด terminal เองแม้แต่ครั้งเดียว ซึ่งนับเป็น self-bootstrap proof ที่แสดงถึงความสามารถของระบบ ปัจจุบัน repository นี้มีผู้กด star มากกว่า 697 คน และถูก fork ไปแล้วกว่า 114 ครั้ง นอกจากนี้ยังได้รับการรายงานโดยสื่อ AI ชั้นนำของจีนอย่าง **机器之心 (Jiqizhixin)** ในเดือนมีนาคม 2026
### สถาปัตยกรรมและการออกแบบระบบ
หัวใจของ GenericAgent คือความเรียบง่ายอย่างมีเจตนา โค้ดแกนกลางทั้งหมดมีเพียงประมาณ **3,300 บรรทัด** และ **Agent Loop** ที่ควบคุมวงจรการทำงานหลักทั้งหมดมีเพียง **92 บรรทัด** อยู่ในไฟล์ `agent_loop.py` สถาปัตยกรรมประกอบด้วยสามชั้นหลักที่ทำงานร่วมกัน ได้แก่ **Layered Memory System**, **Minimal Toolset** และ **Autonomous Execution Loop**
**Layered Memory System** แบ่งหน่วยความจำออกเป็นสามระดับ ได้แก่ L0 (Meta Rules) ซึ่งเก็บกฎพฤติกรรมพื้นฐานของ agent, L2 (Global Facts) ซึ่งเก็บความรู้ที่สะสมจากการใช้งานระยะยาว และ L3 (Task Skills) ซึ่งเก็บ workflow สำหรับงานประเภทต่าง ๆ ที่ agent ได้เคยแก้ไขมาแล้ว ระบบนี้ทำให้ agent สามารถรักษา context ข้ามหลาย session และสะสม experience ได้อย่างต่อเนื่อง
**Minimal Toolset** ประกอบด้วย **7 atomic tools** ที่เป็นพื้นฐานในการโต้ตอบกับโลกภายนอก ได้แก่ `code_run` (รันโค้ดใดก็ได้), `file_read`, `file_write`, `file_patch`, `web_scan` (รับรู้เนื้อหาเว็บ), `web_execute_js` (ควบคุม browser), และ `ask_user` (ขอการยืนยันจากมนุษย์) นอกจากนี้ยังมี memory management tools อีก 2 ตัว คือ `update_working_checkpoint` และ `start_long_term_update` เพื่อจัดการการบันทึกประสบการณ์
วงจรการทำงานของ **Autonomous Execution Loop** เป็นไปตามรูปแบบ: รับรู้สถานะ → ประมวลผลเหตุผล → เรียกใช้ tool → บันทึกประสบการณ์ → วนซ้ำ
### ฟีเจอร์และกลไกสำคัญ
ฟีเจอร์ที่โดดเด่นที่สุดของ GenericAgent คือ **Self-Evolution Mechanism** ซึ่งเป็นสิ่งที่ผู้พัฒนาระบุว่าแตกต่างจาก framework อื่นอย่างพื้นฐาน เมื่อ agent เผชิญกับงานใหม่ที่ยังไม่เคยทำ มันจะสำรวจแนวทางแก้ปัญหาอย่างอิสระ เช่น ติดตั้ง Python package ที่จำเป็น เขียนสคริปต์ ดีบัก และทดสอบ เมื่อสำเร็จแล้ว agent จะ **crystallize** เส้นทางการแก้ปัญหานั้นให้กลายเป็น skill และบันทึกลง memory layer เพื่อให้เรียกใช้ได้โดยตรงในครั้งต่อไปที่พบงานลักษณะเดียวกัน ยิ่งใช้งานนานเท่าใด ก็ยิ่งสะสม skill tree ที่เป็น unique สำหรับผู้ใช้แต่ละคนมากขึ้นเท่านั้น
กลไก **Browser Injection** เป็นอีกจุดที่น่าสนใจ เพราะ GenericAgent ไม่ใช้ headless browser หรือ sandbox แต่ inject เข้าไปใน **real browser** โดยตรง ทำให้รักษา login session ได้ตามปกติและสามารถทำงานกับเว็บไซต์ที่ต้องการการยืนยันตัวตนได้
**Capability Extension** เกิดขึ้นผ่าน `code_run` ซึ่งอนุญาตให้ agent ติดตั้ง package ใหม่ เขียนสคริปต์ใหม่ หรือเรียก API ภายนอกในขณะ runtime โดยความสามารถชั่วคราวเหล่านี้จะถูก crystallize ให้กลายเป็น permanent tool ในที่สุด
### เทคโนโลยีและภาษาที่ใช้
โครงการใช้ **Python** เป็นหลัก (90%) ร่วมกับ **JavaScript** (8.4%) สำหรับการควบคุม browser dependencies หลักมีเพียง `streamlit` และ `pywebview` สำหรับ interface ส่วน bot interface ต่าง ๆ ต้องการ package เพิ่มเติมตามแต่ละ platform
### การรองรับ LLM และ Bot Interface
GenericAgent รองรับ LLM หลายตัว ได้แก่ **Claude, Gemini** และ **Kimi** รวมถึง model ที่รองรับ OpenAI-compatible API ในส่วนของ **Bot Interface** นั้น ระบบรองรับการเชื่อมต่อกับแพลตฟอร์มหลายตัวพร้อมกัน ได้แก่ **QQ Bot** (ผ่าน WebSocket long connection ไม่ต้องการ public webhook), **Lark/Feishu** (รองรับ multimodal input รวมถึงรูปภาพ ไฟล์ และ audio), **WeCom (Enterprise WeChat)**, **DingTalk** และ **Telegram** ทั้งหมดนี้สามารถเปิดใช้งานพร้อมกันได้ผ่าน argument ของ `launch.pyw`
### การติดตั้งและการเริ่มต้นใช้งาน
การติดตั้งมาตรฐานเริ่มต้นจาก clone repository แล้วติดตั้ง dependency เพียงสองตัวผ่าน `pip install streamlit pywebview` จากนั้นคัดลอก `mykey_template.py` เป็น `mykey.py` แล้วกรอก API Key ของ LLM ที่ต้องการใช้ สุดท้ายรัน `python launch.pyw` เพื่อเปิดใช้งาน สำหรับผู้ที่ใช้ Windows และต้องการเริ่มต้นอย่างรวดเร็ว มี **Windows Portable Version** ขนาด 19MB ที่แตกไฟล์แล้วใช้ได้เลยโดยไม่ต้องติดตั้งอะไรเพิ่มเติม และรองรับการใช้งานบน **Android** ผ่าน Termux ได้ด้วย
### บริบทใน Ecosystem และการเปรียบเทียบ
ในกลุ่ม **Computer Use / PC Agent** นั้น GenericAgent วางตำแหน่งตัวเองตรงข้ามกับ framework ขนาดใหญ่อย่างชัดเจน เมื่อเทียบกับ **OpenClaw** ที่มีโค้ดกว่า 530,000 บรรทัดและต้องการ multi-service orchestration GenericAgent เลือกใช้โค้ดเพียง \~3,300 บรรทัดและติดตั้งผ่าน `pip` ได้ทันที เมื่อเทียบกับ **Claude Code** ที่ไม่มี state ระหว่าง session GenericAgent มีกลไก self-evolution ที่สะสมประสบการณ์ข้าม session ได้
ในเดือนมีนาคม 2026 ทีมงานยังได้เปิดตัว **Skill Library ระดับล้าน skill** และแอปพลิเคชัน **Dintal Claw** ซึ่งนำ GenericAgent มาใช้เป็นแกนกลางสำหรับระบบ government affairs automation แสดงให้เห็นว่าโครงการได้เติบโตพ้นจากสถานะ proof-of-concept ไปสู่การใช้งานจริงในบริบทองค์กรแล้ว
โดยรวม GenericAgent แสดงให้เห็นแนวทางการออกแบบที่เชื่อในหลักการ **minimalism ผนวกกับ self-evolution** ซึ่งเป็นการตีความ autonomous agent ที่แตกต่างจากกระแสหลักที่นิยมใช้ framework ขนาดใหญ่อย่าง LangChain หรือ AutoGen อย่างมีนัยสำคัญ
