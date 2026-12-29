---
url: "https://github.com/jolehuit/clother"
displayName: "Clother"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "model-providers"
  - "cli"
summary: "CLI  ที่ใช้งาน Claude Code ร่วมกับ LLM provider หลายรายพร้อมกัน"
addedDate: "2026-05-19"
---

**Clother** คือ Command-Line Interface (CLI) tool ที่ถูกพัฒนาขึ้นเพื่อแก้ปัญหาเฉพาะหน้าของนักพัฒนาที่ใช้งาน **Claude Code** ร่วมกับ LLM provider หลายรายพร้อมกัน ชื่อโปรเจกต์มาจากการผสมคำระหว่าง "Claude" กับ "other" ซึ่งสื่อถึงเจตนาของเครื่องมือได้ตรงไปตรงมา คือการทำให้ Claude Code สามารถทำงานกับ provider อื่นนอกเหนือจาก Anthropic native ได้อย่างราบรื่น โปรเจกต์นี้เผยแพร่ภายใต้ **MIT License** โดยผู้ใช้นาม **jolehuit** บน GitHub และมี contributors ร่วมจากชุมชน open-source หลายราย repository นี้มีจำนวน star มากกว่า 283 ดาว และมี release ที่เสถียรถึง version **v3.0.0** แล้ว (ณ มีนาคม 2026)
### ปัญหาที่โปรเจกต์แก้ไข
โดยทั่วไปแล้ว การสลับ provider ของ Claude Code ต้องอาศัยการกำหนดค่า environment variables อาทิ `ANTHROPIC_BASE_URL` และ `ANTHROPIC_AUTH_TOKEN` ด้วยตนเอง รวมถึงการเขียน launcher script แยกสำหรับแต่ละ provider ซึ่งเป็นกระบวนการที่ซ้ำซ้อน เสี่ยงต่อการเกิด configuration error และยากต่อการจัดการในระยะยาว Clother แก้ปัญหานี้ด้วยการรวมการจัดการ provider ทั้งหมดไว้ใน binary เดียว และสร้าง **profile-based launcher system** ที่เรียกใช้งานได้ด้วยคำสั่งสั้นๆ เพียงคำสั่งเดียว
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
Clother เขียนด้วยภาษา **Go** เป็นหลัก (96.4% ของ codebase) โดยมี Shell script เพิ่มเติมอีกประมาณ 3.6% ที่ใช้สำหรับ installation flow โปรเจกต์นี้ compile ลงเป็น **single Go binary** ซึ่งมีข้อดีด้าน portability และ performance อย่างมีนัยสำคัญ เมื่อติดตั้งแล้ว installer จะสร้าง **symlink** ชุดหนึ่งในรูปแบบ `clother-<provider>` ภายใน bin directory ของผู้ใช้ เมื่อเรียกใช้งาน binary จะทำการ resolve ชื่อตนเองจาก invocation name เพื่อระบุว่า user ต้องการใช้ provider ใด จากนั้นโหลด configuration และ secrets ที่จัดเก็บใน `~/.local/share/clother/secrets.env` (ด้วยสิทธิ์ `chmod 600`) แล้วจึง set environment variables ที่จำเป็นก่อนส่งต่อการทำงานให้แก่ Claude binary ตัวจริง
กลไกดังกล่าวมีความเรียบง่ายและชาญฉลาดในเวลาเดียวกัน กล่าวคือ Clother ไม่ได้เป็น wrapper หรือ proxy ที่นั่งกลางระหว่าง user กับ model แต่ทำหน้าที่เป็น **environment configurator** ที่ขณะ runtime จะ set ค่า เช่น `ANTHROPIC_BASE_URL` และ `ANTHROPIC_AUTH_TOKEN` ตาม provider ที่เลือก แล้วส่งต่อ argument ทั้งหมดไปยัง Claude CLI โดยตรงผ่าน `exec`
### ฟีเจอร์หลัก
ฟีเจอร์ที่โดดเด่นที่สุดของ Clother คือ **provider switching** ซึ่งรองรับ provider ครอบคลุมหลายกลุ่ม ได้แก่ cloud providers อย่าง Z.AI (GLM-5), Kimi (kimi-k2.5), MiniMax, DeepSeek, Moonshot AI, Alibaba Coding Plan และ Xiaomi MiMo รวมถึง **China-specific endpoints** สำหรับ providers ที่มี API endpoint แยกต่างหากในประเทศจีน เช่น `clother-zai-cn`, `clother-alibaba-cn` และ `clother-ve` (Volcengine) นอกจากนี้ยังรองรับ **OpenRouter** ซึ่งเป็น gateway ที่รวม model มากกว่า 100 รายการไว้ในที่เดียว รวมทั้ง **local backends** อย่าง Ollama, LM Studio และ llama.cpp สำหรับการรัน model บน hardware ของตนเองโดยไม่ต้องใช้ API key
ฟีเจอร์สำคัญอีกประการหนึ่งคือ **session resume compatibility** กล่าวคือ Claude Code มีระบบ `--resume <session-id>` เพื่อต่อการทำงานของ session เดิม Clother รักษาความเข้ากันได้ของฟีเจอร์นี้แม้ในกรณีที่สลับ provider อยู่ตลอดเวลา และยังจัดการ edge case ที่ซับซ้อน เช่น การ resume session จาก non-Claude provider เข้าสู่ Claude native ซึ่ง Clother จะทำการ sanitize "thinking blocks" ที่ไม่เข้ากันชั่วคราว ก่อน restore ไฟล์ session คืนหลังจาก launch เสร็จสิ้น นอกจากนี้ยังรองรับ **`--yolo`**** flag** ซึ่งเป็น shorthand สำหรับ `--dangerously-skip-permissions` เพื่อ skip permission prompts ระหว่าง agentic task
### โครงสร้าง Repository
โครงสร้าง codebase แบ่งออกเป็น `cmd/clother` ซึ่งเป็น entry point ของ Go binary, `internal` สำหรับ internal packages, `scripts` สำหรับ installation scripts และ `docs` สำหรับเอกสารและ assets อย่างไฟล์ logo และ demo GIF
### การติดตั้งและการใช้งาน
การติดตั้งใช้สองขั้นตอนหลัก คือติดตั้ง **Claude Code CLI** ก่อน แล้วจึงติดตั้ง Clother ผ่าน install script ที่ดึงจาก raw GitHub ผ่าน `curl` โดย installer จะวาง binary และ symlinks ไว้ใน `~/bin` (macOS) หรือ `~/.local/bin` (Linux ตามมาตรฐาน XDG) และสามารถ override ตำแหน่งได้ผ่าน `--bin-dir` flag หรือ environment variable `CLOTHER_BIN`
หลังติดตั้ง ผู้ใช้สามารถเรียกใช้ provider ได้ทันทีด้วยรูปแบบ `clother-<provider>` เช่น `clother-native` สำหรับ Anthropic subscription ของตนเอง หรือ `clother-deepseek` สำหรับ DeepSeek API การกำหนดค่า provider ทำผ่าน `clother config [provider]` และสามารถตรวจสอบสถานะด้วย `clother status` หรือทดสอบ connectivity ด้วย `clother test` การ update ทำได้ด้วยคำสั่ง `clother install` ซึ่ง update binary in-place พร้อม refresh launchers ทั้งหมดในคราวเดียว
สำหรับการใช้งานใน **VS Code** ผ่าน Claude Code extension (version 2.6 ขึ้นไป) สามารถ set `claudeProcessWrapper` setting ให้ชี้ไปยัง full path ของ launcher ที่ต้องการ เช่น `/Users/yourname/bin/clother-zai` ซึ่งทำให้ IDE ใช้ provider ที่กำหนดโดยอัตโนมัติ
### บริบทใน Ecosystem ที่เกี่ยวข้อง
Clother ตั้งอยู่ใน ecosystem ของ **agentic coding tools** ที่กำลังขยายตัวอย่างรวดเร็ว โดยเฉพาะอย่างยิ่งกลุ่มที่สร้างบน Anthropic-compatible API ความน่าสนใจของ Clother อยู่ที่การ exploit ข้อเท็จจริงที่ว่า provider หลายรายอย่าง Z.AI, Kimi, Alibaba รวมถึง OpenRouter ต่างก็ implement **Anthropic Messages API format** ซึ่งทำให้ Claude Code สามารถคุยกับ model เหล่านี้ได้โดยตรง หาก set endpoint และ token ให้ถูกต้อง Clother ทำหน้าที่เป็น **abstraction layer** ที่ซ่อนความซับซ้อนนี้ไว้ทั้งหมด
ในบริบทที่ตลาด LLM เติบโตเร็ว ทำให้นักพัฒนาต้องการความยืดหยุ่นในการเลือกใช้ model ตาม cost, capability หรือ latency requirement Clother ตอบโจทย์นี้ได้โดยตรง โดยเฉพาะสำหรับ developer ที่ต้องการสลับระหว่างการใช้ **Claude native subscription** ในบางงาน และ **cheaper third-party provider** อย่าง DeepSeek หรือ Qwen ในงานอื่น หรือสำหรับผู้ที่ต้องการทดสอบ model หลายตัวใน workflow เดียวกัน
