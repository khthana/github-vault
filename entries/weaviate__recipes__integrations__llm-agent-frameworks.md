---
url: "https://github.com/weaviate/recipes/tree/main/integrations/llm-agent-frameworks"
displayName: "Weaviate"
category: "RAG :: Learning & Resources"
tags:
  - "vector-databases"
  - "notebooks"
  - "llm-frameworks"
  - "llamaindex"
  - "dspy"
summary: "Weaviate"
addedDate: "2026-05-08"
---

**`weaviate/recipes`** คือ repository สาธารณะที่พัฒนาและดูแลโดย **Weaviate B.V.** บริษัทผู้พัฒนา vector database โอเพนซอร์สสัญชาติดัตช์ โดย repository นี้มีจุดประสงค์เพื่อเผยแพร่ตัวอย่างการใช้งานแบบครบวงจร (end-to-end) ในรูปแบบของ Jupyter Notebook ครอบคลุมฟีเจอร์และการผสานการทำงานต่าง ๆ ของ Weaviate กับระบบนิเวศ AI โดยรอบ
ส่วน **`integrations/llm-agent-frameworks`** เป็น subdirectory ที่รวบรวม notebook เฉพาะสำหรับการเชื่อมต่อ Weaviate เข้ากับ **LLM frameworks** และ **agent frameworks** ชั้นนำ ซึ่งถือเป็นหมวดหมู่ที่มีความสำคัญเชิงกลยุทธ์ที่สุดของ repository นี้ เนื่องจากสะท้อนทิศทางการพัฒนา AI ในยุคที่ระบบ agentic กำลังกลายเป็นรูปแบบหลักของการสร้างแอปพลิเคชัน
### ผู้พัฒนาและบริบทขององค์กร
Weaviate B.V. ก่อตั้งขึ้นในเนเธอร์แลนด์และพัฒนา Weaviate ซึ่งเป็น **open-source vector database** ที่ออกแบบให้ scale ได้ถึงระดับ billions of objects พร้อม **hybrid search** ในตัวโดยไม่ต้องพึ่งพา plugin เพิ่มเติม Weaviate รองรับการเชื่อมต่อผ่าน REST, GraphQL และ client library หลายภาษา ทั้ง Python, JavaScript/TypeScript, Go และ Java ปัจจุบันบริษัทเสนอบริการทั้งในรูปแบบ open-source self-hosted, **Weaviate Cloud (WCD)** ที่เป็น managed service, และ marketplace deployment บน AWS, GCP และ Azure
repository `recipes` เปรียบได้กับ "cookbook" ทางการของบริษัท ซึ่งทีม developer relations และวิศวกรภายในบริษัทเป็นผู้เขียน notebook เหล่านี้ขึ้น โดยมีเป้าหมายลดเวลา onboarding ของนักพัฒนาที่ต้องการนำ Weaviate ไปผสานกับ framework ที่ตนใช้อยู่
### Frameworks ที่ครอบคลุมใน llm-agent-frameworks
ส่วน `llm-agent-frameworks` รองรับ framework ครอบคลุมหลากหลาย ได้แก่ **DSPy**, **Dynamiq**, **Haystack**, **LangChain**, **LlamaIndex**, **Mem0**, **n8n**, **Agno**, **CrewAI**, **Composio**, **Semantic Kernel** และ **Modaic** โดยแต่ละ framework ถูกจัดอยู่ใน subdirectory แยกต่างหาก พร้อม notebook เฉพาะที่ออกแบบให้รันได้ทั้งบนเครื่องท้องถิ่นและผ่าน Google Colab [Weaviate](https://weaviate.io/developers/integrations/llm-agent-frameworks)[GitHub](https://github.com/weaviate/recipes)
### สถาปัตยกรรมและรูปแบบเนื้อหา
เนื้อหาทั้งหมดนำเสนอในรูปแบบ **Jupyter Notebook (.ipynb)** โดยมี pattern ของการสอนที่สม่ำเสมอ ได้แก่ การติดตั้ง dependency, การเชื่อมต่อ Weaviate instance (ทั้งแบบ embedded และ cloud), การ ingest ข้อมูล, การสร้าง pipeline, และการ query ผลลัพธ์ออกมา
Weaviate ทำหน้าที่เป็น **vector store** กลางของทุก pipeline โดยแต่ละ framework จะ wrap การทำงานของ Weaviate ในลักษณะที่แตกต่างกัน เช่น LangChain ใช้ `WeaviateVectorStore` เป็น abstraction layer ขณะที่ LlamaIndex ใช้ `WeaviateVectorStoreIndex` และ Semantic Kernel ของ Microsoft ใช้ `WeaviateMemoryStore` เป็น **persistent memory backend** แทน `VolatileMemoryStore` ที่เก็บข้อมูลเฉพาะในหน่วยความจำชั่วคราว
### ฟีเจอร์และ Use Cases หลัก
**RAG Pipelines** เป็นหัวข้อที่ปรากฏในเกือบทุก framework โดยมี notebook ครอบคลุมทั้ง naive RAG pipeline และ advanced RAG pipeline ผ่าน LlamaIndex ซึ่งช่วยให้ผู้เรียนเห็นพัฒนาการของสถาปัตยกรรมตั้งแต่รูปแบบพื้นฐานไปจนถึงเทคนิคที่ซับซ้อนกว่า เช่น **re-ranking**, **self-correcting query engine**, และ **multi-tenant RAG** [GitHub](https://github.com/weaviate/recipes/blob/main/integrations/llm-agent-frameworks/llamaindex/retrieval-augmented-generation/naive_rag.ipynb)
**Agentic Memory** เป็นอีกหัวข้อสำคัญ โดยมี notebook แสดงการเพิ่ม long-term memory ให้แก่ AI agent โดยใช้ LlamaIndex เป็น orchestration layer, Weaviate เป็น vector memory block, และ Gemini เป็น language model ในทำนองเดียวกัน Mem0 ซึ่งเป็น open-source tool สำหรับเพิ่ม memory layer ให้แก่ agentic AI application ถูกนำมาผสาน กับ Weaviate เพื่อรองรับ operation พื้นฐานอย่างการ add, search, update และ delete memories [GitHub](https://github.com/weaviate/recipes/blob/main/integrations/llm-agent-frameworks/llamaindex/agent-memory/Memory_with_LlamaIndex_Weaviate_and_Gemini.ipynb)[GitHub](https://github.com/weaviate/recipes/blob/main/integrations/llm-agent-frameworks/mem0/quickstart_mem0_with_weaviate.ipynb)
**Agentic RAG Benchmark** เป็น notebook ที่เปรียบเทียบ Vanilla RAG กับ Agentic RAG บนงาน question answering เกี่ยวกับ Weaviate โดยทั้งสองระบบเชื่อมต่อกับ Weaviate instance ที่เก็บ blog post chunks ซึ่งแสดงให้เห็นความแตกต่างเชิงคุณภาพของผลลัพธ์อย่างชัดเจน [GitHub](https://github.com/weaviate/recipes/blob/main/integrations/llm-agent-frameworks/agentic-rag-benchmark/vanilla-rag-vs-agentic-rag.ipynb)
**DSPy Program Optimization** ครอบคลุม framework เช่น LangChain, LlamaIndex และ AutoGPT ที่เป็นแนวทางให้ LLM ทำงานแบบ agentic เพื่อ complete complex tasks โดย notebook ใน DSPy แสดงการ optimize RAG program ด้วย `BayesianSignatureOptimizer` จนได้คะแนนดีขึ้นอย่างมีนัยสำคัญ [GitHub](https://github.com/weaviate/recipes/blob/main/integrations/llm-agent-frameworks/dspy/1.Getting-Started-with-RAG-in-DSPy.ipynb)
### การติดตั้งและข้อกำหนดเบื้องต้น
รูปแบบการติดตั้งของทุก notebook เป็นมาตรฐานเดียวกัน นักพัฒนาต้องติดตั้ง **`weaviate-client`** ซึ่งเป็น Python client library หลักของ Weaviate ควบคู่กับ package เฉพาะของแต่ละ framework เช่น สำหรับ LlamaIndex จะใช้คำสั่ง:
bash
`pip install -U weaviate-client llama-index llama-index-vector-stores-weaviate llama-index-embeddings-openai`
สำหรับ Weaviate instance มีสองตัวเลือกหลัก คือการสร้าง 14-day free sandbox บน Weaviate Cloud และการรัน Weaviate vector database แบบ local ซึ่งรองรับทั้ง **embedded mode** ที่ไม่ต้องการ Docker และ **Docker Compose** สำหรับ deployment ที่มีความยืดหยุ่นมากกว่า ในส่วนของ LLM และ embedding model ส่วนใหญ่ใช้ **OpenAI** เป็น default provider แม้ว่าบาง notebook จะรองรับ Gemini, Cohere และ Anthropic ด้วยเช่นกัน [GitHub](https://github.com/weaviate/recipes/blob/main/integrations/llm-agent-frameworks/llamaindex/agent-memory/Memory_with_LlamaIndex_Weaviate_and_Gemini.ipynb)
### บริบทในระบบนิเวศ (Ecosystem)
Weaviate จัดประเภท integration ของตนเป็นหลายหมวด ได้แก่ Cloud Hyperscalers, Model Providers, Data Platforms, Compute Infrastructure, LLM and Agent Frameworks และ Operations ซึ่งแสดงให้เห็นว่า `llm-agent-frameworks` เป็นเพียงส่วนหนึ่งของ ecosystem ที่กว้างกว่านั้นมาก [Weaviate](https://weaviate.io/developers/integrations/llm-agent-frameworks)
ในเชิง strategic ความสำคัญของ directory นี้อยู่ที่การที่ Weaviate วางตัวเองไว้เป็น **memory layer** และ **knowledge store** กลางของ agentic AI systems ทั้งหมด ในยุคที่ framework ต่าง ๆ เช่น LangChain, LlamaIndex และ CrewAI กำลังแข่งขันกันเป็นชั้น orchestration บน Weaviate นั้นไม่ได้แข่งขันกับ framework เหล่านี้โดยตรง แต่ให้บริการเป็นชั้น persistence ที่อยู่ถัดลงไป ทำให้ notebook เหล่านี้ทำหน้าที่เป็นทั้งเอกสารประกอบทางเทคนิคและสื่อการตลาดเชิงเทคนิคพร้อมกัน
Weaviate รองรับ hybrid search ในตัว (ซึ่งรวม keyword search กับ vector search ไว้ด้วยกัน) และออกแบบมาให้ scale ได้ถึงระดับ billions of objects ทำให้เหมาะกับการใช้เป็น backend สำหรับ enterprise-grade agentic application ที่ต้องการทั้งความแม่นยำในการค้นหาและความสามารถในการ scale [GitHub](https://github.com/weaviate/recipes/blob/main/integrations/llm-agent-frameworks/semantic-kernel/weaviate-persistent-memory.ipynb)
โดยสรุป `integrations/llm-agent-frameworks` ใน `weaviate/recipes` คือ **living documentation** เชิงปฏิบัติที่ออกแบบมาให้นักพัฒนาสามารถ adopt Weaviate ร่วมกับ framework ที่ตนคุ้นเคยได้อย่างรวดเร็ว โดยครอบคลุมทั้ง use case ระดับเริ่มต้นอย่าง naive RAG ไปจนถึงระดับขั้นสูงอย่าง multi-agent memory management และ program optimization ผ่าน DSPy
