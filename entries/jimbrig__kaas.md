---
url: "https://github.com/jimbrig/KaaS"
displayName: "KaaS - Knowledge as a Service"
category: "Knowledge & Memory"
tags:
  - "obsidian"
  - "knowledge-management"
summary: "Obsidian vault"
addedDate: "2026-04-19"
---

## KaaS คืออะไร
KaaS ย่อมาจาก Knowledge as a Service เป็น Obsidian vault แบบ open-source ที่ Jimmy Briggs สร้างขึ้นเพื่อเป็น "สมองที่สอง" (Second Brain) ของตัวเอง และเปิดให้สาธารณชนเข้าถึงได้ Repository มี Star ประมาณ 34 และ Fork ประมาณ 2 เผยแพร่ภายใต้เวอร์ชัน v0.0.1 และมีเว็บไซต์ที่ deploy แล้วที่ kaas.jimbrig.com
เพื่อให้เข้าใจตัวโปรเจกต์นี้ ควรรู้จัก Obsidian ก่อน Obsidian เป็นแอปพลิเคชันจดบันทึกที่ทำงานกับไฟล์ Markdown บนเครื่องของผู้ใช้ จุดเด่นคือระบบ wiki-links ที่เชื่อมโยงบันทึกต่าง ๆ เข้าด้วยกันเป็นเครือข่ายความรู้ ทำให้ผู้ใช้สามารถสร้างความสัมพันธ์ระหว่างไอเดียจากสาขาต่าง ๆ ได้อย่างอิสระ คำว่า "vault" หมายถึงโฟลเดอร์ที่เก็บบันทึกทั้งหมดไว้ด้วยกัน
KaaS จึงเป็นการนำ vault ส่วนตัวมาเผยแพร่เป็นแหล่งความรู้สาธารณะ สามารถเปิดใน Obsidian ได้โดยตรงผ่าน URI Schema หรืออ่านผ่านเว็บไซต์ที่ deploy ด้วย MkDocs
---
## แนวคิดการจัดระเบียบ
โครงสร้างของ KaaS ใช้แนวคิด Zettelkasten ร่วมกับระบบ P.A.R.A. ซึ่งเป็นวิธีจัดระเบียบข้อมูลที่ได้รับความนิยมในวงการ Personal Knowledge Management (PKM)
หัวใจของการจัดระเบียบคือสิ่งที่เรียกว่า Maps of Content หรือ MOC ผู้พัฒนาเปรียบเทียบว่า หาก vault นี้คือสมอง MOC ก็คือ synapses ที่เชื่อมต่อ neurotransmitters เข้าด้วยกัน MOC ทำหน้าที่เป็นบันทึกแม่บทที่รวบรวมลิงก์ไปยังบันทึกย่อยที่เกี่ยวข้องในหัวข้อเดียวกัน ทำให้สามารถนำทางผ่านเครือข่ายความรู้ได้อย่างเป็นระบบ
เนื้อหาใน vault ครอบคลุมหลากหลายสาขา จากข้อมูลที่ปรากฏใน repository มีเนื้อหาเกี่ยวกับ data warehousing (เช่น Kimball Group, dimensional modeling, ELT pipeline architecture), actuarial science (experience studies), data science, Python (Flask, SQLAlchemy), GTD (Getting Things Done) methodology, P.A.R.A. system รวมถึง highlights จากบทความและหนังสือที่อ่านผ่าน Readwise
โครงสร้างโฟลเดอร์แบ่งออกเป็นส่วนหลัก ๆ ได้แก่ 0-Slipbox สำหรับบันทึกแบบ Zettelkasten ที่เป็นหน่วยความคิดอิสระ, 2-Areas สำหรับพื้นที่รับผิดชอบที่ดูแลอย่างต่อเนื่อง (ซึ่งรวมถึง MOCs และ Mindsweeps) และ 3-Resources สำหรับทรัพยากรอ้างอิงต่าง ๆ รวมถึง highlights จาก Readwise
---
## สถาปัตยกรรมการเผยแพร่
จุดเด่นทางเทคนิคของ KaaS คือระบบ publishing ที่ออกแบบมาเพื่อแก้ปัญหาความไม่เข้ากันระหว่าง Obsidian กับ GitHub และเว็บไซต์สาธารณะ โดยใช้ระบบ 3 branches ดังนี้
**develop** เป็น branch ที่ Jimmy ใช้ทำงานจริงใน Obsidian ซึ่งจะ sync อัตโนมัติ บันทึกใน branch นี้ใช้ wiki-links แบบ Obsidian (เช่น \[\[ชื่อบันทึก\]\]) ซึ่งเป็นรูปแบบที่ Obsidian เข้าใจแต่ GitHub ไม่สามารถ render ได้
**main** เป็น branch ที่แสดงบน GitHub โดยเนื้อหาเหมือนกับ develop แต่ wiki-links ทั้งหมดถูกแปลงเป็น GitHub markdown links ด้วย Obsidian-Export ซึ่งเป็น library ที่เขียนด้วย Rust นอกจากนี้ไฟล์ _README.md ก็ถูกแปลงเป็น README.md เพื่อให้ GitHub แสดงผลได้ถูกต้อง
**gh-pages** เป็น branch สำหรับเว็บไซต์สาธารณะที่ deploy ด้วย MkDocs โดยใช้ธีม Material for MkDocs ที่รองรับทั้ง light mode และ dark mode ลิงก์ในเวอร์ชันเว็บถูกแปลงด้วย mkdocs-roamlinks plugin ที่ทำให้ wiki-links ของ Obsidian ทำงานได้ใน MkDocs
กระบวนการทั้งหมดนี้ถูก automate ผ่าน GitHub Actions ทำให้เมื่อ Jimmy แก้ไขบันทึกใน Obsidian บน branch develop ระบบจะแปลงลิงก์และ deploy ขึ้นทั้ง GitHub และเว็บไซต์โดยอัตโนมัติ
---
## ปรัชญาของระบบจดบันทึก
ใน vault นี้มีบันทึกเกี่ยวกับเป้าหมายของระบบจดบันทึกที่ Jimmy ยึดถือ ซึ่งสรุปได้ว่า ระบบจดบันทึกที่ดีควรเก็บข้อมูลแทนสมองเพื่อให้สมองทำงานอื่นที่มีประโยชน์มากกว่า ควรช่วยเชื่อมโยงไอเดียจากสาขาต่าง ๆ เข้าด้วยกัน และควรช่วยให้ผู้ใช้ประมวลผลและปรับปรุงบันทึกอยู่เสมอ เพราะบันทึกไม่ใช่สิ่งที่เขียนครั้งเดียวแล้วจบ แต่ต้องถูกปรับปรุงเรื่อย ๆ ตามความเข้าใจที่ลึกซึ้งขึ้น
---
## ความสำคัญในฐานะ Reference Architecture
KaaS มีคุณค่าไม่เพียงแต่ในฐานะแหล่งความรู้ แต่ยังเป็น reference architecture สำหรับผู้ที่ต้องการสร้างระบบ PKM แบบ open-source ที่เผยแพร่ได้ทั้งบน GitHub และเว็บไซต์ การแก้ปัญหาเรื่องการแปลง wiki-links ระหว่าง Obsidian, GitHub markdown และ MkDocs ผ่าน automation pipeline เป็นปัญหาที่ผู้ใช้ Obsidian จำนวนมากพบเจอเมื่อต้องการ publish vault ของตน KaaS จึงเป็นตัวอย่างที่ดีของวิธีจัดการปัญหานี้ด้วย GitHub Actions, Obsidian-Export และ mkdocs-roamlinks
