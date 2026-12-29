---
url: "https://github.com/chrismdp/airskills"
displayName: "airskills"
category: "AI-Coding :: Skills & Plugins"
tags:
  - "agent-skills"
  - "cli"
  - "sync"
  - "coding-agents"
summary: "ระบบจัดการและ Sync AI Skills ข้าม Agent"
addedDate: "2026-06-11"
---

**airskills** คือ Command-Line Interface (CLI) tool ที่พัฒนาโดย **Chris Parsons** (chrismdp) ซึ่งเป็นนักพัฒนาซอฟต์แวร์อิสระที่มีชื่อเสียงในวงการ XP/Agile engineering ชาวอังกฤษ เป้าหมายหลักของโปรเจกต์นี้คือการแก้ปัญหาพื้นฐานในการทำงานกับ AI coding agents ยุคใหม่ นั่นคือ **skill fragmentation** หรือสภาวะที่ skill ชุดเดียวกันถูกกระจัดกระจายอยู่ตามเครื่องคอมพิวเตอร์หลายเครื่อง, tool หลายตัว, และสมาชิกในทีมหลายคน โดยไม่มี single source of truth
ในบริบทของ AI coding agents ปัจจุบัน **skill** หมายถึงไฟล์คำสั่งที่เขียนในรูปแบบ `SKILL.md` ซึ่ง agent จะอ่านเพื่อทราบว่าต้องทำงานอะไร เมื่อไร และอย่างไร เช่น skill สำหรับ code review, skill สำหรับ refactoring, หรือ skill สำหรับการเขียน test ปัญหาคือแต่ละ tool อ่าน skill จาก directory คนละตำแหน่ง เช่น Claude Code อ่านจาก `~/.claude/skills/` ในขณะที่ Cursor อ่านจาก `~/.cursor/skills/` ทำให้เมื่อปรับปรุง skill ใน tool หนึ่ง tool อื่นไม่ได้รับการอัปเดต
### ผู้พัฒนาและบริบทการสร้าง
โปรเจกต์นี้เป็น open-source ภายใต้ **MIT License** โดย repository เก็บเฉพาะ CLI component ส่วน backend platform (Next.js API server) อยู่ใน private repository แยกต่างหากที่ชื่อ `platform` สะท้อนถึงโมเดลธุรกิจที่มีทั้ง free tier และ paid tier สำหรับทีมองค์กร airskills ให้บริการผ่าน website airskills.ai ซึ่งทำหน้าที่เป็น cloud backend สำหรับ sync
### สถาปัตยกรรมและเทคโนโลยี
ฝั่ง CLI พัฒนาด้วยภาษา **Go** เกือบทั้งหมด (ประมาณ 97% ตาม GitHub language stats) เหลือส่วนน้อยเป็น Shell script สำหรับ installer การเลือก Go มีนัยสำคัญด้านการ distribute เพราะ Go compile เป็น **single binary ไม่มี runtime dependency** ทำให้ติดตั้งได้ง่ายผ่าน `curl | bash` pattern โดยไม่ต้องพึ่ง runtime อื่น
โครงสร้างภายในใช้ **Cobra** เป็น CLI framework รายการไฟล์หลักในโฟลเดอร์ `cmd/` แบ่งตามหน้าที่ชัดเจน ได้แก่ `push.go` สำหรับ upload, `pull.go` สำหรับ download, `sync.go` ที่รวม push+pull, `agents.go` สำหรับ detect AI agents บนเครื่อง, `hash.go` สำหรับคำนวณ content hash, และ `add.go` สำหรับติดตั้ง public skills โดยไม่ต้อง authenticate
ระบบ **version tracking** ใช้โครงสร้าง **DAG (Directed Acyclic Graph)** แต่ละครั้งที่ push จะสร้าง commit ใหม่ในกราฟนี้ ทำให้สามารถ rollback ไปยัง version ก่อนหน้าได้ทุกเมื่อ ส่วน conflict detection ทำงานผ่าน **Merkle content hash** โดยคำนวณ SHA-256 ของไฟล์แต่ละไฟล์แล้ว join เป็น manifest string ก่อน hash อีกครั้ง ซึ่ง algorithm นี้ต้องตรงกันทั้งฝั่ง CLI และฝั่ง server อย่างเคร่งครัด มิฉะนั้นจะเกิด `hash_mismatch` error
**API types** ฝั่ง CLI ถูก generate อัตโนมัติจาก OpenAPI spec ของ platform ผ่านเครื่องมือ `oapi-codegen` ห้ามเขียน struct ด้วยมือ การ enforce ด้วย CI gate ชื่อ `codegen-drift` จะ block การ merge หาก generated types ไม่ synchronize กับ spec
### มาตรฐาน Agent Skills Format
airskills ไม่ได้สร้าง format ของ skill เอง แต่ implement ตาม **open specification ชื่อ Agent Skills** ที่กำหนดโดย agentskills.io โดยมีกฎหลักสองข้อที่ต้องไม่ละเมิดคือ ค่าใน field `name` ของ `SKILL.md` frontmatter ต้องตรงกับชื่อ parent directory เสมอ และ `name` ต้องเป็น lowercase alphanumeric ผสม hyphen เท่านั้น (pattern `[a-z0-9-]+`)
โครงสร้าง skill directory ตาม spec มีรูปแบบดังนี้ โดย `SKILL.md` เป็นไฟล์เดียวที่ required ส่วนโฟลเดอร์อื่นล้วนเป็น optional:
`skill-name/<br>├── SKILL.md          # required: frontmatter + instructions<br>├── scripts/          # optional: executable code<br>├── references/       # optional: additional documentation<br>└── assets/           # optional: templates, resources`
ไฟล์ `SKILL.md` ต้องมี YAML frontmatter อย่างน้อย field `name` และ `description` ตัวอย่างขั้นต่ำ:
yaml
- `--name: codereview<br>description: Review code changes for security, performance, and correctness. Use when checking a PR or diff.<br>--`
spec ยังกำหนด **progressive disclosure** สำหรับการโหลด skill โดย agent จะโหลด metadata (name + description ประมาณ 100 tokens) ตอนเริ่มต้น, โหลด `SKILL.md` body เมื่อ activate skill, และโหลดไฟล์ใน `scripts/` หรือ `references/` เฉพาะเมื่อจำเป็น แนวทางนี้ช่วยลด context window usage อย่างมีนัยสำคัญ
### ฟีเจอร์หลัก
**Cross-agent sync** คือหัวใจของ airskills โดยระบบตรวจหา AI agents ที่ติดตั้งบนเครื่องอัตโนมัติและเขียน skill ลงใน directory ที่ถูกต้องของแต่ละ agent ตัวเดียวกัน รายชื่อ agents ที่รองรับ ณ ปัจจุบันครอบคลุม 19 ตัว ได้แก่ Cursor, GitHub Copilot, Claude Code, Cowork, Windsurf, Codex, Cline, Roo Code, Continue, Gemini CLI, Augment, Kiro CLI, Junie, Goose, Trae, Amp, OpenCode, Aider, และ Amazon Q
**Conflict resolution** ออกแบบให้ไม่ overwrite โดยไม่แจ้ง เมื่อตรวจพบว่า skill เดียวกันถูกแก้ไขจากหลายเครื่อง (content hash mismatch) CLI จะ download version จาก server มาไว้ที่ `/tmp/airskills-conflicts/<skill-name>/` และแสดง path ทั้งสองเวอร์ชันให้ผู้ใช้เห็น จากนั้น merge ด้วย AI agent เอง เช่น สั่ง Claude Code ว่า "compare these two files and merge them" แล้วจึงรัน `airskills push --force`
**Public skills marketplace** ช่วยให้ผู้ใช้ดึง skill สาธารณะที่ผู้อื่นแชร์มาใช้ได้ทันทีด้วยคำสั่ง `airskills add chrismdp/retro` ซึ่งจะ fetch skill แล้วเขียนลง agent ทุกตัวบนเครื่องพร้อมกัน
**REST API** เปิดให้นักพัฒนา integrate ได้โดยตรง ทุก operation ที่ CLI ทำได้สามารถเรียกผ่าน API ที่ `airskills.ai/api/v1` ด้วย Bearer token เช่น pull skills จาก CI/CD pipeline หรือ push update อัตโนมัติเมื่อ skill เปลี่ยนแปลง
### คำสั่งสำคัญและการใช้งาน
<table header-row="true">
<tr>
<td>คำสั่ง</td>
<td>หน้าที่</td>
</tr>
<tr>
<td><code>airskills sync</code></td>
<td>login + push local changes + pull remote skills</td>
</tr>
<tr>
<td><code>airskills add &lt;user/skill&gt;</code></td>
<td>ติดตั้ง public skill ลงทุก agent</td>
</tr>
<tr>
<td><code>airskills push</code></td>
<td>upload skill changes ขึ้น cloud</td>
</tr>
<tr>
<td><code>airskills pull</code></td>
<td>download skill ที่ยังไม่มีบนเครื่อง</td>
</tr>
<tr>
<td><code>airskills status</code></td>
<td>ตรวจสอบ update ที่รอดำเนินการ</td>
</tr>
<tr>
<td><code>airskills share &lt;skill&gt; --with &lt;email&gt;</code></td>
<td>แชร์ skill ให้สมาชิกทีม</td>
</tr>
<tr>
<td><code>airskills export &lt;skill&gt;</code></td>
<td>export เป็น portable archive</td>
</tr>
</table>

