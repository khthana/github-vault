---
url: "https://github.com/awesome-selfhosted/awesome-selfhosted"
displayName: "Awesome-Selfhosted"
category: "Software & Dev Tools"
tags:
  - "awesome-list"
  - "self-hosted"
summary: "รายชื่อ Free Software ในรูปแบบ network services และ web applications ซึ่งสามารถติดตั้งและดำเนินการบน server ของตนเองได้ โดยไม่ต้องพึ่งพาบริการจากผู้ให้บริการ SaaS"
addedDate: "2026-05-23"
---

**Awesome-Selfhosted** คือ curated list ประเภท community-driven ที่รวบรวมรายชื่อ **Free Software** ในรูปแบบ network services และ web applications ซึ่งสามารถติดตั้งและดำเนินการบน server ของตนเองได้ โดยไม่ต้องพึ่งพาบริการจากผู้ให้บริการ SaaS (Software as a Service) ภายนอก แนวคิดที่เป็นแกนกลางของโปรเจกต์นี้คือ **self-hosting** ซึ่งหมายถึงการที่บุคคลหรือองค์กรเลือกที่จะเป็นผู้ควบคุม infrastructure และข้อมูลของตนเองอย่างสมบูรณ์ แทนที่จะส่งมอบการจัดการดังกล่าวให้กับ third-party cloud provider
โปรเจกต์นี้ดูแลโดย **awesome-selfhosted organization** บน GitHub ซึ่งเป็นกลุ่มผู้ร่วมพัฒนาอาสาสมัครจาก community โดยไม่มีบริษัทเชิงพาณิชย์ใดเป็นเจ้าของโดยตรง repository ดังกล่าวได้รับ **star มากกว่า 283,000** บน GitHub ซึ่งนับเป็นหนึ่งใน curated list ที่ได้รับความนิยมสูงสุดในแพลตฟอร์มดังกล่าว และมี fork อีกกว่า 13,000 รายการ แสดงให้เห็นถึงระดับการมีส่วนร่วมของ community ที่กว้างขวางมาก
### สถาปัตยกรรมและโครงสร้างของ Repository
โครงสร้างของ repository ประกอบด้วยไฟล์หลักสองส่วน ได้แก่ `README.md` ซึ่งเป็น **Markdown version** ที่เป็น legacy format สำหรับผู้ที่เข้าถึงผ่าน GitHub โดยตรง และ **HTML version** ที่เผยแพร่ผ่านเว็บไซต์ `awesome-selfhosted.net` ซึ่ง maintainers แนะนำให้ใช้เป็นช่องทางหลักเนื่องจากรองรับการ browse ตาม tag และ category ได้อย่างสะดวกกว่า นอกจากนี้ยังมีไฟล์ `non-free.md` แยกออกมาต่างหาก สำหรับซอฟต์แวร์ที่ไม่ได้อยู่ภายใต้ Free Software license
โปรเจกต์ยังแยก **data layer** ออกไปอยู่ใน repository ชื่อ `awesome-selfhosted-data` ซึ่งทำหน้าที่เก็บข้อมูลดิบและรัน GitHub Actions workflow สำหรับตรวจสอบ dead links และ unmaintained projects โดยอัตโนมัติ สะท้อนให้เห็นถึงการออกแบบที่แยก content จาก presentation อย่างชัดเจน
### ขอบเขตและการจำแนกหมวดหมู่
รายการซอฟต์แวร์ถูกจัดระเบียบออกเป็นหมวดหมู่ที่ครอบคลุมกว่า 80 categories โดยแต่ละ entry จะระบุชื่อโครงการ คำอธิบายสั้น ๆ license ประเภท (เช่น AGPL-3.0, MIT, GPL-3.0) และ **platform/stack** ที่รองรับ เช่น Docker, Nodejs, Python, Go, PHP, Java และอื่น ๆ
หมวดหมู่หลักที่ครอบคลุมได้แก่ Analytics, Automation, Backup, Blogging Platforms, **Communication** (แยกย่อยเป็น Email, IRC, SIP, Social Networks, Video Conferencing, XMPP), Content Management Systems (CMS), Customer Relationship Management (CRM), Database Management, DNS, Document Management, E-commerce, **Federated Identity & Authentication**, File Transfer & Synchronization, Generative Artificial Intelligence (GenAI), Groupware, Identity Management, Internet of Things (IoT), Knowledge Management Tools, Learning and Courses, Media Streaming, Monitoring & Status Pages, Note-taking, Password Managers, **Software Development** (ซึ่งแยกย่อยอีกหลายระดับ เช่น CI/CD, FaaS, Low Code, Project Management), Task Management, VPN, Web Servers และ Wikis เป็นต้น
แต่ละ entry อาจมีการระบุ **anti-feature** เพื่อเตือนผู้ใช้ถึงฟีเจอร์ที่อาจไม่พึงประสงค์ เช่น การผูกติดกับ upstream provider หรือการมี non-free dependencies ซ่อนอยู่
### เกณฑ์การคัดเลือกและมาตรฐาน
ซอฟต์แวร์ที่ปรากฏใน main list ต้องเป็น **Free Software** ตามนิยามของ Free Software Foundation นั่นคือต้องอยู่ภายใต้ license ที่เปิดให้ผู้ใช้มีสิทธิ์ใช้งาน ศึกษา แจกจ่าย และปรับปรุงซอฟต์แวร์ได้อย่างเสรี ซอฟต์แวร์ที่ไม่ผ่านเกณฑ์นี้แต่ยังมีประโยชน์จะถูกจัดไว้ใน `non-free.md` แทน นอกจากนี้ยังมีระบบ automated check สำหรับตรวจสอบว่าโครงการใดไม่มีการ update มาเป็นระยะเวลานาน โดยจะทำเครื่องหมาย `⚠` กำกับเพื่อแจ้งผู้อ่านว่าโครงการดังกล่าวอาจ **unmaintained**
### บริบทใน Ecosystem และความสำคัญ
Awesome-Selfhosted ถือเป็นส่วนหนึ่งของ **Awesome Lists** ecosystem ซึ่งริเริ่มโดย Sindre Sorhus ในฐานะ meta-collection ของ curated list บน GitHub โดยโปรเจกต์นี้โดดเด่นในแง่ขนาดและความครอบคลุมที่มากกว่า Awesome Lists ทั่วไป เนื่องจากเป็นทรัพยากรอ้างอิงหลักสำหรับ **self-hosting community** ซึ่งเติบโตอย่างมีนัยสำคัญนับตั้งแต่กระแส privacy-first และ digital sovereignty ขยายตัวมากขึ้นในช่วงหลายปีที่ผ่านมา
ในเชิงของ **digital sovereignty** โปรเจกต์นี้สอดรับกับแนวคิดที่ต้องการลดการพึ่งพา hyperscale cloud providers อย่าง Google, Microsoft, หรือ Meta โดยนำเสนอ self-hosted alternatives สำหรับบริการกระแสหลักแทบทุกประเภท เช่น Nextcloud แทน Google Drive, Gitea แทน GitHub, Matomo แทน Google Analytics, Bitwarden แทน LastPass หรือ Matrix/Element แทน Slack เป็นต้น
สำหรับนักวิจัยและผู้ปฏิบัติงานด้าน IT ในบริบทของสถาบันการศึกษาหรือองค์กร repository นี้มีประโยชน์อย่างยิ่งในฐานะ **technology radar** ที่ช่วย survey ซอฟต์แวร์ open source ที่สามารถนำมา deploy บน on-premise infrastructure ได้ โดยเฉพาะในกรณีที่องค์กรมีข้อกำหนดด้านความเป็นส่วนตัวของข้อมูลหรือนโยบาย data residency ที่เข้มงวด
### การมีส่วนร่วมและการดูแลรักษา
โปรเจกต์รับ **pull request** จาก community โดยมีแนวทางการ contribute ชัดเจน ซึ่งกำหนดรูปแบบการเพิ่ม entry ใหม่อย่างมีมาตรฐาน การบำรุงรักษาดำเนินการผ่าน GitHub Actions ที่ตรวจสอบ dead links และสถานะของโครงการโดยอัตโนมัติ ทำให้รายการมีความทันสมัยอยู่เสมอแม้จะครอบคลุมซอฟต์แวร์จำนวนมาก แหล่งทุนสนับสนุนโปรเจกต์ใช้ **Liberapay** ซึ่งเป็นแพลตฟอร์มบริจาคแบบ open source สอดคล้องกับอุดมการณ์ของโปรเจกต์โดยรวม
