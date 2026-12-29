---
url: "https://github.com/deepjyoti30/downloader-cli"
displayName: "downloader-cli"
category: "Software & Dev Tools"
tags:
  - "cli"
  - "file-tools"
summary: "A simple downloader written in Python with an awesome customizable progressbar."
addedDate: "2026-04-19"
---

## downloader-cli คืออะไร
downloader-cli เป็นเครื่องมือดาวน์โหลดไฟล์แบบ command-line ที่เขียนด้วย Python โดยมีจุดเด่นที่ progress bar ที่ปรับแต่งได้สูง ทั้งสี ไอคอน และรูปแบบการแสดงผล พัฒนาโดย Deepjyoti Barman (GitHub: deepjyoti30) ซึ่งเป็นนักพัฒนาที่สร้างเครื่องมือ command-line สำหรับ Linux หลายตัว เช่น ytmdl (ดาวน์โหลดเพลงจาก YouTube พร้อม metadata), QuickWall (จัดการ wallpaper) และ startpage (หน้าเริ่มต้นสำหรับเบราว์เซอร์) Repository มี Star ประมาณ 360 และ Fork ประมาณ 24 เวอร์ชันล่าสุดคือ 0.3.3 เผยแพร่ภายใต้ MIT License และถูกบรรจุอยู่ใน Gentoo Linux packages อย่างเป็นทางการด้วย
downloader-cli ถูกออกแบบให้ใช้งานได้ทั้ง 2 รูปแบบ คือเป็น command-line tool สำหรับผู้ใช้ทั่วไปที่ต้องการดาวน์โหลดไฟล์จาก terminal และเป็น Python library สำหรับนักพัฒนาที่ต้องการฝังฟังก์ชันดาวน์โหลดพร้อม progress bar เข้าไปในแอปพลิเคชันของตัวเอง ตัวอย่างเช่น ytmdl ของผู้พัฒนาคนเดียวกันก็ใช้ downloader-cli เป็น dependency สำหรับแสดง progress bar ขณะดาวน์โหลดเพลง
---
## การใช้งานแบบ Command-Line
เมื่อใช้เป็น command-line tool คำสั่งหลักคือ dw ตามด้วย URL ของไฟล์ที่ต้องการดาวน์โหลด และอาจระบุ target filepath สำหรับบันทึกไฟล์ หากระบุเป็น directory ที่มีอยู่แล้ว ระบบจะบันทึกไฟล์ลงใน directory นั้นโดยใช้ชื่อไฟล์จาก URL
ตัวเลือกที่สำคัญมีหลายอย่าง --force หรือ -f ใช้สำหรับเขียนทับไฟล์ที่มีอยู่แล้ว --resume หรือ -c ใช้สำหรับดาวน์โหลดต่อจากที่ค้างไว้เมื่อการดาวน์โหลดล้มเหลวหรือถูกยกเลิก โดยมี partial sanity check เพื่อตรวจสอบความถูกต้อง --echo หรือ -e ใช้สำหรับพิมพ์ filepath ไปยัง stdout หลังดาวน์โหลดเสร็จ โดย output อื่น ๆ จะถูก redirect ไปที่ stderr ซึ่งมีประโยชน์เมื่อต้องการ pipe ผลลัพธ์ไปยังคำสั่งอื่น --quiet หรือ -q ใช้สำหรับซ่อนข้อมูลขนาดไฟล์และ progress ทั้งหมด
นอกจากนี้ยังรองรับ batch download ผ่าน flag --batch หรือ -b เมื่อเปิดใช้ flag นี้ ระบบจะตีความ source ว่าเป็นไฟล์ข้อความที่มี download links แยกกันทีละบรรทัด แทนที่จะเป็น URL เดี่ยว ทำให้สามารถดาวน์โหลดหลายไฟล์ในคำสั่งเดียวได้ อย่างไรก็ตาม flag นี้จะถูกเพิกเฉยหาก source ที่ส่งเข้ามาเป็น URL ที่ถูกต้อง
---
## การปรับแต่ง Progress Bar
ส่วนที่เป็นจุดขายหลักของ downloader-cli คือ progress bar ที่ปรับแต่งได้หลายมิติผ่าน command-line arguments
สามารถเปลี่ยนสัญลักษณ์ที่ใช้แสดง progress ได้ 3 ส่วน ส่วนแรกคือ --done สำหรับกำหนดสัญลักษณ์ของส่วนที่ดาวน์โหลดเสร็จแล้ว ส่วนที่สองคือ --left สำหรับส่วนที่ยังไม่ได้ดาวน์โหลด ส่วนที่สามคือ --current สำหรับตำแหน่งปัจจุบันที่กำลังดาวน์โหลดอยู่
สามารถกำหนดสีของแต่ละส่วนได้ผ่าน --color-done, --color-left และ --color-current
สามารถเปลี่ยนขอบของ progress bar ได้ผ่าน --icon-border หากส่งอักขระเดียว จะใช้เป็นขอบทั้งซ้ายและขวา หากส่ง 2 อักขระ ตัวแรกจะเป็นขอบซ้ายและตัวที่สองเป็นขอบขวา
ในกรณีที่ไม่สามารถทราบขนาดไฟล์ล่วงหน้าได้ (เช่น server ไม่ส่ง Content-Length header) progress bar จะแสดงแบบ indefinite โดย icon_left จะเปลี่ยนเป็น space เป็นค่าเริ่มต้น
---
## การใช้งานแบบ Python Library
สำหรับนักพัฒนาที่ต้องการใช้ downloader-cli ในแอปพลิเคชัน Python สามารถ import class Download จาก downloader_cli.download แล้วเรียกใช้ได้ทันที โดยวิธีที่ง่ายที่สุดคือ Download(url).download() ซึ่งต้องการเพียง URL เท่านั้น arguments อื่น ๆ ทั้งหมดเป็น optional รวมถึง arguments สำหรับปรับแต่ง progress bar ที่สามารถส่งเข้าไปเป็น parameters ของ class ได้เช่นเดียวกับ command-line arguments
---
## การติดตั้ง
ติดตั้งได้หลายช่องทาง ช่องทางหลักคือผ่าน pip ด้วยคำสั่ง pip install downloader-cli นอกจากนี้ยังมีบน Conda Forge สำหรับผู้ที่ใช้ Conda เป็น package manager และมีอยู่ใน Gentoo Linux packages ภายใต้ชื่อ net-misc/downloader-cli สำหรับผู้ใช้ Gentoo
โปรเจกต์มี GitHub Actions สำหรับรัน tests อัตโนมัติเมื่อมี push หรือ pull request ไปยัง master branch และมี workflow สำหรับ publish ไปยัง PyPI โดยอัตโนมัติเมื่อสร้าง tag ใหม่
---
## บริบทของโปรเจกต์
downloader-cli เป็นส่วนหนึ่งของชุดเครื่องมือที่ Deepjyoti Barman สร้างขึ้นสำหรับ command-line workflow บน Linux โดย downloader-cli ทำหน้าที่เป็น building block พื้นฐานที่โปรเจกต์อื่น ๆ ของเขาสามารถนำไปใช้ต่อได้ ตัวอย่างเช่น ytmdl ซึ่งเป็นเครื่องมือดาวน์โหลดเพลงจาก YouTube ที่มี Star มากกว่า 3,400 ใช้ downloader-cli เป็น dependency สำหรับจัดการการดาวน์โหลดและแสดง progress bar ความสัมพันธ์นี้แสดงให้เห็นแนวคิดที่ดีในการออกแบบซอฟต์แวร์ คือการแยกฟังก์ชันที่ใช้ซ้ำได้ออกมาเป็น library อิสระ แทนที่จะฝังไว้ภายในแอปพลิเคชันเดียว ทำให้ทั้งผู้พัฒนาเองและคนอื่น ๆ สามารถนำไปใช้ประโยชน์ได้
