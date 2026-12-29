---
url: "https://github.com/HarryR/z80ai"
displayName: "z80ai"
category: "LLM :: Models & Inference"
tags:
  - "quantization"
  - "minimalist"
summary: "LLM ขนาดเล็ก 2 bit"
addedDate: "2026-04-20"
---

## Z80-μLM คืออะไร
Z80-μLM (อ่านว่า Z80 Micro LM) เป็น language model ขนาดจิ๋วที่ถูก quantize ลงเหลือเพียง 2-bit ทำให้เล็กพอที่จะรันบน Z80 ซึ่งเป็นโปรเซสเซอร์ 8-bit จากปี 1976 ที่ทำงานที่ความเร็ว 4 MHz และมี RAM เพียง 64 KB ทั้ง inference engine, weights ของโมเดล และ chat UI รวมกันอยู่ในไฟล์ .COM ขนาดประมาณ 40 KB ซึ่งรันได้บนระบบปฏิบัติการ CP/M พัฒนาโดย HarryR (HaRoLd) บน GitHub ซึ่งเป็นนักพัฒนาที่สนใจด้าน cryptography และ retro-computing Repository มี Star ประมาณ 1,000 และ Fork ประมาณ 44 เผยแพร่เมื่อต้นปี 2026
คำถามตั้งต้นของโปรเจกต์นี้คือ "language model สามารถเล็กได้แค่ไหนในขณะที่ยังคงมีบุคลิกภาพอยู่ และสามารถ train หรือ fine-tune ได้ง่ายหรือไม่" คำตอบคือไฟล์ .COM ขนาด 40 KB ที่รันบนโปรเซสเซอร์อายุเกือบ 50 ปี ผู้พัฒนาระบุว่าโมเดลจะไม่ผ่าน Turing test แต่อาจทำให้ยิ้มได้เมื่อเห็นข้อความปรากฏบนหน้าจอสีเขียวแบบ vintage
---
## บริบททางเทคนิคพื้นฐาน
เพื่อให้เข้าใจว่าโปรเจกต์นี้ทำอะไรได้น่าทึ่งแค่ไหน ควรเข้าใจข้อจำกัดของฮาร์ดแวร์ก่อน Z80 เป็น CPU 8-bit ที่ออกแบบโดย Zilog ในปี 1976 ใช้กันอย่างแพร่หลายในคอมพิวเตอร์ยุคต้น ๆ เช่น ZX Spectrum, MSX และ TRS-80 ตัว CPU มี register ขนาด 8-bit เป็นหลัก แต่สามารถจับคู่ register เป็น 16-bit ได้ (เช่น HL, DE, BC) ไม่มี floating-point unit ไม่มี multiply instruction ที่ทำงานกับตัวเลขขนาดใหญ่ และ RAM ทั้งหมดมีเพียง 64 KB
เปรียบเทียบกับ language model สมัยใหม่ เช่น GPT-4 ที่คาดว่ามีพารามิเตอร์ระดับล้านล้านตัว และต้องการ GPU หลายตัวที่มี VRAM รวมกันหลายร้อย GB Z80-μLM ต้องอัดทุกอย่างลงใน 40 KB ซึ่งเล็กกว่า LLM สมัยใหม่หลายล้านเท่า
CP/M (Control Program for Microcomputers) เป็นระบบปฏิบัติการยุคก่อน DOS ที่ใช้กันอย่างแพร่หลายบนเครื่อง Z80 ในทศวรรษ 1970-1980 ไฟล์ .COM เป็นรูปแบบ executable ของ CP/M ที่โหลดเข้าสู่ Transient Program Area (TPA) ซึ่งมีพื้นที่จำกัดอยู่ที่ประมาณ 60 KB
---
## สถาปัตยกรรมของโมเดล
Z80-μLM ใช้แนวทางหลายอย่างเพื่อให้ language model ทำงานได้ภายใต้ข้อจำกัดที่รุนแรง
ด้าน weight quantization ใช้ 2-bit quantization ซึ่งหมายความว่าแต่ละ weight มีค่าได้เพียง 4 ค่าเท่านั้น คือ \{-2, -1, 0, +1\} weights 4 ตัวถูกบรรจุรวมกันในหนึ่ง byte (8 bits ÷ 2 bits = 4 weights) ซึ่งเป็นระดับ quantization ที่รุนแรงมาก เปรียบเทียบกับ GGUF quantization ที่ใช้กันทั่วไปในชุมชน LLM ปัจจุบัน ซึ่งต่ำสุดอยู่ที่ 4-bit (16 ค่า) Z80-μLM ใช้เพียงครึ่งหนึ่งของจำนวน bits นั้น
ด้าน inference ใช้ 16-bit integer arithmetic ทั้งหมด โดยอาศัย register pairs ของ Z80 (HL, DE, BC) ไม่มี floating-point calculation ใด ๆ ทั้งสิ้น 16-bit accumulator ให้ numerical stability เพียงพอสำหรับการรวมผลลัพธ์ของ 256 inputs โดยไม่ overflow
ด้าน input encoding ใช้ trigram hash encoding ที่แปลงข้อความ input เป็น 128 buckets โมเดลไม่ได้ "เข้าใจ" ข้อความจริง ๆ แต่ใช้ hash ของ trigrams (ลำดับอักขระ 3 ตัว) เป็นตัวแทนแบบนามธรรมเหมือน "tag cloud" แนวทางนี้ทำให้โมเดลทนต่อ typos และความแตกต่างในลำดับคำได้ดี
ด้าน output generation ใช้ autoregressive generation แบบ character-by-character คือสร้างข้อความทีละตัวอักษร
---
## กลไกการ Multiply-Accumulate บน Z80
หัวใจของ inference คือ multiply-accumulate loop ที่เขียนด้วย Z80 assembly โดยตรง กระบวนการเริ่มจากการ unpack weight 2-bit จาก byte ที่บรรจุไว้ ใช้ AND mask เพื่อดึง 2 bits ล่าง แล้ว SUB 2 เพื่อ map ค่า 0,1,2,3 ให้เป็น -2,-1,0,+1 จากนั้นเลื่อน bits ด้วย RRCA สองครั้งเพื่อเตรียม weight ถัดไป
ตัว multiply-accumulate จัดการ weight 4 ค่าที่เป็นไปได้อย่างมีประสิทธิภาพ ถ้า weight เป็น 0 ก็ข้ามไปเลย (skip) ถ้าเป็น +1 ก็ ADD activation เข้า accumulator ถ้าเป็น -1 ก็ SUB activation ออก ถ้าเป็น -2 ก็ SUB สองครั้ง หรือ shift left แล้ว SUB แนวทางนี้หลีกเลี่ยง multiply instruction ที่ Z80 ไม่มี โดยใช้ addition และ subtraction แทน ซึ่งเป็น operations พื้นฐานที่ Z80 ทำได้เร็ว
---
## การ Training
การ training ทำบนเครื่องสมัยใหม่ด้วย Python และ PyTorch โดยใช้เทคนิค Quantization-Aware Training (QAT) ซึ่งจำลองข้อจำกัดของ 2-bit ระหว่าง back-propagation ทำให้โมเดลที่ได้ทำงานถูกต้องเมื่อ deploy บน Z80 จริง
กระบวนการ QAT ใช้ progressive quantization ที่เริ่มจาก quant_temp ที่ 0.3 (ยังอนุญาตให้ weights อยู่ระหว่างค่า discrete ได้บ้าง) แล้วค่อย ๆ เพิ่มเป็น 1.0 (บังคับให้ weights เป็นค่า discrete เต็มที่) ตลอดช่วง 80% แรกของ epochs ทั้งหมด ไม่เคยมีขั้นตอนที่ train ด้วย float ล้วน ๆ เพราะเริ่มจาก 30% quantized ตั้งแต่แรก ซึ่งป้องกันปัญหา catastrophic collapse ที่โมเดลอาจเรียนรู้ solution ที่ใช้ได้กับ float เท่านั้นแต่พังเมื่อ quantize
ข้อมูล training อยู่ในรูปแบบ pipe-separated ที่เรียบง่าย เช่น "hello\|HI", "are you real\|MAYBE", "i hate you\|ok" คำแนะนำสำคัญในการ training คือ responses ควรสั้นและมีจำนวนจำกัด ประมาณ 30-50 responses ที่แตกต่างกัน เพราะ 2-bit weights มีความสามารถในการแสดงออกจำกัดมาก หาก responses หลากหลายเกินไป entropy จะสูงเกินกว่าที่โมเดลจะเรียนรู้ได้ นอกจากนี้ input ที่หลากหลายควร map ไปยัง response เดียวกัน เช่น "are you smart", "yay smart bot", "youre smart" ควรให้ response เดียวกันทั้งหมด
ตัวชี้วัดที่สำคัญคือ Integer Accuracy (IntAcc) ไม่ใช่ Float Accuracy (Acc) เพราะ Float Accuracy อาจสูงถึง 99% ในขณะที่ IntAcc อยู่ที่ 60% และสิ่งที่สำคัญสำหรับ Z80 คือ IntAcc เท่านั้น
เครื่องมือ training คือ feedme.py ที่รับข้อมูลผ่าน stdin สามารถ pipe ข้อมูลจากหลายไฟล์ได้ รองรับ incremental training จาก snapshot ก่อนหน้า ทำให้ fine-tune ได้ง่าย หลังจาก training สามารถเข้าโหมด chat เพื่อทดสอบโมเดลได้ทันที
---
## แพลตฟอร์มที่รองรับ
Z80-μLM รองรับ 2 แพลตฟอร์มเป้าหมาย แพลตฟอร์มหลักคือ CP/M ซึ่ง buildz80com.py จะแปลงโมเดลที่ train แล้ว (model.pt) เป็นไฟล์ .COM ที่รันได้บน CP/M โดยตรง ทั้งบน emulator และฮาร์ดแวร์จริง แพลตฟอร์มที่สองคือ ZX Spectrum 48K ซึ่ง buildz80tap.py จะสร้างไฟล์ .TAP สำหรับใช้กับ emulator หรือเครื่องจริง
---
## ตัวอย่างที่ให้มา
Repository มีตัวอย่างสำเร็จรูปสองตัว ตัวอย่างแรกคือ tinychat ซึ่งเป็น conversational chatbot ที่ train บน casual Q&A pairs สามารถตอบ greetings, คำถามเกี่ยวกับตัวเอง และ banter ทั่วไปด้วยคำตอบสั้น ๆ ที่มีบุคลิกภาพ เช่น ถามว่า "hello" ตอบ "HI" ถามว่า "are you a robot" ตอบ "YES" ถามว่า "do you dream" ตอบ "MAYBE" ตัวอย่างที่สองคือเกม 20 Questions ที่โมเดลรู้หัวข้อลับและตอบ YES/NO/MAYBE ให้ผู้เล่นเดา
---
## คุณค่าของโปรเจกต์
Z80-μLM มีคุณค่าในหลายมิติ ในมิติวิชาการ เป็น reference implementation สำหรับ extreme quantization pipeline ที่แสดงให้เห็นว่า neural network สามารถทำงานได้ภายใต้ข้อจำกัดของฮาร์ดแวร์ที่รุนแรงที่สุด ในมิติการศึกษา เป็นเครื่องมือสาธิตแนวคิด neural network บน CPU เชิงประวัติศาสตร์ในห้องเรียน ในมิติ retro-computing เป็นการเชื่อมต่อเทคโนโลยี AI สมัยใหม่เข้ากับฮาร์ดแวร์ยุค 1970s อย่างแท้จริง ไม่ใช่แค่จำลอง แต่รันได้จริงบนเครื่องจริง และในมิติ embedded systems เป็นข้อพิสูจน์ว่า AI สามารถทำงานแบบ offline โดยสมบูรณ์บนอุปกรณ์ที่มีทรัพยากรจำกัดอย่างสุดขีด ซึ่งอาจนำไปใช้ในสถานการณ์ที่ไม่มีการเชื่อมต่อเครือข่าย เช่น นิทรรศการในพิพิธภัณฑ์หรือสภาพแวดล้อมที่มีข้อจำกัดด้านความปลอดภัย
