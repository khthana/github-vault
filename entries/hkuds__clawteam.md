---
url: "https://github.com/HKUDS/ClawTeam"
displayName: "ClawTeam"
category: "AI-Agent :: Frameworks & Platforms"
tags:
  - "multi-agent"
  - "agent-swarms"
  - "tmux"
  - "cli"
summary: "Agent Swarm Intelligence Framework"
addedDate: "2026-05-19"
---

### ClawTeam: Agent Swarm Intelligence Framework
### ภาพรวมของโปรเจกต์
**ClawTeam** เป็น open-source framework สำหรับ **multi-agent orchestration**<br> ที่ช่วยให้ AI agent หลายตัวสามารถรวมตัวกันเป็น "swarm" (กลุ่ม) <br>เพื่อทำงานร่วมกันโดยอัตโนมัติ ปรัชญาหลักของโปรเจกต์สรุปได้ด้วยวลี *"One Command → Full Automation"*<br> กล่าวคือ ผู้ใช้กำหนดเป้าหมายเพียงครั้งเดียว <br>และระบบจะดำเนินการทุกขั้นตอนที่เหลือ ตั้งแต่การแบ่งงาน การสร้าง agent <br>ย่อย ไปจนถึงการรวมผลลัพธ์ ผู้พัฒนาระบุว่าแนวคิดนี้แทนทีแนวทางเดิมที่ AI <br>agent ทำงานแบบ isolation โดยสิ้นเชิง
โปรเจกต์เปิดตัวอย่างเป็นทางการเมื่อวันที่ 18 มีนาคม 2026 และอยู่ในระยะ **v0.2.0**<br> ขณะเขียนบทความนี้ มีชุมชนให้ความสนใจอย่างรวดเร็วโดยมี star บน GitHub <br>แตะ 3.3k และ fork กว่า 452 รายการ ภายในเวลาเพียงไม่กี่สัปดาห์หลังเปิดตัว
### ผู้พัฒนาและที่มา
ClawTeam พัฒนาโดย **HKUDS (Hong Kong University Data Science Lab)** ซึ่งเป็นกลุ่มวิจัยด้าน Data Science จากมหาวิทยาลัยฮ่องกง กลุ่มเดียวกันนี้ยังมีโปรเจกต์น้องสาวในนามว่า **nanobot** และ **CLI-Anything** ซึ่งมุ่งทำให้ software ทุกประเภทสามารถใช้งานร่วมกับ AI agent ได้ ในแง่วิชาการ ClawTeam ได้รับแรงบันดาลใจโดยตรงจาก [@karpathy/autoresearch](https://github.com/karpathy/autoresearch) ของ Andrej Karpathy และ **ai-hedge-fund** ซึ่งเป็น open-source template สำหรับทีม analyst AI ในบริบทการลงทุน
### สถาปัตยกรรมและเทคโนโลยีที่ใช้
ClawTeam ออกแบบบนหลักการ **filesystem-first**<br> กล่าวคือ state ทั้งหมดของระบบ ไม่ว่าจะเป็น team metadata, task list, <br>inbox message, และ workspace configuration ล้วนถูกเก็บเป็น **JSON files** ในไดเรกทอรี `~/.clawteam/` บนเครื่องของผู้ใช้โดยตรง ไม่มี database server, message queue หรือ cloud dependency ใด ๆ ทั้งสิ้น การเขียนไฟล์ใช้ pattern แบบ **atomic ****`tmp + rename`** เพื่อป้องกันการ corrupt ของข้อมูลหากเกิด crash ขณะทำงาน
โครงสร้างไดเรกทอรีหลักแบ่งเป็น 4 ส่วน ได้แก่ `teams/` สำหรับข้อมูลสมาชิก, `tasks/` สำหรับ kanban board, `inboxes/` สำหรับ message ระหว่าง agent, และ `workspaces/` สำหรับ isolated code environment ของแต่ละ agent
ในด้าน **workspace isolation** ระบบใช้ **git worktree** เพื่อสร้าง branch แยกให้ agent แต่ละตัว โดย branch จะถูกตั้งชื่อในรูปแบบ `clawteam/{team}/{agent}` วิธีนี้ช่วยให้ agent ทำงานพร้อมกันบน codebase เดียวโดยไม่เกิด merge conflict ระหว่างกลางกระบวนการ ส่วน **terminal management** ใช้ **tmux** เพื่อจัดการ window ของแต่ละ agent อย่างเป็นอิสระและสามารถมอนิเตอร์พร้อมกันได้ผ่าน tiled view
ในแง่ **inter-agent transport** ระบบรองรับสองโหมด ได้แก่ `file` transport ซึ่งเป็น default (เหมาะสำหรับเครื่องเดียวหรือ shared filesystem) และ `p2p` transport ที่ใช้ **ZeroMQ** แบบ PUSH/PULL พร้อม fallback กลับเป็น file หากการเชื่อมต่อขาด เหมาะสำหรับ low-latency workload ข้าม node
**tech stack** หลักของโปรเจกต์ใช้ Python ≥ 3.10 โดยมี dependency หลัก 3 ตัวคือ `typer` สำหรับ CLI interface, `pydantic` สำหรับ data validation, และ `rich` สำหรับการแสดงผลบน terminal และมี optional dependency คือ `pyzmq` สำหรับ p2p transport ส่วน Web UI dashboard พัฒนาด้วย HTML/JavaScript/CSS
### กลไกการทำงาน: Swarm Self-Organization
หัวใจของ ClawTeam คือแนวคิดที่ว่า **AI agent สามารถใช้ ClawTeam CLI เพื่อควบคุม agent ตัวอื่นได้** กล่าวคือ leader agent จะได้รับ goal จากมนุษย์ จากนั้นเรียกใช้คำสั่ง `clawteam spawn` เพื่อสร้าง worker agent ย่อย กำหนด task ให้แต่ละตัว และติดตามผ่าน `board show` โดยไม่ต้องให้มนุษย์เข้ามาแทรกแซง
เมื่อ agent ถูก spawn แต่ละตัวจะได้รับ **auto-injected coordination prompt**<br> โดยอัตโนมัติ ซึ่งประกอบด้วยชุดคำสั่ง CLI ที่สอนให้ agent <br>รู้ว่าต้องทำอะไรต่อไป เช่น การตรวจ task ที่ได้รับมอบหมาย, <br>การอัปเดตสถานะ, การส่งข้อความถึง leader หรือ teammate และการรายงานว่า <br>idle กลไกนี้ทำให้ **CLI agent ใด ๆ ก็ตามที่รันคำสั่ง shell ได้** สามารถเข้าร่วมทีมได้ทันทีโดยไม่ต้องใช้ SDK เฉพาะ
**Task management** ใช้ระบบ kanban แบบ shared ที่มีสถานะ `pending → in_progress → completed / blocked` รองรับ dependency chain ผ่าน `--blocked-by` flag โดยเมื่อ task ต้นทางถูก complete task ที่ขึ้นอยู่กับมันจะถูก **auto-unblock** ทันที
### ฟีเจอร์หลัก
**Agent Self-Organization**<br> เป็นจุดเด่นสำคัญที่สุด leader agent มีความสามารถ spawn, มอบหมายงาน, <br>มอนิเตอร์, และ terminate worker agent ได้โดยอัตโนมัติ พร้อมทั้งปรับ <br>strategy แบบ dynamic เช่น การย้าย GPU resource ไปยัง agent <br>ที่ให้ผลลัพธ์ดีกว่า
**Team Templates** อนุญาตให้นิยาม "team archetype" ในรูปแบบ **TOML file** ซึ่งกำหนด roles, tasks, และ prompt สำหรับแต่ละตำแหน่งล่วงหน้า การ launch ทีมทำได้ด้วยคำสั่งเดียวผ่าน `clawteam launch <template>` template ที่มาพร้อมกับ repository ได้แก่ **AI Hedge Fund**<br> ซึ่งประกอบด้วย 7 agent ในบทบาท Portfolio Manager, Buffett Analyst, <br>Growth Analyst, Technical Analyst, Fundamentals Analyst, Sentiment <br>Analyst, และ Risk Manager
**Monitoring & Dashboard** รองรับทั้ง terminal kanban board (`board show`), auto-refreshing dashboard (`board live`), tiled tmux view ของ agent ทุกตัว (`board attach`), และ Web UI แบบ real-time (`board serve`)
**Plan Approval Protocol** ช่วยให้ agent ส่ง plan มาให้ leader อนุมัติก่อนดำเนินการ และ **Lifecycle Protocol**<br> จัดการ graceful shutdown ของ agent อย่างเป็นระเบียบ <br>ทั้งสองฟีเจอร์นี้ช่วยให้มนุษย์สามารถ intervene <br>ได้อย่างมีโครงสร้างแม้ระบบทำงานแบบอัตโนมัติ
### กรณีการใช้งานและผลลัพธ์เชิงประจักษ์
กรณีที่อ้างถึงมากที่สุดใน README คือ **Autonomous ML Research**<br> ที่ใช้ leader agent 1 ตัวควบคุม research agent อีก 8 ตัวบน H100 GPU <br>จำนวน 8 ตัว ระบบดำเนินการทดลองทั้งสิ้น 2,430 experiments โดยปรับ <br>hyperparameter ของ LLM training pipeline แบบ autonomous <br>ผลลัพธ์ที่รายงานคือ validation bits-per-byte (val_bpb) ลดลงจาก 1.044 <br>เหลือ 0.977 คิดเป็นการปรับปรุง 6.4% ใน GPU-hours ประมาณ 30 ชั่วโมง <br>โดยไม่มีมนุษย์เข้ามาแทรกแซงแม้แต่ครั้งเดียว ซึ่ง leader agent จัดการ <br>cross-pollination ของ config ที่ดีที่สุดระหว่าง worker agent ทุก 30 <br>นาทีโดยอัตโนมัติ
กรณีที่สองคือ **Agentic Software Engineering**<br> ซึ่งแสดงให้เห็นว่า Claude Code สามารถแยกงาน full-stack web application <br>ออกเป็น 5 agent พร้อม dependency chain ที่ครบถ้วน ตั้งแต่ architect, <br>backend, frontend ไปจนถึง tester
### การติดตั้งและ Requirements
การติดตั้งพื้นฐานทำได้ผ่าน pip:
bash
`pip install clawteam`
หากต้องการใช้ p2p transport ต้องติดตั้ง optional dependency เพิ่มเติม:
bash
`pip install -e ".[p2p]"`
**System requirements** ประกอบด้วย Python ≥ 3.10, `tmux` ที่ติดตั้งและใช้งานได้บนระบบ, และ CLI coding agent อย่างน้อยหนึ่งตัว เช่น `claude` (Claude Code), `codex`, หรือ `nanobot` โดย agent CLI เหล่านั้นต้องรันได้ standalone ก่อน เพราะ ClawTeam ไม่ได้ fix dependency ใดเป็นพิเศษ
**Agent ที่รองรับอย่างเป็นทางการ**<br> ได้แก่ Claude Code, OpenAI Codex, OpenClaw, nanobot, Kimi CLI ในระดับ <br>full support และ Cursor ในระดับ experimental ผ่าน subprocess backend
### บริบทในระบบนิเวศ (Ecosystem)
ClawTeam วางตัวอยู่ในกลุ่ม **multi-agent framework**<br> สายที่เน้น CLI-native และ infrastructure-light โดยแตกต่างจาก framework <br>อื่น เช่น AutoGen หรือ CrewAI ตรงที่ไม่ได้เขียน orchestration logic <br>ไว้แบบ hard-coded ในโค้ด Python แต่ปล่อยให้ **AI agent ตัดสินใจ orchestrate กันเองผ่าน CLI** วิธีนี้ทำให้ไม่มี framework lock-in และ agent ชนิดใหม่สามารถเข้าร่วมได้ทันทีหากสามารถรันคำสั่ง shell ได้
ในแง่ของ **agentic AI research ecosystem** โปรเจกต์นี้อยู่ในกระแสเดียวกับงานที่กำลังถกเถียงกันอย่างกว้างขวางเกี่ยวกับ **Agent Swarm** และ **multi-LLM collaboration**<br> (ซึ่งรวมถึง Graph-of-Agents framework จาก ICLR 2026 ที่ HKUDS <br>เองก็มีส่วนเกี่ยวข้อง) โดย ClawTeam ถือเป็นส่วนของ tooling layer <br>สำหรับนำแนวคิดดังกล่าวมาใช้จริงในเชิงปฏิบัติบน local machine
**Roadmap**<br> ที่วางแผนไว้ครอบคลุม Redis Transport สำหรับ cross-machine messaging <br>(v0.4), Shared State Layer (v0.5), Agent Marketplace สำหรับ community <br>template (v0.6), Adaptive Scheduling (v0.7), และการขยับไปสู่ <br>production-grade พร้อม auth และ audit logs ใน v1.0 <br>ซึ่งแสดงให้เห็นว่าโปรเจกต์ยังอยู่ในระยะ early-stage <br>แต่มีทิศทางที่ชัดเจนในการขยายจาก single-machine swarm ไปสู่ distributed <br>multi-machine deployment
