---
url: "https://github.com/harvard-edge/cs249r_book"
displayName: "Machine Learning Systems"
category: "Data & Machine Learning"
tags:
  - "books"
  - "course"
  - "ai-engineering"
  - "system-design"
  - "tinyml"
summary: "ชุดตำราแบบเปิดจากวิชา CS249r ของ Harvard สำหรับเรียนรู้วิศวกรรมของระบบ machine learning ตั้งแต่เครื่องเดียว, distributed cluster ไปจนถึง agentic AI และ physical AI พร้อม framework สำหรับฝึกสร้างเอง, simulator และชุดทดลองบน hardware"
addedDate: "2026-12-29"
---

**Machine Learning Systems** คือชุดตำราแบบเปิดว่าด้วยวิธีสร้างระบบ machine learning และเหตุผลที่ระบบเหล่านั้นถูกออกแบบมาเช่นนั้น พร้อมเครื่องมือประกอบสำหรับการสร้าง การวัดผล และการสอน เนื้อหามองโมเดลเป็นองค์ประกอบหนึ่งของระบบที่ต้องรับข้อมูล ทำงานบน hardware จริงภายใต้ขีดจำกัดด้านหน่วยความจำ latency และพลังงาน และรับมือกับความล้มเหลวได้ แนวคิดที่ร้อยทุกเล่มเข้าด้วยกันคือ **constraints drive architecture** กล่าวคือข้อจำกัดทางกายภาพเป็นตัวกำหนดสถาปัตยกรรมของระบบ

## ผู้จัดทำ

ผู้เขียนคือ **Vijay Janapa Reddi** ผู้สอนวิชา **CS249r** ที่ Harvard โดยเผยแพร่ผ่านบัญชี GitHub `harvard-edge` และมีชุมชนผู้ร่วมพัฒนาช่วยปรับปรุง จุดเริ่มต้นคือหลักสูตร TinyML บน HarvardX ต่อมาในปี 2023 นักศึกษาวิชา CS249r ร่วมกันเขียนบันทึกการเรียนชุดแรก ซึ่งผู้เขียนนำมาเรียบเรียงและขยายต่อเนื่องจนเป็นตำรา

เนื้อหาผ่านการทบทวนโดยผู้ปฏิบัติงานในอุตสาหกรรมและนักวิชาการ รวมทั้งผ่านการใช้สอนจริง ผู้เขียนเปิดเผยว่าใช้ generative AI ช่วยเขียนโค้ด สำรวจวรรณกรรม และร่างข้อความบางส่วนก่อนเขียนใหม่ด้วยตนเอง ส่วนตัวเลขที่ได้จากการคำนวณในหนังสือมาจากโค้ด Python ที่อ้างอิงค่าจาก **MLSys·im** เป็นแหล่งข้อมูลเดียว

## เนื้อหาและการจัดหมวด

ตำราแบ่งเป็นสี่เล่ม แต่ละเล่มขยายขอบเขตของระบบให้กว้างขึ้น

- **Volume I: Introduction to Machine Learning Systems** ว่าด้วยการทำงานบนเครื่องเดียว ครอบคลุม memory hierarchy, kernel efficiency, quantization และ on-device deployment เผยแพร่แล้วและมีฉบับพิมพ์จาก MIT Press
- **Volume II: Scaling Machine Learning Systems** ว่าด้วยการขยายระบบไปยัง accelerator จำนวนมาก ครอบคลุม parallelism, collective communication, fault tolerance และ serving ระดับ datacenter มีสถานะเป็นฉบับ preview
- **Volume III: Agentic Machine Learning Systems** ว่าด้วยระบบที่ทำงานหลายขั้นตอนโดยอัตโนมัติ ครอบคลุม agent loop, context memory, การเรียกใช้ tool และ sandbox อยู่ระหว่างพัฒนา
- **Volume IV: Physical AI** ว่าด้วยระบบที่รับรู้และกระทำต่อโลกกายภาพ ซึ่งต้องปิด loop ระหว่าง sensor กับ actuator แบบ real-time อยู่ระหว่างพัฒนา

README ระบุว่า Volume III และ IV เป็นฉบับร่างที่ยังเปลี่ยนแปลงบ่อย จึงยังไม่ควรนำไปอ้างอิงหรือใช้สอน

นอกจากตำราแล้ว repository ยังรวมเครื่องมือประกอบที่ออกแบบให้ใช้ร่วมกัน แต่แยกใช้ได้โดยอิสระ

