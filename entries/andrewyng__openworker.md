---
url: "https://github.com/andrewyng/openworker"
displayName: "OpenWorker"
category: "AI-Agent :: Apps & Assistants"
tags:
  - "desktop-apps"
  - "agent-harnesses"
  - "local-llm"
  - "mcp-servers"
  - "sandbox"
  - "human-in-the-loop"
summary: "แอป desktop ที่ให้ AI agent ช่วยค้นคว้า เขียนเอกสาร ตรวจโค้ด และทำงานข้ามเครื่องมือต่าง ๆ โดยผู้ใช้กำหนดสิทธิ์และอนุมัติการกระทำได้ เลือกใช้ model บน cloud หรือในเครื่อง และมี harness SDK สำหรับสร้างแอป agent ของตนเอง"
addedDate: "2026-12-30"
---

**OpenWorker** คือโปรเจกต์ AI agent แบบ open-source ที่ประกอบด้วยสองส่วน ส่วนแรกคือ **OpenWorker Desktop App** ซึ่งเป็นแอป desktop สำหรับมอบหมายงานประจำวันให้ AI เช่น ค้นคว้าข้อมูล เขียนเอกสาร ตรวจโค้ด และทำงานข้ามเครื่องมือที่ใช้อยู่ ส่วนที่สองคือ **OpenWorker harness SDK** สำหรับนักพัฒนาที่ต้องการสร้างแอป desktop หรือเว็บที่มี agent ของตนเอง ผู้ใช้เลือก model บน cloud หรือ model ในเครื่องได้ และกำหนดได้ว่าการกระทำใดของ agent ต้องได้รับอนุมัติก่อน

## ผู้พัฒนา

OpenWorker เผยแพร่โดยบัญชี GitHub **andrewyng** เดิมพัฒนาอยู่ภายใน repository ของ **aisuite** ก่อนแยกออกมาเป็นโปรเจกต์ของตนเอง ซอร์สโค้ดใช้สัญญาอนุญาต **MIT**

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

Desktop App ประกอบด้วยส่วนติดต่อผู้ใช้ที่สร้างด้วย **React** ภายใน **Tauri** shell ซึ่งเปิดและดูแล agent server ที่รันในเครื่อง ตัว server เขียนด้วย **Python** และรับผิดชอบ agent engine, การเชื่อมต่อ model, connector, MCP client, หน่วยความจำ และงานอัตโนมัติ engine ส่วนนี้สร้างบน **aisuite** ซึ่งเป็น Python library ที่รวม chat-completions API ของ LLM หลาย provider ไว้ในรูปแบบเดียว และมีชั้น agent ที่รองรับ tool, toolkit และ MCP นอกจากนี้ยังมี sidecar สำหรับแปลงเสียงเป็นข้อความที่เขียนด้วย **Rust**

harness SDK ใช้ engine อีกตัวที่เขียนด้วย **Rust** แยกจาก engine ของ Desktop App นักพัฒนาเรียกใช้ผ่าน **TypeScript** SDK หรือฝัง Rust engine ลงในแอปพลิเคชันโดยตรงได้

Desktop App ทำงานแบบ **local-first** โดย agent loop, บทสนทนา, token ของ connector และ model key อยู่ในเครื่องของผู้ใช้ ส่วนที่อยู่บน cloud มีเพียงบริการขนาดเล็กที่เป็นตัวกลางของขั้นตอน OAuth สำหรับ connector ผู้ใช้สามารถใช้แอปโดยไม่ลงชื่อเข้าใช้ได้ ด้วยการสร้าง credential หรือ API key สำหรับ connector เอง

## ฟีเจอร์หลัก

- **งานค้นคว้าและเอกสาร**: เปลี่ยนโน้ต ไฟล์ และข้อมูลที่ค้นคว้าเป็น brief, เอกสาร, spreadsheet และรายงาน
- **งานด้านความปลอดภัย**: สแกนโค้ดและ dependency ตรวจการตั้งค่า cloud และสืบสวนเหตุการณ์ โดยโค้ดแก้ไขที่เสนอจะถูกสแกนซ้ำและตรวจทานก่อนขออนุมัติ
- **การเชื่อมต่อเครื่องมือ**: ทำงานร่วมกับ GitHub, Slack, อีเมล, ปฏิทิน และแอปอื่น และเพิ่มเครื่องมือผ่าน **MCP** ได้
- **การสั่งงานจาก Slack**: เมื่อกล่าวถึง `@OpenWorker` งานจะรันบนเครื่อง desktop และส่งคำตอบกลับไปยัง thread เดิม
- **งานตามกำหนดเวลา**: ตั้งเวลางานที่ทำซ้ำ เช่น สรุปประจำเช้าหรือรายงานประจำสัปดาห์ พร้อม transcript ให้ตรวจสอบ
- **การเลือก model**: เชื่อมต่อ OpenAI, Anthropic, Google Gemini, OpenRouter และ provider อื่น หรือใช้ model ในเครื่องผ่าน **Ollama**, LM Studio, llama.cpp หรือ vLLM
- **WorkerBots**: ใช้งานผ่าน terminal โดยเริ่มทีม agent สำหรับโปรเจกต์ด้วยคำสั่ง `workerbots` หรือสนทนาเรื่องโค้ดโดยตรงด้วย `workerbots solo`

