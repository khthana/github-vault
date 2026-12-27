---
url: "https://github.com/NirDiamant/RAG_Techniques"
displayName: "RAG_Techniques"
category: "RAG"
tags:
  - "tutorials"
  - "notebooks"
  - "agentic-rag"
  - "evaluation"
summary: "รวบรวมเทคนิค Retrieval-Augmented Generation (RAG) ขั้นสูงไว้ในที่เดียว"
addedDate: "2026-04-30"
---

**RAG_Techniques** เป็น repository สาธารณะบน GitHub ที่รวบรวมเทคนิค **Retrieval-Augmented Generation (RAG)** ขั้นสูงไว้ในที่เดียวอย่างครบถ้วนและเป็นระบบที่สุดแหล่งหนึ่งในโลก ณ ปัจจุบัน โดยมีจำนวน star สะสมเกิน 24,700 และ fork มากกว่า 2,900 ครั้ง ซึ่งสะท้อนให้เห็นถึงการยอมรับอย่างกว้างขวางจากชุมชนนักพัฒนาและนักวิจัยด้าน AI ทั่วโลก เป้าหมายหลักของโปรเจกต์นี้คือการทำหน้าที่เป็น **knowledge hub** เชิงปฏิบัติที่ให้ทั้งแนวคิดทางทฤษฎีและโค้ดที่ runnable ได้จริง เพื่อช่วยให้นักวิจัยและวิศวกรสามารถพัฒนาระบบ RAG ที่มีความแม่นยำ ประสิทธิภาพ และความสมบูรณ์ทางบริบทสูงขึ้น
### ผู้พัฒนาและบริบทชุมชน
โปรเจกต์นี้ริเริ่มและดูแลหลักโดย **Nir Diamant** ผู้เชี่ยวชาญด้าน AI ที่มีฐานผู้ติดตามใน newsletter ชื่อ DiamantAI กว่า 50,000 คน ในฐานะผู้สร้างเนื้อหาเชิงวิชาการด้าน Generative AI นอกจากนี้ยังมี contributor จากชุมชนอีกกว่า 34 คน โปรเจกต์มีชุมชนรองรับหลายช่องทาง ได้แก่ Discord community, subreddit r/EducationalAI และ newsletter รายสัปดาห์ ซึ่งทำให้ repository นี้มีลักษณะเป็น **community-driven project** ที่เติบโตอย่างต่อเนื่องจากการมีส่วนร่วมของผู้ใช้จากทั่วโลก โดย sponsor เชิงองค์กร ได้แก่ Contextual AI และ CodeRabbit
### เทคโนโลยีและสถาปัตยกรรมโดยรวม
ภาษาหลักที่ใช้ใน repository คือ **Python** (5.1%) และ **Jupyter Notebook** (94.9%) โดยโน้ตบุ๊กแต่ละไฟล์ถูกออกแบบให้รันได้บน **Google Colab** โดยตรง ซึ่งลดอุปสรรคด้านการตั้งค่าสภาพแวดล้อมลงได้อย่างมีนัยสำคัญ framework หลักที่ครอบคลุมในโปรเจกต์นี้มีสองตัวคือ **LangChain** และ **LlamaIndex** ซึ่งถือเป็นสองกรอบงานที่ได้รับความนิยมสูงสุดในการพัฒนาระบบ LLM application ระดับ production โดยแต่ละเทคนิคมักให้ implementation ทั้งสองแบบคู่กัน เพื่อให้ผู้ใช้เปรียบเทียบแนวทางและเลือกใช้ได้ตามความถนัด
โครงสร้างไฟล์ของ repository แบ่งออกเป็น `all_rag_techniques/` สำหรับ Jupyter Notebooks ที่มีคำอธิบายละเอียด, `all_rag_techniques_runnable_scripts/` สำหรับไฟล์ Python ที่ปรับให้รันใน production ได้, `evaluation/` สำหรับ notebook ที่เกี่ยวกับการประเมินผลระบบ, `data/` สำหรับ dataset ตัวอย่าง, และ `tests/` สำหรับชุดทดสอบ โดยมี `helper_functions.py` เป็น utility module ที่ใช้ร่วมกันทั่วทั้งโปรเจกต์
### เทคนิคที่ครอบคลุมและการจัดหมวดหมู่
โปรเจกต์จัดเรียงเทคนิค RAG ไว้ทั้งหมด 34 รายการ แบ่งเป็นหมวดหมู่ตามระดับความซับซ้อนและวัตถุประสงค์
**หมวด Foundational** ครอบคลุม Simple RAG, RAG กับ CSV files, Reliable RAG ที่เพิ่มกระบวนการตรวจสอบความเกี่ยวข้องของเอกสาร, การเลือก Chunk Size ที่เหมาะสม และ **Proposition Chunking** ซึ่งเป็นเทคนิคแยกข้อความออกเป็น factual statement ย่อยๆ ที่สมบูรณ์ในตัวเอง พร้อมระบบตรวจสอบคุณภาพ
**หมวด Query Enhancement** นำเสนอ **Query Transformations** ที่รวม Query Rewriting, Step-back Prompting และ Sub-query Decomposition เข้าด้วยกัน รวมถึง **HyDE (Hypothetical Document Embedding)** ที่สร้างเอกสารสมมติเพื่อเชื่อมช่องว่างระหว่าง query กับ embedding space และ **HyPE (Hypothetical Prompt Embedding)** ซึ่งเป็นการพัฒนาต่อยอดจาก HyDE โดยย้ายการสร้าง hypothetical question ไปไว้ที่ขั้นตอน indexing แทน query time ส่งผลให้ context precision เพิ่มขึ้นถึง 42 percentage points และ claim recall เพิ่มขึ้นถึง 45 percentage points
**หมวด Context Enrichment** ประกอบด้วย Contextual Chunk Headers, Relevant Segment Extraction, Semantic Chunking ที่แบ่ง chunk ตามความสอดคล้องเชิงความหมาย, **Contextual Compression** ที่ใช้ LLM บีบอัดข้อมูลที่ดึงมาให้กระชับขึ้น และ Document Augmentation ที่เพิ่ม hypothetical question ลงในเอกสารก่อน indexing
**หมวด Advanced Retrieval** ได้แก่ Fusion Retrieval ที่รวม keyword-based search กับ vector-based search, Intelligent Reranking ด้วย Cross-Encoder หรือ LLM-based scoring, Multi-faceted Filtering, Hierarchical Indices ที่สร้างดัชนีสองชั้นระหว่าง summary กับ chunk, Ensemble Retrieval, **Dartboard Retrieval** ที่ optimize ทั้ง relevance และ diversity ในเวลาเดียวกัน และ Multi-modal Retrieval ที่รองรับทั้งเอกสาร รูปภาพ และสื่ออื่น ๆ โดยใช้ทั้งแนวทาง captioning และ ColPali
**หมวด Iterative และ Adaptive** นำเสนอ Feedback Loop Retrieval, Adaptive Retrieval ที่จำแนกประเภทของ query แล้วเลือกกลยุทธ์การดึงข้อมูลที่เหมาะสม และ Iterative Retrieval ที่ทำหลายรอบเพื่อปิดช่องว่างของข้อมูล
**หมวด Advanced Architecture** เป็นหมวดที่ซับซ้อนที่สุด ครอบคลุม **Graph RAG** ทั้งในเวอร์ชัน LangChain, Microsoft GraphRAG และ Milvus-based implementation, **RAPTOR** ที่ใช้ abstractive summarization สร้างโครงสร้างข้อมูลแบบ tree, **Self-RAG** ที่ให้โมเดลตัดสินใจเองว่าจะดึงข้อมูลหรือไม่และจะใช้อย่างไร, **Corrective RAG (CRAG)** ที่มีกลไกประเมินและแก้ไขผลการดึงข้อมูลโดยสามารถ fallback ไปค้นหาจากเว็บได้ และ Agentic RAG กับ Contextual AI ที่สาธิตการสร้าง production-ready pipeline สำหรับการวิเคราะห์เอกสารทางการเงิน
**หมวด Evaluation** นำเสนอสองเครื่องมือ ได้แก่ **DeepEval** ที่วัด correctness, faithfulness และ contextual relevancy และ **GroUSE** ซึ่งเป็น framework สำหรับประเมิน grounded generation ด้วย 6 metrics พร้อม unit test สำหรับ custom LLM judge
### การติดตั้งและการเริ่มต้นใช้งาน
กระบวนการเริ่มต้นใช้งาน repository นี้มีความเรียบง่าย ผู้ใช้เพียง clone repository ผ่าน `git clone https://github.com/NirDiamant/RAG_Techniques.git` จากนั้น navigate เข้าไปยังโฟลเดอร์เทคนิคที่สนใจ แต่ละ notebook ถูกออกแบบให้รันได้บน **Google Colab** โดยตรงผ่านปุ่ม badge ที่แนบไว้ใน README ซึ่งหมายความว่าผู้ใช้ไม่จำเป็นต้องตั้งค่า environment บนเครื่องตนเองก่อน สำหรับผู้ที่ต้องการรัน script ใน production environment สามารถใช้ไฟล์ `.py` ใน `all_rag_techniques_runnable_scripts/` แทน dependency หลักที่ต้องการโดยทั่วไปคือ OpenAI API key, LangChain หรือ LlamaIndex และ vector database ที่เลือกใช้ เช่น Chroma, Milvus หรือ FAISS
### บริบทใน Ecosystem ที่เกี่ยวข้อง
RAG_Techniques เป็นส่วนหนึ่งของ portfolio เนื้อหาที่ Nir Diamant สร้างขึ้น ซึ่งประกอบด้วย GenAI_Agents สำหรับการพัฒนา AI agent, Prompt_Engineering สำหรับเทคนิคการเขียน prompt และ Agents Towards Production สำหรับการนำ agentic system ขึ้น production จริง
ในบริบทของ ecosystem RAG ที่กว้างขึ้น โปรเจกต์นี้เชื่อมต่อกับ framework ชั้นนำอย่าง LangChain, LlamaIndex รวมถึง vector database อย่าง Milvus และผลิตภัณฑ์เชิงพาณิชย์อย่าง Contextual AI ซึ่งเป็น sponsor หลัก นอกจากนี้ยังอ้างอิงไปยัง dsRAG ซึ่งเป็น open-source retrieval engine ที่ใช้เทคนิค Contextual Chunk Headers จาก repository นี้ในการ implement จริง ทำให้ RAG_Techniques ทำหน้าที่เป็นทั้งแหล่งเรียนรู้และต้นแบบเชิงทฤษฎีที่ส่งอิทธิพลต่อเครื่องมือระดับ production ในระบบนิเวศ AI โดยรวม
สิ่งที่ทำให้ repository นี้มีคุณค่าโดดเด่นกว่าการรวบรวมเนื้อหาทั่วไปคือการที่แต่ละเทคนิคมาพร้อม **implementation ที่พร้อมรัน**, คำอธิบายเชิงแนวคิด, และในกรณีที่มีงานวิจัยรองรับก็จะมีลิงก์ไปยัง preprint หรือบทความที่เกี่ยวข้อง ทำให้โปรเจกต์นี้เหมาะทั้งสำหรับการศึกษาเชิงวิชาการและการนำไปประยุกต์ใช้งานจริงในระดับเดียวกัน
