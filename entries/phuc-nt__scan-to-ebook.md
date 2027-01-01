---
url: "https://github.com/phuc-nt/scan-to-ebook"
displayName: "scan-to-ebook"
category: "Document Processing"
tags:
  - "ocr"
  - "ebooks"
  - "pdf"
  - "cli"
  - "manga"
  - "vietnamese"
summary: "เครื่องมือ command-line สำหรับแปลงภาพถ่ายหรือไฟล์สแกนของหนังสือกระดาษและ PDF ให้เป็น EPUB โดยทำ OCR ด้วย vision LLM ผ่าน OpenRouter และประกอบเล่มด้วย pandoc"
addedDate: "2026-12-29"
---

**scan-to-ebook** เป็นเครื่องมือ command-line สำหรับแปลงหนังสือกระดาษที่ถ่ายภาพหรือสแกนไว้ให้เป็นไฟล์ **EPUB** ที่เปิดอ่านได้ใน Books.app หรือ Kindle โดยส่งภาพทีละหน้าให้ **vision LLM** ผ่าน **OpenRouter** ทำ **OCR** จากนั้นทำความสะอาดและรวมข้อความ แล้วประกอบเป็นเล่มด้วย **pandoc** เครื่องมือนี้สร้างขึ้นเพื่อรองรับเอกสารภาษาเวียดนามที่อ่านยาก เช่น สิ่งพิมพ์เก่าที่ใช้ตัวสะกดแบบโบราณ และมี pipeline แยกสำหรับประกอบ **manga** เป็น EPUB3 โดยไม่ต้องทำ OCR

## ผู้พัฒนา

เผยแพร่โดยบัญชี GitHub **phuc-nt** ภายใต้ **MIT License**

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

เขียนด้วย **Python** (3.10 ขึ้นไป) โดย runtime ใช้เฉพาะ **standard library** ไม่พึ่งพา Python package ภายนอก เครื่องมือภายนอกมีเพียง **pandoc** ซึ่งจำเป็นต่อการสร้าง EPUB และ **rclone** ซึ่งใช้เฉพาะเมื่อต้องการอัปโหลดไฟล์

ระบบแบ่งเป็นสอง pipeline ที่ทำงานแยกจากกัน

- **OCR Prose Pipeline** (`scan2ebook all`) สำหรับหนังสือที่เป็นข้อความ
- **Manga EPUB3 Fixed-Layout Pipeline** (`scan2ebook manga`) สำหรับหนังสือภาพ ประกอบภาพเป็น EPUB แบบ pre-paginated ที่อ่านจากขวาไปซ้าย ทำงานแบบ offline โดยไม่ใช้ทั้ง OCR และ pandoc

จุดสำคัญของ pipeline แรกคือ **context pre-pass** ซึ่งอ่านหน้าตัวอย่างจำนวนหนึ่งก่อน เพื่อตรวจหาชื่อหนังสือ ชื่อเฉพาะ แบบแผนการสะกด หน้าคู่ และปกสี แล้วนำข้อมูลนี้ใส่ใน prompt ของทุกหน้า เพื่อให้ผลลัพธ์สม่ำเสมอทั้งเล่ม

OCR model เริ่มต้นคือ `qwen/qwen3.7-plus` ซึ่งผู้พัฒนาเลือกจากการทำ benchmark เทียบกับ `google/gemini-3.1-pro-preview` โดยระบุว่าอ่านได้ครบทุกหน้า รักษาตัวสะกดโบราณไว้ได้ และมีค่าใช้จ่ายต่ำกว่า ทั้งนี้สามารถเปลี่ยนไปใช้ vision model อื่นบน OpenRouter ได้ผ่าน `--model` หรือ `OCR_MODEL`

## ฟีเจอร์หลัก

