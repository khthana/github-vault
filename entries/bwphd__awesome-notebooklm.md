---
url: "https://github.com/bwPhD/awesome-notebookLM"
displayName: "Awesome NotebookLM Templates"
category: "Design & UI/UX"
tags:
  - "presentations"
  - "prompts"
  - "notebooklm"
  - "awesome-list"
summary: "คลัง prompt สำหรับสั่งให้ NotebookLM สร้าง slide ตามสไตล์การออกแบบที่กำหนด จัดกลุ่มตามแนวการออกแบบ พร้อมภาพตัวอย่าง ใช้แปลง paper บันทึก หรือ transcript เป็น slide สำหรับนำเสนอ"
addedDate: "2026-12-30"
---

**Awesome NotebookLM Templates** คือคลังรวม **prompt** สำหรับสั่งให้ **NotebookLM** สร้าง slide ในสไตล์การออกแบบที่กำหนดไว้ล่วงหน้า จุดประสงค์คือการแปลง paper บันทึก transcript หรือความคิดที่ยังไม่เป็นระเบียบ ให้เป็นชุด slide ที่มีโครงสร้างชัดเจนและพร้อมนำเสนอ แต่ละสไตล์มีข้อความ prompt ฉบับเต็มและภาพตัวอย่าง slide ประกอบ

## ผู้จัดทำ

คลังนี้เผยแพร่โดยบัญชี GitHub **bwPhD** ภายใต้สัญญาอนุญาต **CC BY 4.0** โดย README ระบุว่า prompt คัดมาจาก Note, WeChat, บล็อก, RED และ Twitter/X และผ่านการใช้งานจริงมาแล้ว

prompt ส่วนใหญ่มีที่มากำกับไว้ เป็นบัญชีหรือโพสต์บน X และบทความบน Note เช่น งานของ Kawai และ yoshifujidesign ส่วน Neo-Retro Dev Deck และ Anti-Gravity / Artifact Deck ไม่ได้ระบุที่มา

## เนื้อหาและการจัดหมวด

สารบัญใน README แบ่งสไตล์ออกเป็น 6 หมวด

- **Editorial & Business:** Modern Newspaper, Sharp-edged Minimalism, Yellow × Black Editorial, Black × Orange Creative Agency และแบบข้อความน้อยสำหรับงานสัมมนา
- **Pop, Youth & Street:** Manga, Magazine, Pink Street-style และ Digital / Neo / Pop
- **Typography / Font-driven:** Mincho × Handwritten Mix
- **Artistic & Avant-Garde:** Royal Blue × Red Watercolor, Classic / Pop (Sculpture × Vaporwave) และ Tech / Art / Neon
- **Professional / Product / Premium:** Studio / Mockup / Premium
- **Sports & High-energy:** Sports / Athletic / Energy

นอกจากนี้ยังมีอีกสองสไตล์ที่อยู่ในเนื้อหาแต่ไม่ปรากฏในสารบัญ **Neo-Retro Dev Deck** ใช้ภาพ pixel art กรอบสีดำหนา และพื้นหลังกระดาษกราฟ ให้ความรู้สึกแบบคู่มือคอมพิวเตอร์ยุค 90 ส่วน **Anti-Gravity / Artifact Deck** เน้นพื้นหลังสีขาว พื้นที่ว่าง และ gradient จาง ๆ ในแนวเอกสารผลิตภัณฑ์ AI

ความละเอียดของ prompt แตกต่างกันตามสไตล์ โดยมีสามรูปแบบหลัก

- **ข้อความสั้น** ระบุเพียงสีพื้นหลัง สีตัวอักษร ชนิดฟอนต์ และลักษณะภาพ เช่น Black × Orange, Pink Street-style และแบบสำหรับงานสัมมนา
- **คำสั่งแบบแบ่งหัวข้อ** กำหนดสี ตัวอักษร การจัดวาง และสิ่งที่ต้องหลีกเลี่ยง ได้แก่ Modern Newspaper, Magazine, Neo-Retro Dev Deck และ Anti-Gravity
- **design spec แบบ YAML** กำหนดโทน สี และ typography ของทั้งชุด พร้อมรายการ layout สำหรับ slide แต่ละประเภท เช่น หน้าปก timeline แผนภูมิ และการเปรียบเทียบ พบใน Sharp-edged Minimalism, Studio / Mockup / Premium และ Digital / Neo / Pop เป็นต้น

ตัว prompt เขียนเป็นภาษาอังกฤษ แต่หลายรายการกำหนดให้ข้อความบน slide เป็น **ภาษาญี่ปุ่น** คู่กับภาษาอังกฤษ เช่น Modern Newspaper, Sharp-edged Minimalism และ Anti-Gravity ส่วน prompt ของ Mincho × Handwritten Mix มีข้อความเดียวกับ Yellow × Black Editorial ต่างกันเฉพาะภาพตัวอย่าง

## เหมาะกับใคร

README ระบุกลุ่มเป้าหมายไว้สามกลุ่ม ได้แก่ **นักวิจัย ผู้ก่อตั้งธุรกิจ และนักออกแบบ** ที่ต้องการให้ NotebookLM สร้าง slide ซึ่งมีทิศทางการออกแบบชัดเจนและสม่ำเสมอ สไตล์ที่รวบรวมไว้มีตั้งแต่แบบเรียบสำหรับงานสัมมนาและงานธุรกิจ ไปจนถึงแบบที่เน้นภาพและสีสันจัดจ้าน

## บริบทในระบบนิเวศ

คลังนี้เป็นชุดข้อความสำหรับใช้กับ NotebookLM และมีทางเลือกในงานสร้าง slide ดังนี้

- [Awesome NotebookLM Prompts](https://github.com/serenakeyitan/awesome-notebookLM-prompts) เป็นคลัง prompt สำหรับ NotebookLM เช่นเดียวกัน และมีสไตล์ส่วนใหญ่ตรงกัน โดยมี Deformed Flat Persona ซึ่งไม่มีในคลังนี้ ขณะที่คลังนี้มี Neo-Retro Dev Deck และ Anti-Gravity / Artifact Deck เพิ่มเข้ามา
- [guizang-ppt-skill](https://github.com/op7418/guizang-ppt-skill) เป็น skill สำหรับ AI coding agent ที่สร้าง presentation deck เป็นไฟล์ HTML ไฟล์เดียวในสไตล์นิตยสาร โดยเลือกจาก layout และ theme ที่เตรียมไว้ แทนการใช้ prompt กับ NotebookLM