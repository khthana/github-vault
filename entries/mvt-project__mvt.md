---
url: "https://github.com/mvt-project/mvt"
displayName: "MVT (Mobile Verification Toolkit)"
category: "Cyber Security :: Tools"
tags:
  - "forensics"
summary: "เครื่องมือ Forensics สำหรับตรวจหา Spyware บนอุปกรณ์มือถือ"
addedDate: "2026-05-08"
---

**MVT (Mobile Verification Toolkit)** คือชุดเครื่องมือ forensics แบบ open-source ที่ออกแบบมาเพื่ออำนวยความสะดวกในการวิเคราะห์พยานหลักฐานดิจิทัล (digital forensics) บนอุปกรณ์ iOS และ Android โดยมีเป้าหมายหลักในการตรวจหาร่องรอยการถูกโจมตีหรือถูก compromise จาก spyware ระดับสูง กระบวนการวิเคราะห์ที่ MVT รองรับเป็นแบบ **consensual forensics** นั่นคือดำเนินการเฉพาะบนอุปกรณ์ที่เจ้าของให้ความยินยอมอย่างชัดเจนเท่านั้น ซึ่งเป็นหลักการสำคัญที่ฝังอยู่ในทั้งตัว license และ documentation ของโปรเจกต์
MVT ได้รับการพัฒนาและเผยแพร่โดย **Amnesty International Security Lab** ในเดือนกรกฎาคม 2021 ในบริบทของ **Pegasus Project** ซึ่งเป็นการสืบสวนร่วมระหว่างสื่อมวลชนและนักวิจัยนานาชาติเกี่ยวกับการใช้ spyware ชื่อ Pegasus ของบริษัท NSO Group เพื่อสอดแนมนักข่าว นักเคลื่อนไหวสิทธิมนุษยชน และบุคคลสำคัญทางการเมือง ควบคู่กับการเผยแพร่เครื่องมือ ทีมงาน Amnesty ยังได้เผยแพร่ **Forensic Methodology Report** ซึ่งอธิบายกระบวนการทางนิติวิทยาศาสตร์สำหรับการตรวจหา Pegasus อย่างละเอียด เอกสารทั้งสองชิ้นประกอบกันเป็นงานสำคัญที่วางมาตรฐานใหม่สำหรับ mobile device forensics ในบริบทของ civil society [Readthedocs](http://mvt-docs.readthedocs.io/)
ปัจจุบัน MVT มี **star** บน GitHub เกือบ 12,200 และมีนักพัฒนาผู้มีส่วนร่วม (contributor) ทั้งหมด 58 คน โดยมีจำนวน release อย่างน้อย 19 เวอร์ชัน โดย version ล่าสุด (v2.7.0) เผยแพร่ในเดือนธันวาคม 2024 ซึ่งแสดงให้เห็นถึงการดูแลรักษาโปรเจกต์ที่ต่อเนื่องในระยะยาว
### บริบทของ Pegasus Project และแรงจูงใจในการสร้าง MVT
รายงาน forensic ของ Amnesty International บันทึกร่องรอยที่ Pegasus spyware ทิ้งไว้บนอุปกรณ์ iOS และ Android รวมถึงการโจมตีแบบ **zero-click** ซึ่งไม่ต้องการปฏิสัมพันธ์จากเป้าหมาย โดยมีหลักฐานว่าการโจมตีรูปแบบนี้เกิดขึ้นต่อเนื่องตั้งแต่ปี 2018 จนถึงปี 2021 รวมถึงการโจมตีที่ประสบความสำเร็จบน iPhone 12 ที่ติดตั้ง iOS 14.6 เวอร์ชันล่าสุดในขณะนั้น [Amnesty International](https://www.amnesty.org/en/latest/research/2021/07/forensic-methodology-report-how-to-catch-nso-groups-pegasus/)
ก่อนที่ MVT จะถูกสร้างขึ้น การตรวจสอบ spyware บนอุปกรณ์มือถือต้องอาศัยกระบวนการ manual ที่ซับซ้อนและไม่เป็นมาตรฐาน MVT จึงถูกออกแบบมาเพื่อ **ทำให้กระบวนการนี้เป็นอัตโนมัติและสามารถทำซ้ำได้** (reproducible) เพื่อให้นักวิจัยและนักสืบสวนที่มีพื้นฐาน forensics สามารถดำเนินการตรวจสอบได้อย่างมีมาตรฐานและสม่ำเสมอ
### สถาปัตยกรรมและเทคโนโลยี
MVT พัฒนาด้วย **Python** เป็นภาษาหลัก (คิดเป็น 99.1% ของ codebase ทั้งหมด) และจัดโครงสร้างโปรเจกต์ด้วย `pyproject.toml` ตามมาตรฐาน Python packaging สมัยใหม่ โครงสร้างไดเรกทอรีหลักประกอบด้วย `src/mvt/` ที่เป็นแกนกลางของโค้ด, `docs/` สำหรับเอกสาร, และ `tests/` สำหรับ automated testing
สถาปัตยกรรมภายในเป็นแบบ **modular** โดยแบ่งความสามารถออกเป็นโมดูลย่อยตามประเภทข้อมูลที่วิเคราะห์ เช่น โมดูลสำหรับ SMS, โมดูลสำหรับ application list, และโมดูลสำหรับ network logs ซึ่งแต่ละโมดูลสามารถทำงานอิสระหรือทำงานร่วมกันในกระบวนการวิเคราะห์ได้ รูปแบบนี้ช่วยให้การขยายความสามารถและการเพิ่ม parser ใหม่ทำได้โดยไม่กระทบต่อโมดูลอื่น
**CLI (Command-Line Interface)** ถูกพัฒนาด้วย **Click** library โดยมีสองคำสั่งหลักคือ `mvt-ios` และ `mvt-android` ซึ่งแต่ละคำสั่งมี subcommand ที่รองรับการทำงานในหลายรูปแบบ
สำหรับการบูรณาการกับระบบภายนอก MVT รองรับ:
**libimobiledevice** — library open-source สำหรับการสื่อสารกับอุปกรณ์ iOS โดยไม่ผ่าน iTunes โดยตรง ใช้ในกระบวนการดึงข้อมูล backup จาก iPhone และ iPad
**ADB (Android Debug Bridge)** — protocol มาตรฐานของ Android สำหรับการสื่อสารระหว่าง host computer กับอุปกรณ์ Android ผ่านสาย USB หรือ network ใช้ในการดึง diagnostic information จากอุปกรณ์ Android
**STIX2 (Structured Threat Information eXpression version 2)** — มาตรฐาน JSON-based สำหรับการแบ่งปัน threat intelligence ที่ MVT ใช้เป็น format กลางสำหรับ **Indicators of Compromise (IOCs)** ซึ่งเป็นหัวใจสำคัญของกระบวนการตรวจจับ
**VirusTotal API** — บริการ threat intelligence ออนไลน์ที่ MVT รองรับผ่าน environment variable `MVT_VT_API_KEY` สำหรับการตรวจสอบ Android package ที่น่าสงสัย
MVT ยังรองรับการ deploy ผ่าน **Docker** โดยมี Dockerfile แยกสำหรับ iOS (`Dockerfile.ios`) และ Android (`Dockerfile.android`) เพื่อรองรับสภาพแวดล้อมที่ dependencies แตกต่างกัน
### ฟีเจอร์หลักและความสามารถ
### การวิเคราะห์อุปกรณ์ iOS (mvt-ios)
ความสามารถหลักของ MVT ในฝั่ง iOS ครอบคลุมการ decrypt encrypted iOS backups, การประมวลผลและ parse ข้อมูลจากฐานข้อมูล (database), logs, และ system analytics จำนวนมากที่ iOS จัดเก็บไว้ subcommand สำหรับ iOS ประกอบด้วย: [Mobile Verification Toolkit](https://docs.mvt.re/en/latest/introduction/)
`check-backup` ใช้สำหรับวิเคราะห์ iTunes backup ที่ดึงมาจาก iPhone หรือ iPad ซึ่งรองรับทั้ง encrypted และ unencrypted backup โดยหากเป็น encrypted backup สามารถ decrypt ได้ด้วย `decrypt-backup` ก่อนดำเนินการวิเคราะห์
`check-fs` ใช้สำหรับวิเคราะห์ **full filesystem dump** ของอุปกรณ์ iOS ซึ่งให้ข้อมูลละเอียดมากกว่า backup ปกติแต่ต้องอาศัยกระบวนการ acquisition พิเศษ
`check-iocs` ใช้สำหรับเปรียบเทียบ JSON logs ที่ได้จากการวิเคราะห์ก่อนหน้ากับ IOCs ที่กำหนด โดยไม่ต้องประมวลผล backup ซ้ำ
`download-iocs` ใช้สำหรับดาวน์โหลด IOC files สาธารณะล่าสุดโดยอัตโนมัติ
iOS ให้ **observability** ที่สูงกว่า Android อย่างมีนัยสำคัญ เนื่องจาก Apple เก็บ diagnostic logs ที่ละเอียดกว่า ทำให้ MVT สามารถตรวจสอบร่องรอยของ spyware ได้ในระดับที่ลึกกว่า ตัวอย่างของข้อมูลที่วิเคราะห์ได้ผ่าน iOS backup ได้แก่ crash reports, process execution logs, data usage statistics, และ network connection records
### การวิเคราะห์อุปกรณ์ Android (mvt-android)
อุปกรณ์ Android มี observability ต่ำกว่า iOS อย่างมาก เนื่องจาก Android จัดเก็บ diagnostic information ที่เป็นประโยชน์สำหรับ forensics น้อยกว่า ด้วยเหตุนี้ความสามารถของ `mvt-android` จึงมีขอบเขตจำกัดกว่า แต่เนื่องจากการโจมตี malware บน Android มักอยู่ในรูปแบบของ malicious application ดังนั้นการตรวจสอบ application ที่ติดตั้งทั้งหมดจึงเป็นจุดเริ่มต้นที่สำคัญ [Mobile Verification Toolkit](https://docs.mvt.re/en/latest/android/methodology/)
subcommand หลักสำหรับ Android ได้แก่:
`check-adb` ใช้สำหรับดึงและวิเคราะห์ข้อมูลจากอุปกรณ์ Android ที่เชื่อมต่อผ่าน ADB โดยตรง รวมถึง system logs, installed apps, network connections, และ dumpsys output
`check-backup` ใช้สำหรับวิเคราะห์ ADB backup โดยเฉพาะอย่างยิ่ง SMS messages ซึ่งเป็น vector สำคัญสำหรับ phishing และการแพร่กระจาย malware
`check-androidqf` ใช้สำหรับวิเคราะห์ข้อมูลที่เก็บด้วยเครื่องมือ AndroidQF (Android Quick Forensics) ซึ่งเป็น tool สำหรับการ acquisition แบบรวดเร็ว
### ระบบ Indicators of Compromise (IOCs)
IOCs ที่ MVT รองรับถูกบรรจุในไฟล์ที่มีโครงสร้าง JSON ตามมาตรฐาน STIX2 โดยรองรับทั้งนามสกุล `.stix2` และ `.json` สามารถระบุ path ของไฟล์ IOC ผ่าน argument `--iocs` และสามารถระบุหลายไฟล์พร้อมกันได้ นอกจากนี้ยังรองรับการโหลด STIX2 files อัตโนมัติผ่าน environment variable `MVT_STIX2` [GitHub](https://github.com/mvt-project/mvt/blob/main/docs/iocs.md)
IOCs ที่รองรับครอบคลุม domain names, URLs, email addresses, IP addresses, และ file hashes ซึ่งผลลัพธ์จากการตรวจสอบจะถูกบันทึกเป็น JSON logs แยกสำหรับ detected indicators (ใช้ suffix `_detected` ในชื่อไฟล์) และ MVT ยังสามารถสร้าง **unified chronological timeline** ของ forensic events ทั้งหมดที่ตรวจพบ ทำให้การวิเคราะห์ลำดับเหตุการณ์ของการโจมตีสะดวกขึ้น
### การติดตั้ง
วิธีติดตั้งที่ตรงไปตรงมาที่สุดคือผ่าน **PyPI**:
bash
`pip3 install mvt`
อย่างไรก็ตาม MVT ต้องการ dependencies เพิ่มเติมก่อนการติดตั้ง โดยเฉพาะ:
สำหรับการวิเคราะห์ iOS จำเป็นต้องติดตั้ง **libimobiledevice** และ **idevicebackup2** สำหรับการดึง backup จากอุปกรณ์จริง รวมถึง **pymobiledevice3** และ **idevice_id** สำหรับการจัดการอุปกรณ์
สำหรับการวิเคราะห์ Android จำเป็นต้องติดตั้ง **ADB** (Android Debug Bridge) จาก Android SDK Platform Tools และต้องเปิดใช้งาน **Developer Options** และ **USB Debugging** บนอุปกรณ์ Android ก่อน
สำหรับสภาพแวดล้อมที่ต้องการ isolation สูง โปรเจกต์มี Dockerfile พร้อมใช้งาน:
bash
`docker build -t mvt -f Dockerfile.ios .<br>docker run -it mvt mvt-ios --help`
### License และข้อจำกัดด้านจริยธรรม
MVT ใช้ license เฉพาะที่ออกแบบมาเพื่อป้องกันการละเมิดความเป็นส่วนตัว โดย license นี้ห้ามการดึงข้อมูลหรือวิเคราะห์อุปกรณ์โดยไม่ได้รับความยินยอมอย่างชัดเจน license ดังกล่าวอิงจาก Mozilla Public License โดยมีเงื่อนไขเพิ่มเติมที่จำกัดการใช้งานให้เป็นไปเพื่อการปกป้องสิทธิของผู้ถูกตรวจสอบเท่านั้น ไม่ใช่เพื่อการสอดแนมหรือการรวบรวมข้อมูลโดยไม่ได้รับอนุญาต [Readthedocs](http://mvt-docs.readthedocs.io/)
นอกจากนี้ยังมีคำเตือนสำคัญว่า MVT **ไม่ใช่เครื่องมือสำหรับผู้ใช้ทั่วไป** เนื่องจากการตีความผลลัพธ์ของ MVT ต้องอาศัยความเข้าใจเชิงลึกด้าน digital forensics, data acquisition, และความซับซ้อนของ mobile device ซึ่งการตีความผิดพลาด เช่น การสับสนระหว่างไฟล์ที่ไม่เป็นอันตรายกับ threat อาจนำไปสู่ความตื่นตระหนกที่ไม่จำเป็นหรืออาจทำให้ข้อมูลสำคัญเสียหาย [PiRogue Tool Suite](https://pts-project.org/guides/g7/)
### บริบทในระบบนิเวศ (Ecosystem)
MVT เป็นส่วนหนึ่งของระบบนิเวศที่กว้างกว่าซึ่งเชื่อมโยงกัน ประกอบด้วย:
**mvt-indicators** — repository แยกต่างหากที่จัดเก็บ IOC files ในรูปแบบ STIX2 ที่รวบรวมจากการสืบสวนต่างๆ ทั้งจาก Amnesty International เองและจากองค์กรวิจัยอื่น เช่น Citizen Lab
**Access Now Digital Security Helpline** — องค์กรพันธมิตรที่ให้บริการ forensics analysis โดยใช้ MVT แก่นักข่าวและนักเคลื่อนไหวสิทธิมนุษยชนที่มีความเสี่ยงสูง
**PiRogue Tool Suite (PTS)** — โปรเจกต์ open-source แยกต่างหากที่บูรณาการ MVT เข้ากับ workflow การวิเคราะห์ที่ครอบคลุมมากขึ้น โดยรวม Colander (threat intelligence management platform) และ MVT เข้าด้วยกันเพื่อสร้าง end-to-end forensics pipeline
**MVT-Companion** — web application ที่พัฒนาในโครงการ fellowship กับ Amnesty International Security Lab เพื่อสร้าง GUI สำหรับแสดงผล JSON output จาก MVT ในรูปแบบที่เข้าถึงได้ง่ายกว่าการอ่าน command-line output โดยตรง
ในมิติของมาตรฐาน **STIX2** นั้น MVT มีบทบาทสำคัญในการผลักดันให้ community ใช้มาตรฐาน threat intelligence แบบเดียวกัน ทำให้ IOCs ที่ผลิตโดยองค์กรต่างๆ สามารถนำมาใช้กับ MVT ได้โดยตรงโดยไม่ต้องแปลงรูปแบบ
โดยรวมแล้ว MVT แทนกลุ่ม tool ในระบบนิเวศ **defensive mobile forensics** สำหรับ civil society ที่ก่อนหน้านี้เข้าถึงได้เฉพาะองค์กรที่มีทรัพยากรสูง การ open-source ทั้งเครื่องมือและ methodology ทำให้กระบวนการตรวจสอบ spyware ที่ซับซ้อนอย่าง Pegasus กลายเป็นสิ่งที่นักวิจัยและองค์กรสิทธิมนุษยชนทั่วโลกสามารถดำเนินการได้อย่างอิสระ
