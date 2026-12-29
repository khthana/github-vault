---
url: "https://github.com/semantica-agi/semantica"
displayName: "Semantica"
category: "Knowledge & Memory"
tags:
  - "knowledge-graphs"
  - "graphrag"
  - "context-engineering"
  - "mcp-servers"
  - "ontology"
  - "provenance"
summary: "Python library สำหรับแปลงข้อมูลองค์กรเป็น knowledge graph และ Context Graph ให้ AI agent ใช้เป็นบริบท พร้อม reasoning แบบ deterministic, ontology และบันทึกที่มาของข้อมูลและการตัดสินใจเพื่อการตรวจสอบย้อนหลัง"
addedDate: "2026-12-29"
---

**Semantica** คือ Python library แบบ open-source ที่ทำหน้าที่เป็น **semantic layer** และ **context layer** ให้กับระบบ AI ใช้สำหรับแปลงข้อมูลองค์กรที่กระจัดกระจายให้เป็น **knowledge graph** และ **Context Graph** ที่สืบค้นได้ พร้อมบันทึกที่มาของข้อเท็จจริงและเหตุผลของการตัดสินใจแต่ละครั้ง โปรเจกต์มุ่งแก้ข้อจำกัดของ AI agent ที่อาศัยเพียงความคล้ายของ embedding ซึ่งไม่มีโครงสร้างความสัมพันธ์และอธิบายที่มาของผลลัพธ์ไม่ได้ โดยเน้นงานในสาขาที่มีการกำกับดูแล เช่น การเงิน การแพทย์ กฎหมาย และภาครัฐ

## ผู้พัฒนา

Semantica เผยแพร่ภายใต้บัญชี GitHub `semantica-agi` และใช้สัญญาอนุญาต **MIT**

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

ระบบออกแบบเป็น pipeline ตั้งแต่ต้นจนจบ เริ่มจากการนำเข้าข้อมูล แยกวิเคราะห์ ปรับให้เป็นมาตรฐาน แบ่งส่วน และสกัด entity กับความสัมพันธ์ จากนั้นตรวจหาข้อมูลที่ขัดแย้งและรวมข้อมูลซ้ำก่อนสร้าง knowledge graph แต่ละขั้นเป็น module ที่ import แยกใช้ได้

ชั้นที่ทำงานบน knowledge graph ประกอบด้วย ontology, reasoning, provenance และบันทึกการตัดสินใจ การสร้างกราฟ การให้เหตุผล และการบันทึกที่มาทำงานแบบ **deterministic** โดยไม่จำเป็นต้องใช้ LLM หากต้องการใช้ LLM สามารถเลือกผู้ให้บริการได้หลายราย เช่น OpenAI, Anthropic และ Gemini

ชั้นจัดเก็บข้อมูลสลับ backend ได้ โดยรองรับสามกลุ่ม

- **RDF triple store:** Oxigraph, Blazegraph, Apache Jena และ Eclipse RDF4J
- **Labeled Property Graph:** Neo4j, FalkorDB, Apache AGE และ AWS Neptune
- **Vector store:** FAISS, Qdrant, Weaviate, Milvus, Pinecone, PgVector และ SQLite

## ฟีเจอร์หลัก

- **Context Graph:** เก็บ entity ความสัมพันธ์ การตัดสินใจ และข้อเท็จจริงเป็น node ที่สืบค้นด้วย graph traversal และเรียกดูสถานะของกราฟ ณ วันที่ในอดีตได้
- **Decision Intelligence:** บันทึกการตัดสินใจของ AI เป็น node ในกราฟ เชื่อมโยงเหตุและผล ค้นหากรณีที่คล้ายกันในอดีต วิเคราะห์ผลกระทบ และตรวจสอบตามกฎที่กำหนด
- **Reasoning:** รองรับ forward chaining, Rete network, Datalog และ SPARQL พร้อมแสดงเส้นทางการให้เหตุผล
- **Provenance:** บันทึกที่มาของข้อมูลตามมาตรฐาน **W3C PROV-O** และส่งออกเพื่อการตรวจสอบได้
- **Ontology:** สร้าง OWL จากข้อมูล ตรวจสอบด้วย SHACL และจัดการคำศัพท์ควบคุมด้วย SKOS
- **การจัดการคุณภาพข้อมูล:** ตรวจหาและแก้ข้อเท็จจริงที่ขัดแย้งกันระหว่างแหล่งข้อมูล และรวม entity ที่ซ้ำกันโดยรักษาข้อมูลที่มาไว้
- **การนำเข้าข้อมูล:** รองรับไฟล์เอกสาร เว็บ ฐานข้อมูล message stream, Git และอีเมล รวมถึง Databricks, Snowflake และ SAP
- **GraphRAG chunking:** แบ่งเอกสารโดยรักษาขอบเขตของ entity และความสัมพันธ์ไว้
- **Graph analytics และ visualization:** วิเคราะห์ centrality, community, link prediction และเส้นทางที่สั้นที่สุด พร้อมแสดงกราฟแบบโต้ตอบในเบราว์เซอร์

