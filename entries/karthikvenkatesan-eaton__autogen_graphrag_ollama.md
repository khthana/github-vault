---
url: "https://github.com/karthikvenkatesan-eaton/Autogen_GraphRAG_Ollama"
displayName: "Autogen_GraphRAG_Ollama"
category: "RAG :: Frameworks & Tools"
tags:
  - "graphrag"
  - "multi-agent"
  - "autogen"
  - "ollama"
  - "local-llm"
summary: "บูรณาการ  GraphRAG, AutoGen, Ollama และ Chainlit เพื่อสร้างระบบ multi-agent RAG"
addedDate: "2026-04-30"
---

**Autogen_GraphRAG_Ollama** คือโปรเจกต์ open-source ที่พัฒนาโดย **karthik-codex** (Karthik) นักพัฒนาอิสระที่เผยแพร่บทความประกอบผ่าน Medium เป้าหมายหลักของโปรเจกต์นี้คือการบูรณาการเทคโนโลยี RAG (Retrieval-Augmented Generation) ขั้นสูงสี่ชิ้นเข้าด้วยกัน ได้แก่ **GraphRAG**, **AutoGen**, **Ollama** และ **Chainlit** เพื่อสร้างระบบ multi-agent RAG ที่สามารถทำงานได้ครบวงจรบนเครื่องท้องถิ่น (fully local) โดยไม่ต้องพึ่งพา OpenAI API หรือบริการ cloud ใด ๆ และไม่มีค่าใช้จ่ายในการ inference
จุดเด่นที่ทำให้โปรเจกต์นี้มีความสำคัญคือการแก้ปัญหาข้อจำกัดเดิมของ **Microsoft GraphRAG** ซึ่งออกแบบมาให้ทำงานร่วมกับ OpenAI API เป็นหลัก โปรเจกต์นี้จึงทำการ patch ระดับ package เพื่อให้ GraphRAG สามารถเรียกใช้โมเดลภาษาและ embedding model ที่ run อยู่ใน Ollama บนเครื่องตัวเองได้แทน

---

### เทคโนโลยีและสถาปัตยกรรม

โปรเจกต์นี้ประกอบด้วยชั้นเทคโนโลยีที่ซ้อนกันอย่างชัดเจน
**Microsoft GraphRAG** คือแกนกลางของระบบ RAG ในโปรเจกต์นี้ GraphRAG แตกต่างจาก RAG แบบดั้งเดิม (vector similarity search) ตรงที่มันสร้าง **knowledge graph** จากเอกสาร input ก่อน แล้วใช้โครงสร้างกราฟนั้นในการตอบคำถามผ่านสองโหมด คือ **local search** ซึ่งค้นหาข้อมูลเฉพาะจุดจาก entity และ community ที่เกี่ยวข้องโดยตรง และ **global search** ซึ่งสังเคราะห์ความรู้ในภาพกว้างจากทั้ง graph ความสามารถนี้ทำให้ GraphRAG ตอบคำถามที่ต้องอาศัยการเชื่อมโยงข้ามเอกสารได้ดีกว่า RAG แบบเดิมอย่างมีนัยสำคัญ
**Microsoft AutoGen** ทำหน้าที่เป็น multi-agent orchestration framework โดยในระบบนี้มี agent สองตัวทำงานร่วมกันผ่าน **GroupChat** ได้แก่ `Retriever` ซึ่งเป็น `AssistantAgent` ที่รับผิดชอบการเรียกฟังก์ชัน `query_graphRAG` และ `User_Proxy` ซึ่งเป็น `ChainlitUserProxyAgent` ที่ทำหน้าที่ประสานงานระหว่างผู้ใช้กับ agent ฝั่ง retrieval กระบวนการสื่อสารระหว่าง agent ถูกควบคุมด้วย `state_transition` function ที่กำหนดว่า agent ตัวใดจะพูดต่อในแต่ละ round
**Ollama** ทำหน้าที่เป็น local LLM runtime โมเดลที่ใช้ในโปรเจกต์ประกอบด้วย **Mistral** และ **LLaMA3** สำหรับ inference และ **nomic-embed-text** สำหรับสร้าง embedding vector ของเอกสาร ซึ่งช่วยให้ระบบทำงานได้โดยสมบูรณ์แบบ offline
**LiteLLM** ทำหน้าที่เป็น proxy server ที่แปลง API call รูปแบบ OpenAI ให้เข้ากันได้กับ Ollama เนื่องจาก AutoGen ออกแบบมาสำหรับ OpenAI API โดย default การมี LiteLLM คั่นกลางจึงทำให้ AutoGen สามารถเรียก LLaMA3 จาก Ollama ผ่าน function calling ได้โดยไม่ต้องแก้ไข AutoGen source code
**Chainlit** ทำหน้าที่เป็น web UI framework ที่มี widget สำหรับปรับ setting ได้แบบ interactive ได้แก่ การสลับระหว่าง local/global search, การเลือก content type ของผลลัพธ์ (เช่น single paragraph หรือ multiple-page report) และการกำหนด community level ของ GraphRAG