การควบคุม agent ของ Desktop App แบ่งเป็นสี่ชั้น

- **Hard floors**: การกระทำที่อันตรายหรือย้อนกลับไม่ได้ในกลุ่มที่กำหนดไว้ต้องให้มนุษย์ตัดสินใจเสมอ แม้อยู่ในโหมดอนุมัติอัตโนมัติ
- **ระดับความเป็นอิสระ**: การกระทำต้องขออนุมัติเป็นค่าเริ่มต้น และขยายเป็นกฎถาวรหรือ allowlist ที่เพิกถอนได้ ในโหมดอนุมัติอัตโนมัติจะมี reviewer model ปล่อยผ่านงานทั่วไปและส่งเรื่องที่ไม่แน่ใจให้ผู้ใช้ ผู้พัฒนาระบุว่าคำตัดสินของ reviewer model ไม่ใช่หลักประกัน
- **Audit trail**: บันทึกทุก tool call พร้อมที่มาของการอนุมัติหรือปฏิเสธ
- **Sandbox**: รันคำสั่งและเครื่องมือจัดการไฟล์ใน **NVIDIA OpenShell** ซึ่งเป็น Linux container ที่เห็นเฉพาะโฟลเดอร์ของ session และเข้าถึงได้เฉพาะ network host ที่อนุญาต หรือใช้ sandbox ของ macOS และบัญชีผู้ใช้แยกบน Windows แทน

งานที่รันโดยไม่มีผู้ดูแลจะไม่อนุมัติตนเอง แต่จะพักคำขอไว้ใน inbox จนกว่ามนุษย์จะตอบ

## การติดตั้งและการใช้งาน

Desktop App มีตัวติดตั้งสำหรับ **macOS 12 ขึ้นไป** บน Apple Silicon และ **Windows 10/11** แบบ x64 แอปอยู่ในสถานะ **open beta** และอัปเดตอัตโนมัติ ผู้พัฒนาระบุว่าตัวติดตั้งบน Windows ยังไม่ได้ลงนามโค้ด จึงมีคำเตือนจาก SmartScreen หลังเปิดแอป ให้เพิ่ม model key หรือเชื่อมต่อกับ Ollama แล้วเลือกโฟลเดอร์ทำงานก่อนเริ่มสั่งงาน

สำหรับการสร้างแอปด้วย harness SDK ติดตั้ง TypeScript SDK จาก npm ได้ดังนี้

```sh
npm install @openworkerai/harness-sdk
```

SDK จัดการ agent loop, tool call, การอนุมัติ, streaming และ session ที่คงอยู่ โดยเริ่มจาก agent ตัวเดียวแล้วเพิ่ม sub-agent, ทีม agent, sandbox และ observability ภายหลังได้

การรัน Desktop App จากซอร์สโค้ดต้องมี Python 3.10 ขึ้นไป และ Node 20 ขึ้นไป หากต้องการรัน desktop shell ต้องมี Rust toolchain ด้วย

## บริบทในระบบนิเวศ

OpenWorker อยู่ในกลุ่มแอป AI agent สำหรับงานทั่วไปที่รันในเครื่องของผู้ใช้ ทางเลือกที่ใกล้เคียงคือ [Eigent](https://github.com/eigent-ai/eigent) ซึ่งเป็นแอป desktop ที่รองรับ MCP, model ในเครื่อง และงานตามกำหนดเวลาเช่นกัน แต่เน้นการสลับระหว่าง agent เดียวกับ Multi-Agent Workforce ขณะที่ OpenWorker เน้นลำดับชั้นการอนุมัติและ audit trail อีกทางเลือกคือ [AgenticSeek](https://github.com/Fosowl/agenticSeek) ซึ่งเน้นการประมวลผลในเครื่องทั้งหมด และใช้งานผ่าน web interface หรือ CLI

เมื่อใช้ model ในเครื่อง สามารถใช้ [vLLM](https://github.com/vllm-project/vllm) เป็น inference engine สำหรับให้บริการ model แก่ OpenWorker ได้