### การติดตั้ง
บน macOS/Linux ใช้ curl installer:
bash
`curl -fsSL https://airskills.ai/install.sh | bash`
บน Windows ใช้ PowerShell:
powershell
`irm https://airskills.ai/install.ps1 | iex`
หลังติดตั้ง รันคำสั่งแรก:
bash
`airskills sync`
ระบบจะเปิด browser สำหรับ login ด้วย Google หรือ Microsoft account จากนั้น sync skill อัตโนมัติกับ agent ทุกตัวที่ตรวจพบบนเครื่อง Free tier ให้ใช้ได้ถึง 100 skills
### ความเป็นส่วนตัวและข้อมูลที่ส่ง
airskills ออกแบบให้ส่งเฉพาะเนื้อหาของ skill files (SKILL.md) และ auth token ขึ้น server เท่านั้น ไม่ส่ง source code, git history, หรือข้อมูล file system อื่น และระบุชัดว่าไม่มี telemetry โดย source code เปิดให้ตรวจสอบได้
### บริบทในระบบนิเวศ (Ecosystem)
airskills ปรากฏขึ้นในช่วงที่ **AI coding agent ecosystem** กำลังเติบโตอย่างรวดเร็วและยังขาด standardization โดยเฉพาะในด้าน how agents consume skill/instruction files ปัญหาที่ airskills แก้คล้ายกับปัญหาที่ dotfiles managers (เช่น chezmoi, yadm) แก้สำหรับ configuration files แต่เน้นเฉพาะ AI skill files และเพิ่มมิติ team collaboration เข้ามา
ความสำคัญต่อวงการ AI-assisted development คือ airskills ช่วยให้ **best practices ขององค์กรสามารถ propagate ได้อย่างเป็นระบบ** แทนที่จะพึ่ง Slack message หรือ copy-paste ด้วยมือ ทีมพัฒนาสามารถ designate engineer คนหนึ่งเป็นผู้ดูแล skill library และ push update ให้ทุกคนรับอัตโนมัติ พร้อม version history และ rollback หากเกิดปัญหา
ในมิติของ open standard airskills เป็นหนึ่งในผู้ implement Agent Skills spec จาก agentskills.io ซึ่งพยายามกำหนด skill format กลางสำหรับ agents หลายตัว แนวโน้มนี้สะท้อนให้เห็นว่า ecosystem กำลังเคลื่อนไปสู่ interoperability มากขึ้น ทำให้ skill ที่เขียนครั้งเดียวสามารถใช้ได้กับ agent หลายตัวโดยไม่ต้องแปลง format





