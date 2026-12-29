---
url: "https://github.com/usestrix/strix"
displayName: "Strix"
category: "Cyber Security :: Tools"
tags:
  - "pentesting"
  - "vulnerability-scanning"
  - "multi-agent"
  - "ai-agents"
  - "cli"
  - "bug-bounty"
summary: "เครื่องมือ AI penetration testing แบบ open-source ที่ใช้ AI agent หลายตัวค้นหาช่องโหว่ของแอปพลิเคชัน ยืนยันผลด้วย proof-of-concept และเสนอแนวทางแก้ไข"
addedDate: "2026-12-29"
---

**Strix** คือเครื่องมือ **AI penetration testing** แบบ open-source ที่ใช้ AI agent ทำงานอัตโนมัติในลักษณะเดียวกับผู้ทดสอบเจาะระบบ โดยรันโค้ดของเป้าหมายแบบ dynamic ค้นหาช่องโหว่ และยืนยันผลด้วย **proof-of-concept (PoC)** ที่ใช้งานได้จริง เครื่องมือนี้มุ่งใช้กับนักพัฒนาและทีม security ที่ต้องการทดสอบความปลอดภัยของแอปพลิเคชันโดยลดภาระของ manual pentesting และลด false positive ที่พบใน static analysis การใช้งานหลักครอบคลุม application security testing, bug bounty และการตรวจสอบใน CI/CD ก่อนโค้ดขึ้น production

## ผู้พัฒนา

โปรเจกต์เผยแพร่โดยบัญชี GitHub **usestrix** ภายใต้สัญญาอนุญาต **Apache 2.0** นอกจากรุ่น open-source ที่รันในเครื่องแล้ว ยังมี **Strix Cloud** ซึ่งเป็น managed platform และรุ่น **Enterprise** ที่เพิ่ม SSO, รายงานตามข้อกำหนด compliance และการ deploy แบบ VPC หรือ self-hosted

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

Strix จัดการทำงานแบบ **Graph of Agents** โดยแบ่ง agent ตามความเชี่ยวชาญ เช่น reconnaissance, exploitation และ post-exploitation แต่ละ agent ทำงานขนานกันได้หลายเป้าหมาย แลกเปลี่ยนสิ่งที่ค้นพบ และนำช่องโหว่หลายจุดมาเชื่อมต่อกันเป็นลำดับการโจมตี

การทดสอบทำงานร่วมกับ **sandbox** ที่เป็น Docker image ซึ่งระบบดึงมาให้อัตโนมัติในการรันครั้งแรก ส่วนการประมวลผลภาษาใช้ LLM จากผู้ให้บริการภายนอก เช่น OpenAI, Anthropic, Google, Vertex AI, Bedrock และ Azure หรือใช้ local model ผ่าน Ollama และ LM Studio โมเดลบางตัวต้องได้รับสิทธิ์เข้าถึงจากผู้ให้บริการก่อน

README ระบุว่า Strix พัฒนาต่อยอดจากโปรเจกต์ open-source ได้แก่ **LiteLLM**, **Caido**, **Nuclei**, **Playwright** และ **Bubble Tea**

## ฟีเจอร์หลัก

เครื่องมือที่ agent เรียกใช้ได้ระหว่างการทดสอบ ได้แก่

- **HTTP Interception Proxy** สำหรับดักและแก้ไข request/response ด้วย Caido
- **Browser Exploitation** สำหรับทดสอบ XSS, CSRF, clickjacking และ auth bypass
- **Shell & Command Execution** สำหรับพัฒนา exploit และทำ post-exploitation
- **Custom Exploit Runtime** ซึ่งเป็น Python sandbox สำหรับเขียนและตรวจสอบ PoC
- **Reconnaissance & OSINT** สำหรับทำ attack surface mapping, subdomain enumeration และ fingerprinting
- **Static & Dynamic Code Analysis** ที่รวม SAST และ DAST

ขอบเขตการตรวจสอบครอบคลุม **OWASP Top 10** และช่องโหว่กลุ่มอื่น เช่น broken access control, injection, SSRF, insecure deserialization, race condition, JWT attack, cloud misconfiguration และ API security ผลที่พบจัดเก็บอย่างมีโครงสร้างพร้อมคะแนน **CVSS** และการจำแนกตาม OWASP รวมถึงมีคำแนะนำในการแก้ไข การสร้าง patch และรายงาน pentest

