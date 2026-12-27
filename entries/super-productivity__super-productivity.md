---
url: "https://github.com/super-productivity/super-productivity"
displayName: "Super Productivity"
category: "Claude :: Productivity"
tags:
  - "task-management"
  - "time-tracking"
  - "local-first"
  - "desktop-apps"
summary: "แอปพลิเคชันบริหารจัดการงานและติดตามเวลาแบบ Open Source"
addedDate: "2026-05-19"
---

**Super Productivity** คือแอปพลิเคชัน task management และ time tracking ขั้นสูงที่ออกแบบมาสำหรับนักพัฒนา, freelancer และมืออาชีพที่ต้องการควบคุมข้อมูลและกระบวนการทำงานของตนเองอย่างเต็มรูปแบบ โปรเจกต์นี้เผยแพร่ภายใต้ **MIT License** และมีให้ใช้งานฟรีตลอดไป โดยไม่มีรูปแบบ subscription หรือ freemium ใดๆ ปัจจุบันมี star บน GitHub มากกว่า 18,800 ดาว และผ่านการ release มากกว่า 361 เวอร์ชัน โดยเวอร์ชันล่าสุด (ณ เดือนเมษายน 2026) คือ **v18.2.8**
จุดเด่นที่สำคัญที่สุดของโปรเจกต์นี้คือแนวคิด **local-first** กล่าวคือ ข้อมูลทั้งหมดถูกเก็บไว้ในเครื่องผู้ใช้งาน ไม่มีการส่งข้อมูลไปยังเซิร์ฟเวอร์กลาง ไม่มีการสร้างบัญชีผู้ใช้ และไม่มีการเก็บ telemetry ใดๆ ทั้งสิ้น ซึ่งทำให้มันแตกต่างอย่างชัดเจนจากเครื่องมือ productivity กระแสหลักอย่าง Notion หรือ Asana
### ผู้พัฒนาและชุมชน
ผู้พัฒนาหลักคือ **Johannes Jo** (ชื่อบัญชี GitHub: johannesjo) ชาวเยอรมัน ซึ่งเริ่มต้นโปรเจกต์นี้ในฐานะ personal project และพัฒนาต่อเนื่องผ่านชุมชน open source ขนาดใหญ่ที่ช่วยกันสนับสนุนทั้งในรูปของ pull request, การแปลภาษา (14 ภาษา), การรายงาน bug และการสนับสนุนทางการเงินผ่าน GitHub Sponsors โปรเจกต์มี repository แยกสำหรับ community resources ในชื่อ `awesome-super-productivity` ซึ่งรวบรวมสิ่งที่ชุมชนสร้างขึ้น
### สถาปัตยกรรมและเทคโนโลยี
### Codebase เดียว หลาย Platform
หัวใจสำคัญทางสถาปัตยกรรมคือการใช้ **Angular** (เวอร์ชัน 20) เป็น framework หลักเพียงชุดเดียว แต่สามารถ deploy ออกไปได้สามแพลตฟอร์มที่แตกต่างกัน ได้แก่ Web (ในรูป **Progressive Web App** หรือ PWA), Desktop (ผ่าน **Electron**) และ Mobile (ผ่าน **Capacitor** บน Android และ iOS) กลยุทธ์นี้ช่วยลดต้นทุนการ maintain codebase หลายชุด โดยใช้ **platform detection constants** อย่าง `IS_ELECTRON`, `IS_ANDROID_WEB_VIEW` และ `IS_MOBILE` เพื่อควบคุมพฤติกรรมของแอปพลิเคชันในแต่ละสภาพแวดล้อมขณะ runtime
### State Management ด้วย NgRx
ระบบจัดการสถานะของแอปพลิเคชันถูกสร้างบน **NgRx** ซึ่งเป็นการนำ Redux pattern มาใช้บน Angular สิ่งที่น่าสนใจเป็นพิเศษคือการใช้ **NgRx EntityAdapter** สำหรับจัดการ entity อย่าง Task, Project และ Tag รวมถึงการออกแบบ **meta-reducer pattern** ที่ซับซ้อนเพื่อรองรับการอัปเดตข้อมูลข้ามหลาย feature พร้อมกันในการ dispatch action ครั้งเดียว (atomic cross-feature updates) นอกจากนี้ยังรองรับ **undo/redo** ผ่านกลไก state management ดังกล่าว
### Type Safety และ Plugin Architecture
โปรเจกต์ใช้ **TypeScript** ร่วมกับ **Typia** ซึ่งเป็น library สำหรับ runtime type validation เพื่อให้มั่นใจว่าข้อมูลที่ไหลผ่านระบบนั้นถูกต้องทั้งในระดับ compile-time และ runtime โดยเฉพาะอย่างยิ่งในส่วนของข้อมูลที่นำเข้าจาก external integration การจัดโครงสร้าง codebase ใช้แนวคิด **domain-driven modularization** โดยแต่ละ feature folder จะมี model, reducer และ service อยู่ในที่เดียวกัน นอกจากนี้ยังมี **plugin architecture** ที่อนุญาตให้บุคคลภายนอกพัฒนา extension ได้โดยไม่กระทบ core ของแอปพลิเคชัน
### การจัดเก็บและ Synchronization
ระบบ persistence ออกแบบตามแนวคิด local-first โดยมี **PfapiService** เป็น layer กลางในการจัดการข้อมูลซึ่งแยกส่วนการทำงานระหว่าง public config และ private config (เช่น credential ของ sync provider) อย่างชัดเจนเพื่อป้องกันการรั่วไหลของข้อมูลสำคัญเข้าสู่ main state tree การ synchronize ข้ามอุปกรณ์รองรับผ่าน **Dropbox API** และ **WebDAV** ซึ่ง WebDAV นั้นสามารถ self-host ได้ด้วย Docker Container ที่ผู้ใช้งานควบคุมเอง ในกรณีที่ deploy ผ่าน Docker นั้น `docker-entrypoint.sh` จะอ่าน environment variable มาสร้างไฟล์ `sync-config-default-override.json` เพื่อ pre-populate การตั้งค่า WebDAV โดยอัตโนมัติ
### Build System
ระบบ build ใช้ **Angular CLI** เป็นศูนย์กลาง โดยมี build configuration หลายชุดใน `angular.json` ได้แก่ `production`, `productionWeb`, `stage` และ `stageWeb` เพื่อ optimize output สำหรับแต่ละ platform ส่วน mobile build ใช้ **Fastlane** สำหรับ Android และ **Capacitor** เป็นสะพานเชื่อม native functionality สัดส่วนภาษาใน codebase ประกอบด้วย **TypeScript 91.1%**, **HTML 3.3%**, **SCSS 2.2%**, **JavaScript 1.3%** และ **Kotlin 1.1%** (สำหรับ Android native components)
### ฟีเจอร์หลัก
### Task Management ขั้นสูง
Super Productivity รองรับการจัดการงานในรูปแบบลำดับชั้น (hierarchical) ด้วย **sub-tasks**, **projects** และ **tags** พร้อม color coding ผู้ใช้สามารถแนบ **notes**, ไฟล์ และ **project-level bookmarks** ซึ่งสามารถชี้ไปยัง URL, ไฟล์ หรือแม้แต่ command ได้
### Timeboxing และ Time Tracking
ฟีเจอร์ **timeboxing** ช่วยให้ผู้ใช้กำหนดกรอบเวลาสำหรับแต่ละ task ล่วงหน้า ขณะที่ time tracking ช่วยบันทึกเวลาจริงที่ใช้ไป จากข้อมูลเหล่านี้สามารถสร้าง **timesheet** และ work summary เพื่อส่งออกไปยังระบบ time tracking ของบริษัทได้ นอกจากนี้ยังมี **Pomodoro timer** และ **Flowtime/Flowmodoro** mode ให้เลือกใช้ตามสไตล์การทำงาน
### Habit และ Well-being Features
โปรเจกต์ให้ความสำคัญกับสุขภาพของผู้ใช้งานด้วย **break reminder** ที่แจ้งเตือนเมื่อถึงเวลาพัก, **anti-procrastination feature** และการเก็บ **personal metrics** เพื่อวิเคราะห์พฤติกรรมการทำงานของตนเอง
### External Integrations
Super Productivity สามารถเชื่อมต่อกับ issue tracker และ project management ระบบหลายตัว ได้แก่ **Jira**, **Trello**, **GitHub**, **GitLab**, **Gitea**, **OpenProject**, **Linear**, **ClickUp** และ **Azure DevOps** โดยสามารถ auto-import tasks ที่ถูก assign ให้ผู้ใช้, สร้าง work log อัตโนมัติ และรับการแจ้งเตือนเมื่อมีการเปลี่ยนแปลง นอกจากนี้ยังมีการรองรับ **CalDAV** สำหรับนำ task จาก calendar มาแสดงในแอปพลิเคชัน
### การติดตั้งและ Deployment
Super Productivity ให้ทางเลือกการติดตั้งที่หลากหลายอย่างมาก สำหรับ **Linux** สามารถติดตั้งผ่าน **Flathub** หรือ **Snap Store** สำหรับ **Windows** มีให้ดาวน์โหลดจาก **Microsoft Store** หรือ GitHub Releases โดย binary สำหรับ Windows ผ่านการ **code signing** จาก SignPath.io เพื่อความน่าเชื่อถือ สำหรับ **Android** มีทั้งบน **Google Play Store** และ **F-Droid** (สำหรับผู้ที่ต้องการหลีกเลี่ยง proprietary services) และสำหรับ **iOS** มีบน **App Store**
ผู้ที่ต้องการ self-host สามารถใช้ **Docker** ด้วยคำสั่งเพียงไม่กี่บรรทัด โดยมี `Dockerfile` และ `docker-compose.yaml` พร้อมใช้งานในตัว repository หากต้องการทดสอบโดยไม่ติดตั้ง สามารถเข้าใช้งาน **Web App** ได้ที่ `app.super-productivity.com` แม้ว่าเวอร์ชัน web จะมีข้อจำกัดในส่วนของ idle time tracking ซึ่งต้องติดตั้ง **Chrome Extension** เพิ่มเติม
สำหรับนักพัฒนาที่ต้องการ run development server ใช้ขั้นตอนมาตรฐานของ Angular:
bash
`git clone https://github.com/super-productivity/super-productivity.git<br>cd super-productivity<br>npm install<br>npm start`
### บริบทในระบบนิเวศ (Ecosystem)
Super Productivity วางตัวอยู่ในกลุ่ม **local-first productivity software** ร่วมกับแอปพลิเคชันอย่าง Obsidian และ Logseq ซึ่งแนวคิด local-first นี้กำลังได้รับความสนใจมากขึ้นเรื่อยๆ เนื่องจากความกังวลด้าน privacy และการพึ่งพา cloud service ของบุคคลที่สาม จุดที่ทำให้โปรเจกต์นี้โดดเด่นในระบบนิเวศคือการเชื่อมต่อกับ **developer toolchain** ได้โดยตรง โดยเฉพาะ GitHub, GitLab และ Jira ซึ่งทำให้นักพัฒนาซอฟต์แวร์สามารถรวม workflow ของ issue tracker เข้ากับ personal time tracking ได้โดยไม่ต้องสลับเครื่องมือ
**Plugin system** ที่เปิดกว้างยังทำให้โปรเจกต์นี้มีศักยภาพในการขยายตัวเป็น platform สำหรับ productivity tools ที่กว้างกว่าแค่ to-do list ทั่วไป ประกอบกับ community repository `awesome-super-productivity` ที่รวบรวม integration และ workflow ที่ชุมชนสร้างขึ้น ทำให้ ecosystem รอบๆ โปรเจกต์นี้เติบโตอย่างต่อเนื่อง
โดยรวมแล้ว Super Productivity แสดงให้เห็นว่าแอปพลิเคชัน productivity ที่ซับซ้อนในระดับ enterprise สามารถสร้างและ maintain ได้ด้วยทีมขนาดเล็กโดยใช้ open source model ตราบใดที่มีการออกแบบสถาปัตยกรรมที่แข็งแกร่งและชุมชนผู้ใช้ที่มีส่วนร่วมอย่างแข็งขัน
