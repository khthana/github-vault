---
url: "https://github.com/jingyaogong/minimind"
displayName: "MiniMind"
category: "LLM :: Models & Inference"
tags:
  - "llm-from-scratch"
summary: "โปรเจกต์ฝึก Large Language Model จากศูนย์บนทรัพยากรส่วนบุคคล"
addedDate: "2026-05-22"
---

### MiniMind: โปรเจกต์ฝึก Large Language Model จากศูนย์บนทรัพยากรส่วนบุคคล
### ภาพรวมของโปรเจกต์
**MiniMind** คือโปรเจกต์ open-source ที่มีเป้าหมายชัดเจนในการแสดงให้เห็นว่านักพัฒนาทั่วไปสามารถสร้างและฝึก Large Language Model (LLM) ขึ้นมาได้ตั้งแต่ต้น โดยไม่จำเป็นต้องอาศัยโครงสร้างพื้นฐานขนาดใหญ่ของบริษัทเทคโนโลยี ผู้พัฒนาหลักคือ **Jingyaogong** นักพัฒนาชาวจีนที่เผยแพร่โปรเจกต์นี้ภายใต้สัญญาอนุญาต Apache 2.0 ตัวโมเดลหลักในชื่อ **minimind-3** มีขนาด **64 ล้าน parameters** ซึ่งเล็กกว่า GPT-3 ถึงประมาณ 2,700 เท่า และสามารถฝึกได้บน GPU เพียงตัวเดียวอย่าง NVIDIA RTX 3090 ด้วยเวลาประมาณ 2 ชั่วโมง และค่าเช่า GPU server เพียง 3 หยวน (ประมาณ 0.43 USD)
โปรเจกต์นี้ไม่ได้เป็นเพียงการนำโมเดลสำเร็จรูปมาปรับแต่ง (fine-tune) เพิ่มเติม แต่ครอบคลุม **กระบวนการทั้งหมดตั้งแต่ต้นจนจบ** ตั้งแต่การฝึก Tokenizer, Pretraining, Supervised Fine-Tuning (SFT), ไปจนถึง Reinforcement Learning ในรูปแบบต่างๆ รวมถึง Tool Use และ Agentic RL ซึ่งทำให้มีคุณค่าทั้งในแง่การเรียนรู้และการวิจัย
### ผู้พัฒนาและบริบทของการสร้าง
ความตั้งใจแรกเริ่มของ Jingyaogong เกิดจากความไม่พอใจต่อสภาพการณ์ที่มีอยู่สองประการ ประการแรก framework อย่าง **transformers**, **trl**, และ **peft** ซ่อนรายละเอียดภายในโดยเหลือเพียง interface ระดับสูง ทำให้ผู้ศึกษาไม่เข้าใจกลไกจริงๆ ของ LLM ประการที่สอง เนื้อหาออนไลน์ส่วนใหญ่เน้นการนำโมเดลไปใช้ (inference) หรือทำ fine-tuning ขั้นต้นเท่านั้น ไม่ครอบคลุมการฝึกจากศูนย์อย่างแท้จริง
โปรเจกต์นี้ได้รับความสนใจอย่างสูงในชุมชน โดย ณ ปัจจุบันมี **GitHub Stars มากกว่า 46,000** และ Fork กว่า 5,700 ครั้ง นับเป็นหนึ่งในโปรเจกต์ที่ได้รับความนิยมสูงสุดในกลุ่ม educational LLM training
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
### โครงสร้างโมเดล
**minimind-3** ใช้สถาปัตยกรรม **Transformer Decoder-Only** แบบ Dense ซึ่งสอดคล้องกับ ecosystem ของ Qwen3 เพื่อให้สามารถแปลงน้ำหนักไปใช้กับ framework ภายนอกได้ง่าย องค์ประกอบหลักของสถาปัตยกรรมประกอบด้วย **Pre-Normalization** ร่วมกับ **RMSNorm**, activation function แบบ **SwiGLU**, การเข้ารหัสตำแหน่งด้วย **Rotary Positional Encoding (RoPE)** พร้อมรองรับการขยาย context ด้วย **YaRN** รวมถึงใช้ **Grouped Query Attention (GQA)** ในรูปแบบ `q_heads=8, kv_heads=4` ค่า `max_position_embeddings` ตั้งไว้ที่ 32,768 tokens และ `rope_theta=1e6`
สำหรับโมเดลเวอร์ชัน MoE ชื่อ **minimind-3-moe** มีพารามิเตอร์รวมสูงถึง 198M แต่มี active parameters เพียง 64M โดยใช้โครงสร้าง **Mixture of Experts (MoE)** แบบ 4 experts ต่อ token ผ่าน top-1 routing ซึ่งออกแบบสอดคล้องกับ Qwen3-MoE โดยไม่มี shared expert
### Tokenizer
MiniMind ใช้ **minimind_tokenizer** ที่สร้างขึ้นเองบนพื้นฐาน **BPE + ByteLevel** โดยมี vocabulary size เพียง **6,400 tokens** ซึ่งเล็กกว่า tokenizer ของโมเดลชั้นนำอย่าง Qwen2 (151,643 tokens) หรือ Llama 3 (128,000 tokens) อย่างมาก การเลือกใช้ vocabulary ขนาดเล็กนี้มีเหตุผลชัดเจน คือการลดสัดส่วน parameters ที่ใช้ใน embedding layer และ output layer ให้เหมาะกับขนาดของโมเดล โดย tokenizer รองรับ special tokens สำหรับ Tool Calling และ Reasoning อย่าง `<tool_call>`, `<tool_response>`, และ `<think>`
### Stack เทคโนโลยีหลัก
โปรเจกต์ implement อัลกอริทึมหลักทั้งหมดด้วย **native PyTorch** โดยไม่พึ่ง high-level abstraction ของ library ภายนอก รองรับการฝึกแบบ **single GPU** และ **multi-GPU** ผ่าน **DDP (DistributedDataParallel)** และ **DeepSpeed** รวมถึงมี integration กับ **SwanLab** (ทางเลือกแทน WandB สำหรับผู้ใช้งานในจีน) สำหรับ visualization ระหว่างการฝึก
### Pipeline การฝึกโมเดลแบบครบวงจร
### ขั้นที่ 1: Pretraining
กระบวนการ Pretraining ใช้ข้อมูลในรูปแบบ `text -> next token prediction` จาก dataset `pretrain_t2t.jsonl` (ขนาด 10GB) หรือเวอร์ชันย่อ `pretrain_t2t_mini.jsonl` (1.2GB) สำหรับการทดลองอย่างรวดเร็ว ข้อมูลครอบคลุมทั้งภาษาจีนและอังกฤษ ผ่านกระบวนการ cleaning, deduplication, และ format unification ก่อนนำมาใช้
### ขั้นที่ 2: Supervised Fine-Tuning (SFT)
หลัง Pretraining โมเดลจะได้รับการ fine-tune ด้วย `sft_t2t.jsonl` (14GB) ซึ่งมีข้อมูลในรูปแบบ multi-turn dialogue ครอบคลุมทั้ง dialogue ทั่วไป, Tool Calling, และ reasoning แบบ chain-of-thought ขั้นตอนนี้ให้โมเดลเรียนรู้โครงสร้างบทบาท `user / assistant / system / tool` และพฤติกรรมการตอบสนองที่เหมาะสม
### ขั้นที่ 3 (Optional): Techniques ขั้นสูง
โปรเจกต์ครอบคลุม technique เสริมหลายประการ ได้แก่ **LoRA (Low-Rank Adaptation)** ซึ่ง implement จากศูนย์โดยไม่ใช้ peft library สำหรับ domain-specific adaptation, **Knowledge Distillation** ทั้งแบบ black-box (เรียนจาก output ของโมเดลครู เช่น DeepSeek R1 และ Qwen3) และแบบ white-box (เรียนจาก token distribution ด้วย CE + KL divergence loss)
### ขั้นที่ 4: Reinforcement Learning
โปรเจกต์ implement RL algorithms หลายแบบจากศูนย์ ได้แก่ **DPO (Direct Preference Optimization)** สำหรับ alignment กับความชอบของมนุษย์, **PPO (Proximal Policy Optimization)** ซึ่งใช้ Actor-Critic architecture พร้อม GAE advantage estimation, **GRPO** และ **CISPO** เป็นอัลกอริทึมล้ำหน้าที่รองรับ multi-turn Agentic RL นอกจากนี้ยังรองรับ **RLAIF** ผ่าน reward model `InternLM2-1.8B-Reward`
### ฟีเจอร์หลักและความสามารถ
**Tool Calling** ถูก merge เข้าไปใน SFT data หลักตั้งแต่ version minimind-3 ทำให้โมเดลสามารถ generate คำสั่งในรูปแบบ JSON สำหรับเรียก external tools และประมวลผล response กลับได้ โดยใช้ format `<tool_call>...</tool_call>` และ `<tool_response>...</tool_response>`
**Adaptive Thinking** เป็น mechanism ที่ให้โมเดลแสดง chain-of-thought ผ่าน `<think>` tag โดยควบคุมผ่าน parameter `open_thinking` ในขณะ inference แทนการฝึกโมเดลแยกสำหรับ reasoning
โปรเจกต์ยังมี **OpenAI-compatible API server** ที่ implement ผ่าน `serve_openai_api.py` รองรับ `reasoning_content`, `tool_calls`, และ `open_thinking` ทำให้สามารถเชื่อมต่อกับ Chat UI อย่าง FastGPT หรือ Open-WebUI ได้ทันที รวมถึงมี **Streamlit WebUI** สำหรับการทดสอบแบบ interactive
### วิธีการติดตั้งและเริ่มต้นใช้งาน
การติดตั้งเริ่มต้นด้วยการ clone repository และติดตั้ง dependencies:
bash
`git clone --depth 1 https://github.com/jingyaogong/minimind<br>cd minimind && pip install -r requirements.txt`
สำหรับการใช้งานโมเดลที่ฝึกแล้ว สามารถดาวน์โหลดโมเดล minimind-3 จาก ModelScope หรือ HuggingFace จากนั้นรัน inference ผ่าน CLI ด้วย `python eval_llm.py --load_from ./minimind-3` หรือผ่าน ollama ด้วย `ollama run jingyaogong/minimind-3` โดยตรง
สำหรับการฝึกแบบ full pipeline ต้องดาวน์โหลด dataset `pretrain_t2t_mini.jsonl` และ `sft_t2t_mini.jsonl` จาก ModelScope วางในไดเรกทอรี `./dataset/` จากนั้นรันตามลำดับ `python train_pretrain.py` และ `python train_full_sft.py` ซึ่งรองรับ checkpoint resume ด้วย flag `--from_resume 1`
### สถานะโมเดลและ Dataset ที่เปิดเผย
<table header-row="true">
<tr>
<td>โมเดล</td>
<td>Parameters</td>
<td>หมายเหตุ</td>
</tr>
<tr>
<td>minimind-3</td>
<td>64M</td>
<td>Dense, เวอร์ชันล่าสุด (2026)</td>
</tr>
<tr>
<td>minimind-3-moe</td>
<td>198M / A64M</td>
<td>MoE, 4 experts / top-1</td>
</tr>
<tr>
<td>minimind2</td>
<td>26M–145M</td>
<td>Historical versions</td>
</tr>
</table>
Dataset ทั้งหมดเผยแพร่บน HuggingFace และ ModelScope ครอบคลุมตั้งแต่ pretrain data จนถึง RLAIF data และ Agentic RL data รวมข้อมูลสังเคราะห์จาก qwen3-4b สำหรับ Tool Calling กว่า 100,000 entries
### บริบทใน Ecosystem และความสำคัญ
MiniMind มีความโดดเด่นในแง่ของ **compatibility กับ ecosystem หลัก** โดยสถาปัตยกรรมของ minimind-3 ออกแบบให้ align กับ Qwen3 ทำให้น้ำหนักโมเดลสามารถแปลงเพื่อใช้กับ llama.cpp, vllm, และ ollama ได้โดยตรง นอกจากนี้ยังรองรับ Llama-Factory สำหรับการฝึกเพิ่มเติม
โปรเจกต์นี้ยังมีสาขาแยกสำหรับ **multimodal** ชื่อ MiniMind-V, **diffusion language model** (dLM), และ **linear attention model** ซึ่งแสดงให้เห็นถึงความพยายามในการสร้าง ecosystem การศึกษาด้าน LLM ที่ครบวงจรสำหรับนักพัฒนาที่มีทรัพยากรจำกัด
ในแง่ของ ecosystem ที่กว้างขึ้น MiniMind อยู่ในกลุ่มเดียวกับโปรเจกต์อย่าง nanoGPT หรือ TinyLlama แต่มีความครบถ้วนมากกว่าอย่างเด่นชัด เพราะครอบคลุม pipeline ทั้ง Pretraining, SFT, RLHF, RLAIF, Tool Use, และ Agentic RL ในที่เดียว พร้อม implementation จากศูนย์ที่อ่านและศึกษาได้ ทำให้เหมาะสมอย่างยิ่งสำหรับผู้ที่ต้องการเข้าใจกลไกภายในของ LLM อย่างถ่องแท้โดยไม่ต้องผ่านชั้นของ abstraction จาก framework ภายนอก
