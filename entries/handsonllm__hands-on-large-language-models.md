---
url: "https://github.com/HandsOnLLM/Hands-On-Large-Language-Models"
displayName: "Hands-On Large Language Models"
category: "LLM :: Learning & Resources"
tags:
  - "books"
  - "notebooks"
  - "google-colab"
  - "transformers"
  - "fine-tuning"
  - "embeddings"
summary: "โค้ดตัวอย่างทุกบทของหนังสือ Hands-On Large Language Models จาก O'Reilly ในรูปแบบ notebook ที่เปิดบน Google Colab ได้ ครอบคลุมตั้งแต่ tokens และ embeddings, Transformer, prompt engineering, semantic search และ RAG ไปจนถึง fine-tuning"
addedDate: "2026-04-16"
---

**Hands-On Large Language Models** คือ repository ทางการที่รวบรวมโค้ดของตัวอย่างทั้งหมดในหนังสือชื่อเดียวกันของสำนักพิมพ์ **O'Reilly** โดยจัดเป็น **notebook** แยกตามบทและเปิดใช้งานบน **Google Colab** ได้ ใช้ประกอบการเรียนรู้แนวคิดและเครื่องมือที่จำเป็นต่อการใช้งาน **Large Language Models (LLMs)** ตั้งแต่พื้นฐานของโมเดลภาษา การนำโมเดลไปใช้กับงานด้านข้อความ ไปจนถึงการสร้าง embedding model และการ fine-tune โมเดล

## ผู้จัดทำ

หนังสือเขียนโดย **Jay Alammar** และ **Maarten Grootendorst** ตีพิมพ์ในปี 2024 ส่วนโค้ดเผยแพร่ผ่านบัญชี GitHub `HandsOnLLM` ผู้เขียนเรียกหนังสือเล่มนี้อย่างไม่เป็นทางการว่า **"The Illustrated LLM Book"** เนื่องจากเน้นการอธิบายด้วยภาพ โดยมีภาพประกอบที่จัดทำขึ้นเองเกือบ 300 ภาพ

## เนื้อหาและการจัดหมวด

### Notebook ประกอบหนังสือ

เนื้อหาแบ่งเป็น 12 บท แต่ละบทมี notebook ของตนเอง และเรียงจากพื้นฐานไปสู่การปรับแต่งโมเดล

- **บทที่ 1 Introduction to Language Models**: บทนำเรื่องโมเดลภาษา
- **บทที่ 2 Tokens and Embeddings**: tokens และ token embeddings
- **บทที่ 3 Looking Inside Transformer LLMs**: การทำงานภายในของ LLM ที่ใช้สถาปัตยกรรม Transformer
- **บทที่ 4 Text Classification**: การจำแนกประเภทข้อความ
- **บทที่ 5 Text Clustering and Topic Modeling**: การจัดกลุ่มข้อความและการหาหัวข้อ
- **บทที่ 6 Prompt Engineering**: การออกแบบ prompt
- **บทที่ 7 Advanced Text Generation Techniques and Tools**: เทคนิคและเครื่องมือขั้นสูงสำหรับการสร้างข้อความ
- **บทที่ 8 Semantic Search and Retrieval-Augmented Generation**: การค้นหาเชิงความหมายและ **RAG**
- **บทที่ 9 Multimodal Large Language Models**: LLM ที่รองรับข้อมูลหลายรูปแบบ
- **บทที่ 10 Creating Text Embedding Models**: การสร้าง text embedding model
- **บทที่ 11 Fine-tuning Representation Models for Classification**: การ fine-tune โมเดลกลุ่ม representation สำหรับงานจำแนกประเภท โดย notebook ใช้ **BERT**
- **บทที่ 12 Fine-tuning Generation Models**: การ fine-tune โมเดลกลุ่ม generation

### เนื้อหาเสริม

โฟลเดอร์ `bonus` รวบรวม **visual guide** ที่เปิดให้อ่านฟรี ซึ่งผู้เขียนจัดทำเพิ่มเติมเพื่อลงลึกในหัวข้อที่ต่อยอดจากหนังสือ ได้แก่ quantization, Mamba, Mixture of Experts, Stable Diffusion, reasoning LLMs, DeepSeek-R1, LLM agents, agent harnesses และ looped transformers

### สภาพแวดล้อมสำหรับรันโค้ด

ผู้เขียนแนะนำให้รันตัวอย่างบน **Google Colab** เนื่องจากตั้งค่าง่ายที่สุด และเป็นแพลตฟอร์มหลักที่ใช้สร้างและทดสอบตัวอย่าง โดยใช้ **T4 GPU** ที่มี VRAM 16GB ได้ฟรี ผู้เขียนระบุว่าผู้ให้บริการ cloud รายอื่นก็ควรใช้งานได้เช่นกัน

สำหรับการติดตั้งบนเครื่องของตนเอง โฟลเดอร์ `.setup` มีคู่มือเริ่มต้นแบบย่อ และโฟลเดอร์ `.setup/conda` มีคู่มือฉบับเต็มที่ครอบคลุมการติดตั้ง **conda** และ **PyTorch** ทั้งนี้ ผลลัพธ์อาจต่างจากในหนังสือเล็กน้อยตามระบบปฏิบัติการ เวอร์ชันของ Python และ dependencies

## เหมาะกับใคร

เนื้อหาเหมาะกับผู้ที่ต้องการเข้าใจเทคนิคหลักเบื้องหลัง LLM ควบคู่กับการลงมือเขียนโค้ด โดยเฉพาะผู้ที่เรียนรู้ได้ดีจากภาพประกอบ บทวิจารณ์ที่ผู้เขียนนำมาแสดงไว้กล่าวว่าหนังสือเริ่มจากบทนำที่เรียบง่าย แล้วค่อย ๆ ขยายขอบเขตจนถึงการ fine-tune โมเดลในบทท้าย ๆ ส่วนผู้ที่สนใจเฉพาะเรื่องสามารถเลือกเปิด notebook ของบทนั้นได้ เนื่องจากโค้ดแยกไว้เป็นรายบท

## บริบทในระบบนิเวศ

repository นี้เป็นส่วนประกอบของหนังสือ คำอธิบายฉบับเต็มจึงอยู่ในตัวเล่ม ขณะที่ notebook ทำหน้าที่เป็นภาคปฏิบัติ แหล่งเรียนรู้ที่ใช้เป็นทางเลือกหรือศึกษาควบคู่กันได้มีดังนี้

- [Build a Large Language Model (From Scratch)](https://github.com/rasbt/LLMs-from-scratch) เป็น repository ของหนังสืออีกเล่มที่เน้นการเขียนโมเดลภาษาขึ้นเองด้วย PyTorch ตั้งแต่การเตรียมข้อมูล, pre-training จนถึง fine-tuning จึงเจาะลึกการสร้างโมเดลมากกว่าการนำไปใช้กับงานหลายประเภท
- [LLM Course](https://github.com/mlabonne/llm-course) เป็นหลักสูตรฟรีในรูปแบบ roadmap ประกอบ Colab notebooks ซึ่งรวบรวมแหล่งเรียนรู้ภายนอก และครอบคลุมไปถึงการ deploy แอปพลิเคชัน
- [towardsai/ragbook-notebooks](https://github.com/towardsai/ragbook-notebooks) ใช้ศึกษาต่อจากบทที่ 8 ได้ เนื่องจากเน้นการสร้างแอปพลิเคชัน RAG ด้วย LangChain และ LlamaIndex รวมถึงการประเมินผล