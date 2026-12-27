---
url: "https://github.com/Dimillian/CodexSkillManager"
displayName: "Codex Skill Manager"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "codex"
  - "macos"
  - "desktop-apps"
summary: "macOS จัดการ \"skills\" ที่ใช้งานร่วมกับ AI coding agent"
addedDate: "2026-05-19"
---

**Codex Skill Manager** คือ native macOS application ที่พัฒนาด้วย **SwiftUI** โดยมีวัตถุประสงค์หลักในการจัดการ "skills" ที่ใช้งานร่วมกับ AI coding agent สองรายการ ได้แก่ **Codex CLI** ของ OpenAI และ **Claude Code** ของ Anthropic โดย "skill" ในบริบทนี้หมายถึงไฟล์ Markdown ที่มีชื่อ `SKILL.md` ซึ่งทำหน้าที่เป็นชุดคำสั่งหรือ best practice ที่ AI agent จะอ่านและนำไปใช้เป็นแนวทางในการทำงานกับ codebase ประเภทต่าง ๆ เช่น วิธีสร้างไฟล์ Word Document, วิธีออกแบบ frontend component, หรือวิธีแปลเอกสารทางเทคนิค
โปรเจกต์นี้ได้รับความสนใจจากชุมชนในระดับสูง โดยมียอด star บน GitHub เกิน **1,000 รายการ** และถูก fork กว่า 62 ครั้ง นับเป็นหลักฐานที่สะท้อนถึงความต้องการที่แท้จริงของนักพัฒนาในการจัดการ AI skill เหล่านี้ผ่าน GUI แทนการจัดการด้วย command line โดยตรง
### ผู้พัฒนา
ผู้พัฒนาคือ **Dimillian** หรือ Thomas Ricouard นักพัฒนาชาวฝรั่งเศสที่เป็นที่รู้จักในชุมชน iOS/macOS open source โดยเฉพาะในฐานะผู้สร้าง **IceCubes** ซึ่งเป็น open-source Mastodon client บน iOS ที่ได้รับความนิยมอย่างกว้างขวาง ผลงานของ Dimillian มักมีลักษณะร่วมกัน คือใช้ SwiftUI อย่างเต็มรูปแบบ ไม่ยึดติดกับ Xcode project format แบบดั้งเดิม และให้ความสำคัญกับ idiomatic Swift อย่างเคร่งครัด
### สถาปัตยกรรมและเทคโนโลยี
### Build System
จุดที่น่าสนใจที่สุดในแง่สถาปัตยกรรมคือการที่โปรเจกต์นี้ **ไม่ใช้ Xcode project file (.xcodeproj หรือ .xcworkspace) เลย** แต่ใช้ **Swift Package Manager (SwiftPM)** เป็น build system เพียงอย่างเดียว ซึ่งทำให้ codebase มีความสะอาดและ portable มากกว่าการใช้ Xcode project ตามปกติ ผู้ต้องการ build โปรเจกต์นี้จึงสามารถทำได้ด้วย command `swift build` หรือ `swift run CodexSkillManager` โดยไม่จำเป็นต้องเปิด Xcode
### Platform Requirements
โปรเจกต์กำหนด target platform เป็น **macOS 15+** (ตามที่ระบุใน Package.swift) อย่างไรก็ดี README ล่าสุดระบุว่าต้องการ **macOS 26** ซึ่งสอดคล้องกับการใช้ **Swift 6.2** ที่ยังอยู่ในช่วง development สิ่งนี้บ่งชี้ว่าผู้พัฒนาเลือกใช้ bleeding-edge Swift toolchain เพื่อเข้าถึง concurrency features ล่าสุด
### External Dependencies
โปรเจกต์อาศัย dependency ภายนอกเพียงสองรายการ ได้แก่
**swift-markdown-ui** โดย Gonzalo Rodríguez-Villar ทำหน้าที่ render เนื้อหา Markdown ภายใน SwiftUI view ซึ่งจำเป็นสำหรับการแสดงผล `SKILL.md` แต่ละไฟล์พร้อม inline reference preview อย่างถูกต้อง
**Sparkle** คือ framework มาตรฐานของระบบนิเวศ macOS สำหรับการทำ **auto-update** ช่วยให้แอปพลิเคชันสามารถตรวจสอบและดาวน์โหลดเวอร์ชันใหม่ได้โดยอัตโนมัติผ่านกลไก appcast XML
### Swift Concurrency
ใน Package.swift จะพบ compiler flags ที่น่าสนใจ ได้แก่ `-default-isolation MainActor` และ `-strict-concurrency=complete` ซึ่งแสดงให้เห็นว่าโปรเจกต์นี้บังคับใช้ **Swift 6 strict concurrency model** อย่างเต็มรูปแบบ การตั้งค่า `MainActor` เป็น default isolation หมายความว่า UI logic ทั้งหมดถูก guarantee ให้ทำงานบน main thread โดย compiler ซึ่งเป็น pattern ที่เหมาะสมสำหรับ SwiftUI application
### โครงสร้าง Source Code
แอปพลิเคชันมีโครงสร้างที่กระชับ ประกอบด้วย entry point ที่ `CodexSkillManagerApp.swift` พร้อม dependency injection, `SkillStore.swift` ที่รับผิดชอบการโหลด skill และอ่านเนื้อหา `SKILL.md`, และ view layer ที่แบ่งเป็น `SkillSplitView.swift` (เป็น shell ของ NavigationSplitView) กับ `SkillDetailView.swift` (สำหรับ render Markdown)
UI หลักเป็น **NavigationSplitView** แบบสองคอลัมน์ ซึ่งเป็น pattern มาตรฐานของ macOS โดยคอลัมน์ซ้ายเป็น sidebar แสดงรายการ skill และคอลัมน์ขวาเป็น detail view ที่ render เนื้อหา Markdown
### ฟีเจอร์หลัก
แอปพลิเคชันสามารถสแกน skill ที่ติดตั้งในเครื่องจากสามตำแหน่ง ได้แก่ `~/.codex/skills`, `~/.codex/skills/public`, และ `~/.claude/skills` ซึ่งครอบคลุมทั้ง Codex CLI และ Claude Code ในคราวเดียว ผู้ใช้สามารถ import skill ใหม่ได้จาก folder หรือ zip archive และลบ skill ที่ไม่ต้องการออกจาก sidebar
ฟีเจอร์ที่มีคุณค่าสูงสำหรับผู้ใช้งาน คือการผนวกรวมกับ **Clawdhub** ซึ่งเป็น remote skill catalog ที่ผู้ใช้สามารถค้นหาและดูรายการ skill ล่าสุดที่ชุมชนสร้างขึ้น พร้อมข้อมูล author ของแต่ละ skill จากนั้นดาวน์โหลด skill ที่ต้องการลงสู่ Codex หรือ Claude Code หรือทั้งสองโปรแกรมพร้อมกัน รวมถึงมี **visual tags** แสดงสถานะการติดตั้งและ version ของแต่ละ skill
### การติดตั้งและ Build
สำหรับการใช้งานแบบนักพัฒนาที่ต้องการ build และรันโดยตรง สามารถใช้ `swift build` และ `swift run CodexSkillManager` โดย repository ต้องการ Swift 6.2 และ macOS 26
สำหรับการ package เป็น distributable `.app` bundle ผู้พัฒนาได้เตรียม shell script ไว้ใน directory `Scripts/` ครบชุด ได้แก่ `compile_and_run.sh` สำหรับ adhoc signing และรันในเครื่อง, `package_app.sh` สำหรับสร้าง `.app` bundle, `sign-and-notarize.sh` สำหรับ code signing และ notarization ผ่าน App Store Connect API, และ `make_appcast.sh` สำหรับสร้าง Sparkle appcast entry เพื่อรองรับ auto-update
กระบวนการ release ใช้ **Conventional Commits** เป็น commit message format, GitHub Releases สำหรับ distribution, และ `appcast.xml` ที่ commit ลงใน repository เองเพื่อทำหน้าที่เป็น update feed สำหรับ Sparkle
### บริบทใน Ecosystem ที่เกี่ยวข้อง
โปรเจกต์นี้ดำรงอยู่ในจุดตัดของระบบนิเวศ AI coding agent ที่กำลังเติบโตอย่างรวดเร็ว ทั้ง Codex CLI และ Claude Code ต่างสนับสนุนแนวคิดของ "skill" ในรูปแบบ `SKILL.md` ซึ่งเป็นไฟล์ที่ agent จะอ่านเมื่อเริ่มทำงานเพื่อรับรู้ context เฉพาะของงานนั้น เช่น ข้อกำหนดด้านการออกแบบ, pattern ที่ต้องปฏิบัติตาม, หรือเครื่องมือที่ใช้ในโปรเจกต์ จำนวน skill ที่นักพัฒนาต้องบริหารจัดการจึงอาจเพิ่มขึ้นอย่างรวดเร็ว
**Clawdhub** ทำหน้าที่เป็น community marketplace สำหรับ skill เหล่านี้ ทำให้เกิด ecosystem ของการแบ่งปัน skill ในลักษณะเดียวกับ package registry แต่ในบริบทของ AI agent instructions
Codex Skill Manager จึงเป็น **GUI layer** ที่อยู่ด้านบนของ ecosystem นี้ มีบทบาทเทียบเคียงกับ package manager client เช่น Homebrew Cask หรือ App Store ในแง่ที่ช่วยให้ผู้ใช้ค้นหา, ติดตั้ง, และบริหารจัดการ "packages" (ซึ่งในกรณีนี้คือ AI skill) ได้ผ่าน interface ที่เข้าถึงง่ายและเป็น native macOS อย่างสมบูรณ์
