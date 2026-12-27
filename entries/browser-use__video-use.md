---
url: "https://github.com/browser-use/video-use"
displayName: "video-use"
category: "Claude :: Productivity"
tags:
  - "video"
  - "video-editing"
  - "coding-agents"
summary: "นำ coding agent เข้ามาทำหน้าที่ตัดต่อวิดีโอโดยสมบูรณ์ผ่านการสนทนาด้วยภาษาธรรมชาติ แทนที่การใช้โปรแกรมตัดต่อแบบดั้งเดิมที่ต้องอาศัย GUI"
addedDate: "2026-05-21"
---

**video-use** เป็นโปรเจกต์ open source ที่พัฒนาโดยองค์กร **browser-use** ซึ่งเป็นทีมเดียวกับที่สร้าง browser-use อันเป็น framework สำหรับให้ AI agent ควบคุมเว็บเบราว์เซอร์ แนวคิดหลักของ video-use คือการนำ **coding agent** เข้ามาทำหน้าที่ตัดต่อวิดีโอโดยสมบูรณ์ผ่านการสนทนาด้วยภาษาธรรมชาติ แทนที่การใช้โปรแกรมตัดต่อแบบดั้งเดิมที่ต้องอาศัย GUI และการจัดการด้วยมือ ผู้ใช้เพียงโยนไฟล์วิดีโอดิบลงในโฟลเดอร์ สั่งงาน agent ผ่าน Claude Code หรือ agent อื่นที่รองรับ shell แล้วได้ไฟล์ `final.mp4` กลับมา โดยไม่ต้องสัมผัส timeline editor ใดๆ ทั้งสิ้น
repository นี้มี star มากกว่า 7,900 และ fork กว่า 1,100 ภายในระยะเวลาสั้นหลังเปิดตัว สะท้อนให้เห็นความสนใจจากชุมชนนักพัฒนาในทิศทาง agentic workflow สำหรับงาน media production
### สถาปัตยกรรมและปรัชญาการออกแบบ
ข้อแตกต่างที่สำคัญที่สุดของ video-use จากแนวทางอื่นๆ คือ **LLM ไม่ได้ "ดู" วิดีโอ แต่ "อ่าน" วิดีโอ** ปัญหาที่ทีมต้องการแก้คือการส่งข้อมูลวิดีโอให้ LLM ในรูปแบบ raw frame จะมีต้นทุนสูงมาก ตัวอย่างที่ README กล่าวถึงคือ วิดีโอที่มี 30,000 เฟรม หากแปลงเป็น token จะได้ประมาณ 45 ล้าน token ซึ่งไม่สามารถใช้งานได้จริง video-use แก้ปัญหานี้ด้วยสองชั้นข้อมูล
**Layer 1 — Audio transcript (ชั้นหลัก)** ใช้ ElevenLabs Scribe API ถอดเสียงแบบ word-level timestamp สำหรับทุก source clip ข้อมูลที่ได้จะรวม speaker diarization และ audio events เช่น `(laughter)` หรือ `(applause)` จากนั้น helper script `pack_transcripts.py` จะแปลงไฟล์ JSON เหล่านี้ให้อยู่ในรูป `takes_packed.md` ซึ่งเป็น Markdown ที่แต่ละบรรทัดระบุช่วงเวลาระดับ phrase อยู่ในขนาดประมาณ 12KB เท่านั้น นี่คือ "reading surface" หลักที่ LLM ใช้ตัดสินใจตัดต่อ
**Layer 2 — Visual composite (เรียกใช้เมื่อจำเป็น)** helper `timeline_view.py` สร้างภาพ PNG ที่ประกอบด้วย filmstrip, waveform, และ word label สำหรับช่วงเวลาที่กำหนด ถูกเรียกใช้เฉพาะจุดที่ต้องการตรวจสอบด้วยสายตา เช่น จุดตัดที่ไม่แน่ใจหรือการเปรียบเทียบ retake ไม่ใช่การสแกนทั้งวิดีโอ แนวคิดนี้เทียบได้กับวิธีที่ browser-use ส่ง structured DOM แทนการ screenshot ทั้งหน้า
### Pipeline การทำงาน
กระบวนการภายในโปรเจกต์แบ่งออกเป็นขั้นตอนที่ชัดเจน ได้แก่ Transcribe → Pack → LLM Reasons → EDL → Render → Self-Eval และมี loop ย้อนกลับหากพบปัญหา
**EDL (Edit Decision List)** คือ JSON ที่ระบุ source clip, ช่วง start/end ที่แม่นยำระดับ word boundary, สาเหตุที่เลือก take นั้น, grade preset, overlay animation, และ subtitle file ข้อมูลนี้เป็นสัญญาที่ชัดเจนระหว่าง LLM กับ render pipeline
**Self-Evaluation loop** คือขั้นตอนที่ agent ตรวจสอบผลลัพธ์ตัวเองก่อนนำเสนอผู้ใช้ โดยเรียก `timeline_view` บน rendered output ที่ cut boundary ทุกจุด ตรวจหา visual jump, audio pop, subtitle ที่ถูกซ่อนทับ, หรือ overlay ที่ misalign ระบบจะ fix และ re-render โดยอัตโนมัติสูงสุด 3 รอบ หากเกินนั้นจะ escalate ให้ผู้ใช้ตัดสินใจ
**Session memory** ถูก persist ไว้ใน `project.md` ภายใน `<videos_dir>/edit/` ทุก session จะ append ข้อมูล strategy, decision rationale, และ outstanding items เข้าไป ทำให้ session ถัดไปรับช่วงต่อได้โดยไม่ต้อง re-explain บริบทใหม่ทั้งหมด
### เทคโนโลยีที่ใช้
โปรเจกต์เขียนด้วย **Python** เป็นหลัก (76%) ร่วมกับ HTML และ Shell script ส่วนภายในพึ่งพา library และ tool ดังนี้
**ffmpeg** เป็นแกนหลักในทุกขั้นตอนของ render pipeline ตั้งแต่การ extract segment, concat, ใส่ color grade, compositing overlay, ไปจนถึงการ burn subtitle **ElevenLabs Scribe** คือ hosted ASR ที่ใช้ถอดเสียงแบบ word-level ตัวเลือกนี้เจตนาหลีกเลี่ยง Whisper ที่รันบน CPU ซึ่งช้าและมีแนวโน้ม normalize filler words ทำให้เสียข้อมูลเชิง editorial
สำหรับ **animation generation** โปรเจกต์รองรับหลาย engine ได้แก่ PIL + PNG sequence สำหรับ overlay card แบบง่าย, **Manim** สำหรับ formal diagram และ mathematical animation, **Remotion** สำหรับ typography-heavy animation แบบ React-based และ HyperFrames จาก HeyGen แต่ละ animation slot จะถูก spawn เป็น sub-agent อิสระและทำงานแบบ parallel ผ่าน Agent tool เพื่อให้ wall time รวมเท่ากับ animation ที่ใช้เวลานานที่สุดเพียง slot เดียว
### ฟีเจอร์หลักในเชิงผลลัพธ์
video-use มีความสามารถในการตัดต่อที่ครบถ้วนสำหรับเนื้อหาหลายประเภท ตั้งแต่ talking head, montage, tutorial, ไปจนถึง interview ฟีเจอร์ที่โดดเด่นได้แก่ การตัด filler word เช่น "umm" และ "uh" รวมถึง dead space ระหว่าง take, **30ms audio fade** ที่ cut boundary ทุกจุดเพื่อป้องกัน audio pop, **color grading** แบบ per-segment พร้อม preset เช่น warm_cinematic และ neutral_punch, การ **burn subtitle** แบบ word-level ที่ใช้ output-timeline offset ที่แม่นยำ และการสร้าง animation overlay ด้วย sub-agent แบบ parallel
### Hard Rules และ Design Principles
SKILL.md กำหนด **Hard Rules 12 ข้อ** ที่ถือเป็น production correctness ไม่ใช่เรื่องของ taste ตัวอย่างที่สำคัญ ได้แก่ subtitle ต้องถูก apply เป็นลำดับสุดท้ายใน filter chain เสมอ มิฉะนั้น overlay จะทับซ่อน subtitle, overlay ต้องใช้ `setpts=PTS-STARTPTS+T/TB` เพื่อ align frame 0 กับ window start, และห้ามตัดภายในกลางคำ (never cut inside a word) นอกจากนี้โปรเจกต์ยึดหลักการ **Ask → Confirm → Execute → Self-Eval → Persist** อย่างเคร่งครัด กล่าวคือ agent จะไม่แตะ cut ใดๆ จนกว่าผู้ใช้จะ approve strategy เป็นภาษาธรรมชาติก่อน
### การติดตั้ง
การติดตั้งสามารถทำได้สองวิธี วิธีแรกคือการส่ง **setup prompt** ให้ Claude Code จัดการทุกอย่าง ตั้งแต่ clone repository, ติดตั้ง dependencies, register skill เข้า `~/.claude/skills/`, และขอ ElevenLabs API key วิธีที่สองคือ manual install ซึ่งประกอบด้วยการ clone repo, symlink เข้า agent skill directory, รัน `uv sync` หรือ `pip install -e .`, ติดตั้ง `ffmpeg` ผ่าน Homebrew, และตั้งค่า `.env` file พร้อม ElevenLabs key
โครงสร้าง directory ถูกออกแบบให้ skill directory (`video-use/`) อยู่แยกจาก output ทั้งหมด โดย session output ทุกชิ้นจะอยู่ใน `<videos_dir>/edit/` ทำให้ project directory สะอาดและ reusable ข้ามโปรเจกต์
### บริบทใน Ecosystem
video-use อยู่ในกระแส **agentic coding** ที่ tool อย่าง Claude Code, GitHub Copilot Workspace, และ Codex กำลังขยายขอบเขตออกจาก code generation ไปสู่ workflow automation ในงานสาขาอื่น โปรเจกต์นี้ออกแบบมาให้ทำงานร่วมกับ agent ใดก็ได้ที่มี shell access ไม่ผูกติดกับ Claude Code เพียงอย่างเดียว ซึ่งสะท้อนให้เห็น pattern ของ **skill/tool registration** ที่กำลังเป็น convention ใน agentic ecosystem
ความสัมพันธ์กับ **browser-use** ชัดเจนในเชิงปรัชญา: browser-use แก้ปัญหาการให้ LLM เข้าใจเว็บเพจด้วยการส่ง structured DOM แทน raw screenshot ส่วน video-use แก้ปัญหาคล้ายกันสำหรับวิดีโอด้วยการส่ง packed transcript แทน raw frame ทั้งสองโปรเจกต์แสดงให้เห็นว่าการออกแบบ **representation ของ input** คือปัจจัยชี้ขาดในการทำให้ LLM ทำงานกับ unstructured media ได้อย่างมีประสิทธิภาพจริงใน production
