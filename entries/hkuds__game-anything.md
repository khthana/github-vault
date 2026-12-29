---
url: "https://github.com/HKUDS/Game-Anything"
displayName: "Game-Anything"
category: "Education"
tags:
  - "game-based-learning"
  - "game-development"
  - "coding-agents"
  - "agent-skills"
  - "reinforcement-learning"
summary: "ชุดเครื่องมือสำหรับให้ AI coding assistant สร้างเกมบน browser จากหัวข้อที่ต้องการเรียนรู้ โดยฝังความรู้ไว้ในกติกาของเกม พร้อมระบบตรวจสอบเกมและ environment สำหรับฝึก AI agent"
addedDate: "2026-12-29"
---

**Game-Anything** คือชุดเครื่องมือ open source สำหรับเปลี่ยนหัวข้อที่ต้องการเรียนรู้ให้เป็นเกมแบบ interactive โดยทำงานร่วมกับ **AI coding assistant** ผู้ใช้อธิบายเป้าหมายการเรียนรู้เป็นภาษาธรรมชาติ แล้ว assistant จะสร้างเกมบน browser ที่ฝังแนวคิดสำคัญไว้ในกติกา ผู้เล่นจึงต้องนำความรู้ไปใช้ตัดสินใจเพื่อเอาชนะ แทนการท่องจำหรือตอบ quiz นอกจากนี้ เกมยังใช้เป็น environment สำหรับฝึก **AI agent** ภายใต้กติกาเดียวกันได้

## ผู้พัฒนา

โปรเจกต์เผยแพร่โดยบัญชี GitHub **HKUDS** ภายใต้ **MIT License** และเปิดรับเกม component และการแก้ไขจากชุมชนผ่าน pull request

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

ระบบทำงานบน **Node.js** เป็นหลัก และใช้ **Python** สำหรับการวิเคราะห์เสียงและ Gymnasium โดยแบ่งเป็นส่วนสำคัญดังนี้

- **Specialist skills**: ความรู้เฉพาะด้านสำหรับ agent เช่น game design, งานภาพ, motion, เสียง, economy, level design และ debugging
- **`ga` CLI**: คำสั่งสำหรับสร้าง ตรวจสอบ และ package เกม รวมถึงรัน environment ของ agent และลงทะเบียน release
- **Kits**: style pack, genre template, engine template และ schema สำหรับกำหนด contract ของเกม
- **Agent API**: client สำหรับ JavaScript และ Python พร้อม baseline ได้แก่ random, greedy, Q-learning และ PPO
- **GameHub**: พื้นที่สำหรับเล่น แบ่งปัน และส่งเกมของชุมชน

ส่วนเหล่านี้ใช้ **harness** ร่วมกัน ซึ่งครอบคลุม runtime, เครื่องมือ production, การให้ feedback ด้านสื่อ และ evaluation นอกจากนี้ agent ยังเรียกใช้เครื่องมือผ่าน **MCP** ได้

## ฟีเจอร์หลัก

### การสร้างเกม

การสร้างเกมมีสองโหมดให้เลือกใช้ โหมด **Native** เริ่มจาก brief และโปรเจกต์เปล่า โดยให้ agent เลือกกติกา engine การควบคุม ภาพ และเสียงเอง ส่วนโหมด **Guided** ให้ผู้ใช้ตรวจ design, style และฉากแรกที่เล่นได้ร่วมกับ agent โดยอาจใช้ template และ style pack ทั้งสองโหมดใช้ระบบ capture, review และ verification ชุดเดียวกัน

agent สามารถค้นหา ดูตัวอย่าง และดัดแปลง component จากคลังของ GameHub รวมถึงเล่นเกมที่สร้างขึ้นเอง ตรวจภาพหน้าจอ และ replay ชุดการกระทำเดิมหลังแก้ไขได้

### การตรวจสอบคุณภาพ

คำสั่ง **`ga verify`** แยกการตรวจ package safety, playability, การ review โดยมนุษย์ และความสามารถเสริมออกจากกัน ส่วนการตรวจขั้นสูงแบ่งเป็นหกด้าน ได้แก่

