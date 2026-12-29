---
url: "https://github.com/jamiepine/voicebox"
displayName: "Voicebox"
category: "Voice & Audio"
tags:
  - "text-to-speech"
  - "local-first"
  - "desktop-apps"
summary: "เป็น AI Gen เสียงแบบ Local"
addedDate: "2026-05-02"
---

**Voicebox** คือ open-source AI voice studio ที่ออกแบบให้ทำงานแบบ **local-first** นั่นคือ model ทั้งหมด ข้อมูลเสียง และ audio capture ไม่ถูกส่งออกไปยัง cloud server ใดๆ โปรเจกต์นี้นำเสนอตัวเองเป็นทางเลือกแบบ open-source ที่รวมความสามารถของสองบริการเชิงพาณิชย์เข้าด้วยกัน ได้แก่ **ElevenLabs** (ฝั่ง voice output) และ **WisprFlow** (ฝั่ง voice input) โดยทำงานบน hardware ของผู้ใช้เองทั้งหมด repository มี GitHub star สะสมอยู่ที่ 23,400 ดาว และ fork มากกว่า 2,800 ครั้ง ณ เวลาที่สำรวจ ซึ่งบ่งชี้ถึงความสนใจจากชุมชนนักพัฒนาในวงกว้าง
### ผู้พัฒนาและสถานะโปรเจกต์
โปรเจกต์นี้ริเริ่มโดย **Jamie Pine** (GitHub handle: `jamiepine`) เผยแพร่ภายใต้ **MIT License** ซึ่งเป็น permissive license ที่อนุญาตให้นำไปใช้ แก้ไข และแจกจ่ายต่อได้อย่างเสรี ปัจจุบัน (เมษายน 2026) อยู่ที่เวอร์ชัน **v0.5.0** โดยมีประวัติ commit สะสมกว่า 587 รายการ โปรเจกต์มี `CONTRIBUTING.md`, `SECURITY.md`, และ `CHANGELOG.md` ครบถ้วน แสดงถึงโครงสร้างการบริหารโปรเจกต์ open-source ที่เป็นระบบ
### สถาปัตยกรรมและเทคโนโลยี
Voicebox ใช้สถาปัตยกรรมแบบ **monorepo** โดยแบ่ง codebase ออกเป็น directory หลักได้แก่ `app/` (shared React frontend), `tauri/` (desktop application layer), `backend/` (Python server), `web/` (web deployment), และ `landing/` (marketing site)
ฝั่ง **desktop application** ใช้ **Tauri** ซึ่งเป็น framework ที่เขียนด้วย **Rust** เป็นหลัก แทนที่ **Electron** ซึ่งหนักและกินทรัพยากรมากกว่า Tauri ใช้ web renderer ของระบบปฏิบัติการ ทำให้ขนาดไฟล์ติดตั้งเล็กลงและ memory footprint ต่ำกว่า native Rust layer ภายใน Tauri ทำหน้าที่ global hotkey binding, paste injection เข้า text field ของแอปอื่น และ focus introspection ซึ่งเป็นกลไกที่ต้องการ system-level permission
ฝั่ง **frontend** ใช้ **React** และ **TypeScript** ด้วย **Tailwind CSS** สำหรับ styling ส่วน state management จัดการด้วย **Zustand** ร่วมกับ **React Query** สำหรับ server state
ฝั่ง **backend** เป็น **FastAPI** (Python) ที่รัน inference pipeline ทั้งหมด โดยจัดการ TTS engine, STT engine, local LLM และ audio effect processing ฐานข้อมูลใช้ **SQLite** สำหรับจัดเก็บ voice profile, generation history และ capture metadata ส่วน audio visualization ใช้ **WaveSurfer.js** และ audio analysis ใช้ **librosa**
### เครื่องมือประมวลผลและ inference backend
Voicebox รองรับ hardware หลากหลายผ่านการเลือก inference backend อัตโนมัติ บน **macOS Apple Silicon** ใช้ **MLX** ซึ่งใช้ประโยชน์จาก Neural Engine และ Metal GPU acceleration ทำให้ได้ throughput สูงกว่า CPU อย่างมีนัยสำคัญ บน **Windows/Linux** ที่มี NVIDIA GPU ใช้ **PyTorch + CUDA** โดยแอปสามารถดาวน์โหลด CUDA binary ได้จากภายในตัวเอง นอกจากนี้ยังรองรับ **AMD ROCm** สำหรับ Linux, **DirectML** สำหรับ Windows GPU ทั่วไป, **Intel Arc** ผ่าน IPEX/XPU และทำงานบน **CPU** ได้บนทุกแพลตฟอร์ม
### ความสามารถด้าน Text-to-Speech
Voicebox รวม **TTS engine** จำนวน 7 ตัวซึ่งสามารถสลับใช้ต่อการ generate ได้ตามต้องการ
**Qwen3-TTS** (ขนาด 0.6B และ 1.7B parameter) รองรับ 10 ภาษาด้วยคุณภาพ multilingual ชั้นสูง สามารถรับ delivery instruction เช่น "speak slowly" หรือ "whisper" ได้ **Qwen CustomVoice** เสนอ preset voice 9 เสียงพร้อม natural-language delivery control โดยไม่จำเป็นต้องใช้ reference audio **LuxTTS** เป็น engine น้ำหนักเบา (ใช้ VRAM ประมาณ 1GB) ที่ output ที่ความละเอียด 48kHz และทำงานบน CPU ได้เร็ว 150 เท่า realtime **Chatterbox Multilingual** ครอบคลุมภาษาได้กว้างที่สุด 23 ภาษา รวมถึง Arabic, Japanese, Hindi, Swahili และภาษาที่พบน้อยกว่าอย่าง Finnish, Norwegian, Hebrew **Chatterbox Turbo** เป็น model 350M parameter ที่รวดเร็วและรองรับ **paralinguistic tag** เช่น `[laugh]`, `[sigh]`, `[gasp]` ให้เสียงที่มีการแสดงอารมณ์ได้จริง **TADA** ของ HumeAI (1B และ 3B) ใช้ text-acoustic dual alignment ซึ่งสามารถ generate audio ต่อเนื่องยาวกว่า 700 วินาทีได้ในครั้งเดียว และ **Kokoro** (82M parameter) เป็น engine ขนาดเล็กที่สุดพร้อม preset voice 50 เสียง เหมาะกับการ inference บน CPU
ระบบรองรับ **voice cloning แบบ zero-shot** จาก reference audio ไม่กี่วินาที และรองรับ multi-sample cloning เพื่อคุณภาพที่สูงขึ้น นอกจากนี้ยังมีระบบ **auto-chunking** ที่แบ่ง text ยาวที่ขอบเขตประโยค generate แต่ละส่วนแยกกัน แล้วนำมา crossfade รวมกัน รองรับ text ยาวสูงสุด 50,000 ตัวอักษร
### ความสามารถด้าน Speech-to-Text และ Dictation
ฝั่ง input ของ voice I/O loop ขับเคลื่อนด้วย **OpenAI Whisper** ตั้งแต่ขนาด Base ถึง Large พร้อม **Whisper Turbo** ที่เร็วกว่า Whisper Large ประมาณ 8 เท่าโดยสูญเสียคุณภาพน้อยมาก ทำงานบน MLX (Apple Silicon) หรือ PyTorch (GPU อื่นๆ) ตามแพลตฟอร์ม
ระบบ **global dictation** ทำงานผ่าน hotkey ที่ตั้งค่าได้ รองรับทั้ง push-to-talk (กดค้างขณะพูด) และ toggle mode (กดเพื่อเริ่ม-หยุด) บน macOS ระบบ inject transcript เข้า text field ของแอปที่ active อยู่โดยตรงผ่าน Accessibility API พร้อม atomic clipboard save/restore เพื่อป้องกันการเขียนทับ clipboard ของผู้ใช้ transcript ยังผ่าน **LLM refinement** (optional) เพื่อตัด filler word และ false start ออกก่อน paste
### ฟีเจอร์ Post-Processing และ Audio Effects
ระบบ audio effect ใช้ library **Pedalboard** ของ Spotify ประกอบด้วย 8 effect ได้แก่ Pitch Shift, Reverb, Delay, Chorus/Flanger, Compressor, Gain, High-Pass Filter และ Low-Pass Filter โดยสามารถ preview แบบ real-time, บันทึกเป็น preset, และกำหนด effect chain เป็น default ต่อ voice profile ได้ โปรเจกต์มี built-in preset 4 ชุด ได้แก่ Robotic, Radio, Echo Chamber และ Deep Voice
ระบบ **generation versioning** เก็บประวัติแต่ละ generate พร้อม provenance tracking แยกระหว่าง original output, effects version และ take ที่ regenerate ด้วย seed ต่างกัน
### MCP Server และการผสานกับ AI Agent
หนึ่งในจุดเด่นที่สำคัญของโปรเจกต์คือ **built-in MCP (Model Context Protocol) server** ที่ติดตั้งอยู่ที่ `/mcp` endpoint ซึ่งทำให้ AI coding agent อย่าง Claude Code, Cursor, Windsurf และ Cline สามารถสั่ง generate เสียงได้โดยตรงผ่าน tool call โดยไม่ต้องเขียน integration เพิ่มเติม
MCP server เปิดเผย tool 4 ตัวได้แก่ `voicebox.speak`, `voicebox.transcribe`, `voicebox.list_captures` และ `voicebox.list_profiles` รองรับทั้ง **HTTP transport** (Streamable HTTP) สำหรับ client ส่วนใหญ่ และ **stdio transport** ผ่าน binary `voicebox-mcp` สำหรับ client ที่ไม่รองรับ HTTP นอกจากนี้ยังรองรับการผูก voice profile ต่อ agent client แต่ละตัวแยกกัน เช่น ให้ Claude Code ใช้เสียง "Morgan" และ Cursor ใช้เสียง "Scarlett"
### REST API
Voicebox เปิด **REST API** ที่ port 17493 โดย default ครอบคลุม endpoint หลักได้แก่ `POST /generate` สำหรับ TTS, `POST /speak` สำหรับ agent voice output, `POST /transcribe` สำหรับ STT, และ `GET /profiles` สำหรับดึงรายการ voice profile เอกสาร API แบบ interactive เข้าถึงได้ที่ `http://127.0.0.1:17493/docs` ซึ่งน่าจะเป็น Swagger UI ที่ FastAPI สร้างให้อัตโนมัติ
### การติดตั้ง
Voicebox ให้ไฟล์ binary พร้อมใช้สำหรับ macOS (Apple Silicon และ Intel) ในรูปแบบ DMG และ Windows ในรูปแบบ MSI โดยดาวน์โหลดได้จาก release page บน GitHub หรือผ่าน voicebox.sh Linux ยังไม่มี pre-built binary และต้อง build จาก source เอง
สำหรับการพัฒนาหรือ self-hosting โปรเจกต์ใช้ **just** (command runner คล้าย Makefile) เป็นตัวจัดการ workflow ขั้นตอน setup และรัน dev environment ทำผ่านคำสั่งเพียง 2 บรรทัด คือ `just setup` และ `just dev` โดยมี prerequisite ได้แก่ **Bun** (JavaScript runtime/package manager), **Rust** + **Cargo**, **Python 3.11+** และ Tauri prerequisites ตามแพลตฟอร์ม
รองรับการ deploy ผ่าน **Docker** โดยมี `Dockerfile` และ `docker-compose.yml` ในตัว สำหรับสภาพแวดล้อมที่ต้องการรูปแบบ containerized
### บริบทใน Ecosystem
Voicebox อยู่ใน ecosystem ที่กว้างขึ้นของ local AI tools ที่เน้น privacy-first และ on-device inference โดยตัดทอนการพึ่งพา cloud service ออก โปรเจกต์มีความสอดคล้องกับทิศทางของ **MCP ecosystem** ที่ Anthropic ผลักดัน ทำให้ AI agent ใน agentic workflow สามารถมี voice I/O ได้โดยไม่ต้องพึ่ง third-party API นอกจากนี้การรองรับ **Stories editor** ซึ่งเป็น multi-track timeline สำหรับตัดต่อ dialogue และ podcast ทำให้ Voicebox ขยายบทบาทออกไปนอกเหนือจากเครื่องมือสำหรับนักพัฒนาไปสู่ domain ของ content creation ด้วย
roadmap ที่เปิดเผยใน repository ชี้ให้เห็นทิศทางสำคัญ ได้แก่ การรองรับ STT engine เพิ่มเติม (Parakeet v3 และ Qwen3-ASR), streaming transcription ผ่าน WebSocket, end-to-end speech LLM อย่าง Moshi และ Qwen2.5 Omni ที่ข้าม text representation ไปสู่ voice-to-voice โดยตรง, ตลอดจน plugin architecture สำหรับขยาย model และ sink แบบ custom
