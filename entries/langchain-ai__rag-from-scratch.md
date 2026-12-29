---
url: "https://github.com/langchain-ai/rag-from-scratch"
displayName: "RAG From Scratch"
category: "RAG :: Learning & Resources"
tags:
  - "tutorials"
  - "notebooks"
  - "langchain"
summary: "ของ Langchain เอง"
addedDate: "2026-04-30"
---

**RAG From Scratch** คือ repository เชิงการศึกษาบน GitHub ที่พัฒนาและดูแลโดยทีมงาน **LangChain AI** (langchain-ai) โดยมี **Lance Martin** วิศวกรซอฟต์แวร์ของ LangChain ผู้มีวุฒิการศึกษาระดับปริญญาเอกด้าน applied machine learning จาก Stanford University เป็นผู้สร้างเนื้อหาหลัก โปรเจกต์นี้มีจุดประสงค์เพื่อถ่ายทอดความเข้าใจเกี่ยวกับ **Retrieval-Augmented Generation (RAG)** ตั้งแต่พื้นฐานจนถึงเทคนิคขั้นสูงที่ปรากฏในงานวิจัยล่าสุด โดยนำเสนอในรูปแบบ Jupyter Notebook ควบคู่กับ video series สาธารณะบน YouTube ซึ่งแต่ละ episode มีความยาวประมาณ 5–10 นาที
repository นี้ได้รับความสนใจในชุมชนนักพัฒนาอย่างกว้างขวาง โดยมีสถิติ **7,300+ stars** และ **1,800+ forks** บน GitHub สะท้อนให้เห็นถึงคุณค่าในฐานะแหล่งอ้างอิงด้าน RAG ที่ได้รับการยอมรับอย่างกว้างขวางในวงการ
### แรงจูงใจและปัญหาที่โปรเจกต์นี้แก้ไข
**Large Language Models (LLMs)** ได้รับการฝึกสอนบนชุดข้อมูลขนาดใหญ่แต่มีความตายตัว ส่งผลให้ไม่สามารถให้ข้อมูลที่เป็นปัจจุบัน (recent) หรือข้อมูลเฉพาะโดเมน (domain-specific) ที่ไม่ได้อยู่ในชุดข้อมูลฝึกสอนได้อย่างถูกต้อง แนวทางหนึ่งที่นิยมใช้เพื่อแก้ปัญหานี้คือ **fine-tuning** อย่างไรก็ตาม วิธีดังกล่าวมีต้นทุนสูงและไม่เหมาะสมกับการจดจำข้อเท็จจริงเฉพาะเจาะจง (factual recall) **RAG** จึงเป็นแนวทางที่ได้รับความนิยมอย่างแพร่หลาย เนื่องจากสามารถขยายความสามารถของ LLM โดยการดึงข้อมูลจากแหล่งภายนอกมาเป็น context ในขั้นตอน inference ผ่านกลไก **in-context learning** โดยไม่ต้องปรับเปลี่ยน model weights
### โครงสร้างและเนื้อหา
repository ประกอบด้วย Jupyter Notebook หลัก 5 ไฟล์ที่แบ่งตามกลุ่มเนื้อหา ได้แก่ `rag_from_scratch_1_to_4.ipynb`, `rag_from_scratch_5_to_9.ipynb`, `rag_from_scratch_10_and_11.ipynb`, `rag_from_scratch_12_to_14.ipynb` และ `rag_from_scratch_15_to_18.ipynb` ทั้งหมดเขียนด้วยภาษา Python และอาศัย Jupyter Notebook เป็นสื่อกลางในการนำเสนอ
เนื้อหาเริ่มต้นจากพื้นฐาน 3 ขั้นตอนหลักของ RAG คือ **Indexing**, **Retrieval** และ **Generation** ก่อนจะก้าวเข้าสู่เทคนิคขั้นสูง ซึ่งครอบคลุมหัวข้อที่สำคัญดังต่อไปนี้
ในกลุ่ม **Query Translation** โปรเจกต์นำเสนอ **Multi-Query** ซึ่งเป็นการ rewrite คำถามของผู้ใช้จากหลายมุมมองเพื่อให้ครอบคลุมมิติการค้นหาที่หลากหลายมากขึ้น, **RAG Fusion** ที่รวมผลลัพธ์จากหลาย query เข้าด้วยกัน, **Decomposition** ที่แบ่งคำถามซับซ้อนออกเป็นคำถามย่อย, **Step-Back Prompting** ที่กระตุ้นให้ LLM ถามคำถามระดับ higher-level ก่อนเพื่อดึง context ที่กว้างขึ้น และ **HyDE (Hypothetical Document Embeddings)** ที่ให้ LLM สร้าง document สมมติเพื่อใช้เป็น embedding แทน query โดยตรง ด้วยสมมติฐานว่าการค้นหาแบบ document-to-document ให้ผลที่แม่นยำกว่า query-to-document
ในกลุ่ม **Routing และ Query Construction** โปรเจกต์อธิบายเทคนิคการนำ query ไปยัง data source ที่เหมาะสมที่สุด ทั้งแบบ **logical routing** (โดยการให้ LLM วิเคราะห์ประเภทคำถาม) และ **semantic routing** (โดยการวัดความใกล้เคียงเชิงความหมายระหว่าง query กับ data source) รวมถึง **query construction** สำหรับการแปลง natural language query เป็น structured query สำหรับ metadata filtering
ในกลุ่ม **Advanced Indexing** โปรเจกต์นำเสนอ **Multi-Representation Indexing** ที่จัดเก็บ document ในรูปแบบที่ต่างกันหลายรูปแบบ (เช่น full document และ summary) เพื่อการค้นหาที่มีประสิทธิภาพในระดับที่แตกต่างกัน, **RAPTOR** (Recursive Abstractive Processing for Tree-Organized Retrieval) ซึ่งเป็นเทคนิคการทำ hierarchical indexing โดยการ cluster เอกสารและสร้าง summary แบบ recursive เพื่อรองรับคำถามทั้งระดับรายละเอียดและระดับภาพรวม และ **ColBERT** (Contextualized Late Interaction over BERT) ที่สร้าง token-level embedding แทน document-level embedding เดียว ช่วยให้การค้นหามีความละเอียดและแม่นยำสูงขึ้น
ส่วนเนื้อหาในช่วงท้ายครอบคลุม **CRAG (Corrective RAG)** ที่มีกลไก self-correction สำหรับตรวจสอบความเกี่ยวข้องของ retrieved documents และ fallback ไปยัง web search เมื่อจำเป็น, **Self-RAG** ที่ทำการประเมินคุณภาพของ retrieval และ generation ในลักษณะ unit testing แบบ in-the-loop และ **Adaptive RAG** ที่ใช้ LangGraph เพื่อ route query ตามระดับความซับซ้อน
### เทคโนโลยีและ Dependencies หลัก
โปรเจกต์อาศัย stack เทคโนโลยีที่ครอบคลุม ecosystem ของ LangChain เป็นหลัก **LangChain** ทำหน้าที่เป็น framework กลางสำหรับการประสาน components ต่างๆ ของ RAG pipeline ในขณะที่ **LangGraph** ซึ่งเป็น extension ของ LangChain สำหรับการสร้าง stateful multi-step workflow ถูกนำมาใช้ในการ implement เทคนิคขั้นสูงอย่าง CRAG, Self-RAG และ Adaptive RAG
สำหรับ **vector database** โปรเจกต์ใช้ **ChromaDB** เป็นตัวเลือกหลักสำหรับการจัดเก็บและค้นหา embedding ส่วน **OpenAI API** ถูกใช้เป็น LLM provider เริ่มต้น แต่ architecture ออกแบบให้รองรับ provider อื่นได้ รวมถึง **Cohere** ที่ถูกนำมาใช้ในตัวอย่างบางส่วน เช่น Adaptive RAG ด้วย command-R model
**Embedding model** หลักที่ใช้ในตัวอย่างต่างๆ มาจาก OpenAI Embeddings โดย package ที่จำเป็นสำหรับการรันตัวอย่างทั้งหมดได้แก่ `langchain`, `langchain_community`, `langchain-openai`, `tiktoken`, `chromadb`, `langchainhub` รวมถึง `youtube-transcript-api` และ `pytube` สำหรับตัวอย่างที่ดึงข้อมูลจาก YouTube transcript
### การติดตั้งและการเริ่มต้นใช้งาน
เนื่องจากโปรเจกต์ทั้งหมดอยู่ในรูปแบบ Jupyter Notebook การติดตั้งจึงไม่มีขั้นตอนที่ซับซ้อน ผู้ใช้สามารถ clone repository แล้วติดตั้ง dependencies ด้วย pip ได้โดยตรง จากนั้นเปิด notebook ผ่าน Jupyter Lab หรือ Google Colab ซึ่ง notebook แต่ละไฟล์ถูกออกแบบให้รันได้อิสระในตัวเอง
bash
`pip install langchain langchain_community langchain-openai<br>pip install tiktoken chromadb langchainhub<br>pip install youtube-transcript-api pytube cohere`
สิ่งที่ผู้ใช้ต้องเตรียมเพิ่มเติมคือ **OpenAI API key** สำหรับการเรียกใช้ LLM และ embedding model ซึ่งต้องกำหนดผ่าน environment variable ก่อนรัน notebook
### บริบทใน Ecosystem ที่เกี่ยวข้อง
โปรเจกต์นี้มีความสำคัญเชิง ecosystem หลายมิติ ในฐานะที่ **LangChain** เป็นหนึ่งใน framework สำหรับ LLM application ที่ได้รับความนิยมสูงสุดในวงการ การที่ทีมงานผลิตเนื้อหาการศึกษาคุณภาพสูงในรูปแบบ open source นี้จึงทำหน้าที่เป็นทั้ง **reference implementation** และ **tutorial** สำหรับชุมชนนักพัฒนาทั่วโลก
แต่ละเทคนิคใน repository มีการอ้างอิง paper วิจัยต้นฉบับอย่างชัดเจน เช่น HyDE อ้างอิงงานของ Gao et al., RAPTOR อ้างอิงงานของ Sarthi et al., ColBERT อ้างอิงงานของ Khattab และ Zaharia, Self-RAG อ้างอิงงานของ Asai et al. และ Adaptive RAG อ้างอิงงานของ Jeong et al. ทำให้โปรเจกต์นี้ทำหน้าที่เป็น **bridge** ระหว่างงานวิจัยเชิงวิชาการและการ implementation เชิงปฏิบัติที่นักพัฒนาสามารถนำไปใช้ได้จริง
นอกจากนี้ เนื้อหาใน repository ยังมีการเชื่อมโยงกับ **LangSmith** สำหรับ observability และ tracing ของ RAG pipeline ทำให้ผู้ใช้สามารถ debug และประเมินประสิทธิภาพของระบบได้ในบริบท production-grade อีกด้วย
