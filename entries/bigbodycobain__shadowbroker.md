---
url: "https://github.com/BigBodyCobain/Shadowbroker"
displayName: "ShadowBroker"
category: "Cyber Security :: Tools"
tags:
  - "osint"
  - "real-time-data"
summary: "รวมกระแสข้อมูลสาธารณะจากแหล่งต่าง ๆ ทั่วโลกเข้าสู่ interface แผนที่เดียว"
addedDate: "2026-05-08"
---

### ShadowBroker — Real-Time Geospatial Intelligence Platform
### ภาพรวมของโปรเจกต์
**ShadowBroker** คือแพลตฟอร์ม **Open-Source Intelligence (OSINT)** แบบ real-time ที่ออกแบบมาเพื่อรวมกระแสข้อมูลสาธารณะจากแหล่งต่าง ๆ ทั่วโลกเข้าสู่ interface แผนที่เดียว ภายใต้แนวคิด "single-pane-of-glass" สำหรับการติดตามกิจกรรมระดับโลก ครอบคลุมตั้งแต่การจราจรทางอากาศ การเดินเรือ วงโคจรดาวเทียม เหตุการณ์แผ่นดินไหว ความขัดแย้งทางภูมิรัฐศาสตร์ เครือข่ายกล้องวงจรปิด ไปจนถึงการรบกวน GPS โปรเจกต์นี้เผยแพร่สู่สาธารณะในฐานะเครื่องมือสำหรับการศึกษาและวิจัย โดยอาศัยข้อมูลที่เปิดเผยต่อสาธารณะทั้งหมด ไม่มีการใช้แหล่งข้อมูลที่เป็นความลับหรือถูกจำกัดสิทธิ์แต่อย่างใด
### ผู้พัฒนาและบริบทการพัฒนา
โปรเจกต์นี้พัฒนาโดย **BigBodyCobain** ร่วมกับ **anoracleofra-code** เปิดตัวอย่างเป็นทางการในเดือนมีนาคม 2026 ผ่าน Release เวอร์ชัน `v0.1` โปรเจกต์ตั้งชื่ออ้างอิงถึง "Shadow Brokers" ซึ่งเป็นกลุ่มที่ปรากฏในวงการ cybersecurity และใช้ภาพลักษณ์ของ "หน่วยข่าวกรอง" เป็น aesthetic หลักของ UI แม้ว่าผู้พัฒนาจะย้ำชัดว่าธีมทางทหารเหล่านั้นเป็นเพียงการออกแบบเชิงสุนทรียะเท่านั้น
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
สถาปัตยกรรมของ ShadowBroker แบ่งออกเป็นสองชั้นหลักที่แยกออกจากกันอย่างชัดเจนตามรูปแบบ **full-stack decoupled architecture**
ฝั่ง **Frontend** สร้างบน **Next.js** ซึ่งเป็น React framework โดยใช้ **MapLibre GL** เป็น engine สำหรับ render แผนที่ผ่าน WebGL ทำให้รองรับการแสดงผลข้อมูลเชิงพื้นที่จำนวนมากได้อย่างราบรื่น ไฟล์หลักคือ `MaplibreViewer.tsx` ซึ่งมีความยาวกว่า 2,000 บรรทัด ทำหน้าที่จัดการ GeoJSON layers ทั้งหมดบนแผนที่ ส่วน UI ที่เหลือแยกเป็น component ย่อย ๆ ได้แก่ NewsFeed, MarketsPanel, RadioInterceptPanel และ AdvancedFilterModal เป็นต้น
ฝั่ง **Backend** สร้างบน **FastAPI** ซึ่งเป็น Python web framework ที่มีประสิทธิภาพสูง โดยมี `data_fetcher.py` ทำหน้าที่เป็น scheduler กลางที่ดึงข้อมูลจากแหล่งต่าง ๆ ตามรอบเวลาที่กำหนด บางส่วนใช้ polling ผ่าน REST API และบางส่วนใช้ **WebSocket** สำหรับ stream ข้อมูล real-time เช่น AIS vessel data ที่รับจาก aisstream.io โดยตรง ข้อมูลบางประเภทถูก cache ไว้ใน **SQLite** (สำหรับฐานข้อมูลกล้องวงจรปิด) และใน JSON file (สำหรับตำแหน่งเรือบรรทุกเครื่องบิน) เพื่อลดภาระการเรียก API ซ้ำซ้อน
สัดส่วน codebase ประกอบด้วย **TypeScript 49.3%**, **HTML 29.5%**, **Python 20.4%** และ Shell/CSS/JavaScript อีกส่วนน้อย ซึ่งสะท้อนให้เห็นว่า Frontend มีความซับซ้อนสูงกว่า Backend อย่างมีนัยสำคัญ
### แหล่งข้อมูลและ API หลัก
ShadowBroker รวมกระแสข้อมูลจากแหล่ง OSINT ที่หลากหลาย โดยแต่ละแหล่งครอบคลุมโดเมนข้อมูลที่แตกต่างกัน ในด้านการบิน ระบบดึงข้อมูลเครื่องบินพาณิชย์ผ่าน **OpenSky Network** ซึ่งให้ตำแหน่ง ADS-B ของอากาศยานกว่า 5,000 ลำ และดึงข้อมูลเครื่องบินทหารผ่าน **adsb.lol** ซึ่งมี endpoint เฉพาะสำหรับอากาศยานทางทหาร ในด้านการเดินเรือ ระบบรับ **AIS stream** จาก aisstream.io ผ่าน WebSocket แบบ real-time ซึ่งครอบคลุมเรือกว่า 25,000 ลำ การติดตามดาวเทียมใช้ **N2YO API** สำหรับคำนวณตำแหน่งในวงโคจร เหตุการณ์แผ่นดินไหวมาจาก **USGS Earthquake Feed** ความขัดแย้งทางภูมิศาสตร์มาจาก **GDELT Project** และแนวหน้าสงครามยูเครนดึงมาจาก **DeepState Map** ในรูปแบบ GeoJSON
### ฟีเจอร์หลัก
### Aviation Intelligence
ระบบติดตามอากาศยานไม่ได้หยุดอยู่แค่การแสดงตำแหน่ง แต่ยังมีการ classify ประเภทอากาศยานด้วย SVG icon ที่มีรูปทรงแม่นยำ เช่น airliner, turboprop, bizjet และ helicopter ระบบยังตรวจสอบ **Holding Pattern** โดยอัตโนมัติเมื่ออากาศยานหมุนรวมกว่า 300 องศา และแยก layer สำหรับ **Private Jets** ของบุคคลที่มีมูลค่าสุทธิสูง พร้อม owner identification
### Maritime & Carrier Tracking
**Carrier Strike Group Tracker** เป็นฟีเจอร์ที่โดดเด่น โดยติดตามเรือบรรทุกเครื่องบินของสหรัฐฯ ทั้ง 11 ลำ ผ่านการ scrape ข่าวจาก GDELT และ map geographic region จากข่าวไปยัง coordinate ด้วย lookup table กว่า 50 รายการ ตำแหน่งที่ได้เป็นการประมาณการจากรายงานสาธารณะ และจะ update อัตโนมัติที่ 00:00 และ 12:00 UTC
### Satellite Classification
ดาวเทียมถูกจำแนกตามภารกิจด้วย color-coding ที่ชัดเจน โดย military recon ใช้สีแดง, SAR ใช้สีฟ้าอมเขียว, SIGINT ใช้สีขาว, navigation ใช้สีน้ำเงิน, early warning ใช้สีม่วงชมพู, commercial imaging ใช้สีเขียว และ space station ใช้สีทอง
### GPS Jamming Detection
ฟีเจอร์นี้วิเคราะห์ค่า **NAC-P (Navigation Accuracy Category — Position)** จากข้อมูล ADS-B ของอากาศยาน เมื่อค่า NAC-P ลดลงผิดปกติในพื้นที่ใดพื้นที่หนึ่ง ระบบจะ aggregate ค่าเหล่านั้นในรูปแบบ grid และแสดง overlay สีแดงพร้อม label ความรุนแรงเป็นเปอร์เซ็นต์บนแผนที่
### Region Dossier
ผู้ใช้สามารถ right-click ที่จุดใดก็ได้บนแผนที่ เพื่อเรียก dossier ของพื้นที่นั้น ซึ่งรวบรวมข้อมูลโปรไฟล์ประเทศจาก **RestCountries API** ข้อมูลประมุขรัฐจาก **Wikidata SPARQL** และบทสรุปพื้นที่จาก **Wikipedia API**
### การติดตั้ง
โปรเจกต์รองรับสองแนวทางการใช้งาน สำหรับผู้ใช้ทั่วไปที่ไม่ต้องการแก้ไข code สามารถดาวน์โหลด `ShadowBroker_v0.1.zip` จาก Releases tab แล้วรันผ่าน `start.bat` (Windows) หรือ `start.sh` (macOS/Linux) ซึ่ง script จะติดตั้ง dependencies และเปิด dashboard โดยอัตโนมัติ
สำหรับ developer setup ต้องมี **Node.js 18+**, **Python 3.10+** และ API keys จาก aisstream.io และ n2yo.com เป็นอย่างน้อย จากนั้น clone repository, ติดตั้ง Python dependencies ใน virtual environment, กำหนดค่าใน `.env` file และรัน `npm run dev` จาก directory ของ frontend ระบบจะ start **Next.js** บน port 3000 และ **FastAPI** บน port 8000 พร้อมกัน
โปรเจกต์ยังมี `docker-compose.yml` แนบมาด้วย แสดงว่าออกแบบให้รองรับการ deploy ด้วย **Docker** ได้โดยตรง
### การเพิ่มประสิทธิภาพ
ShadowBroker ใช้เทคนิคหลายอย่างเพื่อจัดการกับข้อมูลขนาดใหญ่แบบ real-time **Gzip Compression** บน API payloads ลดขนาดข้อมูลได้ประมาณ 92% จาก 11.6 MB เหลือ 915 KB ระบบ **ETag Caching** ช่วยให้ response 304 Not Modified ถูก return กลับมาแทนการส่ง JSON ซ้ำเมื่อข้อมูลไม่เปลี่ยน **Viewport Culling** render เฉพาะ feature ที่อยู่ในขอบเขตมองเห็นของแผนที่บวก buffer 20% เท่านั้น และ **Position Interpolation** สร้างการเคลื่อนที่ที่ราบรื่นในช่วง 10 วินาทีระหว่างรอบการ refresh ข้อมูล
### บริบทใน Ecosystem
ShadowBroker ตั้งอยู่ใน intersection ระหว่างชุมชน **OSINT** และ **geospatial visualization** ซึ่งกำลังเติบโตอย่างรวดเร็ว โดยมีเครื่องมือที่คล้ายกันในเชิงแนวคิด เช่น **Flightradar24**, **MarineTraffic** และ **ADSBexchange** แต่แพลตฟอร์มเหล่านั้นเป็นบริการเชิงพาณิชย์ที่เชี่ยวชาญเฉพาะโดเมน ShadowBroker แตกต่างตรงที่รวม domain ทั้งหมดเข้าในระบบ open-source เดียวที่ self-hostable ได้
ในด้าน technology stack โปรเจกต์นี้อยู่ในกระแสหลักของ modern geospatial web development ที่ **MapLibre GL** (ซึ่งเป็น open-source fork ของ Mapbox GL JS) กำลังได้รับความนิยมอย่างแพร่หลายในหมู่นักพัฒนาที่ต้องการ WebGL-powered map rendering โดยไม่ติดข้อจำกัดของ proprietary license ส่วน **FastAPI** + **Next.js** เป็นคู่ที่ได้รับความนิยมสูงในงาน data-intensive web application ยุคปัจจุบัน ทำให้ ShadowBroker เป็นตัวอย่างที่ดีของการนำ modern stack มาประยุกต์ใช้กับงาน OSINT aggregation อย่างเป็นระบบ
