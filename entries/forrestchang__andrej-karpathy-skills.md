---
url: "https://github.com/forrestchang/andrej-karpathy-skills"
displayName: "andrej-karpathy-skills"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "claude-code"
  - "claude-md"
  - "coding-standards"
  - "cursor"
summary: "ปรับปรุงพฤติกรรมของ Claude Code (AI coding agent ของ Anthropic) ให้มีความรอบคอบและแม่นยำมากขึ้นในการเขียนโค้ด"
addedDate: "2026-05-19"
---

**andrej-karpathy-skills** คือ repository สาธารณะบน GitHub ที่มีเนื้อหาหลักเป็นไฟล์ `CLAUDE.md` เพียงไฟล์เดียว มีวัตถุประสงค์เพื่อปรับปรุงพฤติกรรมของ **Claude Code** (AI coding agent ของ Anthropic) ให้มีความรอบคอบและแม่นยำมากขึ้นในการเขียนโค้ด แนวทางทั้งหมดในไฟล์นี้ถูกกลั่นกรองมาจากการสังเกตการณ์ของ **Andrej Karpathy** นักวิจัย AI ผู้มีชื่อเสียงและอดีต Director of AI ที่ Tesla รวมถึงผู้ร่วมก่อตั้ง OpenAI ซึ่งได้โพสต์บน X (Twitter) เกี่ยวกับข้อบกพร่องเชิงพฤติกรรมที่พบบ่อยใน LLM เมื่อถูกใช้งานเป็น coding assistant
โปรเจกต์นี้พัฒนาโดย **Forrest Chang** (jiayuan_jy) นักพัฒนาซอฟต์แวร์อิสระ ซึ่งยังเป็นผู้พัฒนา **Multica** แพลตฟอร์ม open-source สำหรับจัดการ coding agents อีกด้วย ณ เดือนพฤษภาคม 2026 repository นี้ได้รับ star มากกว่า **91,200 ดาว** และถูก fork ไปแล้วกว่า **8,700 ครั้ง** ซึ่งนับเป็น community adoption ในระดับสูงมากสำหรับ repository ที่มีขนาดเล็กเช่นนี้
### ปัญหาที่โปรเจกต์นี้มุ่งแก้ไข
Karpathy ระบุพฤติกรรมที่เป็นปัญหาของ LLM ในบริบทการเขียนโค้ดไว้หลายประการ ได้แก่ การที่โมเดลมักตั้งสมมติฐานเองโดยไม่แจ้งให้ผู้ใช้ทราบ, การไม่บริหารจัดการความสับสน, การไม่นำเสนอ tradeoff ที่เกี่ยวข้อง, การขยายโค้ดให้ซับซ้อนเกินความจำเป็น (overcomplication), การสร้าง abstraction ที่ไม่จำเป็น (bloated abstraction), และการแตะต้องแก้ไขโค้ดส่วนที่ไม่ได้รับการร้องขอ (orthogonal edits) ซึ่งพฤติกรรมเหล่านี้ก่อให้เกิดความผิดพลาดที่ต้องใช้เวลาในการแก้ไข และลดความเชื่อถือได้ของ AI coding agent โดยรวม
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โปรเจกต์นี้ไม่ใช่ซอฟต์แวร์ที่มี runtime หรือ library ใด ๆ แต่เป็น **prompt engineering artifact** ที่อยู่ในรูปแบบของไฟล์ Markdown ล้วน ๆ กลไกหลักคือการใช้ประโยชน์จากความสามารถของ Claude Code ในการอ่านไฟล์ `CLAUDE.md` ที่อยู่ใน root ของ project directory แล้วนำเนื้อหาทั้งหมดไปใช้เป็น **system-level behavioral instruction** สำหรับ session การทำงานนั้น ๆ
โครงสร้างไฟล์ใน repository ประกอบด้วยส่วนสำคัญดังต่อไปนี้:
- **`CLAUDE.md`** — ไฟล์หลักสำหรับ Claude Code
- **`CURSOR.md`** — เอกสารอธิบายการตั้งค่าสำหรับ Cursor IDE
- **`.cursor/rules/karpathy-guidelines.mdc`** — Cursor project rule file สำหรับใช้งานกับ Cursor โดยตรง
- **`.claude-plugin/`** — โครงสร้างสำหรับ Claude Code Plugin marketplace
- **`skills/karpathy-guidelines/`** — directory สำหรับ skill format ของ Claude Code
- **`EXAMPLES.md`** — ตัวอย่างการประยุกต์ใช้งาน
### หลักการสี่ประการ (The Four Principles)
เนื้อหาใน `CLAUDE.md` ถูกจัดระเบียบเป็น **behavioral guidelines** สี่หมวดหลัก ซึ่งแต่ละหมวดออกแบบมาเพื่อแก้ปัญหาเฉพาะด้าน
**หลักที่ 1: Think Before Coding** กำหนดให้ Claude Code ต้องระบุสมมติฐานที่ใช้อย่างชัดเจนก่อนลงมือเขียนโค้ด หากมีความคลุมเครือ ต้องนำเสนอ interpretation หลายแบบแทนที่จะเลือกเองโดยปริยาย และหากมีแนวทางที่ง่ายกว่าให้โต้แย้งหรือเสนอทางเลือกนั้น
**หลักที่ 2: Simplicity First** กำหนดให้สร้างโค้ดในปริมาณขั้นต่ำที่แก้ปัญหาได้จริง ห้ามเพิ่มฟีเจอร์ที่ไม่ได้ถูกร้องขอ ห้ามสร้าง abstraction ที่ใช้เพียงครั้งเดียว และห้ามเพิ่ม error handling สำหรับ scenario ที่เป็นไปไม่ได้ โดยมี heuristic ว่าหากโค้ดที่เขียนไป 200 บรรทัดสามารถเขียนได้ด้วย 50 บรรทัด ให้เขียนใหม่
**หลักที่ 3: Surgical Changes** กำหนดขอบเขตการแก้ไขโค้ดให้แคบที่สุด คือแตะต้องเฉพาะส่วนที่เกี่ยวข้องกับ request จริง ๆ เท่านั้น ไม่แก้ style หรือ formatting ของโค้ดข้างเคียง ไม่ refactor ส่วนที่ไม่ได้อยู่ใน scope และหากพบ dead code ที่ไม่เกี่ยวข้อง ให้รายงานแต่ไม่ลบ
**หลักที่ 4: Goal-Driven Execution** เปลี่ยนวิธีการมองงานจาก imperative ("ทำสิ่งนี้") เป็น declarative ("งานสำเร็จเมื่อเงื่อนไขนี้เป็นจริง") โดยเน้นการเขียน test ก่อนแล้วค่อย implement และกำหนด success criteria ที่ตรวจสอบได้อย่างชัดเจน เพื่อให้โมเดลสามารถ loop ทำงานต่อเนื่องได้อย่างอัตโนมัติ
### วิธีการติดตั้ง
โปรเจกต์รองรับการติดตั้งสองรูปแบบหลัก **Option A** คือการติดตั้งในรูป Claude Code Plugin ซึ่งเป็นแนวทางที่แนะนำ เนื่องจาก skill จะถูก activate ข้ามทุก project โดยอัตโนมัติ ทำได้โดยรันคำสั่ง `/plugin marketplace add forrestchang/andrej-karpathy-skills` ตามด้วย `/plugin install andrej-karpathy-skills@karpathy-skills` ภายใน Claude Code session
**Option B** คือการคัดลอกไฟล์ `CLAUDE.md` เข้าสู่ root directory ของ project ที่ต้องการโดยตรง เหมาะสำหรับการใช้งานเฉพาะโปรเจกต์ หรือสำหรับ project ที่มี `CLAUDE.md` อยู่แล้วและต้องการ append เนื้อหาเพิ่ม
นอกจากนี้ยังรองรับ **Cursor IDE** โดยมี `.cursor/rules/karpathy-guidelines.mdc` ให้ใช้งานในรูปแบบ Cursor project rules เพื่อให้แนวทางเดียวกันนี้ทำงานได้บน AI coding agent ของ Cursor เช่นกัน
### บริบทในระบบนิเวศที่เกี่ยวข้อง
โปรเจกต์นี้อยู่ในกลุ่ม **AI coding agent optimization** ซึ่งเป็นสาขาที่กำลังขยายตัวอย่างรวดเร็วควบคู่กับการเติบโตของ tool อย่าง Claude Code, Cursor, GitHub Copilot, และ Aider ปัญหาที่ Karpathy ระบุนั้นเป็น **systemic failure mode** ที่นักพัฒนาหลายคนพบเจอ การที่ repository นี้ได้รับ star จำนวนมากในระยะเวลาอันสั้นสะท้อนให้เห็นว่า community มีความต้องการ **behavioral guardrails** สำหรับ LLM-powered coding tools อย่างเร่งด่วน
ในเชิงแนวคิด โปรเจกต์นี้เชื่อมโยงกับแนวคิดของ **CLAUDE.md as a memory layer** ซึ่ง Anthropic เองก็ส่งเสริมให้ใช้ไฟล์นี้เป็นพื้นที่จัดเก็บ project-specific context และ behavioral instruction การที่ forrestchang นำข้อสังเกตจาก Karpathy มา operationalize เป็น instruction set สั้น ๆ ที่ใช้ได้จริงทันที จึงเป็นตัวอย่างของ **prompt engineering ในเชิง practical** ที่มีประโยชน์ต่อนักพัฒนาในวงกว้าง และยังเป็นจุดเริ่มต้นที่ดีสำหรับผู้ต้องการปรับแต่ง behavioral guidelines ให้เหมาะสมกับ project หรือ organization ของตนเอง
