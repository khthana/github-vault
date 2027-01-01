---
url: "https://github.com/zilliztech/claude-context"
displayName: "Claude Context"
category: "AI-Coding :: Codebase & Context"
tags:
  - "claude-code"
  - "mcp-servers"
  - "code-search"
  - "vector-search"
summary: "MCP Plugin สำหรับ Semantic Code Search บน AI Coding Agents"
addedDate: "2026-05-19"
---

**Claude Context** เป็น **MCP plugin** จาก **Zilliz** ที่เพิ่ม **semantic code search** ให้ Claude Code และ AI coding agent ตัวอื่น ช่วยให้ agent ค้นหาโค้ดที่เกี่ยวข้องจากทั้ง codebase ได้ด้วยภาษาธรรมชาติ

## ปัญหาที่แก้

การโหลดทั้งโฟลเดอร์เข้า context ทุกครั้งมีค่าใช้จ่ายสูงเมื่อโปรเจกต์ใหญ่ **Claude Context** จึงเก็บ codebase ไว้ใน **vector database** แล้วดึงเฉพาะโค้ดที่เกี่ยวข้องเข้ามา ทีมงานระบุว่าลดการใช้ token ได้ประมาณ 40% เมื่อคุณภาพการค้นคืนเท่ากัน

## เครื่องมือที่ agent เรียกใช้ได้

- `index_codebase`: ทำ index ของโฟลเดอร์โค้ด
- `search_code`: ค้นหาด้วยภาษาธรรมชาติแบบ **hybrid search** (BM25 ร่วมกับ dense vector)
- `get_indexing_status`: ดูความคืบหน้าของการทำ index
- `clear_index`: ลบ index ของ codebase ที่ระบุ

## สถาปัตยกรรมและเทคโนโลยี

เป็น monorepo ที่มี 3 ส่วนหลัก คือ `@zilliz/claude-context-core` สำหรับทำ index, `@zilliz/claude-context-mcp` ซึ่งเป็น MCP server และ extension สำหรับ **VS Code**

- **Embedding:** OpenAI, VoyageAI, Ollama และ Gemini
- **Vector database:** Milvus หรือ Zilliz Cloud
- **การแบ่งโค้ด:** แบ่งตามโครงสร้าง **AST** และมีวิธีสำรองเมื่อแบ่งไม่ได้
- **ภาษาที่รองรับ:** เช่น TypeScript, JavaScript, Python, Java, C++, C#, Go และ Rust

## การติดตั้ง

ต้องมี **Node.js 20** ขึ้นไป, API key ของ OpenAI สำหรับ embedding และ vector database เช่น Zilliz Cloud แล้วเพิ่มลงใน Claude Code:

```bash
claude mcp add claude-context \
  -e OPENAI_API_KEY=sk-your-openai-api-key \
  -e MILVUS_ADDRESS=your-zilliz-cloud-public-endpoint \
  -e MILVUS_TOKEN=your-zilliz-cloud-api-key \
  -- npx @zilliz/claude-context-mcp@latest
```

จากนั้นสั่ง "Index this codebase" ในโปรเจกต์ แล้วเริ่มค้นหาได้เลย README มีตัวอย่างการตั้งค่าสำหรับ client อื่นด้วย เช่น Codex CLI, Gemini CLI และ Cursor

เผยแพร่ภายใต้ **MIT License**