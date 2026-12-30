---
url: "https://github.com/Avaneesh-Inamdar/Stream-Tube-Desktop"
displayName: "Stream Tube"
category: "Software & Dev Tools"
tags:
  - "youtube"
  - "video"
  - "desktop-apps"
  - "rust"
  - "privacy"
  - "android"
summary: "แอป YouTube client แบบ native สำหรับ Windows, Linux และ Android ใช้ดู YouTube โดยไม่ต้องเปิด browser ไม่มีโฆษณาและไม่มีการติดตาม มี SponsorBlock, DeArrow และ Return YouTube Dislike ในตัว พร้อมดาวน์โหลดวิดีโอได้"
addedDate: "2026-12-30"
---

Stream Tube เป็น **YouTube client แบบ native** สำหรับ Windows, Linux และ Android ใช้รับชม YouTube ผ่านแอปโดยตรงแทนการเปิดแท็บใน browser ตัวแอปเล่น video stream เองจึงไม่โหลดโฆษณาของ YouTube และรวม **SponsorBlock**, **DeArrow** และ **Return YouTube Dislike** ไว้ในตัว ใช้งานได้โดยไม่ต้องมีบัญชี หรือจะ sign in ด้วยบัญชี Google เพื่อใช้ Home feed, subscriptions และ playlist ของบัญชีก็ได้

## ผู้พัฒนา

โครงการนี้เผยแพร่โดยบัญชี GitHub ชื่อ Avaneesh-Inamdar ภายใต้ **MIT License** เดิมใช้ชื่อว่า Ferrotube เหตุผลในการพัฒนาคือต้องการดู YouTube บน desktop โดยไม่ต้องเปิดแท็บ browser ค้างไว้ และไม่ต้องพึ่งแอป Electron หรือ web frontend ที่หยุดทำงานบ่อย โครงการเป็นอิสระและไม่มีความเกี่ยวข้องกับ Google หรือ YouTube

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

รุ่น desktop เขียนด้วย **Rust** วาด UI บน GPU ด้วย **GPUI** และเล่นวิดีโอผ่าน **libmpv** ซึ่งรองรับ hardware decoding ส่วนที่ติดต่อกับ YouTube เป็น Innertube client ภายในแอป โดยแก้ JavaScript puzzle ใน stream URL ด้วย script จาก yt-dlp/ejs บน QuickJS ที่ฝังมา หรือบน Deno หรือ Node.js หากติดตั้งไว้ ส่วน **yt-dlp** ใช้สำหรับดาวน์โหลดและเป็นทางสำรองเมื่อตัวดึง stream ในแอปทำงานไม่สำเร็จ

ประวัติการรับชม, subscriptions และ playlist ในเครื่องเก็บใน **SQLite** ส่วนการตั้งค่าเก็บใน `settings.json`

รุ่น Android เป็นแอปแยกที่อยู่ใน repository เดียวกัน เขียนด้วย **Kotlin** และ **Jetpack Compose** ใช้ Media3 (ExoPlayer) เล่นวิดีโอ, Room เก็บข้อมูล และ NewPipeExtractor

## ฟีเจอร์หลัก