---

### ฟีเจอร์หลัก

ฟีเจอร์ที่โดดเด่นที่สุดของโปรเจกต์นี้คือการ **รัน GraphRAG แบบ offline ทั้งหมด** รวมถึงทั้ง embedding pipeline และ LLM inference โดยไม่มีค่าใช้จ่าย ซึ่งตรงข้ามกับการใช้ GraphRAG ตามเอกสารทางการที่ต้องเชื่อมต่อ OpenAI
การรองรับ **non-OpenAI function calling** ผ่าน LiteLLM proxy ถือเป็นงานทางวิศวกรรมที่มีความสำคัญ เพราะ AutoGen ในเวอร์ชันที่โปรเจกต์นี้ใช้ไม่รองรับ function calling กับ non-OpenAI model โดยตรง การเพิ่ม LiteLLM เป็นตัวกลางจึงแก้ปัญหานี้ได้อย่างสะอาด
ระบบยังรองรับการ **ปรับแต่ง runtime** ผ่าน Chainlit UI เช่น การเปลี่ยน community level ซึ่งส่งผลต่อขอบเขตของ graph ที่ GraphRAG ใช้ในการค้นหา ทำให้ผู้ใช้สามารถ trade-off ระหว่างความกว้างและความเฉพาะเจาะจงของคำตอบได้โดยไม่ต้อง restart ระบบ

---

### กระบวนการติดตั้งและ Setup

กระบวนการติดตั้งมีขั้นตอนที่ต้องดำเนินการตามลำดับอย่างเคร่งครัด เริ่มจากการติดตั้ง Ollama และ pull โมเดลที่จำเป็น จากนั้นสร้าง Python virtual environment (รองรับทั้ง conda และ venv) และติดตั้ง dependencies ผ่าน `requirements.txt`
ขั้นตอนที่มีความละเอียดอ่อนที่สุดคือการ **patch ไฟล์ภายใน GraphRAG package** โดยเฉพาะ `openai_embeddings_llm.py` และ `embedding.py` ซึ่งโปรเจกต์เตรียมไว้ใน `utils/` folder สาเหตุที่ต้องทำเช่นนี้เพราะ GraphRAG เขียน embedding layer ผูกกับ OpenAI โดยตรง การแทนที่ไฟล์เหล่านี้จึงเป็นวิธีที่ผู้พัฒนาเลือกใช้แทนการ fork GraphRAG อย่างเป็นทางการ
หลังจาก patch แล้ว ผู้ใช้ต้องสร้าง knowledge graph จากเอกสารใน `./input` ด้วยคำสั่ง `python -m graphrag.index --root .` กระบวนการนี้อาจใช้เวลานานขึ้นอยู่กับปริมาณเอกสารและความเร็วของ hardware จากนั้นเปิด LiteLLM proxy server ด้วย `litellm --model ollama_chat/llama3` ก่อนจะ run แอปพลิเคชันด้วย `chainlit run appUI.py`

---

### บริบทใน Ecosystem ที่เกี่ยวข้อง

โปรเจกต์นี้ตั้งอยู่บนจุดตัดของสามกระแสสำคัญใน AI ecosystem ปัจจุบัน กระแสแรกคือ **local LLM movement** ที่ขับเคลื่อนโดยเครื่องมืออย่าง Ollama และ LM Studio ซึ่งมุ่งให้ผู้ใช้มีอำนาจควบคุมข้อมูลและค่าใช้จ่ายอย่างสมบูรณ์ กระแสที่สองคือ **GraphRAG paradigm** ที่ Microsoft เสนอว่าการสร้าง knowledge graph ก่อน retrieval ให้คุณภาพคำตอบที่ดีกว่า vector search สำหรับข้อมูลที่มีโครงสร้างความสัมพันธ์ซับซ้อน และกระแสที่สามคือ **agentic AI** ที่ให้ LLM ทำงานแบบ autonomous agent ผ่าน function calling แทนที่จะตอบคำถามแบบ one-shot
ด้วย 839 stars และ 165 forks ณ ช่วงที่ตรวจสอบ โปรเจกต์นี้ได้รับความสนใจจาก community ในระดับที่สะท้อนว่ามีความต้องการจริงสำหรับ GraphRAG ที่ทำงานแบบ privacy-preserving อย่างไรก็ตาม เนื่องจากโปรเจกต์ใช้วิธี patch GraphRAG package โดยตรง จึงมีความเสี่ยงด้าน compatibility เมื่อ GraphRAG มีการอัปเดต version ซึ่งเป็นข้อจำกัดที่ผู้นำไปใช้งานควรระวัง