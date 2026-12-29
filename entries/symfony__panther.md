---
url: "https://github.com/symfony/panther"
displayName: "A browser testing and web scraping library"
category: "Web Scraping"
tags:
  - "browser-automation"
  - "web-scraping"
summary: "เป็น PHP"
addedDate: "2026-04-19"
---

## From GitHub ที่น่าสนใจ: Symfony Panther

## Symfony Panther คืออะไร
Symfony Panther เป็น library สำหรับ browser testing และ web crawling/scraping ในภาษา PHP พัฒนาโดย Symfony ซึ่งเป็นหนึ่งใน PHP framework ที่ได้รับความนิยมมากที่สุดในโลก ผู้สร้างหลักคือ Kévin Dunglas ซึ่งเป็น core contributor ของ Symfony Panther ใช้ W3C WebDriver protocol เพื่อควบคุมเบราว์เซอร์จริง เช่น Google Chrome และ Firefox ให้ทำงานอัตโนมัติ ทำให้สามารถทดสอบแอปพลิเคชันที่มี JavaScript ได้อย่างสมบูรณ์ เวอร์ชันล่าสุดคือ v2.1.1 เผยแพร่เมื่อเดือนพฤศจิกายน 2025 เอกสารประกอบอย่างเป็นทางการอยู่ที่ symfony.com/doc
สิ่งสำคัญที่ต้องเข้าใจคือ Panther เป็น standalone library ที่ใช้ได้กับทุก PHP project ไม่จำเป็นต้องเป็นแอปพลิเคชัน Symfony เท่านั้น แม้ว่าจะ integrate กับ Symfony ได้อย่างลึกซึ้งก็ตาม
---
## ปัญหาที่ Panther แก้ไข
ก่อนจะเข้าใจว่า Panther ทำอะไร ควรเข้าใจบริบทของการทดสอบเว็บแอปพลิเคชันใน PHP ก่อน ในระบบนิเวศของ Symfony มีเครื่องมือทดสอบหลายระดับ ระดับแรกคือ WebTestCase ซึ่งจำลองการส่ง HTTP request ภายใน PHP kernel โดยตรง ทำงานเร็วมากแต่ไม่มีเบราว์เซอร์จริง จึงไม่สามารถทดสอบ JavaScript ได้ ระดับที่สองคือ HttpBrowser (เดิมใช้ Goutte) ที่ส่ง HTTP request จริง ๆ ออกไป ทำงานเร็วและเข้าถึงเว็บไซต์ใด ๆ ก็ได้ แต่ก็ยังไม่รองรับ JavaScript เช่นกัน
Panther จึงเกิดขึ้นเพื่อเติมเต็มช่องว่างนี้ โดยเป็นระดับที่สามที่ใช้เบราว์เซอร์จริงในการทดสอบ ทำให้สามารถ execute JavaScript, render CSS, ถ่าย screenshot, รอให้ elements ปรากฏบนหน้าเว็บ และรัน JavaScript ที่กำหนดเองใน execution context ของหน้าเว็บได้ กล่าวอีกนัยหนึ่ง Panther ทดสอบแอปพลิเคชันในสภาพแวดล้อมที่เหมือนกับที่ผู้ใช้จริงเห็นทุกประการ
---
## API ที่เป็นหนึ่งเดียว
จุดเด่นที่สำคัญที่สุดของ Panther จากมุมมองนักพัฒนาคือการที่ clients ทั้ง 3 ระดับ implement API เดียวกัน คือ BrowserKit API และ DomCrawler API ของ Symfony ทำให้สามารถสลับระหว่าง client ได้เพียงแค่เปลี่ยน factory method ที่เรียกใช้ โดยไม่ต้องแก้ไข logic ของ test เลย
ประโยชน์ของการออกแบบแบบนี้คือการสร้าง trade-off ที่เหมาะสมสำหรับแต่ละ test case ได้ หาก test case ไม่ต้องการ JavaScript ก็ใช้ WebTestCase หรือ HttpBrowser ที่เร็วกว่า หาก test case ต้องการทดสอบ JavaScript หรือต้องการ screenshot ก็สลับไปใช้ Panther client ทั้งหมดนี้ใช้ API เดียวกัน เขียน assertions เหมือนกัน และใช้ Crawler เดียวกัน
นอกจาก BrowserKit API แล้ว Panther ยัง implement Facebook\\WebDriver\\WebDriver interface อีกด้วย ทำให้สามารถเข้าถึง features ทั้งหมดของ PHP WebDriver ได้โดยตรง ซึ่งเปิดทางให้ทำสิ่งที่ซับซ้อนกว่า BrowserKit API มาตรฐาน เช่น การจัดการ alerts, การทำงานกับ multiple windows/tabs หรือ advanced interactions
---
## การทำงานภายใน
Panther ตรวจหา Chrome หรือ Firefox ที่ติดตั้งอยู่บนเครื่องของผู้ใช้โดยอัตโนมัติแล้วเปิดใช้งาน ไม่จำเป็นต้องติดตั้ง Selenium server แยกต่างหาก ซึ่งเป็นข้อได้เปรียบเหนือเครื่องมือ browser testing หลายตัวที่ต้องพึ่ง Selenium สิ่งที่ต้องติดตั้งเพิ่มเติมคือ ChromeDriver (สำหรับ Chrome/Chromium) หรือ GeckoDriver (สำหรับ Firefox) ซึ่งสามารถติดตั้งผ่าน dbrekelmans/browser-driver-installer หรือ package manager ของระบบปฏิบัติการ หรือวางไฟล์ driver ใน directory ชื่อ drivers/ ภายในโปรเจกต์ก็ได้ Panther จะตรวจหาโดยอัตโนมัติ
เมื่อรัน test ด้วย Panther client ระบบจะเริ่ม web server ในพื้นหลังอัตโนมัติเมื่อมีการเรียก createPantherClient() เป็นครั้งแรก และจะหยุด server เมื่อจบ test class ทั้งหมด สำหรับการปรับปรุงประสิทธิภาพ สามารถใช้ PHPUnit extension ของ Panther (ServerExtension) ซึ่งจะเริ่ม server ครั้งเดียวแล้วหยุดหลังจาก test สุดท้ายทั้งหมดจบ แทนที่จะเริ่มและหยุดซ้ำในแต่ละ test class
---
## ฟีเจอร์เด่น
Panther มีฟีเจอร์ที่โดดเด่นหลายอย่าง ด้านการ debug มี interactive debug mode ที่เปิดใช้โดยตั้ง environment variable PANTHER_NO_HEADLESS=1 ร่วมกับ PHPUnit --debug เมื่อ test เกิดข้อผิดพลาด ระบบจะหยุดรอให้ผู้ใช้กด enter ทำให้สามารถตรวจสอบสถานะของเบราว์เซอร์จริง ๆ ได้ก่อนดำเนินการต่อ
ด้าน screenshot สามารถถ่ายภาพหน้าจอของหน้าเว็บที่ render แล้วได้ และมีฟีเจอร์แนบ screenshot เข้ากับ PHPUnit reports ในรูปแบบ JUnit โดยอัตโนมัติเมื่อ test ล้มเหลว ผ่าน environment variable PANTHER_ERROR_SCREENSHOT_ATTACH
ด้าน multiple browsers สามารถสร้าง additional isolated browser instances ผ่าน createAdditionalPantherClient() สำหรับทดสอบแอปพลิเคชันที่ใช้ Mercure หรือ WebSocket ซึ่งต้องการ client หลายตัวทำงานพร้อมกัน
ด้าน CI/CD ระบบรองรับ continuous integration systems ออกแบบมาให้ทำงานได้กับ Travis CI, AppVeyor และ Docker โดยไม่ต้องตั้งค่าเพิ่มเติม
---
## การติดตั้งและการใช้งาน
ติดตั้งผ่าน Composer โดยใช้คำสั่ง composer req symfony/panther หรือ composer req --dev symfony/panther สำหรับใช้ในการทดสอบเท่านั้น จากนั้นติดตั้ง browser driver ผ่าน dbrekelmans/bdi ข้อควรระวังสำหรับระบบ Unix คือต้องติดตั้ง unzip command ไว้ด้วย เพราะ PHP's ZipArchive ไม่รักษา executable permissions ของ Unix ทำให้ driver อาจรันไม่ได้
สำหรับแอปพลิเคชัน Symfony นั้น PantherTestCase จะ extend WebTestCase โดยอัตโนมัติ ทำให้สามารถเข้าถึง Symfony kernel และ services ที่มีอยู่ทั้งหมดได้จากภายใน test รวมถึงใช้ crawler test assertions ของ Symfony ร่วมกับ Panther ได้อย่างราบรื่น
---
## ตำแหน่งในระบบนิเวศ
Panther อยู่ในกลุ่มเครื่องมือ end-to-end testing สำหรับ PHP ซึ่งเครื่องมืออื่น ๆ ในกลุ่มเดียวกันได้แก่ Laravel Dusk (สำหรับ Laravel framework), Codeception (multi-purpose testing framework) และ Behat กับ Mink (สำหรับ BDD-style testing) สิ่งที่ทำให้ Panther แตกต่างคือการ integrate อย่างแนบแน่นกับ API ที่นักพัฒนา Symfony คุ้นเคยอยู่แล้ว ทำให้ไม่ต้องเรียนรู้ API ใหม่ทั้งหมด และความสามารถในการสลับระหว่าง testing clients 3 ระดับด้วย API เดียวกัน ซึ่งเป็นแนวทางที่ไม่ค่อยพบในเครื่องมืออื่น

