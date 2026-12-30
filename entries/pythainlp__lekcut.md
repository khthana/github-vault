---
url: "https://github.com/PyThaiNLP/LEKCut"
displayName: "LEKCut"
category: "Data & Machine Learning"
tags:
  - "thai"
  - "nlp"
  - "tokenization"
  - "onnx"
  - "python"
summary: "library ภาษา Python สำหรับตัดคำภาษาไทย รวมโมเดล deep learning จาก DeepCut, AttaCut, OSKut และ SEFR CUT ที่แปลงเป็น ONNX ไว้ให้เรียกใช้ผ่านฟังก์ชันเดียว รองรับทั้ง CPU และ GPU"
addedDate: "2026-12-30"
---

**LEKCut** (เล็ก คัด) เป็น library ภาษา Python สำหรับ **ตัดคำภาษาไทย** (Thai tokenization) โดยนำโมเดล deep learning ที่มีอยู่เดิมมาแปลงเป็นโมเดลรูปแบบ **ONNX** โมเดลที่รองรับมาจาก 4 โครงการ ได้แก่ DeepCut, AttaCut, OSKut และ SEFR CUT ทั้งหมดเรียกใช้ผ่านฟังก์ชัน `word_tokenize` เพียงฟังก์ชันเดียว ซึ่งรับข้อความและคืนค่าเป็น list ของคำ การเปลี่ยนโมเดลจึงทำได้ด้วยการเปลี่ยนค่า parameter

## ผู้พัฒนา

โครงการเผยแพร่ภายใต้บัญชี GitHub **PyThaiNLP** ส่วนโมเดลและโค้ดต้นทางมาจาก repository ของแต่ละโครงการที่นำมาแปลง

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

แกนหลักของ LEKCut คือการ port โมเดลจาก framework เดิมไปเป็น ONNX แล้วประมวลผลผ่าน **ONNX Runtime** โมเดลแต่ละกลุ่มมีที่มาดังนี้

- **DeepCut** (`deepcut`): แปลงจาก tensorflow.keras และเป็นโมเดลค่าเริ่มต้น
- **AttaCut** (`attacut-sc`, `attacut-c`): แปลงจาก PyTorch โดย `attacut-sc` ใช้ทั้งพยางค์และตัวอักษร ส่วน `attacut-c` ใช้เฉพาะตัวอักษร
- **OSKut** (`oskut`): ย่อมาจาก Out-of-domain Stacked Cut เป็นโมเดลแบบ stacked ensemble ที่แปลงจาก TensorFlow/Keras
- **SEFR CUT** (`sefr-best`, `sefr-tnhc`, `sefr-ws1000`): ย่อมาจาก Stacked Ensemble Filter and Refine for Word Segmentation แปลงจาก PyTorch

## ฟีเจอร์หลัก

**การเลือกโมเดลและ engine** กำหนดผ่าน parameter `model` สำหรับ OSKut ยังเลือก `engine` ได้อีก ได้แก่ `ws` (ค่าเริ่มต้น), `ws-augment-60p`, `tnhc`, `scads`, `tl-deepcut-ws`, `tl-deepcut-tnhc` และ `deepcut` ตัวเลือกเหล่านี้มีผลต่อผลลัพธ์ ตัวอย่างใน README แสดงว่าข้อความ "เบียร์ยูไม่อร่อย" เมื่อใช้ OSKut กับ engine เริ่มต้น คำว่า "อร่อย" ถูกแยกเป็น "อ" และ "ร่อย" แต่เมื่อใช้ engine `tnhc` หรือโมเดล `sefr-tnhc` จะได้ "อร่อย" เป็นคำเดียว

**การปรับสัดส่วนการ refine** ใช้ parameter `k` ซึ่งมีผลเฉพาะกับ OSKut เพื่อกำหนดร้อยละของตัวอักษรที่จะนำไป refine ค่าเริ่มต้น `1` หมายถึงให้ OSKut เลือกค่าที่เหมาะสมตาม engine โดยอัตโนมัติ และกำหนดเองได้เป็นจำนวนเต็มตั้งแต่ 2 ถึง 100

**การประมวลผลบน GPU** กำหนดผ่าน parameter `providers` ซึ่งรับรายการ execution provider ของ ONNX Runtime เช่น CUDA, TensorRT และ DirectML สำหรับ GPU บน Windows ระบบจะลองตามลำดับและใช้ตัวแรกที่พร้อมใช้งาน README ระบุให้ใส่ `CPUExecutionProvider` เป็นตัวสำรองไว้เสมอ หากไม่กำหนดค่าใด ระบบจะใช้ CPU

**การใช้โมเดลที่ train เอง** ทำได้โดยแปลงโมเดลเป็น ONNX แล้วระบุตำแหน่งไฟล์ผ่าน parameter `path` ซึ่งใช้ได้กับโมเดล `deepcut` และกลุ่ม `attacut` ตัวอย่างวิธีแปลงโมเดลอยู่ในโฟลเดอร์ `notebooks/` ส่วนการ train โมเดลด้วยชุดข้อมูลของตนเอง README อ้างอิงถึง notebook ของ DeepCut และระบุว่าต้องแก้ไขไฟล์ `deepcut/train.py` ก่อน

## การติดตั้งและการใช้งาน

ติดตั้งผ่าน pip

```bash
pip install lekcut
```

โมเดลบางตัวต้องใช้ package เพิ่มเติม ได้แก่ `ssg` สำหรับ `attacut-sc` และ `pyahocorasick` สำหรับ `oskut` ส่วนการใช้ GPU ต้องติดตั้ง `onnxruntime-gpu`

```python
from lekcut import word_tokenize

# DeepCut (ค่าเริ่มต้น)
word_tokenize("ทดสอบการตัดคำ")
# ['ทดสอบ', 'การ', 'ตัด', 'คำ']

# OSKut พร้อมระบุ engine
word_tokenize("เบียร์ยูไม่อร่อย", model="oskut", engine="tnhc")
# ['เบียร์', 'ยู', 'ไม่', 'อร่อย']

# ใช้ GPU โดยมี CPU เป็นตัวสำรอง
word_tokenize(
    "ทดสอบการตัดคำ",
    providers=["CUDAExecutionProvider", "CPUExecutionProvider"],
)
```

## บริบทในระบบนิเวศ

LEKCut ต่อยอดจากเครื่องมือตัดคำภาษาไทยที่มีอยู่ก่อน โดย **AttaCut** เผยแพร่ภายใต้บัญชี PyThaiNLP เช่นเดียวกัน ส่วน **DeepCut**, **OSKut** และ **SEFR CUT** มาจาก repository ของผู้พัฒนารายอื่น บทบาทของ LEKCut คือการรวมโมเดลจากโครงการเหล่านี้ ซึ่งเดิมสร้างบน TensorFlow/Keras หรือ PyTorch ให้อยู่ในรูปแบบ ONNX และเรียกใช้ผ่าน API เดียวกัน