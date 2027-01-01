---
url: "https://github.com/OrchestratorInc/agent-orchestrator"
displayName: "Orchestrator.inc"
category: "AI-Coding :: Workflows & Orchestration"
tags:
  - "coding-agents"
  - "multi-agent"
  - "desktop-apps"
  - "claude-code"
  - "codex"
  - "git-worktrees"
summary: "แอป desktop สำหรับสั่งงานและกำกับ coding agent หลายตัวพร้อมกัน โดยแยก branch และ git worktree ให้แต่ละงาน แล้วติดตามผ่าน CI และ code review จนถึงการ merge PR"
addedDate: "2026-12-29"
---

**Orchestrator.inc** เป็นแอปพลิเคชัน desktop สำหรับวางแผน สั่งงาน และกำกับ **coding agent** หลายตัวพร้อมกัน ตั้งแต่รับงานจนถึง pull request ที่ merge แล้ว มีจุดประสงค์เพื่อแก้ปัญหาที่เกิดขึ้นเมื่อใช้ agent มากกว่าหนึ่งตัว ได้แก่ การแบ่งงาน การป้องกันไม่ให้ branch ชนกัน และการติดตามการเปลี่ยนแปลงแต่ละรายการผ่าน CI และ review แต่ละงานจึงมี agent, branch และ **git worktree** ของตนเอง แอปรองรับ macOS, Windows และ Linux และมีแอปบน iPhone และ Android สำหรับควบคุมงานจากระยะไกล

## ผู้พัฒนา

โปรเจกต์เผยแพร่ภายใต้บัญชี GitHub **OrchestratorInc** และใช้สัญญาอนุญาต **Apache License 2.0**

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

ระบบทำงานแบบ local เป็นหลัก โดยแอป desktop เป็นผู้รัน **daemon** ให้โดยอัตโนมัติ และมี **`ao` CLI** รวมมาด้วยสำหรับสั่งงานจาก terminal การแบ่งงานใช้โครงสร้างสองระดับ คือ **orchestrator** ซึ่งเป็น agent หลักของแต่ละโปรเจกต์ และ **worker** ซึ่งรับผิดชอบงานย่อยใน worktree ของตนเอง

การเชื่อมต่อกับ coding agent ทำผ่าน **adapter** ซึ่งครอบคลุมเครื่องมือหลายสิบรายการ เช่น Claude Code, Codex, Cursor, opencode, Aider, GitHub Copilot, Gemini CLI และ OpenHands ทั้งนี้ agent แต่ละตัวรองรับบทบาท worker, chat และ reviewer ไม่เท่ากัน

นอกจากการรันบนเครื่องของผู้ใช้ ยังมีสภาพแวดล้อมอีกสองแบบ

- **Cloud Agents** รัน worker ใน workspace ที่โฮสต์ไว้ โดยโค้ด, worktree และ agent อยู่บนคลาวด์ทั้งหมด งานจึงดำเนินต่อได้แม้ปิดเครื่อง
- **Remote hosts** รัน Orchestrator บน Linux VM ของผู้ใช้เอง แล้วเข้าใช้งานจากแอป desktop และมือถือ ความสามารถนี้ยังอยู่ในขั้น**ทดลอง**

## ฟีเจอร์หลัก

**การแบ่งงานโดย orchestrator** เริ่มจากการบอกสิ่งที่ต้องการสร้างแก่ agent หลัก จากนั้น agent จะวางแผน เปิด worker สำหรับงานแต่ละส่วน และกลับมาถามเฉพาะเมื่อต้องการการตัดสินใจ

**Kanban board** รวมทุก session ไว้ในหน้าเดียว และจัดลงช่อง Working, Needs you, In review และ Ready to merge โดยอัตโนมัติ ตามสถานะของ agent, PR, CI และ review

**การส่ง feedback กลับไปยัง agent** ทำให้ CI ที่ไม่ผ่าน, ความเห็นจาก review และ merge conflict ถูกส่งกลับไปยัง worker ที่ดูแล branch นั้น จนกว่า PR จะได้รับอนุมัติ และกำหนดให้ **reviewer agent** อ่าน PR ก่อนถึงมือมนุษย์ได้

