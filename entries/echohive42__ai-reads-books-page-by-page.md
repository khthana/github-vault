---
url: "https://github.com/echohive42/AI-reads-books-page-by-page"
displayName: "AI reads books, page by page"
category: "LLM :: Apps & Tools"
tags:
  - "ebooks"
  - "pdf"
  - "cli"
  - "information-extraction"
  - "summarization"
summary: "เครื่องมือ command-line ที่ให้ LLM อ่านหนังสือทีละหน้าจากไฟล์ PDF, EPUB, Word, Markdown หรือ text จดความรู้พร้อมเลขหน้า ทบทวนความเข้าใจเป็นระยะ และสรุปทั้งเล่มเมื่ออ่านจบ"
addedDate: "2026-12-29"
---

**AI reads books, page by page** เป็นเครื่องมือ command-line สำหรับสกัดความรู้และสรุปหนังสือด้วย LLM โดยให้ model อ่าน **ทีละหน้า** ตามลำดับ แทนการส่งหนังสือทั้งเล่มในครั้งเดียว ระบบจดประเด็นความรู้จากแต่ละหน้าพร้อมเลขหน้ากำกับ หยุดทบทวนความเข้าใจเป็นระยะ และรวบรวมเป็นบทสรุปของทั้งเล่มเมื่ออ่านจบ รองรับไฟล์ PDF, EPUB, Word, Markdown และ plain text

## ผู้พัฒนา

พัฒนาโดยบัญชี GitHub **echohive42** ซึ่งเผยแพร่ผลงานและเนื้อหาด้าน AI ผ่านเว็บไซต์ echohive.ai โปรเจกต์ใช้ **MIT License** ส่วนความสามารถในการอ่านต่อจากจุดเดิม, OCR และชุดทดสอบชุดแรกมีที่มาจาก pull request ของ xdlkc

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

เขียนด้วย **Python** ใช้ **PyMuPDF** ดึงข้อความจาก PDF และใช้ **Tesseract** ทำ OCR กับหน้าที่เป็นภาพสแกน ส่วน EPUB, Word, Markdown และ text อ่านด้วย standard library โดยไม่ต้องแปลงเป็น PDF

การอ่านแต่ละหน้าเป็น **model call แยกกัน** โดยส่งข้อมูลต่อไปนี้ให้ model

- ข้อความของหน้าปัจจุบัน
- บรรทัดท้ายของหน้าก่อน เพื่อให้ประโยคที่ข้ามหน้ายังอ่านได้ความ
- บันทึกล่าสุดพร้อมเลขหน้าที่มา
- ใจความหนึ่งบรรทัดของหน้าก่อนหน้าไม่กี่หน้า
- ความเข้าใจที่ได้จากการทบทวนครั้งล่าสุด

Model ตอบกลับเป็น JSON ที่ระบุว่าหน้านั้นควรอ่านหรือไม่ ใจความของหน้า และประเด็นความรู้ใหม่ หน้าสารบัญ ดัชนี ลิขสิทธิ์ และบรรณานุกรมจะถูกข้าม ส่วนประเด็นที่ซ้ำกับบันทึกเดิมจะถูกตัดออก

ทุก 20 หน้าตามค่าเริ่มต้น ระบบจะ **ทบทวนความเข้าใจ** โดยรวมความเข้าใจเดิมกับบันทึกใหม่ แล้วส่งผลลัพธ์ไปกับการอ่านหน้าถัดไป หนังสือที่ยาวมากจะถูกสรุปเป็นส่วน ๆ ก่อนรวมเป็นบทสรุปสุดท้าย เพื่อจำกัดขนาดของแต่ละ request

Backend มีสองกลุ่ม

- **CLI ที่ใช้กับ plan ที่สมัครไว้:** Codex CLI, Claude Code และ Grok Build โดยไม่ต้องใช้ API key
- **API key:** OpenAI (ค่าเริ่มต้น), Anthropic, Gemini, xAI และ OpenRouter

## ฟีเจอร์หลัก

