---
url: "https://github.com/SitthisakMoukomla/GEE-Geospatial-BigData-2E"
displayName: "คู่มือ Google Earth Engine สำหรับงานภูมิสารสนเทศและ Big Data — Second Edition"
category: "Data & Machine Learning"
tags:
  - "books"
  - "thai"
  - "python"
  - "google-colab"
  - "geospatial"
  - "remote-sensing"
summary: "โค้ด JavaScript และ Python ประกอบหนังสือภาษาไทยเรื่อง Google Earth Engine ฉบับปรับปรุง สำหรับเรียนรู้การวิเคราะห์ภาพดาวเทียมและข้อมูลเชิงพื้นที่บน cloud ตั้งแต่พื้นฐานไปจนถึง machine learning, AI และ geemap"
addedDate: "2026-12-30"
---

**คู่มือ Google Earth Engine สำหรับงานภูมิสารสนเทศและ Big Data — Second Edition** คือชุดโค้ดประกอบหนังสือภาษาไทยชื่อเดียวกัน มีไว้สำหรับเรียนรู้และทดลองวิเคราะห์ภาพดาวเทียมและข้อมูลเชิงพื้นที่ขนาดใหญ่บน **Google Earth Engine (GEE)** ตัวอย่างเขียนด้วย **JavaScript** และ **Python** จัดเรียงตามบทของหนังสือ ตั้งแต่การใช้งานแพลตฟอร์มเบื้องต้นไปจนถึง machine learning และ AI ฉบับปรับปรุงนี้ปรับเนื้อหาให้ครอบคลุม Landsat Collection 2, ระบบ quota แบบใหม่ของ GEE, AI/ML และ Python ecosystem

## ผู้จัดทำ

ผู้เขียนหนังสือคือ **Sitthisak Moukomla** ซึ่งเผยแพร่โค้ดภายใต้บัญชี GitHub ชื่อ **SitthisakMoukomla** ส่วนผู้จัดพิมพ์ที่ระบุไว้ในข้อมูลอ้างอิงคือ **Geography Lounge** ซึ่งมี Facebook Page ชื่อเดียวกันสำหรับติดตามข่าวสารของหนังสือ

โค้ดเผยแพร่ภายใต้ **MIT License** ใช้เพื่อการเรียนรู้และการวิจัยได้อย่างอิสระ โดยผู้จัดทำขอให้อ้างอิงแหล่งที่มาเมื่อนำไปใช้ต่อในงานเผยแพร่ และเตรียมข้อมูลอ้างอิงแบบ BibTeX ไว้ให้

## เนื้อหาและการจัดหมวด

โค้ดแบ่งเป็น 12 บทตามหนังสือ แต่ละบทอยู่ในโฟลเดอร์ของตนเอง และมีไฟล์ **INDEX.md** อธิบายรายละเอียดของทุกไฟล์

- **Ch01–Ch02**: แพลตฟอร์ม GEE และ Data Catalog
- **Ch03**: การรับรู้ระยะไกล ทั้งข้อมูล SAR และ optical
- **Ch04–Ch05**: Image Collection และการจัดการข้อมูล
- **Ch06**: การวิเคราะห์เชิงพื้นที่
- **Ch07**: การประยุกต์ใช้ เช่น น้ำท่วม ไฟ และ UHI
- **Ch08**: Machine Learning
- **Ch09**: แนวโน้มด้าน ARD และ cloud-native
- **Ch10**: AI ใน GEE เช่น Dynamic World และ Vertex AI
- **Ch11**: การใช้ Python ร่วมกับ geemap
- **Ch12**: Quick Reference และ cheatsheet

บทที่ 1–8 ใช้ JavaScript บทที่ 9, 10 และ 12 ใช้ทั้งสองภาษา ส่วนบทที่ 11 ใช้ Python ทั้งหมด ตัวอย่างงานที่ README ยกมา ได้แก่ การตรวจจับน้ำท่วมโดยเปรียบเทียบภาพ **Sentinel-1 SAR** ก่อนและหลังเหตุการณ์ และการวิเคราะห์ **NDVI** แบบ time-series ของภาคตะวันออกเฉียงเหนือด้วย xee และ xarray

ข้อมูลที่ใช้ในตัวอย่างมาจากหลายแหล่ง ดังนี้

- **ภาพดาวเทียม**: Sentinel-2, Landsat 8/9 Collection 2 และ Sentinel-1 SAR
- **บรรยากาศและภูมิอากาศ**: Sentinel-5P NO₂, MODIS LST และข้อมูลฝน CHIRPS
- **ภูมิประเทศและสิ่งปกคลุมดิน**: SRTM DEM, Dynamic World, ESA WorldCover และ Hansen Forest

โค้ด JavaScript ใช้งานได้โดยคัดลอกไปวางใน **GEE Code Editor** ส่วนโค้ด Python ใช้ได้ทั้งบน **Google Colab** ซึ่งเป็นวิธีที่แนะนำ และบนเครื่องผ่าน conda environment ก่อนใช้งานต้องสมัคร GEE สร้าง Google Cloud Project เปิดใช้ Earth Engine API และแทนค่า Project ID ในโค้ดด้วยค่าของตนเอง README ยังรวบรวมวิธีแก้ปัญหาที่พบบ่อย เช่น การ initialize ไม่สำเร็จ, export timeout และการใช้งานเกิน quota

repository นี้ให้เฉพาะโค้ด ส่วนทฤษฎี Remote Sensing บริบทของประเทศไทย และเหตุผลเบื้องหลังการเลือกวิธี เช่น การ mask เมฆ การกำหนด scale และการเลือก reducer อยู่ในตัวหนังสือ ซึ่งมีภาพประกอบและแบบฝึกหัดด้วย

## เหมาะกับใคร

ผู้จัดทำระบุกลุ่มผู้อ่านของหนังสือไว้ดังนี้

- **นักศึกษาปริญญาตรีและปริญญาโท** ที่ทำ thesis ด้าน Remote Sensing, GIS หรือ Environmental Science
- **นักวิจัย** ที่ต้องการเริ่มวิเคราะห์ข้อมูลเชิงพื้นที่บน cloud แทน desktop GIS
- **อาจารย์** ที่ต้องการสื่อประกอบการสอน โดยทุกบทมีแบบฝึกหัดและ Challenge Exercise
- **GIS Professionals** ในองค์กรที่ต้องการขยายขนาดของ workflow

ผู้เริ่มต้นสามารถเริ่มจาก JavaScript บน Code Editor ส่วน Python ร่วมกับ geemap เหมาะกับ workflow งานวิจัย

## บริบทในระบบนิเวศ

โค้ดทั้งหมดสร้างขึ้นรอบ **Google Earth Engine** และเชื่อมกับเครื่องมือในฝั่ง Python ได้แก่ **geemap**, **xee**, **xarray** และ **Streamlit** รวมถึงบริการ **Vertex AI** ของ Google การใช้งาน GEE ขึ้นอยู่กับระบบ **Noncommercial Quota Tiers** ซึ่งแบ่งเป็น Community, Research และ Enterprise และเริ่มใช้เมื่อวันที่ 27 เมษายน 2026 โดยหนังสือฉบับปรับปรุงมีเนื้อหาครอบคลุมเรื่องนี้