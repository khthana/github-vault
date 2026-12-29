---
url: "https://github.com/jitsucom/jitsu"
displayName: "Jitsu"
category: "Data & Machine Learning"
tags:
  - "data-pipelines"
  - "self-hosted"
summary: "Data Integration Platform"
addedDate: "2026-04-19"
---

## Jitsu คืออะไร
Jitsu เป็น open-source data ingestion engine ที่ทำหน้าที่เก็บข้อมูลพฤติกรรมผู้ใช้จากเว็บไซต์หรือแอปพลิเคชัน แล้วส่งต่อไปยังฐานข้อมูลขนาดใหญ่ที่เรียกว่า Data Warehouse แบบอัตโนมัติ ตัว Jitsu วางตำแหน่งตัวเองเป็นทางเลือก open-source แทนที่ Segment ซึ่งเป็น Customer Data Platform แบบเสียค่าบริการรายเดือน โดยบริษัทผู้พัฒนาเคยผ่านโปรแกรม Y Combinator รุ่น S20 และ repository บน GitHub มี Star ประมาณ 4,600
สิ่งที่ Jitsu ทำได้คือการ capture events ต่าง ๆ ที่เกิดขึ้นบนแอปพลิเคชัน เช่น การกดปุ่ม การเข้าหน้าเว็บ หรือการซื้อสินค้า แล้ว stream ข้อมูลเหล่านั้นไปยัง Data Warehouse ปลายทางแบบ real-time รองรับปลายทางหลายตัว ได้แก่ ClickHouse, BigQuery, Snowflake, Redshift, PostgreSQL และ MySQL สถาปัตยกรรมภายในของ Jitsu ใช้ Bulker เป็นแกนหลัก ซึ่งเป็น open-source data warehouse ingestion engine ที่สามารถแยกไปใช้งานแบบ standalone ได้เช่นกัน
การติดตั้ง Jitsu ทำได้ผ่าน Docker Compose โดย clone repository แล้วรันคำสั่งไม่กี่บรรทัด สำหรับผู้ที่ไม่ต้องการติดตั้งเอง ก็มีเวอร์ชัน Cloud ที่ให้ใช้งานฟรีถึง 200,000 events ต่อเดือน พร้อม ClickHouse instance ฟรี Jitsu จึงเหมาะกับทีม data engineering ที่ต้องการ event tracking และ data pipeline แบบ self-hosted โดยสามารถปรับแต่งระบบได้เต็มที่เพราะเป็น open-source ภายใต้ MIT License
---
## Jitsu เก็บข้อมูลจากไหนได้บ้าง
Jitsu เก็บข้อมูลได้จากสองช่องทางหลัก
**ช่องทางที่ 1 — Event Tracking แบบ real-time**
ช่องทางแรกคือการฝัง SDK ลงในเว็บไซต์หรือแอปพลิเคชันโดยตรง เพื่อจับพฤติกรรมผู้ใช้แบบทันทีที่เกิดขึ้น เช่น การคลิก การเข้าหน้าเว็บ การกรอกฟอร์ม หรือการทำธุรกรรม SDK ที่ให้มามีหลายรูปแบบ ทั้ง JavaScript สำหรับฝั่ง browser และ NPM package ที่ทำงานแบบ isomorphic ใช้ได้ทั้งฝั่ง client และ server-side Node.js ข้อมูลที่เก็บได้จะถูก stream ไปยัง Data Warehouse ปลายทางแบบ real-time โดยไม่ต้องรอ batch processing
**ช่องทางที่ 2 — Connectors สำหรับดึงข้อมูลจากแหล่งภายนอกแบบ batch**
ช่องทางที่สองคือการดึงข้อมูลจากบริการภายนอกผ่านระบบ Connectors โดย Jitsu รองรับ Airbyte connectors, Singer taps และ connectors ภายในของตัวเอง รวมทั้งหมด 308 ตัว ซึ่งถือเป็น connector library ขนาดใหญ่มาก
ตัวอย่างแหล่งข้อมูลที่ดึงได้ แบ่งตามประเภทดังนี้ ด้าน marketing และ analytics ได้แก่ Google Analytics, Facebook Marketing, Amazon Advertising และ Mailchimp ด้านการเงินและการชำระเงิน ได้แก่ Stripe และ Shopify ด้านเครื่องมือทำงาน ได้แก่ Asana, Looker และ BambooHR ส่วนด้านฐานข้อมูลและ data stores ได้แก่ PostgreSQL, MySQL, Microsoft SQL Server, Redis, Firebase และ MongoDB
การทำงานแบบนี้ทำให้ Jitsu สามารถทำหน้าที่เป็นศูนย์กลางของ data pipeline ได้ครบวงจร ทั้งการรับข้อมูล event ที่เกิดขึ้นจริงบนแอปพลิเคชัน และการดึงข้อมูลจากบริการต่าง ๆ ที่องค์กรใช้งานอยู่แล้วมารวมไว้ใน Data Warehouse เดียวกัน เพื่อให้ทีม data สามารถวิเคราะห์ข้อมูลจากทุกแหล่งได้อย่างเป็นระบบ
