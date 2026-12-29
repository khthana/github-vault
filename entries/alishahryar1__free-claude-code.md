---
url: "https://github.com/Alishahryar1/free-claude-code"
displayName: "Free Claude Code"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "llm-proxies"
  - "local-llm"
  - "model-providers"
summary: "reverse proxy server สำหรับ intercept และ redirect การเรียก Anthropic Messages API ที่ออกมาจาก Claude Code ไปยัง provider ของ LLM อื่นๆ แทน"
addedDate: "2026-05-19"
---

## From Claude Code: Coding Tools & Skills (GitHub): Free Claude Code

**Free Claude Code** เป็น open-source reverse proxy ที่เขียนด้วยภาษา Python มีจุดประสงค์หลักเพื่อให้ผู้ใช้สามารถใช้งาน **Claude Code** ซึ่งเป็น CLI agentic coding tool ของ Anthropic โดยไม่ต้องพึ่งพา Anthropic API โดยตรง ด้วยการเบี่ยงเส้นทาง traffic ของ Anthropic Messages API ไปยัง AI provider รายอื่นที่มีค่าใช้จ่ายต่ำหรือสามารถรันได้ในเครื่อง local repository นี้ได้รับความสนใจจาก community อย่างมาก โดยมียอด star บน GitHub สูงถึง 22,700 และมีการ fork กว่า 3,300 ครั้ง นับตั้งแต่ผู้พัฒนา **Ali Shahryar** (GitHub: Alishahryar1) เผยแพร่โปรเจกต์นี้สู่สาธารณะ
### แนวคิดและปัญหาที่แก้ไข
Claude Code ในการทำงานปกติจะส่ง HTTP request ในรูปแบบ **Anthropic Messages API** ไปยัง endpoint ของ Anthropic โดยตรง ซึ่งต้องใช้ API key ที่มีค่าใช้จ่ายตามจำนวน token ที่ใช้งาน Free Claude Code แก้ปัญหานี้ด้วยการสร้าง **local proxy server** ที่รับ request จาก Claude Code แล้วแปลงและส่งต่อไปยัง AI provider ทางเลือก โดยที่ Claude Code ไม่จำเป็นต้องรู้ว่ากำลังคุยกับ model ใด เนื่องจาก proxy ทำหน้าที่ normalize response ให้อยู่ในรูปแบบที่ Claude Code คาดหวัง ผลลัพธ์คือ Claude Code สามารถทำงานได้ปกติทุกฟีเจอร์ ไม่ว่าจะเป็น streaming, tool use, หรือ thinking blocks โดยใช้ model จาก provider ที่ผู้ใช้เลือกเองแทน
### สถาปัตยกรรมและเทคโนโลยี
โปรเจกต์นี้พัฒนาด้วย **Python 3.14** และใช้ **FastAPI** เป็น ASGI web framework สำหรับรับ request จาก Claude Code โดย server จะ expose endpoint ที่เข้ากันได้กับ Anthropic API ได้แก่ `/v1/messages`, `/v1/messages/count_tokens` และ `/v1/models` ระบบ dependency management ใช้ **uv** ของ Astral เป็นหลัก ส่วน code quality ใช้ **Ruff** สำหรับ linting และ formatting, **Ty** สำหรับ type checking, และ **Pytest** สำหรับ automated testing
โครงสร้างภายในแบ่งออกเป็นหลาย module ดังนี้ โมดูล `api/` รับผิดชอบ FastAPI routes, service layer, model routing logic และ local request optimization โมดูล `core/` เก็บ shared utilities สำหรับ Anthropic protocol และ SSE (Server-Sent Events) processing โมดูล `providers/` คือหัวใจของระบบ ประกอบด้วย transport adapter ของแต่ละ provider, registry, และ rate limiting โมดูล `messaging/` รองรับ integration กับ Discord และ Telegram และโมดูล `config/` จัดการ settings และ provider catalog ทั้งหมด
### Provider ที่รองรับและรูปแบบ Transport
proxy รองรับ provider สองประเภทตาม transport protocol ที่ใช้ ประเภทแรกคือ **OpenAI Chat Translation** ซึ่งรับ request แบบ Anthropic Messages แล้วแปลงเป็น OpenAI chat format ก่อนส่งต่อ ได้แก่ **NVIDIA NIM** และ **Kimi** ประเภทที่สองคือ **Anthropic Messages Transport** ซึ่งส่ง request ในรูปแบบ Anthropic ไปยัง provider ที่รองรับ protocol ดังกล่าวโดยตรง ได้แก่ **OpenRouter**, **DeepSeek**, **LM Studio**, **llama.cpp** และ **Ollama** กลุ่มหลังสามเป็น local inference engine ที่ไม่มีค่าใช้จ่ายใดๆ
ระบบ **model routing** ช่วยให้ผู้ใช้กำหนดได้ว่า request ที่ Claude Code ส่งในฐานะ Claude Opus, Sonnet, หรือ Haiku จะถูก route ไปยัง model ใดและ provider ใด ตัวอย่างเช่น อาจกำหนดให้ Opus request ไปที่ NVIDIA NIM, Sonnet request ไปที่ OpenRouter (free tier), และ Haiku request ไปที่ LM Studio ในเครื่อง local พร้อมกันได้ในการรันครั้งเดียว
### ฟีเจอร์หลัก
ความสามารถด้าน **streaming** ได้รับการรองรับอย่างครบถ้วน โดย proxy ทำหน้าที่แปลง SSE stream จาก provider ให้อยู่ในรูปแบบที่ Claude Code คาดหวัง รวมถึง normalize **thinking blocks** (extended thinking), tool call metadata, และ token usage สำหรับ NIM ซึ่งใช้ OpenAI format จะมี stream translation layer ทำงานแปลง OpenAI streaming chunk เป็น Anthropic SSE events
ฟีเจอร์ **model picker integration** ช่วยให้ Claude Code เวอร์ชัน 2.1.126 ขึ้นไปสามารถดึงรายชื่อ model จาก proxy ผ่าน `/v1/models` endpoint ได้ โดยใช้ environment variable `CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY=1` ทำให้ผู้ใช้สามารถเลือก model ผ่านคำสั่ง `/model` ภายใน Claude Code ได้โดยตรงโดยไม่ต้องแก้ไข `.env` ซ้ำ
**Discord และ Telegram bot** คือ optional integration ที่ช่วยให้ผู้ใช้สามารถ trigger Claude Code sessions จากระยะไกลผ่านข้อความใน messaging platform รองรับการ stream progress, branching ผ่าน reply, การหยุด task, และการรีเซต session ระบบ **voice note transcription** ทำงานผ่าน Whisper ทั้งแบบ local (บน CPU/CUDA) และแบบ hosted บน NVIDIA NIM
### การติดตั้งและการใช้งาน
การติดตั้งต้องการ Claude Code CLI, Python 3.14 และ uv โดยขั้นตอนหลักคือ clone repository, คัดลอก `.env.example` เป็น `.env`, กำหนด API key ของ provider ที่ต้องการใช้ และระบุ `ANTHROPIC_AUTH_TOKEN` เป็น secret ใดก็ได้ที่ผู้ใช้กำหนดเอง (เพื่อป้องกันไม่ให้ proxy ถูกเข้าถึงโดยไม่ได้รับอนุญาตหาก expose ออก network) จากนั้นรัน server ด้วย `uv run uvicorn server:app` บน port 8082
Claude Code ถูก redirect ไปยัง proxy ด้วยการตั้ง environment variable สองตัวก่อนเรียกใช้งาน ได้แก่ `ANTHROPIC_BASE_URL=http://localhost:8082` และ `ANTHROPIC_AUTH_TOKEN` ที่ตรงกับค่าใน `.env` ทั้ง VS Code extension และ JetBrains ACP รองรับการกำหนด environment variable ผ่าน config file ของ IDE ทำให้ไม่ต้องตั้งค่า environment ทุกครั้งที่เปิด terminal
### บริบทใน Ecosystem
Free Claude Code อยู่ในกลุ่ม tools ที่เรียกกันว่า **API proxy หรือ gateway layer** สำหรับ AI coding agent ซึ่งเติบโตขึ้นตามความนิยมของ Claude Code ตัว Claude Code เองเป็น agentic tool ที่มีความสามารถในการอ่าน เขียน แก้ไขไฟล์, รัน terminal command, และจัดการ codebase ได้อย่างอิสระ ทำให้ต้องการ model ที่มีความสามารถสูงและรองรับ tool use อย่างสมบูรณ์ Free Claude Code จึงทำหน้าที่เป็น **abstraction layer** ที่แยก Claude Code ออกจาก Anthropic API โดยตรง เปิดทางให้ใช้ model จาก ecosystem ที่กว้างขึ้น ทั้ง NVIDIA NIM ที่มี free tier, OpenRouter ที่รวม model หลายร้อยตัว, และ local inference engine เช่น Ollama ที่รันได้โดยสมบูรณ์บนฮาร์ดแวร์ของผู้ใช้เองโดยไม่มีข้อมูลออกสู่ภายนอกเลย แนวคิดนี้มีความคล้ายคลึงกับ **LiteLLM** แต่ถูกออกแบบมาเฉพาะเจาะจงเพื่อ Claude Code client ในฐานะ drop-in replacement proxy ที่ normalize protocol differences ทั้งหมดไว้ภายใน

