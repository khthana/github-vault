---
url: "https://github.com/VoltAgent/awesome-design-md"
displayName: "awesome-design-md"
category: "Claude :: Design & UI/UX"
tags:
  - "design-systems"
  - "design-md"
  - "awesome-list"
  - "coding-agents"
summary: "คลังรวบรวมไฟล์ DESIGN.md"
addedDate: "2026-05-19"
---

**awesome-design-md** คือ curated collection หรือคลังรวบรวมไฟล์ **DESIGN.md** ที่สกัดมาจาก design system ของเว็บไซต์ชื่อดังจำนวน 31 แห่ง จัดการภายใต้ organization **VoltAgent** บน GitHub โดย contributor หลักคือ **Necati Özmen** นักพัฒนาที่เป็นหนึ่งในทีมของ VoltAgent ซึ่งเป็น framework สำหรับสร้าง AI agent ที่รู้จักกันในวงการ agentic AI
แนวคิดของโปรเจกต์นี้ตั้งอยู่บนข้อเท็จจริงที่ว่า **AI coding agent** อย่าง Claude Code, Cursor, GitHub Copilot และเครื่องมือประเภทเดียวกัน สามารถอ่านและตีความ plain-text ได้อย่างมีประสิทธิภาพสูงกว่าการอ่าน design token ในรูปแบบ JSON หรือไฟล์ export จาก Figma ดังนั้น DESIGN.md ในรูปแบบ Markdown จึงกลายเป็นสื่อกลางที่เหมาะสมที่สุดสำหรับการสื่อสาร visual design system ไปยัง agent
### ที่มาและบริบทของแนวคิด DESIGN.md
**DESIGN.md** เป็น concept ที่ริเริ่มโดย **Google Stitch** ซึ่งเป็น AI design tool ที่ Google เปิดตัวในช่วงปี 2025 แนวคิดหลักคือการนิยามภาษาการออกแบบของโปรเจกต์ในรูปแบบ plain-text Markdown เพียงไฟล์เดียว โดยไม่ต้องพึ่งพาเครื่องมือพิเศษใดๆ เพื่อให้ AI agent เข้าใจแนวทางการสร้าง UI ได้ทันที สิ่งนี้มีความคล้ายคลึงกับ convention ของไฟล์ **AGENTS.md** ที่ใช้บอก coding agent ว่าควร build โปรเจกต์อย่างไร กล่าวคือ AGENTS.md บอก "วิธีสร้าง" ส่วน DESIGN.md บอก "วิธีที่ UI ควรมองเห็น"
awesome-design-md ขยายแนวคิดนี้โดยรวบรวมไฟล์ DESIGN.md ที่สร้างจากการวิเคราะห์ CSS และ visual identity ที่เปิดเผยต่อสาธารณะของเว็บไซต์ต้นแบบระดับโลก ทำให้นักพัฒนาไม่ต้องเริ่มต้นเขียน DESIGN.md จากศูนย์ แต่สามารถหยิบ design language ของแบรนด์ที่ต้องการและนำไปใช้กับโปรเจกต์ของตนได้ทันที
### โครงสร้างของ Repository และรูปแบบไฟล์
Repository มีโครงสร้างตรงไปตรงมา โดยทุกเว็บไซต์จะถูกเก็บในโฟลเดอร์ภายใต้ `design-md/` โดยแต่ละโฟลเดอร์ประกอบด้วยสามไฟล์ได้แก่ **DESIGN.md** ซึ่งเป็นเอกสารหลักที่ agent จะอ่าน, **preview.html** ซึ่งเป็น self-contained HTML file สำหรับดู visual catalog ในโหมด light, และ **preview-dark.html** สำหรับโหมด dark ทั้งสอง preview file เป็น inline CSS ที่ไม่มี external dependency นอกจาก Google Fonts เพื่อให้เปิดได้ในทุกสภาพแวดล้อม
แต่ละ **DESIGN.md** ต้องมีครบ 9 sections ตามมาตรฐานของ Stitch ได้แก่ **Visual Theme & Atmosphere** ซึ่งอธิบาย mood และ design philosophy, **Color Palette & Roles** ที่ระบุ semantic name พร้อม hex value และ functional role ของแต่ละสี, **Typography Rules** ที่แสดง full hierarchy table ครอบคลุม size, weight, line-height และ letter-spacing, **Component Stylings** ที่อธิบาย button, card, input และ navigation รวมถึง hover/focus state และ transition timing, **Layout Principles** สำหรับ spacing scale และ grid system, **Depth & Elevation** สำหรับ shadow system และ surface hierarchy, **Do's and Don'ts** ที่บอก design guardrail และ anti-pattern, **Responsive Behavior** ที่ระบุ breakpoint และ touch target, และสุดท้ายคือ **Agent Prompt Guide** ที่รวบรวม ready-to-use prompt สำหรับให้ agent ใช้งานได้ทันที
### คลัง Design System ที่รวบรวม
ไฟล์ทั้ง 31 ชุดในคลังครอบคลุม 5 หมวดหมู่หลัก หมวด **AI & Machine Learning** ประกอบด้วย design ของ Claude (Anthropic), Cohere, Minimax, Mistral AI, Ollama, OpenCode AI, Replicate, RunwayML, Together AI, VoltAgent และ xAI หมวด **Developer Tools & Platforms** รวม Cursor, Expo, Linear, Lovable, Mintlify, Sentry, Supabase, Vercel และ Zapier หมวด **Infrastructure & Cloud** มี ClickHouse, Composio, HashiCorp, Sanity และ Stripe หมวด **Design & Productivity** มี Figma และ Notion และหมวด **Enterprise & Consumer** มี Apple, IBM, NVIDIA และ Uber
การเลือกรวบรวม design ของแบรนด์เหล่านี้สะท้อนให้เห็นว่าโปรเจกต์มุ่งเน้นไปที่กลุ่มนักพัฒนาและบริษัทเทคโนโลยีที่มี visual identity เด่นชัดและเป็นที่รู้จักในวงการ ซึ่งเป็นโจทย์ที่ผู้ใช้มักต้องการสร้าง UI ที่ "ดูคล้าย" แบรนด์เหล่านั้น
### วิธีการใช้งาน
กระบวนการใช้งานมีความเรียบง่ายโดยเจตนา ขั้นตอนแรกคือ copy ไฟล์ `DESIGN.md` ของเว็บไซต์ที่ต้องการไปวางที่ project root จากนั้นเพียงบอก AI coding agent ว่า "build a page using DESIGN.md" หรือ "generate a dashboard that follows DESIGN.md" เป็นต้น agent จะอ่านไฟล์ดังกล่าวและสร้าง UI ที่สอดคล้องกับ design language ที่ระบุไว้ได้โดยอัตโนมัติ ไม่มีขั้นตอน installation, dependency, หรือ configuration ใดๆ เพราะทุกอย่างอยู่ในรูปแบบ text ล้วน
### มาตรฐานคุณภาพสำหรับ Contribution
โปรเจกต์มี quality bar ที่กำหนดชัดเจนสำหรับผู้ที่ต้องการ contribute ได้แก่ ทุก hex value ต้องมี semantic name และ functional role ประกอบ, การอธิบาย atmosphere ต้องมีความ evocative และ specific ไม่ใช่คำทั่วไปอย่าง "clean and modern", typography table ต้องครบถ้วนรวมถึง code font และ small label, และที่สำคัญคือต้องอธิบาย **"why" ไม่ใช่แค่ "what"** กล่าวคือต้องให้เหตุผลเชิงการออกแบบ ไม่ใช่เพียงแค่แจกแจง token เพราะ agent จะเข้าใจบริบทได้ดีขึ้นเมื่อทราบว่าเหตุใด design decision นั้นจึงถูกนำมาใช้
### บริบทใน Ecosystem ของ Agentic AI
โปรเจกต์นี้อยู่ในกระแสที่กว้างขึ้นของการพัฒนา **agentic development workflow** ซึ่ง plain-text conventions กลายเป็นภาษากลางระหว่างนักพัฒนาและ AI agent เทียบได้กับ pattern เดียวกันกับ `CLAUDE.md`, `AGENTS.md`, หรือ `cursor-rules` ที่ระบุ development behavior แต่ DESIGN.md เน้นมิติ visual โดยเฉพาะ
ความเชื่อมโยงกับ **VoltAgent framework** มีนัยสำคัญ เนื่องจาก VoltAgent เป็น TypeScript-based agent framework ที่สร้างขึ้นเพื่อช่วยนักพัฒนาสร้าง AI agent ได้ง่ายขึ้น การที่ awesome-design-md อยู่ภายใต้ organization เดียวกันบ่งชี้ว่ามีแผนการ integration ระหว่าง design context กับ agentic workflow ในอนาคต นอกจากนี้ ความสำเร็จของ **Google Stitch** ในการกำหนด DESIGN.md เป็นมาตรฐานเปิด ทำให้ ecosystem รอบแนวคิดนี้เติบโตอย่างรวดเร็ว สะท้อนจากยอด star ที่ขยายตัวอย่างมีนัยสำคัญในช่วงเวลาสั้น
repository นี้จัดเผยแพร่ภายใต้ **MIT License** โดยระบุชัดเจนว่าไฟล์ที่รวบรวมมาถูกสกัดจาก publicly visible CSS values และไม่ได้อ้างสิทธิ์ความเป็นเจ้าของ visual identity ของแบรนด์ใดๆ ทั้งสิ้น
