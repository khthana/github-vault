---
url: "https://github.com/yogeshojha/rengine"
displayName: "reNgine"
category: "Cyber Security :: Tools"
tags:
  - "reconnaissance"
  - "vulnerability-scanning"
summary: "automated reconnaissance framework สำหรับ web application"
addedDate: "2026-05-04"
---

### reNgine คืออะไร
**reNgine** เป็น automated reconnaissance framework สำหรับ web application ที่ออกแบบมาเพื่อรองรับกระบวนการ information gathering อย่างครบวงจร ตั้งแต่การค้นหา subdomain ไปจนถึงการตรวจสอบ vulnerability โดยมีจุดเด่นที่การออกแบบ pipeline การทำงานให้ปรับแต่งได้สูง รองรับการจัดเก็บข้อมูลเชิงสัมพันธ์ในฐานข้อมูล และมี User Interface ที่ใช้งานได้โดยไม่จำเป็นต้องพึ่ง command line เป็นหลัก กลุ่มผู้ใช้หลักประกอบด้วย penetration tester, bug bounty hunter, และทีมด้าน corporate security ที่ต้องการรวมกระบวนการ recon ไว้ในแพลตฟอร์มเดียวแทนการใช้เครื่องมือแยกกันหลายตัว
### ผู้พัฒนาและสถานะโปรเจกต์
โปรเจกต์นี้เริ่มต้นโดย **Yogesh Ojha** นักวิจัยด้านความมั่นคงปลอดภัย และพัฒนาในลักษณะ side project ในเวลาส่วนตัว ปัจจุบัน repository บน GitHub มี **star กว่า 8,500 รายการ** และ **fork กว่า 1,300 รายการ** ซึ่งบ่งชี้ถึงความนิยมในชุมชน security อย่างชัดเจน มี contributor รวมกว่า 92 คน และผ่านการ release มาแล้ว 28 เวอร์ชัน โดยเวอร์ชันล่าสุดคือ **v2.2.0** (เผยแพร่เมื่อกันยายน 2024) โปรเจกต์นี้เคยถูกนำเสนอในเวที security ระดับนานาชาติ อาทิ BlackHat Arsenal, DEF CON Demolabs, และ HITB Armory ซึ่งสะท้อนถึงการยอมรับในวงการวิชาชีพ reNgine เผยแพร่ภายใต้ **GNU GPL v3 License** และมี enterprise support ผ่านบริษัท HailBytes
### สถาปัตยกรรมและเทคโนโลยี
reNgine ถูกสร้างขึ้นบนสถาปัตยกรรมแบบ **containerized microservices** โดยใช้ **Docker Compose** เป็น orchestration หลัก ทำให้สามารถ deploy ได้บนสภาพแวดล้อมที่หลากหลายโดยไม่ซับซ้อน ส่วนประกอบหลักของระบบประกอบด้วย web application ที่เขียนด้วย **Django (Python)** เป็น backend, **PostgreSQL** เป็น relational database สำหรับจัดเก็บข้อมูล reconnaissance ทั้งหมด, **Celery** เป็น distributed task queue สำหรับจัดการงานสแกนแบบ asynchronous, และ **Nginx** เป็น reverse proxy ที่รองรับ HTTPS
ในส่วนของ frontend, reNgine ใช้ **HTML, JavaScript, และ CSS** ผสมกันในสัดส่วนประมาณ 38%, 22%, และ 5% ตามลำดับตามสถิติใน repository ระบบใช้แนวคิด **scan engine** ที่อิงกับ **YAML-based configuration** ทำให้ผู้ใช้สามารถสร้างและปรับแต่ง recon pipeline ในระดับ parameter ได้ละเอียด เช่น thread count, timeout, rate-limit และลำดับการเรียกใช้เครื่องมือต่างๆ
### เครื่องมือ open-source ที่บูรณาการ
แทนที่จะสร้างเครื่องมือสแกนขึ้นมาใหม่ทั้งหมด reNgine ทำหน้าที่เป็น **orchestration layer** ที่รวม open-source security tool ชั้นนำไว้ภายใต้แพลตฟอร์มเดียว ได้แก่ **Subfinder** และ **Amass** สำหรับ subdomain enumeration, **Naabu** สำหรับ port scanning, **httpx** สำหรับ HTTP probing, **Nuclei** สำหรับ vulnerability scanning ผ่าน template, **Dalfox** สำหรับ XSS detection, **CRLFuzzer** สำหรับ CRLF injection, **ffuf** หรือเครื่องมือที่คล้ายคลึงสำหรับ directory fuzzing, **EyeWitness** หรือเครื่องมือที่เทียบเคียงสำหรับ screenshot gathering, รวมถึงเครื่องมือตรวจสอบ S3 bucket misconfiguration ทั้งนี้ ผู้ใช้ยังสามารถเพิ่ม external tool จาก GitHub หรือ Go ecosystem ได้โดยตรงผ่าน UI
### ฟีเจอร์หลักและความสามารถ
**Reconnaissance Pipeline** ของ reNgine ครอบคลุมตั้งแต่ subdomain discovery, IP address และ open port identification, endpoint collection, directory/file fuzzing, screenshot gathering, WHOIS identification, ไปจนถึง WAF detection ในลักษณะ end-to-end โดยผลลัพธ์ทั้งหมดถูกจัดเก็บในฐานข้อมูลกลางและสามารถกรองด้วย custom query language ที่ใช้ natural language-like operators เช่น `http_status=200&name=admin`
**Subscan** เป็นฟีเจอร์ที่โดดเด่น ช่วยให้ผู้ใช้สามารถเรียก scan เพิ่มเติมเฉพาะจุดบน target ที่น่าสนใจโดยไม่ต้องรอ pipeline หลักเสร็จสิ้น เช่น เมื่อพบ subdomain ที่น่าสงสัยระหว่างสแกน สามารถเรียก port scan หรือ vulnerability scan เฉพาะ subdomain นั้นได้ทันที
**OSINT Capabilities** รวมถึงการเก็บ metadata, รายชื่อพนักงาน, email address, และ Google Dorking เพื่อค้นหาข้อมูลที่ sensitive
**GPT Integration** ถือเป็นฟีเจอร์ที่โดดเด่นในเวอร์ชัน 2.x ระบบสามารถเชื่อมต่อกับ OpenAI API เพื่อสร้างรายงาน vulnerability อัตโนมัติที่ครอบคลุมทั้ง vulnerability description, impact assessment, และ remediation strategy นอกจากนี้ยังมี **GPT-Powered Attack Surface Generation** ที่วิเคราะห์ข้อมูล reconnaissance เพื่อแนะนำ attack vector ที่เป็นไปได้บน subdomain เป้าหมาย สำหรับผู้ที่ไม่ต้องการส่งข้อมูลออกสู่ภายนอก reNgine 2.1.0 เพิ่มรองรับ **local LLM** ด้วย
**Project Management และ RBAC** ใน reNgine 2.0 ระบบรองรับการสร้าง project space แยกกันสำหรับแต่ละ engagement พร้อม role-based access control สามระดับ ได้แก่ **Sys Admin** ที่มีสิทธิ์เต็ม, **Penetration Tester** ที่สามารถสั่ง scan และจัดการ target ได้แต่ไม่สามารถปรับ system configuration, และ **Auditor** ที่มีสิทธิ์เพียงดูและดาวน์โหลดรายงาน
**Continuous Monitoring** รองรับการตั้งเวลาสแกนแบบ periodic และ clocked พร้อม integration กับ Discord, Slack, และ Telegram สำหรับ real-time notification เมื่อพบ subdomain ใหม่หรือ vulnerability
**BountyHub** ใน reNgine 2.2.0 ช่วยให้สามารถ sync และ import โปรแกรม bug bounty จาก HackerOne ได้โดยตรง และรองรับการ report vulnerability กลับสู่แพลตฟอร์มโดยอัตโนมัติ
### การติดตั้ง
reNgine ออกแบบให้ติดตั้งง่ายบน Ubuntu/VPS ผ่าน shell script และ Docker Compose กระบวนการหลักเริ่มจากการ clone repository, แก้ไขไฟล์ `.env` เพื่อตั้งค่า `POSTGRES_PASSWORD` และ credential ของ admin, จากนั้นรันคำสั่ง `sudo ./install.sh` ซึ่งจะ build และ start container ทั้งหมดโดยอัตโนมัติ
ประเด็นที่ต้องคำนึงถึงด้าน resource คือการตั้งค่า **Celery worker concurrency** ผ่าน `MIN_CONCURRENCY` และ `MAX_CONCURRENCY` ใน `.env` ซึ่งส่งผลโดยตรงต่อประสิทธิภาพและการใช้ RAM โดยผู้พัฒนาแนะนำค่าสำหรับเครื่องที่มี RAM 4GB, 8GB, และ 16GB ที่ max concurrency เป็น 10, 30, และ 50 ตามลำดับ หลังติดตั้งเสร็จ reNgine จะพร้อมใช้งานผ่าน HTTPS บน port 443
### บริบทใน Ecosystem ของ Security
reNgine อยู่ใน category ของ **automated recon framework** ที่กำลังเติบโตอย่างมีนัยสำคัญในวงการ offensive security ความแตกต่างจากเครื่องมือทั่วไปอยู่ที่การรวม **data correlation**, **UI-driven workflow**, และ **continuous monitoring** ไว้ในที่เดียว ทำให้ไม่ต้องพึ่งการ manual integration ระหว่าง tool เหมือน workflow แบบ traditional ที่ต้องเขียน shell script เชื่อมต่อกันเอง
ในบริบทของ bug bounty hunting, reNgine ช่วย automate กระบวนการที่ต้องทำซ้ำๆ ทำให้ผู้ใช้มีเวลาโฟกัสกับการวิเคราะห์ผลลัพธ์มากกว่าการรันเครื่องมือ เมื่อเทียบกับเครื่องมือเชิงพาณิชย์อย่าง Burp Suite Pro หรือ Cobalt Strike, reNgine ไม่ได้แข่งขันในด้านเดียวกันโดยตรง แต่มุ่งเน้น **pre-engagement reconnaissance** เป็นหลัก และในฐานะ open-source project ถือเป็นทางเลือกที่เข้าถึงได้โดยไม่มีค่าใช้จ่าย ด้วยชุมชนที่แข็งแกร่งและการนำเสนอในงาน security conference ระดับโลก reNgine จึงได้รับการยอมรับเป็น tool มาตรฐานใน toolkit ของ security professional หลายกลุ่มทั่วโลก