- **หยุดและอ่านต่อได้:** บันทึกผลหลังจบทุกหน้า เมื่อรันคำสั่งเดิมซ้ำจะอ่านต่อจากจุดที่ค้างไว้
- **ตรวจสอบกับต้นฉบับได้:** บันทึกทุกข้อมีเลขหน้ากำกับ
- **ใช้หลาย backend ร่วมกัน:** กำหนด backend หรือ model สำหรับเขียนบทสรุปแยกจากส่วนที่อ่านหน้าได้
- **แบ่งหน้าให้ไฟล์ที่ไม่มีหน้าตายตัว:** EPUB, Word, Markdown และ text ถูกแบ่งเป็น **reader pages** หน้าละประมาณ 2,400 ตัวอักษร
- **ป้องกันข้อมูลปะปน:** เก็บ fingerprint ของไฟล์ไว้ และหยุดทำงานหากเนื้อหาเปลี่ยนแต่ใช้ชื่อเดิม
- **จำกัดสิ่งที่ model เข้าถึง:** model เห็นเฉพาะข้อความที่ส่งให้ ไม่ได้รับไฟล์หนังสือ shell หรือ tools
- **ใช้ endpoint อื่นได้:** `--base-url` ส่ง request ของ backend `openai` ไปยัง endpoint ที่เป็น OpenAI-compatible

ผลลัพธ์อยู่ในโฟลเดอร์ `book_analysis/` ประกอบด้วย knowledge base แบบ JSON บทสรุประหว่างทาง และบทสรุปทั้งเล่มแบบ Markdown

## การติดตั้งและการใช้งาน

Clone repository แล้วติดตั้ง dependencies ใน virtual environment

```bash
git clone https://github.com/echohive42/AI-reads-books-page-by-page
cd AI-reads-books-page-by-page
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

จากนั้น login ใน CLI ที่เลือก หรือกำหนด API key เป็น environment variable เช่น `OPENAI_API_KEY` แล้วทดลองกับ `meditations.pdf` ที่มีมาใน repository ก่อนอ่านทั้งเล่ม

```bash
python read_books.py --backend claude --start-page 31 --test-pages 3
python read_books.py path/to/your_book.pdf --backend codex
```

ตัวเลือกที่ใช้บ่อย ได้แก่ `--interval` สำหรับกำหนดความถี่ของการทบทวน, `--ocr auto` สำหรับหน้าสแกน และ `--reset` สำหรับเริ่มอ่านเล่มนั้นใหม่

README ระบุข้อจำกัดไว้ดังนี้

- การอ่านจริงทดสอบเฉพาะ Claude Code, Codex และ Grok Build ส่วน backend แบบ API มีเพียง offline tests และยังไม่เคยใช้อ่านหน้าหนังสือจริง
- CLI ทำงานช้ากว่า API เพราะต้องเริ่ม process ใหม่ทุกหน้า ส่วน API คิดค่าใช้จ่ายตามการใช้งาน โดยเรียก model หนึ่งครั้งต่อหน้า
- ข้อความในหนังสือถูกส่งไปยังผู้ให้บริการที่เลือก
- บทสรุปอาจตกหล่นหรือคลาดเคลื่อน และ PDF ที่มีหลายคอลัมน์อาจได้ข้อความผิดลำดับ
- เลขหน้าของ reader pages ไม่ตรงกับหนังสือฉบับพิมพ์
- ไม่รองรับไฟล์ Kindle และ `.doc` โดยตรง และอ่านหนังสือที่มี DRM ไม่ได้

## บริบทในระบบนิเวศ

**[Ebook-MCP](https://github.com/onebirdrocks/ebook-mcp)** เป็นทางเลือกสำหรับการใช้ LLM กับหนังสือ EPUB และ PDF โดยเป็น MCP server ที่ให้แอปพลิเคชันอย่าง Claude หรือ Cursor ดึงเนื้อหาบางบทหรือบางหน้ามาสนทนา ส่วน AI reads books, page by page อ่านเรียงหน้าทั้งเล่มแล้วสร้างบันทึกและบทสรุปเป็นไฟล์

**[OpenKB](https://github.com/VectifyAI/OpenKB)** ใช้ LLM อ่านเอกสารแล้วเก็บความรู้ไว้เป็นไฟล์เช่นกัน แต่สังเคราะห์ความรู้ข้ามเอกสารเป็น wiki ที่เชื่อมโยงกันและถามตอบได้ ส่วน AI reads books, page by page สร้างบันทึกและบทสรุปแยกตามหนังสือแต่ละเล่ม

**[scan-to-ebook](https://github.com/phuc-nt/scan-to-ebook)** ใช้ในขั้นตอนก่อนหน้าได้ โดยแปลงภาพถ่ายหรือไฟล์สแกนของหนังสือเป็น EPUB ด้วย vision LLM ซึ่งเป็นรูปแบบไฟล์ที่ AI reads books, page by page อ่านได้