- **TinyTorch** แบบฝึกสร้าง ML framework ขึ้นเองทีละ module ตั้งแต่ tensor จนถึง transformer
- **MLSys·im** simulator สำหรับจำลองขีดจำกัดด้านหน่วยความจำ การประมวลผล เครือข่าย และพลังงานของระบบที่ใหญ่เกินกว่าจะทดลองในห้องเรียน
- **Hardware Kits** บทปฏิบัติการสำหรับ deploy โมเดลบนอุปกรณ์ Arduino, Seeed, Grove และ Raspberry Pi
- **StaffML** คลังคำถามด้าน systems design สำหรับงาน cloud, edge, mobile และ TinyML พร้อมแบบฝึกและการจำลองสัมภาษณ์งาน
- **Study Sheets, Lecture Slides และ Instructor Hub** เอกสารสรุปรายบท สไลด์ และ syllabus สำหรับผู้สอน
- **SocratiQ** และ **MLPerf EDU** โครงการทดลองระยะต้น ได้แก่ AI tutor และชุด benchmark เพื่อการสอน

ตำราทุกเล่มอ่านออนไลน์ได้โดยไม่มีค่าใช้จ่าย และดาวน์โหลดเป็น PDF หรือ EPUB ได้ ตัวตำราใช้สัญญาอนุญาต **CC BY-NC-ND 4.0** ซึ่งการแปลหรือดัดแปลงต้องขออนุญาต ส่วนเครื่องมือประกอบมีสัญญาอนุญาตแยกกัน เช่น TinyTorch ใช้ MIT, MLSys·im ใช้ Apache 2.0 และ StaffML ใช้ AGPL v3

## เหมาะกับใคร

ตำราชุดนี้มุ่งไปที่ผู้ที่ต้องการเข้าใจว่าระบบ AI ทำงานอย่างไร นอกเหนือจากวิธี train โมเดล ได้แก่ นักศึกษา วิศวกรซอฟต์แวร์ที่ย้ายมาทำ ML infrastructure สถาปนิก hardware และผู้สอนที่ออกแบบรายวิชา ความรู้พื้นฐานที่ต้องมีคือการเขียนโปรแกรมด้วย Python และแนวคิดเบื้องต้นของ machine learning เช่น neural network และ loss function โดยไม่จำเป็นต้องมีพื้นฐานด้าน computer architecture, networking หรือ distributed systems

Volume II ไม่ได้บังคับให้อ่าน Volume I จบก่อน แต่ผู้เขียนแนะนำให้เริ่มจาก Volume I เพราะปูแบบจำลองความคิดตั้งแต่ระดับ silicon ขึ้นมา

## บริบทในระบบนิเวศ

README วางตำแหน่งของตำราชุดนี้ไว้ต่อจากหนังสือ deep learning ที่สอนคณิตศาสตร์และสถาปัตยกรรมของโมเดล และแยกจากหนังสือสาย **MLOps** ที่เน้น pipeline และเครื่องมือที่ใช้ในปัจจุบัน โดยมุ่งอธิบายหลักการพื้นฐานและ trade-off เชิงปริมาณที่อยู่เบื้องหลังเครื่องมือเหล่านั้น

- [aie-book](https://github.com/chiphuyen/aie-book) เป็นเนื้อหาเสริมของหนังสือ AI Engineering ซึ่งเน้นการสร้างแอปพลิเคชันบน foundation model เช่น RAG, prompt engineering และ evaluation ขณะที่ Machine Learning Systems เน้นข้อจำกัดของระบบและ hardware ที่อยู่ข้างใต้
- [AI System Design Guide](https://github.com/ombharatiya/ai-system-design-guide) เป็นคลังเอกสาร Markdown สำหรับออกแบบ production AI system และเตรียมสัมภาษณ์งาน จึงทับซ้อนกับ StaffML ในด้านการเตรียมสัมภาษณ์ แต่ไม่มีโค้ดให้ลงมือสร้าง
- [Neural Networks: Zero to Hero](https://github.com/karpathy/nn-zero-to-hero) สอนสร้าง neural network จากศูนย์ผ่านวิดีโอและ notebook ตั้งแต่ autograd จนถึง GPT ใกล้เคียงกับ TinyTorch แต่มุ่งที่กลไกของโมเดลมากกว่าการสร้าง framework