## From GitHub ที่น่าสนใจ: A browser testing and web scraping library

## ภาพรวมของโปรเจกต์ Symfony Panther
**Symfony Panther** เป็นห้องสมุด (library) ภาษา **PHP** ที่ถูกออกแบบมาเพื่อการทดสอบเว็บเบราว์เซอร์ (browser testing) และการทำ **web scraping** ในลักษณะ **end-to-end (E2E)** โดยมีความโดดเด่นในการรองรับการทำงานร่วมกับ **JavaScript** ได้อย่างสมบูรณ์ ต่างจากเครื่องมือดั้งเดิมในระบบนิเวศของ PHP ที่มักจะประมวลผลเพียงแค่รหัส HTML พื้นฐานเท่านั้น โปรเจกต์นี้ได้รับความนิยมอย่างสูงเนื่องจากช่วยให้นักพัฒนาสามารถควบคุมเบราว์เซอร์จริงเพื่อจำลองพฤติกรรมของผู้ใช้ได้อย่างแม่นยำ
## ผู้พัฒนาและที่มา
โปรเจกต์นี้ถูกสร้างขึ้นโดย **Kévin Dunglas** สถาปนิกซอฟต์แวร์และสมาชิกหลักของทีม **Symfony** ภายใต้การสนับสนุนของ **Les-Tilleuls.coop** โดยเป้าหมายหลักคือการอุดช่องว่างของเครื่องมืออย่าง **BrowserKit** และ **Goutte** ที่ไม่สามารถรัน JavaScript ได้ **Panther** ถูกพัฒนาขึ้นโดยได้รับแรงบันดาลใจจากเครื่องมือในฝั่ง JavaScript อย่าง **Nightwatch.js** แต่เน้นความง่ายในการใช้งานสำหรับนักพัฒนาในสาย PHP
## สถาปัตยกรรมและเทคโนโลยีที่ใช้
**Symfony Panther** ถูกสร้างขึ้นบนสถาปัตยกรรมที่เน้นการนำส่วนประกอบที่มีอยู่แล้วมาประยุกต์ใช้ใหม่ (reusable components) โดยมีเทคโนโลยีหลักเบื้องหลังดังนี้
- **W3C WebDriver Protocol:** ใช้โปรโตคอลมาตรฐานในการสั่งการและควบคุมเบราว์เซอร์ เช่น **Google Chrome** (ผ่าน ChromeDriver) และ **Firefox** (ผ่าน GeckoDriver)
- **Symfony Components:** ใช้ส่วนประกอบพื้นฐานของ Symfony เช่น **DomCrawler** สำหรับการเข้าถึงและดึงข้อมูลจากโครงสร้าง DOM และ **BrowserKit** เพื่อรักษาความสอดคล้องของ API ทำให้ผู้ที่เคยใช้เครื่องมือทดสอบเดิมของ Symfony สามารถเปลี่ยนมาใช้ Panther ได้ทันทีโดยไม่ต้องเรียนรู้ใหม่ทั้งหมด
- **PHP WebDriver:** ทำหน้าที่เป็นตัวกลางในการสื่อสารกับเบราว์เซอร์ผ่านทาง **WebDriver**
- **Local Web Server:** Panther มีระบบจัดการภายในที่สามารถเปิดเว็บเซิร์ฟเวอร์จำลองขึ้นมาเองได้โดยอัตโนมัติเมื่อเริ่มทำการทดสอบ ทำให้ไม่จำเป็นต้องตั้งค่าสภาพแวดล้อมภายนอกที่ซับซ้อน
## ฟีเจอร์หลัก
ความสามารถของ **Panther** ครอบคลุมทั้งด้านการทดสอบและการดึงข้อมูล ดังนี้
- **Full JavaScript Support:** สามารถรันสคริปต์ JavaScript บนหน้าเว็บได้จริง ทำให้เหมาะสำหรับการทดสอบ **Single Page Applications (SPA)** หรือเว็บไซต์ที่สร้างเนื้อหาแบบไดนามิกด้วย React, Vue หรือ Angular
- **Headless and Real Browser Support:** รองรับการทำงานทั้งแบบ **headless mode** (ทำงานเบื้องหลังโดยไม่แสดงหน้าต่าง) เพื่อใช้ในระบบ **CI/CD** และการแสดงหน้าต่างเบราว์เซอร์จริงเพื่อการตรวจสอบข้อผิดพลาด (debugging)
- **Native Screenshot and PDF Generation:** มีคำสั่งสำหรับจับภาพหน้าจอหรือส่งออกหน้าเว็บเป็นไฟล์ PDF ได้โดยง่าย
- **Asynchronous Waiting:** รองรับการรอจนกว่าองค์ประกอบ (elements) บนหน้าจอจะปรากฏหรือเปลี่ยนแปลง (wait for) ซึ่งเป็นสิ่งจำเป็นสำหรับการทดสอบระบบที่มีการเรียกข้อมูลแบบ **AJAX**
- **Unified API:** ใช้ API รูปแบบเดียวกับ **BrowserKit** ทำให้สามารถสลับไปมาระหว่างการทดสอบแบบประมวลผลเร็ว (pure PHP) กับการทดสอบผ่านเบราว์เซอร์จริง (Panther) ได้อย่างยืดหยุ่น
## การติดตั้งและการเริ่มต้นใช้งาน
การใช้งาน **Panther** จำเป็นต้องติดตั้งผ่าน **Composer** ซึ่งเป็นตัวจัดการส่วนเสริมของ PHP โดยทั่วไปจะถูกติดตั้งในส่วนของสภาพแวดล้อมสำหรับการพัฒนา
Bash
`composer require --dev symfony/panther`
นอกจากการติดตั้งห้องสมุดแล้ว ระบบยังต้องการ **ChromeDriver** หรือ **GeckoDriver** และเบราว์เซอร์ที่เกี่ยวข้องติดตั้งอยู่ในเครื่อง อย่างไรก็ตาม Panther มีความสามารถในการตรวจหาตำแหน่งของไดรเวอร์และเบราว์เซอร์ในระบบได้โดยอัตโนมัติ ทำให้กระบวนการเริ่มต้น (setup) เป็นไปอย่างรวดเร็ว
## บริบทในระบบนิเวศ (Ecosystem)
ในระบบนิเวศของ **Symfony** และ **PHP** นั้น **Panther** ถูกวางตำแหน่งให้เป็นตัวแทนของเครื่องมือทดสอบระดับสูงที่มาแทนที่หรือเสริมการทำงานของ **Goutte** และ **Selenium** โดยเฉพาะในโปรเจกต์ที่ต้องการความเร็วและความง่ายในการดูแลรักษาโค้ด นอกจากนี้ยังทำงานร่วมกับ **PHPUnit** ได้อย่างไร้รอยต่อ ทำให้ทีมพัฒนาสามารถเขียนการทดสอบฟังก์ชันการทำงาน (functional testing) และการทดสอบระดับผู้ใช้ (acceptance testing) ไว้ในฐานข้อมูลรหัสเดียวกัน (codebase) ได้อย่างมีประสิทธิภาพ