- เกมเปิดและเล่นได้จริง
- ผู้เล่นใหม่เข้าใจว่าต้องทำอะไร
- ภาพสอดคล้องกับ style ที่เลือก
- เกมสนุกและสมดุล
- กติกาของความรู้ในหัวข้อนั้นเป็นตัวกำหนดผลลัพธ์
- replay ได้ผลสม่ำเสมอและใช้ฝึก agent ได้

### โปรเจกต์เกมเดิมและการเล่นหลายคน

คำสั่ง **`ga project`** ใช้พัฒนาและทดสอบโปรเจกต์ **Godot 4**, **Unity 6** และ **Unreal Engine 5** โดย preview, apply หรือ rollback การแก้ไขได้ ส่วน **`ga online`** สร้างเกมแบบ real-time หรือ turn-based ที่เล่นร่วมกันผ่าน LAN หรือ tunnel ชั่วคราวของ Cloudflare และ Pinggy โดยผู้เล่นที่ได้รับเชิญใช้เพียง browser

### การฝึกและทดลอง AI agent

คำสั่ง **`ga env`** และ **`ga arena`** ใช้รันเกมเป็น environment ของ agent และมีการรองรับ **PettingZoo** กับการรันหลาย environment ผ่าน `VecEnv` ส่วน **AGX** เป็นแพลตฟอร์มออนไลน์สำหรับส่ง agent เข้าแข่งขันใน arena และปรับกลยุทธ์จากผลการแข่งขัน ซึ่งต่างจาก GameHub ที่ผู้ใช้เป็นผู้เล่นเอง

## การติดตั้งและการใช้งาน

การติดตั้งต้องใช้ **Node.js 20.10 ขึ้นไป** และ npm โดยรันคำสั่งต่อไปนี้ใน folder ใหม่

```sh
npx --yes game-anything@latest init
```

คำสั่งนี้เตรียม dependency สำหรับ browser, Chromium, skills และการตั้งค่า host จากนั้นจึงเปิด workspace ใน coding assistant แล้วอธิบายเกมที่ต้องการ หากต้องการใช้การวิเคราะห์เสียงด้วย Python, Gymnasium และ FFmpeg ให้ติดตั้งเพิ่มด้วยคำสั่งนี้

```sh
npx --no-install game-anything setup .
```

การเปิด preview และตรวจสอบเกมใช้คำสั่งต่อไปนี้ โดย `my-game` คือ folder ของเกม

```sh
npx --no-install ga serve my-game
npx --no-install ga verify my-game
```

อีกทางเลือกหนึ่งคือ clone repository แล้วใช้ `scripts/install.sh` ติดตั้งลงใน workspace ซึ่งบน Windows ต้องรันผ่าน Git Bash หรือ WSL

## บริบทในระบบนิเวศ

Game-Anything ทำงานภายใน coding assistant ที่มีอยู่แล้ว โดยรองรับ Codex, Claude Code, WorkBuddy, Gemini CLI, Antigravity CLI, Cursor, OpenCode, DeepSeek Harness, GitHub Copilot และ nanobot ทุกเครื่องมือใช้สร้างเกมได้ แต่การ review อัตโนมัติและการทำหน้าที่เป็น model host รองรับเพียงบางเครื่องมือ

ในด้านการเรียนรู้ [DeepTutor](https://github.com/HKUDS/DeepTutor) เป็นทางเลือกที่ใช้แนวทาง AI tutor โดยเน้นการตอบคำถามจากเอกสาร การสร้างข้อสอบ และ learning path ส่วน Game-Anything ให้ผู้เรียนใช้ความรู้ผ่านการตัดสินใจในเกม

ในด้านการสร้างสื่อ interactive [Anthropic playground](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/playground) เป็น plugin ที่ให้ Claude สร้างเครื่องมือ HTML แบบไฟล์เดียวสำหรับปรับค่าและสำรวจแนวคิด ส่วน Game-Anything มุ่งสร้างเกมที่มีกติกาและผลลัพธ์ พร้อมกระบวนการทดสอบการเล่น