## From Claude Code: Coding Tools & Skills (GitHub): Free Claude Code

**Free Claude Code** (ชื่อย่อในระบบ: `fcc`) คือ **reverse proxy server** ที่เขียนด้วย Python สำหรับ intercept และ redirect การเรียก Anthropic Messages API ที่ออกมาจาก Claude Code ไปยัง provider ของ LLM อื่นๆ แทน โดยที่ฝั่ง client ยังคงเห็น interface เดิมของ Anthropic API อย่างสมบูรณ์ กล่าวคือโปรเจกต์นี้ทำหน้าที่เป็น **drop-in API compatibility layer** ที่ทำให้ผู้ใช้สามารถใช้งาน Claude Code CLI, VS Code Extension, หรือ JetBrains ACP ได้โดยไม่ต้องใช้ Anthropic API key จริง หรือจะเลือกใช้ model ฟรีจาก provider ภายนอกก็ได้
โปรเจกต์นี้ได้รับความสนใจอย่างสูงในชุมชน open-source โดยมี star บน GitHub เกินกว่า **28,000 stars** และถูก fork มากกว่า **4,200 ครั้ง** ซึ่งสะท้อนให้เห็นถึงความต้องการที่แพร่หลายในการใช้งาน Claude Code โดยไม่ผูกติดกับ Anthropic subscription
### ผู้พัฒนา
โปรเจกต์นี้ริเริ่มโดย **Alishahryar1** นักพัฒนา independent บน GitHub โดยมีผู้ร่วมพัฒนาในชุมชนเพิ่มเติมผ่าน pull request และ issue tracker เผยแพร่ภายใต้ **MIT License** ทำให้ผู้ใช้สามารถนำไปต่อยอดหรือ fork ได้อย่างเสรี
### สถาปัตยกรรมและเทคโนโลยี
โปรเจกต์ใช้ **Python 3.14** เป็นภาษาหลักพร้อม **FastAPI** เป็น web framework สำหรับ expose Anthropic-compatible routes ได้แก่ `/v1/messages`, `/v1/messages/count_tokens`, และ `/v1/models` โดยรัน server ผ่าน **Uvicorn** ซึ่งเป็น ASGI server ที่รองรับ async I/O และ streaming
สำหรับ dependency management ใช้ **uv** ซึ่งเป็น fast Python package manager จาก Astral (ผู้สร้าง Ruff) แทน pip แบบดั้งเดิม ทำให้การ install มีความเร็วและ reproducibility สูงกว่า code style ใช้ **Ruff** สำหรับ formatting และ linting, **ty** สำหรับ type checking และ **loguru** สำหรับ logging รวมถึงมี test suite ผ่าน **pytest**
โครงสร้าง directory หลักแบ่งตามความรับผิดชอบอย่างชัดเจน ดังนี้ `api/` เก็บ FastAPI routes และ service layer, `core/` เก็บ Anthropic protocol helpers และ SSE utilities, `providers/` เก็บ provider transport adapters พร้อม registry, `messaging/` เก็บ Discord/Telegram bot adapters, `cli/` เก็บ package entry points, และ `config/` เก็บ settings กับ provider catalog
กลไกที่สำคัญที่สุดของสถาปัตยกรรมคือ **per-model routing** ซึ่งทำให้ proxy สามารถแยก request ที่มาจาก Claude model tier ต่างๆ คือ Opus, Sonnet, Haiku ไปยัง provider ที่ต่างกันได้ โดย resolve จาก environment variables `MODEL_OPUS`, `MODEL_SONNET`, `MODEL_HAIKU` และ `MODEL` (fallback)
### ฟีเจอร์หลัก
**Provider Support** ครอบคลุม 11 provider ซึ่งแบ่งออกเป็นสองกลุ่มตามโปรโตคอล กลุ่มแรกคือ **OpenAI-compatible streaming** ได้แก่ NVIDIA NIM, OpenCode Zen, OpenCode Go, Z.ai ซึ่ง proxy จะแปลง OpenAI chat streaming format เป็น Anthropic SSE (Server-Sent Events) กลุ่มที่สองคือ **Anthropic Messages style transport** ได้แก่ Wafer, OpenRouter, DeepSeek, LM Studio, llama.cpp, Ollama, และ Kimi ซึ่งใช้ protocol ที่ใกล้เคียงกับ Anthropic API อยู่แล้ว
**Admin UI** คือหน้า web interface ที่เข้าถึงได้ที่ path `/admin` (loopback only — ไม่ expose ออกสู่ network ภายนอก) ทำให้ผู้ใช้สามารถกำหนดค่า API keys, เลือก provider, validate configuration, และ restart server ได้ผ่าน browser โดยไม่ต้องแก้ไข environment file โดยตรง
**Streaming, Tool Use, และ Thinking Block** ทั้งหมดได้รับการ normalize ให้อยู่ในรูปแบบที่ Claude Code คาดหวัง รวมถึงการ handle **reasoning/thinking block** ของ model ที่รองรับการ chain-of-thought แบบ explicit และมี **local request optimization** ที่ตอบ trivial probe request จาก Claude Code ในเครื่องเลยโดยไม่ส่งไปถึง provider เพื่อประหยัด latency และ quota
**Client Support** รองรับการเชื่อมต่อจากหลายช่องทาง ได้แก่ Claude Code CLI ผ่าน launcher command `fcc-claude`, VS Code Extension ผ่านการตั้งค่า `claudeCode.environmentVariables`, และ JetBrains ACP ผ่านการแก้ไขไฟล์ `installed.json`
**Messaging Integration** รองรับ Discord และ Telegram bot ที่ทำให้ผู้ใช้สั่งงาน Claude Code session จากระยะไกลได้ รวมถึง **voice note transcription** ผ่าน local **Whisper** model หรือ **NVIDIA NIM Riva** gRPC ซึ่งเป็น optional extra ที่ต้อง install เพิ่ม
### การติดตั้ง
การติดตั้งทำได้ผ่าน install script บน macOS/Linux ด้วย curl หรือ Windows PowerShell ด้วย `irm | iex` ซึ่ง script จะ install Claude Code, **uv**, Python 3.14, และตัว Free Claude Code เองโดยอัตโนมัติ หลังจากนั้น server เริ่มได้ด้วยคำสั่ง `fcc-server` และ Claude Code เปิดได้ด้วย `fcc-claude` ซึ่ง launcher ตัวนี้จะตั้งค่า environment variables ที่จำเป็นทั้งหมดโดยอัตโนมัติ รวมถึง `CLAUDE_CODE_AUTO_COMPACT_WINDOW=190000` สำหรับ auto-compaction context window
สำหรับผู้ที่ต้องการ run จาก source code โดยตรงสามารถทำได้ด้วย `uv run uvicorn server:app` และ provider ใหม่สามารถเพิ่มได้โดย extend จาก base class `OpenAIChatTransport` หรือ `AnthropicMessagesTransport` แล้ว register ใน provider catalog
### บริบทใน Ecosystem
Free Claude Code ถือเป็นส่วนหนึ่งของปรากฏการณ์ที่กว้างขึ้นในชุมชน AI developer ที่พยายาม **decouple** เครื่องมือที่มีคุณภาพสูงออกจาก dependency ของ vendor เฉพาะราย แนวคิดนี้คล้ายกับโปรเจกต์อื่นในระบบนิเวศเดียวกันอย่าง **OnionClaw** หรือโปรเจกต์ที่ตั้งชื่ออ้างอิง OpenClaw ซึ่งเป็น pattern การ proxy Anthropic API ที่แพร่หลายในกลุ่มนักพัฒนาที่ต้องการใช้ agentic coding tool โดยไม่เสียค่าใช้จ่าย
การที่โปรเจกต์นี้รองรับ local model ผ่าน Ollama, LM Studio, และ llama.cpp ยังทำให้มันเชื่อมโยงกับ trend ของ **local LLM inference** ที่กำลังเติบโต ทำให้นักพัฒนาสามารถรัน agentic coding workflow แบบ fully offline ได้ด้วย ซึ่งมีนัยสำคัญในแง่ของ **data privacy** สำหรับองค์กรที่มีข้อจำกัดด้านการส่งข้อมูลออกไปยัง cloud provider ภายนอก