- **การรับชม:** รองรับความละเอียดสูงสุด 4K เลือก codec ได้ระหว่าง AV1, VP9 และ H.264 มี chapters, คำบรรยายที่ปรับรูปแบบได้, picture-in-picture, live chat, เครื่องเล่น Shorts และการเปิดหลายแท็บ
- **การลดสิ่งรบกวน:** SponsorBlock กำหนดได้แยกตามประเภทว่าจะข้าม ถาม หรือแสดงเพียงเครื่องหมาย ส่วน DeArrow เปลี่ยนชื่อเรื่องและ thumbnail ให้ตรงกับเนื้อหา นอกจากนี้ยังซ่อน Shorts, comments หรือวิดีโอแนะนำ และบล็อก channel หรือ keyword ได้
- **การใช้งานโดยไม่มีบัญชี:** เก็บ subscriptions ไว้ในเครื่อง สร้าง feed จากแต่ละ channel โดยตรง และแนะนำวิดีโอจากสิ่งที่เคยรับชมและค้นหาในแอป
- **การใช้งานร่วมกับบัญชี Google:** นำเข้าประวัติการรับชมและการค้นหา และส่งตำแหน่งที่ดูค้างไว้กลับไปยังบัญชีเพื่อดูต่อบนอุปกรณ์อื่น
- **การดาวน์โหลด:** บันทึกวิดีโอหรือเสียงผ่าน yt-dlp และบันทึก transcript เป็น `.txt` หรือ `.srt`
- **การประหยัดข้อมูล:** โหมด audio only ดึงเฉพาะ audio stream
- **การย้ายข้อมูล:** นำเข้าจาก YouTube Takeout, NewPipe, FreeTube และ OPML และส่งออกเป็น NewPipe JSON, YouTube CSV, OPML หรือ backup ทั้งชุด
- **เครือข่าย:** ตั้งค่า proxy แบบ HTTP หรือ SOCKS ได้

รุ่น Android มีความสามารถหลักใกล้เคียงกัน และเพิ่มการควบคุมด้วย gesture, การควบคุมจาก lock screen และการดาวน์โหลดใน background

## การติดตั้งและการใช้งาน

ไฟล์ติดตั้งทั้งหมดอยู่ในหน้า Releases ของ repository

- **Windows 10/11 (64-bit):** มีทั้งไฟล์ setup ที่ไม่ต้องใช้สิทธิ์ administrator และไฟล์ zip แบบ portable หากวางไฟล์เปล่าชื่อ `portable.txt` ไว้ข้าง `streamtube.exe` ข้อมูลทั้งหมดจะเก็บในโฟลเดอร์ของแอป
- **Linux (x86_64):** มี `.deb`, `.rpm`, AppImage ที่รวม libmpv มาแล้ว และ `.tar.gz` ซึ่งต้องติดตั้ง libmpv เอง
- **Android 8.0 ขึ้นไป:** ติดตั้งจากไฟล์ APK

การดาวน์โหลดวิดีโอที่ละเอียดกว่า 360p ต้องใช้ yt-dlp และ FFmpeg ซึ่งแอปดึงมาให้ได้บน Windows และ Linux แต่ละ release มี checksum แบบ SHA-256 และ build provenance attestation สำหรับตรวจสอบไฟล์

การ build เองต้องใช้ Rust 1.92 ขึ้นไปและ libmpv แล้วรันคำสั่งต่อไปนี้

```sh
cargo build --release
```

Windows เป็น platform หลัก ส่วนรุ่น Linux ผ่านการทดสอบน้อยกว่า สำหรับ macOS มีเพียง build อย่างไม่เป็นทางการสำหรับ Apple Silicon ซึ่งผู้ดูแลไม่ได้ทดสอบบนเครื่องจริงและไม่รองรับ นอกจากนี้ YouTube อาจขอให้ยืนยันว่าไม่ใช่ bot เป็นบางครั้ง ซึ่งเลี่ยงได้ด้วยการ sign in ในแอป หรือมักแก้ได้ด้วยการอัปเดต yt-dlp

## บริบทในระบบนิเวศ

Stream Tube ทำงานโดยอาศัยโครงการอื่นหลายส่วน ได้แก่ mpv, yt-dlp, FFmpeg และ GPUI รวมถึงข้อมูลจาก SponsorBlock, DeArrow และ Return YouTube Dislike

ในด้านการดาวน์โหลดวิดีโอ มีส่วนที่ทับซ้อนกับ [Videodl](https://github.com/CharlesPikachu/videodl) ซึ่งเป็น video downloader ที่เขียนด้วย Python และรองรับหลายแพลตฟอร์มรวมถึง YouTube ขณะที่ Stream Tube เน้นการรับชม YouTube เป็นหลักและมีการดาวน์โหลดเป็นฟีเจอร์หนึ่งของแอป