ผลการสแกนเปิดดูได้ผ่าน **Local Web Viewer** ซึ่งแสดงช่องโหว่ แผนผังการทำงานของ agent และประวัติการรัน โดยข้อมูลใน viewer ไม่ถูกส่งออกจากเครื่อง

Strix ยังเชื่อมต่อกับ **MCP server** ภายนอกเพื่อเพิ่มเครื่องมือให้ agent ได้ และมีชุด **skills** สำหรับ coding agent ที่รองรับ SKILL.md เช่น Claude Code, Cursor และ Codex เพื่อสั่งทดสอบ แก้ไขช่องโหว่ และตั้งค่าการสแกนใน CI

## การติดตั้งและการใช้งาน

การใช้งานในเครื่องต้องมี **Docker** ที่กำลังทำงานอยู่และ **API key** ของผู้ให้บริการ LLM หรือเข้าสู่ระบบด้วย ChatGPT Plus/Pro แทน API key ได้ ขั้นตอนเริ่มต้นมีดังนี้

```bash
curl -sSL https://strix.ai/install | bash

export STRIX_LLM="<provider>/<model>"
export LLM_API_KEY="<api-key>"

strix --target ./app-directory
```

เป้าหมายเป็นได้ทั้ง source code ในเครื่อง, GitHub repository, URL ของเว็บแอปพลิเคชัน และ API contract ในรูปแบบ OpenAPI, Swagger หรือ Postman โดยระบุหลายเป้าหมายพร้อมกันได้ เช่น source code คู่กับระบบที่ deploy แล้ว ส่วนตัวเลือก `--instruction` ใช้กำหนดเงื่อนไขเพิ่มเติม เช่น การทดสอบแบบ authenticated ผลลัพธ์บันทึกไว้ที่ `strix_runs/<run-name>` และเปิดดูด้วยคำสั่ง `strix view`

สำหรับงานอัตโนมัติ **Headless Mode** (`-n`) จะคืนค่า exit code ที่ไม่ใช่ศูนย์เมื่อพบช่องโหว่ จึงใช้เป็นเงื่อนไขหยุด pipeline ได้ เมื่อทำงานกับ pull request ใน CI การสแกนแบบ quick จะจำกัดขอบเขตเฉพาะไฟล์ที่เปลี่ยนแปลง ส่วนคำสั่ง `strix cloud` ใช้สั่งสแกนบน Strix Cloud โดยไม่ต้องมี Docker หรือ LLM key

README กำหนดให้ใช้กับระบบที่เป็นเจ้าของหรือได้รับ **อนุญาตเป็นลายลักษณ์อักษร** เท่านั้น เนื่องจาก Strix ทดสอบเป้าหมายจริง และการทดสอบโดยไม่ได้รับอนุญาตผิดกฎหมายในเขตอำนาจศาลส่วนใหญ่

## บริบทในระบบนิเวศ

Strix อยู่ในกลุ่มเครื่องมือที่นำ LLM agent มาทำ penetration testing แบบอัตโนมัติ เช่นเดียวกับ [Pentest Swarm AI](https://github.com/Armur-Ai/Pentest-Swarm-AI) ซึ่งใช้หลาย agent และรองรับงาน bug bounty กับ GitHub Actions เหมือนกัน แต่ Pentest Swarm AI ใช้ orchestrator ควบคุม agent เฉพาะทางสี่ประเภท และเปิดตัวเองเป็น MCP server ให้ client อื่นเรียกใช้ ขณะที่ Strix เชื่อมต่อออกไปยัง MCP server ภายนอก

ส่วน [METATRON](https://github.com/sooryathejas/METATRON) เป็นผู้ช่วยทดสอบเจาะระบบที่ใช้ local LLM ผ่าน Ollama โดยไม่ต้องมี API key รับเป้าหมายเป็น IP หรือ domain และเน้นวิเคราะห์ผลจาก recon tools ต่างจาก Strix ที่รับ source code และ API contract เป็นเป้าหมายได้ รวมถึงสร้าง PoC เพื่อยืนยันช่องโหว่