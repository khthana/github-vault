---
url: "https://github.com/kevinzg/facebook-scraper"
displayName: "Facebook Scraper"
category: "Web Scraping"
tags:
  - "web-scraping"
  - "facebook"
  - "social-media"
summary: "ดึงข้อมูลจาก Facebook public pages, groups, และ profiles"
addedDate: "2026-05-08"
---

**facebook-scraper** เป็น Python library แบบ open-source ที่ออกแบบมาเพื่อดึงข้อมูลจาก **Facebook public pages, groups, และ profiles** โดยไม่จำเป็นต้องใช้ Facebook Graph API key หรือผ่านกระบวนการขอสิทธิ์อนุมัติจาก Meta แนวคิดของโปรเจกต์นี้ได้รับแรงบันดาลใจมาจาก `twitter-scraper` ซึ่งเป็น library ที่มีแนวทางเดียวกันสำหรับ Twitter ผู้สร้างหลักคือ **Kevin Zúñiga Cuellar** (GitHub: kevinzg) โดยโปรเจกต์มีผู้ร่วมพัฒนารวมกว่า 42 คน ได้รับ star มากกว่า 3,100 ครั้ง และถูก fork ไปแล้วกว่า 768 ครั้ง สะท้อนให้เห็นถึงการนำไปใช้งานอย่างกว้างขวางในชุมชนนักพัฒนา library ถูกเผยแพร่ภายใต้ **MIT License** และเผยแพร่บน **PyPI** ในชื่อ `facebook-scraper`

---

### สถาปัตยกรรมและเทคโนโลยีที่ใช้

โปรเจกต์นี้พัฒนาด้วย **Python 100%** โดยไม่พึ่งพา browser automation อย่าง Selenium แต่ใช้วิธีการส่ง **HTTP request** ตรงไปยัง Facebook แล้วทำ **HTML parsing** ด้วย library อย่าง `requests` และ `BeautifulSoup` (หรือ `lxml`) แทน ซึ่งทำให้มีน้ำหนักเบากว่าและรันได้เร็วกว่าแนวทาง Selenium อย่างมีนัยสำคัญ
กลไกหลักคือการเข้าถึง **Facebook mobile version** หรือ **mbasic.facebook.com** ซึ่งส่ง HTML แบบ server-side rendered ที่มีโครงสร้างง่ายกว่า version หลัก ทำให้สามารถ parse ด้วย CSS selector ได้โดยตรง โดยไม่ต้องรอ JavaScript rendering โครงสร้างไฟล์หลักอยู่ใน directory `facebook_scraper/` ซึ่งประกอบด้วย module ย่อยหลายชุดจัดการหน้าที่แตกต่างกัน เช่น การดึง post, comment, profile และ group
สำหรับ dependency management โปรเจกต์ใช้ **Poetry** ควบคู่กับ `pyproject.toml` ซึ่งเป็น toolchain มาตรฐานสมัยใหม่ของ Python ecosystem และยังรองรับ `requirements.txt` แบบดั้งเดิมด้วย นอกจากนี้ยังรองรับการผสานกับ **youtube-dl** เพื่อดึงวิดีโอคุณภาพสูง และรองรับ **tqdm** สำหรับแสดง progress bar ขณะดึง comment จำนวนมาก

---

### ฟีเจอร์หลัก