- **Input หลายรูปแบบ:** รองรับโฟลเดอร์ภาพ PNG, JPG, HEIC และ HEIF, ไฟล์ PDF ทั้งแบบสแกนและแบบที่ text layer เสียหาย และลิงก์ไฟล์ Google Drive ที่แชร์สาธารณะ
- **ทำงานต่อจากเดิมได้:** เมื่อรันซ้ำ ระบบจะข้ามหน้าที่ทำ OCR แล้ว
- **ควบคุมค่าใช้จ่าย:** `--smoke` ทำ OCR 10 หน้าแรกเพื่อประเมินค่าใช้จ่ายทั้งเล่มก่อนยืนยัน และบันทึกค่าใช้จ่ายจริงของแต่ละเล่มไว้ใน `work/cost.json`
- **จัดการหน้าที่มีปัญหา:** หน้าว่างจะถูกแทนด้วย placeholder ที่มองไม่เห็น ส่วนหน้าที่อ่านไม่สำเร็จจะถูกทำเครื่องหมายไว้โดยไม่ทำให้ทั้งเล่มหยุด และสั่งทำใหม่เฉพาะหน้าได้
- **รองรับภาษาญี่ปุ่น:** `--lang ja` ใช้ prompt เฉพาะสำหรับข้อความแนวตั้ง (**tategaki**) พร้อมตรวจหาหน้าคู่ที่อ่านจากขวาไปซ้าย
- **ตรวจสอบ EPUB:** `scan2ebook verify` ตรวจได้ทั้งทีละเล่มและทั้งโฟลเดอร์
- **งานจำนวนมาก:** มี script สำหรับทำ OCR หลายเล่มแบบขนาน และ script สำหรับลบรายการที่ไม่เกี่ยวข้องออกจากสารบัญ
- **ใช้ร่วมกับ agent และ CI:** มี `doctor`, `--dry-run`, `--json`, `--json-lines` และ `--yes` สำหรับการรันแบบ non-interactive

สำหรับ manga pipeline รองรับ input เป็นโฟลเดอร์ภาพ, `.mobi`, `.azw3`, `.cbz`, `.cbr` และไฟล์หรือโฟลเดอร์บน Google Drive พร้อมกำหนด metadata ของชุดหนังสือได้ ส่วนการตรวจหาปกอัตโนมัติด้วย LLM เป็นตัวเลือกเสริมที่ต้องใช้ API key และมีค่าใช้จ่าย

## การติดตั้งและการใช้งาน

ติดตั้ง pandoc และ clone repository ก่อน จากนั้นติดตั้ง package ใน virtual environment และกำหนด `OPENROUTER_API_KEY` ในไฟล์ `.env`

```bash
python3 -m venv .venv && .venv/bin/pip install -e .
cp .env.example .env
.venv/bin/scan2ebook doctor
```

การแปลงหนังสือเริ่มจากสร้างโปรเจกต์ของเล่มนั้น แล้วรัน pipeline โดยทดลองกับหน้าตัวอย่างก่อน

```bash
.venv/bin/scan2ebook init my-book --from book.pdf
.venv/bin/scan2ebook all my-book --smoke
```

การประกอบ manga ใช้คำสั่งเดียว

```bash
.venv/bin/scan2ebook manga my-manga --from ./images --author "Author Name" --series "My Series" --series-index 1
```

ไฟล์ที่ได้จาก OCR pipeline อยู่ที่ `~/scan2ebook/<slug>/dist/<slug>.epub` และ repository มี EPUB ตัวอย่างให้ตรวจคุณภาพก่อนใช้งานจริง

README เตือนว่าไม่ควรเปลี่ยนไปใช้ model ที่ราคาถูกกว่ากับภาษาที่มีเครื่องหมายกำกับเสียง เพราะการทดสอบ `qwen/qwen3.7-flash` กับภาษาเวียดนามพบวรรณยุกต์ผิดบ่อย ซึ่งทำให้ความหมายของคำเปลี่ยน นอกจากนี้ยังระบุว่าเครื่องมือมีไว้สำหรับการใช้งานส่วนตัวกับหนังสือที่ครอบครองเป็นเล่มจริง และไม่ควรเผยแพร่ EPUB ที่สร้างขึ้น

## บริบทในระบบนิเวศ

**[DeepSeek OCR - React + FastAPI](https://github.com/rdumasia303/deepseek_ocr_app)** เป็นทางเลือกที่ใช้ vision-language model ทำ OCR จากภาพและ PDF เช่นกัน แต่เป็น web application ที่รันโมเดล DeepSeek-OCR บน NVIDIA GPU และส่งออกเป็น Markdown, HTML, JSON หรือ DOCX ส่วน scan-to-ebook เรียกใช้ model ผ่าน OpenRouter และมุ่งสร้างหนังสือทั้งเล่มเป็น EPUB

**[Ebook-MCP](https://github.com/onebirdrocks/ebook-mcp)** อยู่ในขั้นตอนถัดไปของงาน โดยเป็น MCP server ที่ให้แอปพลิเคชันที่ใช้ LLM อ่าน metadata สารบัญ และเนื้อหารายบทจากไฟล์ EPUB ซึ่งเป็นรูปแบบไฟล์ที่ scan-to-ebook สร้างขึ้น