ความสามารถด้านการอธิบายครอบคลุมเฉพาะสิ่งที่อยู่นอกโมเดล ได้แก่ บริบทที่ป้อนเข้า การตัดสินใจที่ได้ ที่มา และนโยบายที่ใช้ ไม่ได้เปิดเผยกระบวนการคิดภายในของ LLM

## การติดตั้งและการใช้งาน

Semantica ต้องใช้ **Python 3.11.5** ขึ้นไป ติดตั้งผ่าน pip และตรวจสอบการติดตั้งด้วยคำสั่ง `semantica doctor`

```bash
pip install semantica
semantica doctor
```

ความสามารถบางส่วนต้องติดตั้ง extra เพิ่ม เช่น `semantica[documents]` สำหรับการนำเข้าข้อมูลจากเว็บ `semantica[db-databricks]`, `semantica[db-snowflake]` และ `semantica[agno]`

ตัวอย่างการบันทึกการตัดสินใจและสืบย้อนสาเหตุ

```python
from semantica.context import ContextGraph

graph = ContextGraph(advanced_analytics=True)

decision_id = graph.record_decision(
    category="vendor_selection",
    scenario="Choose cloud provider for HIPAA workload",
    reasoning="AWS offers BAA, mature HIPAA tooling, and existing team expertise",
    outcome="selected_aws",
    confidence=0.93,
)

chain = graph.trace_decision_chain(decision_id)
```

นอกจากการเรียกใช้จากโค้ด ระบบยังเข้าถึงได้ผ่าน **CLI**, **REST API** และ **MCP server**

ผู้พัฒนาระบุข้อจำกัดว่าตัวจับคู่เงื่อนไขของ `ReteEngine` ยังเป็นแบบเรียบง่าย จึงควรตรวจสอบผลลัพธ์กับชุดกฎจริงก่อนนำไปใช้ควบคุมการปฏิบัติตามข้อกำหนดในระบบ production

## บริบทในระบบนิเวศ

Semantica วางตำแหน่งเป็นส่วนเสริมของ LLM, vector store และ agent framework ที่มีอยู่เดิม ไม่ใช่สิ่งทดแทน โดยมีส่วนเชื่อมต่อกับ Agno, CrewAI และ LangChain

[Cognee](https://github.com/topoteretes/cognee) เป็นทางเลือกที่ใกล้เคียงในด้านการใช้ knowledge graph เป็นบริบทให้ AI agent และรองรับ Neo4j, FalkorDB และ MCP เช่นกัน แต่เน้นบทบาทชั้นความจำของ agent ที่จดจำข้ามเซสชันและเรียนรู้เพิ่มเติมได้ ส่วน Semantica เน้น ontology การให้เหตุผลตามกฎ และการตรวจสอบย้อนหลัง

[LightRAG](https://github.com/hkuds/lightrag) เป็นทางเลือกสำหรับงานถามตอบจากเอกสารด้วย knowledge graph ร่วมกับ vector retrieval โดยใช้ LLM สกัด entity และความสัมพันธ์ในขั้นตอน indexing ขณะที่ Semantica สร้างกราฟได้โดยไม่บังคับใช้ LLM และครอบคลุมการบันทึกการตัดสินใจกับการกำกับดูแลข้อมูลด้วย