**หน้าต่างของ session** รวม chat, terminal, ไฟล์, browser และผล review ไว้ด้วยกัน worker แต่ละตัวมี browser สำหรับเปิดดูและทดสอบแอปที่กำลังพัฒนา ส่วน worker ที่รันในเครื่องเปิด iOS Simulator, Android Emulator หรือโทรศัพท์ Android ที่เชื่อมต่ออยู่ได้

**การเลือก agent และ model** กำหนดแยกตามงานได้ ใช้งานได้ทั้งแบบ structured chat และ terminal UI ของ agent เอง และเปลี่ยน agent, model หรือระดับ reasoning effort ระหว่าง session ได้

**แอปมือถือ** จับคู่กับเครื่อง desktop ด้วย QR code ใช้รับการแจ้งเตือนเมื่อ agent มีคำถามหรือรอการอนุมัติ ตอบกลับ เปิด worker ใหม่ และตรวจดู PR

## การติดตั้งและการใช้งาน

ตัวติดตั้งอยู่ในหน้า Releases โดย macOS มีทั้งรุ่น Apple silicon และ Intel, Windows ใช้ไฟล์ `.exe` และ Linux มีแบบ AppImage, `.deb` และ `.rpm` แอปอัปเดตตัวเองได้ และติดตั้งผ่าน package manager ได้ดังนี้

```bash
# macOS
brew install --cask agent-orchestrator
```

```powershell
# Windows
winget install --id OrchestratorInc.AgentOrchestrator -e
```

การใช้งานเริ่มจากเปิดแอปแล้วเลือก repository ที่ต้องการให้ดูแล โดยไม่จำเป็นต้องใช้ CLI หากต้องการสั่งงานจาก terminal ให้ใช้ `ao setup --json` เพื่อตั้งค่า และ `ao task start "<brief>" --wait` เพื่อเริ่มงาน ส่วนการลงชื่อเข้าใช้ coding agent และ GitHub ผ่าน `gh auth login` ต้องทำด้วยตนเอง

แอปเก็บ **telemetry** ด้านการใช้งานและความเสถียร ซึ่งรวมถึง installation ID และชื่อผู้ใช้ GitHub และหากลงชื่อเข้าใช้ AO Cloud จะรวม user ID และอีเมลของบัญชีนั้นด้วย README ระบุว่าไม่เก็บโค้ด, prompt, บทสนทนากับ agent หรือ credential และปิดการเก็บข้อมูลทั้งหมดได้ที่ Settings > General > Privacy > Share usage analytics

## บริบทในระบบนิเวศ

Orchestrator.inc อยู่ในกลุ่มเครื่องมือที่ทำงานเหนือ coding agent ที่มีอยู่แล้ว โดยไม่ได้เข้ามาแทนที่ agent เหล่านั้น เครื่องมือที่มีเป้าหมายใกล้เคียงกัน ได้แก่

- [ClawTeam](https://github.com/HKUDS/ClawTeam) ใช้ agent หัวหน้าแบ่งงานให้ worker และแยกงานด้วย git worktree เช่นเดียวกัน แต่เน้นการทำงานผ่าน CLI และ tmux ขณะที่ Orchestrator.inc มีแอป desktop เป็นศูนย์กลางและติดตามงานต่อไปถึง CI และ review ของ PR
- [Multica](https://github.com/multica-ai/multica) ใช้กระดาน Kanban และ daemon ในเครื่องที่เชื่อมต่อกับ agent CLI หลายชนิดเช่นกัน แต่วาง agent เป็นเพื่อนร่วมทีมที่รับงานและแสดงความเห็นใน issue บนกระดานเดียวกับมนุษย์ และติดตั้งแบบ self-hosted ผ่าน Docker Compose ได้
- [Collab Canvas](https://github.com/collabs-inc/collab-canvas) เป็นแอป desktop ที่รองรับสามระบบปฏิบัติการเช่นกัน แต่เน้นการจัดวาง terminal, โน้ต และโค้ดบน infinite canvas ขณะที่ Orchestrator.inc เน้นการแบ่งงานและติดตาม PR