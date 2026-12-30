---
url: "https://github.com/3b1b/manim"
displayName: "Manim"
category: "Media & Content"
tags:
  - "video"
  - "python"
  - "education"
  - "animation"
  - "mathematics"
summary: "engine สำหรับสร้าง animation ด้วยโค้ด Python อย่างแม่นยำ ออกแบบมาเพื่อทำวิดีโออธิบายคณิตศาสตร์ เป็นเวอร์ชันต้นฉบับ (ManimGL) จากผู้สร้าง 3Blue1Brown"
addedDate: "2026-12-30"
---

**Manim** เป็น engine สำหรับสร้าง animation ด้วยการเขียนโปรแกรม (**programmatic animation**) ที่เน้นความแม่นยำ ออกแบบมาเพื่อผลิตวิดีโออธิบายคณิตศาสตร์ ผู้ใช้เขียนฉาก (**scene**) เป็นโค้ด Python แล้วสั่งให้ Manim เล่นฉากนั้นในหน้าต่างแสดงผล หรือบันทึกออกมาเป็นไฟล์ repository นี้เป็นเวอร์ชันต้นฉบับซึ่งเรียกว่า **ManimGL** และเป็นคนละเวอร์ชันกับ **Manim Community**

## ผู้พัฒนา

Manim เริ่มต้นจากโปรเจกต์ส่วนตัวของผู้สร้าง **3Blue1Brown** เพื่อใช้ทำ animation ในวิดีโอของตนเอง และเผยแพร่ภายใต้บัญชี GitHub **3b1b** โค้ดเฉพาะของวิดีโอแต่ละตอนแยกไปอยู่ใน repository `3b1b/videos`

ในปี 2020 นักพัฒนากลุ่มหนึ่ง fork โปรเจกต์นี้ออกไปเป็น **community edition** โดยมีเป้าหมายให้เสถียรกว่า มีการทดสอบดีกว่า ตอบรับการมีส่วนร่วมจากชุมชนได้เร็วกว่า และเริ่มต้นใช้งานได้ง่ายกว่า ปัจจุบันจึงมี Manim สองเวอร์ชันที่พัฒนาแยกจากกัน README ระบุว่า community edition มีระบบนิเวศสำหรับการ contribute ที่คึกคักที่สุด แต่ repository นี้ยังรับ pull request เช่นกัน โปรเจกต์ใช้สัญญาอนุญาตแบบ **MIT**

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

Manim ทำงานบน **Python** 3.10 ขึ้นไป และต้องอาศัยซอฟต์แวร์ภายนอกดังนี้

- **FFmpeg** และ **OpenGL** เป็นข้อกำหนดพื้นฐานของระบบ
- **LaTeX** เป็นส่วนเสริม จำเป็นเมื่อต้องการใช้ LaTeX ในฉาก
- **Pango** พร้อม development headers จำเป็นบน Linux
- **Cairo** ต้องติดตั้งเพิ่มบน Mac ที่ใช้หน่วยประมวลผลแบบ ARM

ตัว library มีชื่อว่า `manimlib` ส่วน package ที่ติดตั้งผ่าน pip และคำสั่งที่ใช้ใน terminal มีชื่อว่า `manimgl`

## ฟีเจอร์หลัก

การทำงานหลักอยู่ที่คำสั่ง `manimgl` ซึ่งรับชื่อไฟล์ Python และชื่อฉากที่ต้องการ แล้วเปิดหน้าต่างเล่นฉากนั้น พฤติกรรมของคำสั่งปรับได้ด้วย flag ต่อไปนี้

- `-w` บันทึกฉากลงไฟล์
- `-o` บันทึกฉากลงไฟล์แล้วเปิดผลลัพธ์
- `-s` ข้ามไปแสดงเฉพาะเฟรมสุดท้าย และ `-so` บันทึกเฟรมสุดท้ายเป็นภาพแล้วเปิดแสดง
- `-n <number>` ข้ามไปยัง animation ลำดับที่กำหนดภายในฉาก
- `-f` แสดงหน้าต่างเล่นแบบเต็มจอ

ค่าเริ่มต้นต่าง ๆ กำหนดผ่านไฟล์ **`custom_config.yml`** เช่น ตำแหน่งเก็บวิดีโอ ตำแหน่งของไฟล์ภาพและเสียงที่นำเข้ามาใช้ รูปแบบการแสดงผล และคุณภาพวิดีโอ การปรับแต่งทำได้ทั้งโดยแก้ไฟล์เดิม หรือวางไฟล์ชื่อเดียวกันไว้ใน directory ที่เรียกใช้ Manim

ตัวอย่างฉากในเอกสารแสดง syntax ชนิดของ animation และชนิดของ object ที่ library มีให้ ส่วน `3b1b/videos` เปิดเผยโค้ดของวิดีโอ 3Blue1Brown และอธิบายการตั้งค่า workflow ที่โต้ตอบได้มากขึ้น อย่างไรก็ตาม โค้ดของวิดีโอเก่าอาจใช้กับ Manim รุ่นล่าสุดไม่ได้

## การติดตั้งและการใช้งาน

การติดตั้งแบบตรงที่สุดทำผ่าน pip

```sh
pip install manimgl
manimgl
```

ชื่อ package ที่ถูกต้องของเวอร์ชันนี้คือ **`manimgl`** ไม่ใช่ `manim` หรือ `manimlib` README เตือนว่าขั้นตอนการติดตั้งของ ManimGL และ Manim Community ใช้แทนกันไม่ได้ จึงควรเลือกเวอร์ชันก่อน แล้วทำตามคำแนะนำของเวอร์ชันนั้นเท่านั้น

สำหรับการแก้ไขตัว `manimlib` เอง ให้ clone repository แล้วติดตั้งแบบ editable จากนั้นทดลองด้วยฉากตัวอย่าง

```sh
git clone https://github.com/3b1b/manim.git
cd manim
pip install -e .
manimgl example_scenes.py OpeningManimExample
```

README มีขั้นตอนแยกสำหรับ Linux (Ubuntu/Debian), Windows, macOS และ Anaconda โดยแนะนำ **MiKTeX** เป็น LaTeX distribution บน Windows และเสนอ **BasicTeX** เป็นทางเลือกที่มีขนาดเล็กกว่า MacTeX บน macOS

เอกสารทางการยังอยู่ระหว่างการจัดทำ และมีฉบับภาษาจีนที่ดูแลโดยกลุ่ม **manim-kindergarten** ซึ่งรวบรวม class เสริมและโค้ดวิดีโอบางส่วนไว้ใน repository `manim_sandbox` ด้วย

## บริบทในระบบนิเวศ

Manim อยู่ในกลุ่มเครื่องมือสร้างวิดีโอด้วยโค้ด เช่นเดียวกับ [HyperFrames](https://github.com/heygen-com/hyperframes) ซึ่งเป็น framework ที่สร้างวิดีโอจาก HTML, CSS และ JavaScript และออกแบบมาเพื่อรองรับงานของ AI agent ขณะที่ Manim ใช้ Python และมุ่งไปที่ animation สำหรับอธิบายคณิตศาสตร์

ในด้านการใช้งานร่วมกัน [video-use](https://github.com/browser-use/video-use) ซึ่งให้ coding agent ตัดต่อวิดีโอผ่านการสนทนา รองรับ Manim เป็นหนึ่งใน engine สำหรับสร้าง animation โดยใช้กับ formal diagram และ mathematical animation