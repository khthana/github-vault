---
url: "https://github.com/microsoft/promptflow"
displayName: "Prompt flow"
category: "LLM :: Apps & Tools"
tags:
  - "prompt-engineering"
  - "evaluation"
  - "workflows"
  - "cli"
  - "vscode-extensions"
  - "azure"
summary: "ชุดเครื่องมือของ Microsoft สำหรับพัฒนาแอปพลิเคชันที่ใช้ LLM ตั้งแต่สร้าง flow, debug, ทดสอบและประเมินคุณภาพ ไปจนถึง deploy ผ่าน CLI และ VS Code extension จะยุติการสนับสนุนหลังวันที่ 20 เมษายน 2027"
addedDate: "2026-12-30"
---

**Prompt flow** คือชุดเครื่องมือสำหรับพัฒนาแอปพลิเคชันที่ใช้ **LLM** ครอบคลุมวงจรการพัฒนาตั้งแต่การวางแนวคิด การทำ prototype การทดสอบ และการประเมินผล ไปจนถึงการ deploy สู่ production และการ monitor แนวคิดหลักคือการเชื่อม LLM, prompt, โค้ด Python และเครื่องมืออื่นเข้าด้วยกันเป็น **flow** ที่รันได้ แล้วปรับปรุงคุณภาพของ flow ด้วยการทดสอบและการวัดผลก่อนนำไปใช้งานจริง ปัจจุบันโครงการอยู่ในช่วงเตรียมยุติการสนับสนุน และผู้พัฒนาไม่แนะนำให้ใช้กับงานพัฒนาใหม่

## ผู้พัฒนา

Prompt flow พัฒนาโดย **Microsoft** และเผยแพร่ภายใต้ **MIT license** นอกจากเครื่องมือใน repository แล้ว ยังมี Prompt flow รุ่นที่ทำงานบน cloud ใน **Microsoft Foundry** และ **Azure Machine Learning** ซึ่งรองรับการทำงานร่วมกันเป็นทีม

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

หน่วยหลักของระบบคือ **flow** ในตัวอย่าง chatbot ของโครงการ flow ถูกนิยามไว้ในไฟล์ `flow.dag.yaml` ซึ่งระบุ input, output, node, connection และโมเดลที่ใช้

ข้อมูลสำหรับเชื่อมต่อกับผู้ให้บริการโมเดลแยกออกมาเป็น **connection** ซึ่งสร้างจากไฟล์ YAML และเก็บ API key ไว้ จากนั้น node ใน flow จะอ้างถึง connection ด้วยชื่อ ตัวอย่างในเอกสารมีทั้ง connection สำหรับ **OpenAI** และ **Azure OpenAI** ส่วนชื่อโมเดลของ OpenAI หรือชื่อ deployment ของ Azure OpenAI กำหนดผ่านฟิลด์ `deployment_name`

เครื่องมือเผยแพร่เป็น package ของ **Python** และสั่งงานผ่าน CLI ชื่อ `pf`

## ฟีเจอร์หลัก

- **การสร้าง flow**: เชื่อม LLM, prompt, โค้ด Python และเครื่องมืออื่นให้เป็นลำดับงานที่รันได้
- **การ debug และ tracing**: ติดตามการโต้ตอบกับ LLM เพื่อหาสาเหตุของปัญหาและปรับปรุง flow แบบวนรอบ
- **การประเมินผล**: วัดคุณภาพและประสิทธิภาพของ flow กับชุดข้อมูลขนาดใหญ่ขึ้น
- **การเชื่อมกับ CI/CD**: นำการทดสอบและการประเมินผลเข้าไปเป็นส่วนหนึ่งของระบบ CI/CD เพื่อควบคุมคุณภาพ
- **การ deploy**: นำ flow ไปยัง serving platform ที่เลือก หรือรวมเข้ากับ codebase ของแอปพลิเคชัน
- **VS Code extension**: เครื่องมือออกแบบ flow ที่มี UI สำหรับพัฒนาแบบโต้ตอบ

เอกสารของโครงการมีบทเรียนที่พาทำตั้งแต่การปรับ prompt, batch testing ไปจนถึงการประเมินผล และบทเรียนสร้างแอปพลิเคชันสนทนากับไฟล์ PDF ที่ครอบคลุมทั้งการพัฒนา flow และการประเมินด้วย metric

## การติดตั้งและการใช้งาน

โครงการแนะนำ Python ตั้งแต่ 3.9 ถึง 3.11 และติดตั้งได้ด้วย `pip` หรือเปิด repository ใน **GitHub Codespaces** เพื่อใช้สภาพแวดล้อมที่เตรียมไว้แล้ว

```sh
pip install promptflow promptflow-tools
```

การสร้าง chatbot เริ่มจากการสร้าง flow จาก template จากนั้นสร้าง connection สำหรับ API key แล้วจึงทดสอบแบบโต้ตอบใน terminal

```sh
pf flow init --flow ./my_chatbot --type chat
pf connection create --file ./my_chatbot/openai.yaml --set api_key=<your_api_key> --name open_ai_connection
pf flow test --flow ./my_chatbot --interactive
```

ซอฟต์แวร์เปิดการเก็บ **telemetry** ไว้เป็นค่าเริ่มต้น และปิดได้ด้วยคำสั่ง `pf config set telemetry.enabled=false`

## บริบทในระบบนิเวศ

Prompt flow ใน Microsoft Foundry และ Azure Machine Learning จะยุติลงในวันที่ **20 เมษายน 2027** หลังจากนั้นหน้าเว็บสำหรับสร้าง flow, VS Code extension และ container image ที่เกี่ยวข้องจะไม่มีการสนับสนุนหรือไม่มีให้ใช้งานอีก ส่วน container image ของ Prompt flow หยุดรับการอัปเดตแล้ว รวมถึงการอัปเดตด้านความปลอดภัย

Microsoft แนะนำให้ย้ายแอปพลิเคชันและ deployment เดิมไปยัง [Microsoft Agent Framework](https://github.com/microsoft/agent-framework) ก่อนวันดังกล่าว โดยมีคู่มือและตัวอย่างโค้ดสำหรับการย้าย Microsoft Agent Framework เน้นการสร้างและจัดการ autonomous agent และระบบ multi-agent ขณะที่ Prompt flow เน้นการประกอบ flow พร้อมทดสอบและประเมินคุณภาพ

ในด้านการสร้าง workflow แบบมี UI [Langflow](https://github.com/langflow-ai/langflow) ให้ลากและวาง component บน canvas และเปิด flow ให้ระบบอื่นเรียกใช้เป็น REST API หรือ MCP server ได้ ส่วน Prompt flow มีเครื่องมือออกแบบ flow อยู่ใน VS Code และทำงานผ่าน CLI ได้ ในด้าน tracing และการประเมินผล [LangWatch](https://github.com/langwatch/langwatch) เป็นแพลตฟอร์ม observability และ evaluation ที่เชื่อมกับแอปพลิเคชันผ่าน SDK ขณะที่ Prompt flow รวมความสามารถทั้งสองด้านไว้กับการพัฒนา flow