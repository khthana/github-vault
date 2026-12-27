---
url: "https://github.com/millionco/react-doctor"
displayName: "React Doctor"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "react"
  - "static-analysis"
  - "code-quality"
  - "cli"
summary: "เครื่องมือ static analysis แบบ command-line ที่ออกแบบมาเพื่อวินิจฉัยและรายงานปัญหาด้านคุณภาพของ codebase ที่พัฒนาด้วย React โดยเฉพาะ"
addedDate: "2026-05-31"
---

**React Doctor** คือเครื่องมือ static analysis แบบ command-line ที่ออกแบบมาเพื่อวินิจฉัยและรายงานปัญหาด้านคุณภาพของ codebase ที่พัฒนาด้วย React โดยเฉพาะ แนวคิดหลักของโปรเจกต์คือการเปรียบ codebase เสมือน "ผู้ป่วย" ที่ต้องได้รับการตรวจวินิจฉัย (diagnose) แล้วรับ **health score** ตั้งแต่ 0 ถึง 100 พร้อมรายการปัญหาที่สามารถนำไปแก้ไขได้ทันที description ของ repository ปัจจุบันระบุว่า "Your agent writes bad React. This catches it." สะท้อนให้เห็นว่าโปรเจกต์นี้ถูกออกแบบมาโดยตรงเพื่อรองรับยุคของ AI coding agent ที่สร้าง React code โดยอัตโนมัติ แต่อาจมีคุณภาพต่ำกว่ามาตรฐาน
### ผู้พัฒนาและต้นกำเนิด
React Doctor ถูกพัฒนาโดย Aiden Bai ผู้สร้าง Million.js ซึ่งเป็น library สำหรับเพิ่มประสิทธิภาพ React rendering โปรเจกต์อยู่ภายใต้องค์กร **Million Software, Inc.** (millionco) บน GitHub เผยแพร่สู่สาธารณะในเดือนกุมภาพันธ์ 2026 และได้รับความสนใจอย่างรวดเร็ว สะสมได้กว่า 6,000 GitHub stars และมียอดดาวน์โหลดจาก npm หลักหมื่นครั้งต่อสัปดาห์ ณ ปัจจุบัน repository มี star มากกว่า 5,400 และ fork มากกว่า 170 รายการ โดย codebase เขียนด้วย **TypeScript** เป็นหลักในสัดส่วนกว่า 98% [FireupFireup](https://fireup.pro/news/react-doctor-cli-auditing-for-react-projects)
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
โครงสร้างของ repository จัดในรูปแบบ **pnpm monorepo** ประกอบด้วย packages หลักคือ `packages/react-doctor` ซึ่งเป็น CLI และ core library, `skills/react-doctor` ซึ่งเก็บ SKILL.md สำหรับ coding agent, และ `.ami/skills` ซึ่งเก็บ skills เสริมอย่างเช่น animation-best-practices และ remotion-best-practices ไฟล์ `action.yml` ในระดับ root ทำให้โปรเจกต์ทั้งหมดพร้อมใช้งานเป็น **GitHub Action** ได้โดยตรง
เครื่องยนต์การวิเคราะห์แบ่งออกเป็นสองส่วนที่ทำงานแบบ **parallel** ส่วนแรกคือ **Lint pass** ที่ขับเคลื่อนด้วย **Oxlint** ซึ่งเป็น linter ที่เขียนด้วยภาษา Rust Oxlint สามารถประมวลผล source code หลักหมื่นบรรทัดได้ภายในเวลาเป็นมิลลิวินาที ซึ่งเร็วพอที่จะรันได้ทุก pull request โดยไม่เพิ่ม latency ให้กับ CI/CD pipeline อย่างมีนัยสำคัญ ส่วนที่สองคือ **Dead code pass** ที่ขับเคลื่อนด้วย **Knip** ซึ่งทำหน้าที่ตรวจหา unused files, exports, types, และ duplicates ทั้ง Oxlint และ Knip รันพร้อมกัน จากนั้นผลลัพธ์จะถูก merge เข้าด้วยกันก่อนคำนวณ weighted score โดย error มีน้ำหนักมากกว่า warning [Fireup](https://fireup.pro/news/react-doctor-cli-auditing-for-react-projects)[Repo Explainer](https://repo-explainer.com/millionco/react-doctor)
rule set ของ React Doctor ถูก publish เป็น plugin ทั้งในรูปแบบ oxlint plugin และ ESLint plugin แยกออกจากกัน ทำให้สามารถนำ lint rules ไปใช้ใน workflow ที่มีอยู่แล้วได้โดยไม่ต้องติดตั้ง CLI ทั้งหมด นอกจากนี้ เครื่องมือยังรับ config จากไฟล์ `.oxlintrc.json` หรือ `.eslintrc` ที่มีอยู่แล้วในโปรเจกต์มาประกอบการตัดสินใจ ระบบสร้างโดยใช้ **tsdown** เป็น bundler และ **Vitest** เป็น test runner [GitHub](https://github.com/millionco/react-doctor?cmid=3eeb9e72-8e9f-4665-9b7f-7bf93f9045b9)
### ฟีเจอร์หลัก
ฟีเจอร์เด่นที่สุดคือ **framework detection** ที่ทำงานอัตโนมัติ React Doctor สามารถตรวจจับ framework ที่โปรเจกต์ใช้ เช่น Next.js, Vite, Remix รวมถึง React version และการมี React Compiler จากนั้นจะ toggle กฎที่เกี่ยวข้องให้อัตโนมัติ โดยไม่ต้องกำหนดค่าเพิ่มเติม
ระบบ scoring แบ่งระดับความรุนแรงออกเป็นสามชั้น คือ 75 ขึ้นไปถือว่า "Great", 50–74 คือ "Needs work", และต่ำกว่า 50 ถือว่า "Critical" ครอบคลุม rule มากกว่า 60 รายการในหมวดหมู่ได้แก่ state & effects, performance, architecture, bundle size, security, correctness, accessibility และ framework-specific สำหรับ Next.js และ React Native [GitHub](https://github.com/millionco/react-doctor/tree/main/packages/react-doctor)
**Diff mode** เป็นฟีเจอร์สำคัญในบริบท CI/CD โดยสามารถระบุ base branch เพื่อให้สแกนเฉพาะไฟล์ที่เปลี่ยนแปลงในแต่ละ pull request แทนที่จะสแกน codebase ทั้งหมดในทุกครั้ง
**Agent Skill integration** ถือเป็นมิติที่โดดเด่นที่สุดของโปรเจกต์ React Doctor สามารถตรวจจับ agent environment ที่กำลังทำงานอยู่ แล้วนำเสนอเส้นทางในการ package React rules ให้กลายเป็น skill ที่ใช้งานได้กับ coding agent เช่น Cursor และ Claude Code โดย layer `.ami/skills` ทำหน้าที่แปลง static rules ให้กลายเป็น reusable guidance สำหรับ coding agent รองรับ coding agent มากกว่า 50 ตัว รวมถึง Cursor, Claude Code, GitHub Copilot และ Windsurf ซึ่งสามารถกำหนดค่าให้ agent รัน React Doctor อัตโนมัติหลังจากสร้าง code แล้ว review diagnostics และ apply fixes ก่อน commit [Repo Explainer](https://repo-explainer.com/millionco/react-doctor)[byteiota](https://byteiota.com/react-doctor-tutorial-fix-ai-generated-react-code-quality/)
**Node.js API** เปิดให้ใช้งานเชิงโปรแกรมผ่าน function `diagnose()` ซึ่ง return object ที่ประกอบด้วย `score`, `diagnostics` (array ของ Diagnostic objects ที่มี filePath, plugin, rule, severity, message, help, line, column, category), และ `project` สำหรับข้อมูล framework ที่ตรวจพบ
### การติดตั้งและการใช้งาน
สำหรับการใช้งานทั่วไปไม่จำเป็นต้องติดตั้งเพิ่มเติม เพียงรันคำสั่งต่อไปนี้ที่ root ของโปรเจกต์
`npx -y react-doctor@latest .`
เพื่อสอน coding agent ให้รู้จัก best practice rules ทั้งหมด ใช้ script ติดตั้ง skill
`curl -fsSL https://react.doctor/install-skill.sh | bash`
สำหรับการผสานเข้ากับ GitHub Actions ในรูปแบบ pull request guard
yaml
- ` uses: actions/checkout@v5<br> with: fetch-depth: 0 uses: millionco/reactdoctor@main<br> with: diff: main<br> github-token: ${{ secrets.GITHUB_TOKEN }}`
เมื่อกำหนด `github-token` ในบริบท pull request event, React Doctor จะสแกนเฉพาะไฟล์ที่เปลี่ยนแปลง, แสดง inline annotations บนโค้ด, block การ merge หาก error-level findings ถูกพบ และอัปเดต sticky PR comment ที่แสดง score และ issue summary สำหรับการพัฒนาต่อ codebase สามารถ clone และ build ด้วย pnpm ดังนี้ [github](https://github.com/millionco/react-doctor)
`git clone https://github.com/millionco/react-doctor<br>cd react-doctor<br>pnpm install<br>pnpm -r run build`
ไฟล์ config `react-doctor.config.json` รองรับการ ignore rules เฉพาะ, exclude file patterns ด้วย glob syntax และปิด/เปิด lint หรือ dead code pass ได้อิสระต่อกัน โดย CLI flags จะ override config เสมอ
### บริบทในระบบนิเวศที่เกี่ยวข้อง
React Doctor ถือกำเนิดขึ้นในบริบทของ **agentic coding** ที่ AI coding agent เช่น Claude Code, Cursor, GitHub Copilot กลายเป็นส่วนสำคัญของ development workflow สมัยใหม่ ปัญหาที่โปรเจกต์นี้พยายามแก้ไขคือ code ที่ถูกสร้างโดย AI มักผ่าน linter ทั่วไปได้แต่ยังมีปัญหาเชิง React-specific ที่ลึกกว่า เช่น anti-pattern ด้าน state management, การใช้ hook ที่ไม่มีประสิทธิภาพ หรือ architecture ที่ทำให้ bundle size ใหญ่โดยไม่จำเป็น
ในด้านการเปรียบเทียบกับเครื่องมืออื่น ขณะที่ ESLint เป็น general-purpose linter ที่ต้องกำหนดค่าเอง React Doctor เป็น opinionated และ React-specific โดยรวม rule มากกว่า 60 รายการที่ตั้งค่ามาแล้ว ครอบคลุม performance patterns, architectural quality, bundle size, และ dead code รวมถึง auto-detect framework โดยไม่ต้องกำหนดค่า [Fireup](https://fireup.pro/news/react-doctor-cli-auditing-for-react-projects)
โปรเจกต์ยังมีส่วนเสริมในระบบนิเวศ ได้แก่ `netlify-plugin-react-doctor` สำหรับการผสานกับ Netlify deployment pipeline และ `react-doctor-benchmarks` สำหรับ performance testing ซึ่งสะท้อนให้เห็นว่า Million Software, Inc. มองโปรเจกต์นี้เป็นแพลตฟอร์มระยะยาว ไม่ใช่เพียง utility เดี่ยว leaderboard สาธารณะที่แสดงผลคะแนนของ open-source projects ชื่อดัง เช่น tldraw (84), excalidraw (84), supabase (69) และ sentry (64) ยังทำหน้าที่เป็นมาตรฐานอ้างอิง (benchmark) ให้ทีมพัฒนาสามารถเทียบเคียงคุณภาพ codebase ของตนเองกับโปรเจกต์ที่ได้รับการยอมรับในวงการได้




