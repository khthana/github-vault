---
url: "https://github.com/leaningtech/webvm"
displayName: "WebVM"
category: "Software & Dev Tools"
tags:
  - "webassembly"
  - "sandbox"
summary: "VM ที่รันใน Browser"
addedDate: "2026-04-15"
---

**leaningtech/webvm** เป็นโปรเจกต์ที่น่าทึ่งมากในเชิงวิศวกรรมซอฟต์แวร์ครับ เพราะมันคือ **"เครื่องคอมพิวเตอร์ Virtual Machine (Linux) ที่รันอยู่บนเว็บเบราว์เซอร์โดยตรง"** แบบ Client-side 100%
สรุปจุดเด่นและความสามารถของ WebVM ดังนี้:
### **1. มันคืออะไร?**
- เป็นสภาพแวดล้อม **Linux (Debian)** ที่ทำงานอยู่บนเบราว์เซอร์ (Chrome, Firefox, Safari) โดยไม่ต้องติดตั้งโปรแกรมเสริมใดๆ
- ใช้เทคโนโลยี **CheerpX** (เอ็นจิ้น virtualization ที่เขียนด้วย C++ และคอมไพล์เป็น WebAssembly) เพื่อทำหน้าที่รันชุดคำสั่ง x86 บนเบราว์เซอร์
### **2. ความสามารถหลัก**
- **Full Linux Terminal:** คุณสามารถรันคำสั่ง Linux พื้นฐานได้เกือบทั้งหมด (ls, cd, mkdir, etc.)
- **Programming Languages:** รองรับการเขียนและรันโค้ดหลายภาษาในตัว เช่น **Python, C, C++, Rust, Node.js**
- **Networking:** สามารถเชื่อมต่ออินเทอร์เน็ตได้จริง (ผ่านทาง HTTP proxy ของ Leaning Tech) ทำให้คุณสามารถใช้ `git clone` หรือ `curl` ข้อมูลจากโลกภายนอกเข้ามาในเครื่องเสมือนบนเว็บได้
- **Persistence:** รองรับการจัดเก็บไฟล์ข้อมูลไว้ในตัวเบราว์เซอร์ ทำให้เวลาเราปิดหน้าเว็บแล้วเปิดใหม่ ข้อมูลยังคงอยู่ (ผ่าน IndexedDB)
---
### **ข้อสังเกต**
1. **Zero Setup Classroom:** ผู้เรียนเปิดลิงก์แล้วเขียนโค้ด Python หรือ C++ ในสภาพแวดล้อมเดียวกันได้ทันที โดยไม่ต้องแก้ปัญหาการลง Library หรือ Path
2. **System Architecture:** เป็นกรณีศึกษา (Case Study) เรื่อง **Virtualization** และ **WebAssembly (Wasm)** ที่ทำให้เบราว์เซอร์รันระบบปฏิบัติการทั้งระบบได้
3. **Hardware & Performance:** **ไม่ได้ใช้ GPU** ในการประมวลผล Logic หลัก แต่ใช้ RAM และ CPU ของเครื่องที่เปิดเว็บค่อนข้างสูง