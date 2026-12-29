---
url: "https://github.com/QwenLM/Qwen3-Coder"
displayName: "Qwen3-Coder-Next Technical Report"
category: "LLM :: Models & Inference"
tags:
  - "open-models"
  - "code-models"
  - "coding-agents"
  - "reinforcement-learning"
summary: "รายงาน Technical ของ Qwen3-Coder-Next"
addedDate: "2026-05-19"
---

Repository ทางการของ **Qwen3-Coder** โมเดลภาษาสำหรับเขียนโค้ดจากทีม **Qwen** ซึ่งต่อยอดจากตระกูล Qwen3 และเป็นที่เก็บ **Technical Report ของ Qwen3-Coder-Next** (`qwen3_coder_next_tech_report.pdf`) หัวข้อที่ทีมงานใช้คือ "Pushing Small Hybrid Models on Agentic Coding"

## Qwen3-Coder-Next คืออะไร

**Qwen3-Coder-Next** เป็นโมเดลแบบ **open-weight** ที่ออกแบบมาสำหรับ coding agent และการพัฒนาบนเครื่องของตนเอง สร้างบน **Qwen3-Next-80B-A3B-Base** ซึ่งใช้สถาปัตยกรรม **hybrid attention** ร่วมกับ **MoE (Mixture of Experts)** แล้วฝึกต่อด้วยงานเขียนโค้ดสังเคราะห์ที่รันได้จริงจำนวนมาก การโต้ตอบกับ environment และ **reinforcement learning** เป้าหมายคือให้ทำงานแบบ agent ได้ดีโดยมีต้นทุน inference ต่ำลง

## จุดเด่น

- **ประสิทธิภาพเทียบต้นทุน:** ทีมงานระบุว่าได้ผลในงาน agentic coding และการใช้เบราว์เซอร์ใกล้เคียงกับ Claude Sonnet
- **ใช้กับ agent ได้หลายตัว:** เช่น Qwen Code, CLINE และ Claude Code โดยมีรูปแบบ function call เฉพาะ
- **Context ยาว:** รองรับ 256K tokens และขยายได้ถึง 1M tokens ด้วย Yarn เหมาะกับการทำความเข้าใจทั้ง repository
- **ภาษาโปรแกรม:** รองรับ 358 ภาษา
- **Fill-in-the-middle:** เติมโค้ดกลางไฟล์ได้ในทุกรุ่นของ Qwen3-Coder

## รุ่นที่เปิดให้ใช้

- **Qwen3-Coder-Next** มีทั้งแบบ instruct, base, FP8 และ GGUF
- **Qwen3-Coder-480B-A35B-Instruct** และแบบ FP8
- **Qwen3-Coder-30B-A3B-Instruct** และแบบ FP8

ดาวน์โหลดได้จาก Hugging Face และ ModelScope

## ข้อควรรู้ก่อนใช้

- รองรับเฉพาะโหมด **non-thinking** จึงไม่มีบล็อก `<think></think>` ในคำตอบ
- function calling ต้องใช้ tool parser ตัวใหม่ใน **SGLang** หรือ **vLLM** และต้องใช้ tokenizer รุ่นใหม่
- README มีตัวอย่างการเรียกใช้ผ่าน `transformers`