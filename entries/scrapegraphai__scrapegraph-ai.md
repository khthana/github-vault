---
url: "https://github.com/ScrapeGraphAI/Scrapegraph-ai"
displayName: "ScrapeGraphAI"
category: "Web Scraping"
tags:
  - "information-extraction"
  - "python"
  - "local-llm"
  - "ollama"
  - "playwright"
  - "web-scraping"
summary: "Python library สำหรับดึงข้อมูลจากเว็บไซต์และเอกสารในเครื่องด้วย LLM โดยระบุข้อมูลที่ต้องการเป็น prompt แล้วได้ผลลัพธ์แบบมีโครงสร้าง ใช้ได้ทั้ง LLM ผ่าน API และ local model ผ่าน Ollama"
addedDate: "2026-12-30"
---

**ScrapeGraphAI** คือ Python library สำหรับทำ **web scraping** ที่ใช้ **LLM** ร่วมกับ **graph logic** ในการสร้าง scraping pipeline สำหรับเว็บไซต์และเอกสารในเครื่อง เช่น XML, HTML, JSON และ Markdown ผู้ใช้ระบุข้อมูลที่ต้องการด้วย prompt พร้อมแหล่งข้อมูล จากนั้น library จะดึงข้อมูลส่วนนั้นออกมาให้

## ผู้พัฒนา

โครงการนี้เผยแพร่ในนาม **ScrapeGraph AI** โดย README ระบุผู้เขียนสองคน คือ Marco Vinciguerra และ Lorenzo Padoan ซอร์สโค้ดใช้สัญญาอนุญาต **MIT**

นอกจาก library แบบ open source แล้ว ผู้พัฒนายังให้บริการ **managed API** แบบคิดค่าใช้จ่ายตามการใช้งาน ซึ่งเรียกผ่าน SDK สำหรับ Python และ JavaScript/TypeScript ที่แยกออกไปต่างหาก

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

การทำงานจัดเป็น **graph pipeline** สำเร็จรูปหลายแบบ แต่ละแบบเป็น class ที่รับ prompt, แหล่งข้อมูล และ configuration แล้วสั่งทำงานด้วย method `run()` การดึงเนื้อหาจากเว็บไซต์อาศัย **Playwright** ซึ่งกำหนดได้ว่าจะเปิด browser แบบ headless หรือไม่

ส่วนของ LLM เลือกได้จาก configuration โดยไม่ต้องแก้โค้ดส่วนอื่น รองรับบริการผ่าน API เช่น **OpenAI**, **Groq**, **Azure**, **Gemini** และ **MiniMax** รวมถึง local model ผ่าน **Ollama**

library แบบ open source ทำงานบนโครงสร้างพื้นฐานของผู้ใช้เอง ผู้ใช้จึงต้องจัดเตรียม LLM, browser, proxy, การรับมือระบบ anti-bot และการขยายระบบด้วยตนเอง ส่วน managed API รวมสิ่งเหล่านี้ไว้ให้แล้ว และมีความสามารถ Crawl กับ Monitor แบบตั้งเวลาเพิ่มเติม

## ฟีเจอร์หลัก

pipeline มาตรฐานที่มีให้ใช้ ได้แก่

- **SmartScraperGraph**: ดึงข้อมูลจากหน้าเว็บเดียวหรือไฟล์ในเครื่อง โดยใช้เพียง prompt และแหล่งข้อมูล เป็น pipeline ที่ใช้บ่อยที่สุด
- **SmartScraperMultiGraph**: ดึงข้อมูลจากหลายหน้าด้วย prompt เดียวและรายการแหล่งข้อมูล
- **SearchGraph**: ดึงข้อมูลจากผลการค้นหาอันดับต้น ๆ ของ search engine
- **SpeechGraph**: ดึงข้อมูลจากหน้าเว็บแล้วสร้างเป็นไฟล์เสียง
- **ScriptCreatorGraph**: ดึงข้อมูลจากหน้าเว็บแล้วสร้างเป็น Python script
- **ScriptCreatorMultiGraph**: สร้าง Python script สำหรับดึงข้อมูลจากหลายหน้าและหลายแหล่ง

pipeline เหล่านี้มีรุ่น multi ซึ่งเรียกใช้ LLM แบบขนานได้ ในตัวอย่างของ SmartScraperGraph ผลลัพธ์เป็น dictionary ของ Python ที่แปลงเป็น JSON ต่อได้ทันที

## การติดตั้งและการใช้งาน

ติดตั้งผ่าน PyPI แล้วติดตั้ง browser ของ Playwright สำหรับดึงเนื้อหาจากเว็บไซต์ โดย README แนะนำให้ติดตั้งใน virtual environment

```bash
pip install scrapegraphai
playwright install
```

การใช้งานพื้นฐานเริ่มจากกำหนด LLM ใน configuration จากนั้นสร้าง graph พร้อม prompt และแหล่งข้อมูล แล้วสั่งทำงาน

```python
from scrapegraphai.graphs import SmartScraperGraph

graph = SmartScraperGraph(
    prompt="Extract useful information from the webpage",
    source="https://scrapegraphai.com/",
    config={"llm": {"model": "ollama/llama3.2", "model_tokens": 8192, "format": "json"}},
)
result = graph.run()
```

หากใช้ local model ต้องติดตั้ง Ollama และดาวน์โหลด model ด้วยคำสั่ง `ollama pull` ก่อน หากใช้บริการผ่าน API ให้ระบุ API key และชื่อ model ใน configuration แทน

library เก็บ **telemetry** แบบไม่ระบุตัวตน ซึ่งปิดได้โดยกำหนด environment variable `SCRAPEGRAPHAI_TELEMETRY_ENABLED=false` ผู้พัฒนาระบุด้วยว่าเครื่องมือนี้มีไว้เพื่อการสำรวจข้อมูลและการวิจัยเท่านั้น

## บริบทในระบบนิเวศ

ScrapeGraphAI เชื่อมต่อกับ LLM framework เช่น LangChain, LlamaIndex, CrewAI, Agno และ CamelAI กับแพลตฟอร์มแบบ low-code เช่น Pipedream, Bubble, Zapier, n8n และ Dify และมี **MCP server** ให้ใช้งาน

- [CyberScraper 2077](https://github.com/itsOwen/CyberScraper-2077) ใช้ LLM ดึงข้อมูลจากคำสั่งภาษามนุษย์และรองรับ Ollama เช่นเดียวกัน แต่เป็นแอปที่ใช้งานผ่านหน้าจอ Streamlit มี Stealth Mode และส่งออกเป็น CSV, Excel หรือ Google Sheets ได้ ขณะที่ ScrapeGraphAI เป็น library สำหรับเรียกใช้จากโค้ด
- [Scrapling](https://github.com/D4Vinci/Scrapling) เป็น Python framework ที่เลือกข้อมูลด้วย CSS และ XPath ปรับตามโครงสร้างหน้าเว็บที่เปลี่ยนไปได้ และมีระบบหลบเลี่ยงการตรวจจับกับ proxy rotation ในตัว ต่างจาก ScrapeGraphAI ที่ใช้ LLM ตีความเนื้อหาตาม prompt
- [CrewAI](https://github.com/crewaiinc/crewai) เป็น framework สำหรับประสานงาน AI agent หลายตัว ซึ่ง agent เรียกใช้ tool ภายนอกได้ จึงใช้ร่วมกับ ScrapeGraphAI ในงานที่ agent ต้องดึงข้อมูลจากเว็บ