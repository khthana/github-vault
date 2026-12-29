---
url: "https://github.com/Rayato159/multiscreen-vs-transformer"
displayName: "multiscreen-vs-transformer"
category: "LLM :: Models & Inference"
tags:
  - "transformers"
  - "research-papers"
summary: "เปรียบเทียบสถาปัตยกรรม neural network สองแบบในบริบทของ causal language model ขนาดเล็ก ได้แก่ สถาปัตยกรรมต้นแบบที่ผู้พัฒนาเรียกว่า Multiscreen และสถาปัตยกรรม Transformer"
addedDate: "2026-05-12"
---

**จากเมื่อวานที่ผมนำ Paper: Screening is enough มานำเสนอลง Page ไป แล้วคนแชร์กันเยอะ ทีนี้ผมก็เลยลองไป Implement มันออกมาจริงๆเทียบกันกับ Transformer เลยครับว่า มันจริงตามที่เขาว่าใน Paper ไหม จะสรุปให้ฟัง<br>.<br>ก็คืองี้นะ ผมสร้าง Model พวกนี้เองจาก 0 ใน Rust Candle (เป็น Lib ทำ Deep Learning เหมือนๆกับ Pytorch ของดีจาก Hugging Face) ทั้ง Transformer และ Multiscreen<br>.<br>ในส่วนของการวาง Layers และการคำนวณในแต่ละชั้นผมก็วางให้มันแฟร์ๆกัน ก็คือ Transformer วางตาม Attention is all you need แบบเป๊ะๆ แต่ในส่วนของ Multi-Head ผมซ้อนกัน 4 Layers<br>.<br>และในส่วนของ Multiscreen ก็วางเป๊ะๆตาม Screening is enough เหมือนกัน โดยจะการแบ่ง Tiles แบ่งเป็น 4 Tiles<br>.<br>รวมๆเรื่องของ Parameters คือ Transformer 700k ส่วน Multiscreen 680k<br>.<br>มิติเริ่มต้นที่ใช้คือ \[B, T, 64\] หมายความว่า Word Embedding จะมีความยาว 64 ตัว (โดยที่ B และ T คือ Batch และ จำนวน Token ตามลำดับ)<br>.<br>ทีนี้ตอน Train ก็หา Datasets โง่ๆมาแทน โดยจะใช้ข้อสอบประวัติศาสตร์โลกของ SAT ประมาณเกือบๆ 1000 Records โยนเข้าไป ทำ Tokenizer แบบบ้านๆโดยการแบ่งคำและ Regrex เพิ่มนิดหน่อยรวมถึง Map กับ ID ให้ Model มันอ่านได้<br>.<br>ระหว่าง Train ก็บันทึกอัตราการลู่เข้าของ loss, accuracy, latency ตอนใช้งานจริงหลัง Backpropagation เสร็จแล้ว แล้วก็เขียนเป็น Report ไว้ที่ README<br>.<br>สรุปผลตาม Report คือ ในการลู่เข้าค่า loss ตัว Multiscreen ชนะ เพราะลู่เข้าเร็วกว่า แถมจำนวน Parameters ก็น้อยกว่า 5%<br>.<br>ส่วนความแม่นยำพอๆกัน Transformer ชนะเล็กน้อย เนื่องจาก Parameters อาจจะน้อยไปหน่อย รวมถึงข้อมูลที่น้อยด้วย ถ้ามีข้อมูลที่มัน Context ยาวจัดๆ ที่จำนวนมากกว่านี้ และ set parameters สัก 100M อาจจะเห็นผลที่ดีกว่านี้ แต่ทั้งนี้ทั้งนั้นมันเป็นแค่ Project ที่ผมต้องการ Benchmark ตามคณิตศาสตร์ของ Paper ต้นฉบับเฉยๆครับ ว่ามันจริงแค่ไหน เพราะผมค่อนข้างว้าวกับวิธีคิดของเขา เพราะมันน่าจะ Works จริงๆ กับการจัดการพวก Input ที่มี Context ยาวๆ<br>.<br>ส่วนเรื่องของ Interence หรือการใช้งานจริง ผมก็ทำเป็น CLI เอาไว้ Chat กับตัว Model ทั้ง 2 แบบ ให้ลองแชตกับมันได้ตามภาพ GIF ที่เห็นใน Repo ถึงมันจะโง่หน่อยก็เถอะ เพราะ Accuracy แค่ 21% Avg เอง ในส่วนของ Multiscreen จะช้ากว่าประมาณ 14 ms ได้<br>.<br>สาเหตุที่ Multiscreen มันช้ากว่าก็น่าจะมาจากเรื่องที่ว่า ตอนที่มันเอาไป Split เป็น Tiles มันก็ต้องไปทำ self attention แยกกันในทุกๆ tiles ตรงนี้แหละอาจจะเป็นสาเหตุหลักที่ทำให้มันช้า ต่างจาก Transformer ที่แบบถึงแม้ว่ามันจะไม่แบ่งก็จริง แต่เล่นคูณ Q K V ไปเลยตรงๆแบบยิงยาวต่อกันตามจำนวน Multi Head แต่มันก็ทำแค่ 4 ครั้งไง SIMD ก็สบายเลยงี้ ไม่ต้องสั่งแยกกันเหมือนไอ้ตัว Multiscreen ด้วย<br>.<br>ทั้งนี้ทั้งนั้นอาจจะต้องลองขยาย Parameters และเพิ่ม Datasets ให้มันมี Context ที่ยาวกว่านี้ครับอาจจะเห็นผลชัดขึ้นในส่วนของ Multiscreen<br>.<br>ใครสนใจลองไป clone มาเล่นได้ครับ code ผมจะแปะไว้ให้ที่ใต้ Comment ลองไป train ไป chat กับ model ได้ มีให้เลือกทั้งจะรันแบบ CUDA (GPU) หรือ CPU ปกติ<br>.<br>เผื่อบางคนมาบอกอีกว่าก่อนหน้านี้ Kolmogrov มาเคลมว่า Parameters น้อยกว่าก็เดี้ยงไปแล้วตอนนี้เพราะ Scale ไม่ได้ ใช่ครับถูกต้อง เพราะเนื่องจากการคำนวณของ Kolmogrov มันต้อง Tune B-Spline แทนที่จะ MatMul ตรงๆ มันจะ Scale ไม่ได้ก็ไม่แปลก เพราะมัน SIMD ไม่ได้ เลยทำให้มันช้ากว่า MLP รูปแบบปกติอยู่พอสมควร**
Transformer:
- เอาทั้ง Vector ไปไหลผ่าน Multi Head Attention เรื่อยๆ แล้วสุดท้ายไปผ่าน Linear Layers เพื่อทำการ Transform Vector ให้กลับเป็นมิติก่อนเข้า Multi-Head Attention
- เสร็จแล้วผ่านเข้า Softmax
- แล้วเอา V มา Scale กลับ
- Residual Connections (เอา Positional Encoding กลับเข้ามา + ด้วยอีกที)<br>Multiscreen:
- ผมไม่สนคร้าบ ผมแปลงเป็น q, k, v ก่อน แล้วก็ค่อยเอาไปตัดแบ่งออกเป็น tiles ที่แบ่งเท่าๆกัน
- ทีนี้เอาไปหาค่า Similarity โดยการ Dot Product เสร็จแล้วส่งเข้า Trim เพื่อตัดชิ้นส่วนที่ไม่น่าจะมีความเกี่ยวข้องกันทิ้ง
- Residual Connections (เอา Positional Encoding กลับเข้ามา + ด้วยอีกที)
องเปลี่ยน Datasets ไปใช้ของ Khanacademy นี่ Multiscreen ยิ่งเห็นผลชัดขึ้นครับ ความแม่นยำมากกว่า Transformer มากเลยทีเดียว เวลาทำงานกับ Context ที่ยาวขึ้น<br>แถม Loss และ Parameters ก็ยังดีกว่า Transformer ด้วย มีแต่เรื่อง Latency ของ Inference นี่แหละที่ยังแพ้อยู่ 10-20 ms ตั้งแต่ Test 
---
---
---
**multiscreen-vs-transformer** เป็น repository เชิงทดลอง (experimental lab) ที่พัฒนาโดย **Rayato159** นักพัฒนาซอฟต์แวร์ชาวไทยที่ปรากฏตัวในโลก open source ผ่าน GitHub โปรเจกต์นี้มีชื่อเต็มว่า **Tiny Multiscreen vs Transformer LM** โดยมีจุดประสงค์หลักคือการเปรียบเทียบสถาปัตยกรรม neural network สองแบบในบริบทของ **causal language model** ขนาดเล็ก ได้แก่ สถาปัตยกรรมต้นแบบที่ผู้พัฒนาเรียกว่า **Multiscreen** และสถาปัตยกรรม **Transformer** มาตรฐานที่เป็นที่รู้จักกันดี ทั้งสองถูก implement ด้วยภาษา **Rust** และใช้ **Candle** ซึ่งเป็น ML framework ของ Hugging Face สำหรับระบบนิเวศ Rust โดยเฉพาะ
### ผู้พัฒนาและบริบทของโปรเจกต์
โปรเจกต์นี้มีลักษณะเป็น **research prototype** หรือ lab project ส่วนตัว มิใช่ production library จึงไม่มี release ใด ๆ และมีจำนวน star และ fork น้อย การที่ผู้พัฒนาเลือกใช้ Rust แทน Python แสดงให้เห็นถึงความสนใจในประสิทธิภาพของ low-level systems รวมถึงความสามารถในการควบคุม memory และ compute อย่างละเอียด ซึ่งเป็นแรงจูงใจที่แตกต่างจากนักวิจัยทั่วไปที่มักใช้ PyTorch หรือ JAX
### เทคโนโลยีและ Stack ที่ใช้
**ภาษาโปรแกรม** ของโปรเจกต์นี้คือ Rust 100% (ตามที่ GitHub รายงาน) โดยมี edition 2024 ซึ่งเป็น edition ล่าสุด **Candle** คือ deep learning framework หลักที่ใช้ โดยใช้เวอร์ชัน 0.10.2 ของทั้ง `candle-core` และ `candle-nn` ซึ่งรองรับ feature flag `cuda` เพื่อเปิดใช้งาน GPU acceleration ผ่าน CUDA ได้โดยตรง
สำหรับ dataset pipeline โปรเจกต์ใช้ `arrow-array` และ `arrow-schema` ร่วมกับ `parquet` crate เพื่ออ่านไฟล์ `khanacademy.parquet` ซึ่งเป็นข้อมูลในรูปแบบ **Apache Arrow/Parquet** มาตรฐาน ส่วน tokenization ใช้ `tokenizers` crate ซึ่งเป็น Hugging Face tokenizer library ที่ถูก port มาให้รองรับ Rust โดย implement **byte-level BPE** (Byte-Pair Encoding) พร้อม vocabulary ขนาด 8,192 tokens
สำหรับ Windows platform โดยเฉพาะ มี dependency เพิ่มเติมคือ `winapi` เพื่อรองรับ console API บนระบบปฏิบัติการดังกล่าว
### Dataset และ Tokenizer
ข้อมูลฝึกอบรมมาจากไฟล์ `khanacademy.parquet` โดยใช้ column `prompt` เป็น input และ column `text` เป็น output รูปแบบ sequence ที่ป้อนเข้าโมเดลคือ `<BOS> prompt <SEP> text <EOS>` ซึ่งเป็นรูปแบบ **conditional language modeling** อย่างง่าย ทำให้โมเดลเรียนรู้ที่จะ generate คำตอบ (`text`) ต่อจาก prompt ที่กำหนด
การแบ่งข้อมูลใช้สัดส่วน 80% สำหรับ training set, 10% สำหรับ validation set และ 10% สำหรับ test set โดยมี cap สำหรับการ evaluate ที่ 16,384 tokens แรกของแต่ละ split ส่วน special token ที่กำหนดไว้ ได้แก่ `<PAD>` (ID: 0), `<UNK>` (ID: 1), `<BOS>` (ID: 2), `<EOS>` (ID: 3) และ `<SEP>` (ID: 4)
### สถาปัตยกรรมของโมเดลทั้งสอง
### Transformer
สถาปัตยกรรม Transformer ในโปรเจกต์นี้เป็น **decoder-only causal LM** ขนาดเล็กมาก ประกอบด้วย token embedding ที่ map token ID ไปยัง vector ขนาด dimension 64 จากนั้นผ่าน 2 Transformer layers แต่ละ layer มี **4-head causal self-attention** ที่ใช้ scaled dot-product attention พร้อม causal softmax mask, **2 LayerNorm** และ **Feed-Forward Network (FFN)** ขนาด `64 → 256 → 64` รวมแล้วมี parameter ทั้งหมด **623,746 parameters** โดย logits head ใช้วิธี **weight tying** กับ embedding matrix จึงไม่มี parameter เพิ่มเติม
### Multiscreen (สถาปัตยกรรมต้นแบบ)
**Multiscreen** คือสถาปัตยกรรมที่ผู้พัฒนาออกแบบขึ้นเองเป็นทางเลือกแทน attention mechanism โดยมีโครงสร้างหลักเป็น **gated screening tiles** ซึ่งผู้พัฒนาเรียก mechanism นี้ว่า **Trim-and-Square** ร่วมกับ **causal softmask** แทนที่การใช้ scaled dot-product attention
ความแตกต่างที่ชัดเจนระหว่าง Multiscreen และ Transformer คือ Multiscreen ไม่มี Softmax ภายใน layer, ไม่มี LayerNorm และไม่มี FFN แยกต่างหาก ทำให้แต่ละ layer มีเพียง **32,780 parameters** เทียบกับ 49,728 ของ Transformer layer รวม parameter ทั้งสิ้น **589,850 parameters** ซึ่งน้อยกว่า Transformer ประมาณ 5.7%
ส่วน token embedding ของ Multiscreen นั้นมีขนาด **524,290 parameters** ซึ่งเหมือนกับ Transformer เพราะใช้ vocab size และ embedding dimension เดียวกัน
### ผลการทดลองเปรียบเทียบ
การ run ล่าสุดบน CUDA ด้วย 300 training steps บน hardware ที่ใช้ AMD Ryzen 5 5600X, NVIDIA RTX 4070 (12 GB VRAM) และ RAM 32 GB ให้ผลดังนี้
**Multiscreen** ทำ train loss ได้ที่ 2.3034 และ val loss 7.3351 พร้อม val accuracy 15.88% และ test accuracy 14.25% โดยมี average inference latency อยู่ที่ 21.412 ms ขณะที่ **Transformer** ทำ train loss ได้ที่ 5.6860 และ val loss 8.2730 พร้อม val accuracy เพียง 2.94% และ test accuracy 2.77% แต่มี inference latency เพียง 5.583 ms
Multiscreen จึง converge ได้ดีกว่าอย่างมีนัยสำคัญในการทดลองนี้ (train loss ต่ำกว่ากว่าสองเท่า, accuracy สูงกว่า 5 เท่า) แต่มี latency สูงกว่าประมาณ 4 เท่า ผู้พัฒนาระบุว่าสาเหตุของ latency ที่สูงกว่าคือ Multiscreen ยังอยู่ในสถานะ **dense unfused prototype** หมายความว่า operation ยังไม่ถูก fuse หรือ optimize ในระดับ hardware เหมือนที่ standard attention matmul ได้รับจาก backend CUDA cuBLAS/cuDNN อยู่แล้ว
### โครงสร้างไฟล์และ Binary
โปรเจกต์แบ่งออกเป็น 3 binary executable ได้แก่ `train` (ฝึกโมเดลใดโมเดลหนึ่ง), `infer` (chat กับโมเดลที่ฝึกแล้ว) และ `compare` (ฝึกและประเมินทั้งสองโมเดลพร้อมกัน) checkpoint ของทั้งสองโมเดลถูกเก็บแยกกันอย่างเด็ดขาด ไม่มีการ share weights ระหว่างกัน
### การติดตั้งและการใช้งาน
โปรเจกต์ต้องการ Rust toolchain พร้อม CUDA support (CUDA Compute Capability 89 สำหรับ RTX 4070) และ Microsoft Visual Studio 2022 พร้อม MSVC toolchain บน Windows command ที่ใช้ train Multiscreen เป็นตัวอย่างคือ
`cmd /S /C "set CUDA_COMPUTE_CAP=89 && call "...\vcvars64.bat" && set MULTISCREEN_DEVICE=cuda && cargo run --release --features cuda --bin train -- --model multiscreen --steps 300"`
และสำหรับ inference แบบ interactive ใช้ flag `--bin infer` พร้อม `-i` สำหรับ interactive mode ตัวแปรสภาพแวดล้อม `MULTISCREEN_DEVICE` ใช้กำหนดว่าจะ run บน CPU หรือ CUDA
### บริบทในระบบนิเวศ
โปรเจกต์นี้อยู่ในจุดตัดระหว่างสองกระแส ได้แก่ **Rust ML ecosystem** ที่กำลังเติบโตโดยมี Candle ของ Hugging Face เป็น framework หลัก และ **architecture research** ที่พยายามหาทางเลือกแทน Transformer โดยเฉพาะ attention mechanism ซึ่งมี complexity O(n²) ต่อ sequence length โปรเจกต์นี้อยู่ในประเภทเดียวกับงาน เช่น RWKV, Mamba หรือ Linear Attention ที่พยายามออกแบบ sequence mixing mechanism ที่มีประสิทธิภาพแตกต่างออกไป แม้จะมีขนาดและขอบเขตเล็กกว่ามากในฐานะ personal research project
ในแง่ของ **Candle framework** นั้น โปรเจกต์ถือเป็นตัวอย่างที่ดีของการใช้งาน Candle กับ custom architecture เนื่องจากผู้พัฒนาต้องสร้าง custom layer ด้วยตนเองโดยไม่พึ่งพา pre-built transformer block ที่ library จัดเตรียมไว้ ซึ่งแสดงให้เห็นถึงความยืดหยุ่นของ Candle ในฐานะ framework และความสามารถในการ implement สถาปัตยกรรมใหม่บน top ของมันได้อย่างมีประสิทธิภาพ