ฟีเจอร์ที่สำคัญที่สุดของ library คือฟังก์ชัน **`get_posts()`** ซึ่งรับชื่อ page, username, หรือ ID เป็น input แล้วคืนค่า **Python generator** ที่ iterate ผ่านโพสต์แต่ละรายการ แต่ละ post object ที่ได้รับจะเป็น dictionary ที่ครอบคลุมข้อมูล ได้แก่ `post_id`, `text`, `time`, `likes`, `comments`, `shares`, `reactions` (จำแนกตามประเภท เช่น like, love, haha, wow, sorry, angry, care), `image`, `images`, `video`, `link`, `username`, `user_id`, และ `post_url`
ในส่วนของ **authentication** library รองรับการส่ง **cookies** ในหลายรูปแบบ ได้แก่ ไฟล์ format Netscape หรือ JSON, `CookieJar` object ของ Python, dictionary, หรือสตริงพิเศษ `"from_browser"` ที่จะพยายามดึง cookie จาก browser ที่ติดตั้งอยู่ในเครื่องโดยอัตโนมัติ ซึ่งจำเป็นสำหรับฟีเจอร์ที่ต้องการการ login เช่น การดึง reactions หรือ private group content
ฟังก์ชัน **`get_profile()`** ดึงข้อมูลจากหน้า About ของ profile ทั้งชื่อ, การศึกษา, ที่อยู่, สถานที่ทำงาน และ quote ส่วนตัว ขณะที่ฟังก์ชัน **`get_group_info()`** ดึงข้อมูล metadata ของ group เช่น จำนวนสมาชิก, ประเภทของ group, และรายชื่อ admin
library ยังมีฟังก์ชัน **`write_posts_to_csv()`** ที่รองรับ **resume scraping** กล่าวคือหากกระบวนการถูกขัดจังหวะ ไฟล์ `resume_file` จะเก็บ URL ของหน้าถัดไปไว้ เพื่อให้สามารถเริ่มต้นใหม่จากจุดที่ค้างไว้ได้ นอกจากนี้ยังรองรับ **filtering** ด้วย regular expression ผ่าน parameter `matching` และ `not_matching` รวมถึงการจำกัดอายุของโพสต์ด้วย `days_limit` และเลือก field ที่ต้องการบันทึกได้ด้วย `keys` โดย output รองรับทั้ง **CSV** และ **JSON**

---

### การติดตั้งและการใช้งาน

การติดตั้งจาก PyPI ทำได้ด้วยคำสั่งมาตรฐาน
bash
`pip install facebook-scraper`
หรือหากต้องการเวอร์ชัน development ล่าสุดจาก repository โดยตรง
bash
`pip install git+https://github.com/kevinzg/facebook-scraper.git`
library รองรับทั้งการใช้งานผ่าน **Python API** และ **CLI** โดย CLI สามารถบันทึกผลลัพธ์เป็นไฟล์ CSV ได้ทันที เช่น
bash
`facebook-scraper --filename output.csv --pages 10 nintendo`

---

### ข้อจำกัดและประเด็นด้าน reliability

เนื่องจาก library ทำงานโดยการ parse HTML โดยตรง ความเสถียรของโปรเจกต์จึงขึ้นอยู่กับ **โครงสร้าง HTML ของ Facebook ณ เวลานั้น** หากทาง Meta เปลี่ยนแปลง markup หรือ class name ใด ๆ library อาจหยุดทำงานได้ทันที ซึ่งเป็นเหตุผลหลักที่ทำให้มี open issues อยู่กว่า 438 รายการใน repository
นอกจากนี้ Facebook มีกลไก **rate limiting** และ **IP blocking** ที่อาจส่งผลให้การ scrape ปริมาณมากถูกระงับชั่วคราว และข้อมูลบาง field อาจไม่พร้อมใช้งานในทุกกรณี โดยเฉพาะโพสต์ใน group ที่อาจขาด field `time` หรือ `post_url` และ group แบบ private จะดึงข้อมูลได้จำกัด

---

### บริบทใน Ecosystem

ในแง่ของ **web scraping ecosystem** ของ Python, `facebook-scraper` อยู่ในกลุ่มเครื่องมือที่เรียกว่า **lightweight HTTP-based scraper** ซึ่งแตกต่างจากกลุ่มที่ใช้ **browser automation** อย่าง Selenium หรือ Playwright โดยสิ้นเชิง ทางเลือกในกลุ่มเดียวกัน ได้แก่ `facebook-scraper-selenium`, `Ultimate Facebook Scraper`, และ `major-scrapy-spiders` ซึ่งล้วนใช้ Selenium ทำให้มีความต้องการ resource สูงกว่า
โปรเจกต์นี้ยังถูกนำไปใช้เป็น dependency ใน repository อื่นกว่า 793 แห่ง สะท้อนให้เห็นว่ามีการนำไปใช้ในงานด้านต่าง ๆ เช่น **social media monitoring**, **data journalism**, **academic research** เกี่ยวกับพฤติกรรมออนไลน์, และ **sentiment analysis** ต่าง ๆ ที่ต้องการข้อมูลจาก Facebook เป็น corpus ขณะเดียวกันควรตระหนักด้วยว่าการ scrape Facebook อาจขัดกับ **Terms of Service** ของ Meta ซึ่งผู้ใช้งานพึงพิจารณาบริบททางกฎหมายและจริยธรรมของการนำไปใช้ในแต่ละกรณีด้วย