---
url: "https://github.com/jo-inc/camofox-browser"
displayName: "camofox-browser"
category: "Web Scraping"
tags:
  - "browser-automation"
  - "ai-agents"
  - "web-scraping"
summary: "headless browser server ที่ออกแบบมาเฉพาะสำหรับ AI agent โดยมีความสามารถหลักในการ bypass ระบบ bot detection, Cloudflare, และ anti-scraping protection ต่าง ๆ"
addedDate: "2026-05-12"
---

**camofox-browser** คือ headless browser server ที่ออกแบบมาเฉพาะสำหรับ AI agent โดยมีความสามารถหลักในการ bypass ระบบ bot detection, Cloudflare, และ anti-scraping protection ต่าง ๆ โปรเจกต์นี้นำเสนอตัวเองในฐานะ drop-in replacement ของ Puppeteer และ Playwright แต่มีความแตกต่างอย่างมีนัยสำคัญในแนวทางการหลีกเลี่ยงการตรวจจับ คือแทนที่จะพึ่งพา JavaScript shim หรือ stealth plugin ที่ทำงานอยู่เหนือ browser engine, camofox-browser ใช้ **Camoufox** เป็น engine หลัก ซึ่งเป็น Firefox fork ที่แก้ไขการทำงานในระดับ **C++ implementation** โดยตรง
repository นี้มี 4,800 stars และ 476 forks บน GitHub (ณ เดือนพฤษภาคม 2026) และเผยแพร่ภายใต้ MIT license ในชื่อ package `@askjo/camofox-browser`
### ผู้พัฒนาและบริบทองค์กร
โปรเจกต์นี้พัฒนาโดย **jo-inc** ซึ่งเป็นทีมที่อยู่เบื้องหลัง **jo** ผลิตภัณฑ์ personal AI agent ที่ทำงานบน macOS พร้อมกับ cloud machine โดย camofox-browser ถูกสร้างขึ้นเพื่อเป็น browser component สำหรับ agent ดังกล่าว ก่อนจะเปิดเป็น open source ให้ชุมชนนำไปใช้งาน การตั้งชื่อ "Camofox" มาจากการรวมคำ "camouflage" และ "Fox" (Firefox) สะท้อนจุดประสงค์หลักของการพรางตัวจากระบบตรวจจับ bot
### สถาปัตยกรรมและเทคโนโลยีพื้นฐาน
### Camoufox Engine
จุดแข็งที่สำคัญที่สุดของโปรเจกต์นี้อยู่ที่ **Camoufox** ซึ่งเป็น Firefox fork ที่แก้ไขในระดับ C++ ทำให้ browser properties ต่าง ๆ ได้รับการ spoof ก่อนที่ JavaScript จะมีโอกาสตรวจสอบ properties ที่ถูก spoof ครอบคลุม `navigator.hardwareConcurrency`, WebGL renderer, AudioContext, screen geometry, และ WebRTC ทั้งหมดนี้เกิดขึ้นโดยไม่มี shim หรือ wrapper ที่สามารถตรวจพบได้จากภายนอก ต่างจากแนวทาง stealth plugin แบบดั้งเดิมที่ JavaScript patches เองมักกลายเป็น fingerprint ที่ระบบตรวจจับสามารถจับได้
### สถาปัตยกรรมภายใน
โครงสร้างภายในของระบบจัดเป็นลำดับชั้นดังนี้ Browser Instance หนึ่งตัวสามารถรองรับหลาย **User Session** (BrowserContext) ซึ่งแต่ละ session มี cookies และ storage แยกกันโดยสมบูรณ์ ภายใน session หนึ่งจะมีกลุ่ม **Tab Group** แยกตาม `sessionKey` พารามิเตอร์ และแต่ละกลุ่มมี Tab ได้หลายแท็บ
โปรเจกต์เขียนด้วย **JavaScript/Node.js** เป็นหลัก (94.3%) และ **TypeScript** บางส่วน (4.2%) ใช้ **Playwright** เป็น automation layer ที่ control Camoufox, Express หรือ framework ที่เทียบเคียงสำหรับ REST API, และ Jest สำหรับ testing
### Accessibility Snapshot แทน HTML
แนวทางการสื่อสารกับ AI agent เป็นนวัตกรรมสำคัญอีกอย่างหนึ่ง แทนที่จะส่ง raw HTML กลับมา ซึ่งมีขนาดใหญ่และมีข้อมูลที่ไม่จำเป็นสำหรับ agent จำนวนมาก camofox-browser ใช้ **accessibility snapshot** ซึ่งมีขนาดเล็กกว่า raw HTML ประมาณ 90% snapshot นี้มาพร้อมกับ **Element Reference** ในรูปแบบ `e1`, `e2`, `e3` ที่ stable และสามารถใช้อ้างอิงสำหรับ action ต่าง ๆ เช่น click หรือ type ได้โดยตรง
### ฟีเจอร์หลัก
### การจัดการ Session และ Cookie
ระบบมี **Session Isolation** โดย default คือแต่ละ userId จะได้ BrowserContext ที่แยกกัน session จะ persist ข้าม browser restart โดยบันทึก `storage_state.json` ลงใน `~/.camofox/profiles/<hashed-userId>/` ระบบยังรองรับการ **import cookies** ในรูปแบบ Netscape-format ซึ่งช่วยให้ agent สามารถใช้งานเว็บไซต์ที่ต้องการ authentication เช่น LinkedIn หรือ Amazon ได้ ฟีเจอร์นี้ถูก disable โดย default และเปิดใช้ได้ผ่าน `CAMOFOX_API_KEY` environment variable
### Proxy และ GeoIP
ระบบรองรับ proxy สองรูปแบบ ได้แก่ **Simple Proxy** สำหรับ single endpoint และ **Backconnect Proxy** สำหรับ provider ที่ใช้ rotating sticky session เช่น Decodo, Bright Data หรือ Oxylabs เมื่อกำหนด proxy แล้ว Camoufox จะตั้งค่า `locale`, `timezone`, และ `geolocation` ให้สอดคล้องกับ IP ของ proxy โดยอัตโนมัติผ่าน GeoIP ทำให้ browser fingerprint สอดคล้องกับตำแหน่งที่ระบุ
### Search Macros
โปรเจกต์มี **Search Macro** สำเร็จรูปจำนวน 14 รายการ ได้แก่ `@google_search`, `@youtube_search`, `@amazon_search`, `@reddit_search`, `@reddit_subreddit`, `@wikipedia_search`, `@twitter_search`, `@yelp_search`, `@spotify_search`, `@netflix_search`, `@linkedin_search`, `@instagram_search`, `@tiktok_search`, และ `@twitch_search` macro เหล่านี้ช่วยให้ agent ไม่ต้องจัดการ URL ของแต่ละแพลตฟอร์มเอง
### YouTube Transcript
endpoint `POST /youtube/transcript` ดึง caption จาก YouTube video โดยใช้ **yt-dlp** เป็น fast path (ไม่ต้องเปิด browser และไม่ต้องใช้ API key) และ fallback ไปยัง browser-based method หากไม่มี yt-dlp ติดตั้งอยู่
### Session Tracing
ฟีเจอร์ opt-in ที่บันทึก **Playwright trace** ของทุก action ในรูปแบบ `.zip` file ซึ่งสามารถเปิดด้วย Playwright Trace Viewer เพื่อดู page screenshots, DOM snapshots, network requests, และ console output ทั้งหมด โดยเหตุที่ใช้ trace แทน video recording เนื่องจาก Playwright `recordVideo` รองรับเฉพาะ Chromium ในขณะที่ Camoufox ใช้ Firefox engine
### VNC Interactive Login
ผ่าน **noVNC** plugin ผู้ดูแลระบบสามารถเข้าถึง browser ด้วยสายตาเพื่อ login เข้าเว็บไซต์ด้วยตนเอง แล้ว export `storage_state` ออกมาให้ agent นำไปใช้ต่อในรูปแบบ automated browsing
### REST API
camofox-browser expose REST API บน port 9377 โดย default โครงสร้าง endpoint แบ่งเป็นกลุ่มดังนี้
กลุ่ม **Tab Lifecycle** จัดการการสร้าง (`POST /tabs`), list, และ close tab กลุ่ม **Page Interaction** ครอบคลุม snapshot (`GET /tabs/:id/snapshot`), click (`POST /tabs/:id/click`), type, scroll, navigate, wait, รวมถึงการดึง links, images, และ downloads กลุ่ม **Sessions** จัดการ cookie import และ storage state export กลุ่ม **Server** มี health check, start, และ stop endpoint
OpenAPI specification พร้อม interactive documentation ถูก serve อัตโนมัติที่ `/openapi.json` และ `/docs`
### การติดตั้งและ Deployment
### การติดตั้งแบบ Standalone
bash
`git clone https://github.com/jo-inc/camofox-browser<br>cd camofox-browser<br>npm install<br>npm start  # ดาวน์โหลด Camoufox binary ~300MB ในครั้งแรก`
เมื่อ `npm install` รัน postinstall script จะดาวน์โหลด Camoufox binary จาก official GitHub releases โดยอัตโนมัติ
### การ Deploy ด้วย Docker
โปรเจกต์มี `Makefile` ที่ตรวจจับ CPU architecture โดยอัตโนมัติ (aarch64 สำหรับ Apple Silicon, x86_64 สำหรับ Intel) และ pre-download binary ก่อน Docker build เพื่อให้ rebuild เร็วขึ้น การรัน `docker build` โดยตรงโดยไม่ผ่าน `make up` จะทำให้เกิดข้อผิดพลาด เนื่องจาก Dockerfile ใช้ bind mount สำหรับ binary
### Platform-specific Deployment
สำหรับ **Railway** มี `railway.toml` และ `Dockerfile.ci` สำเร็จรูป โดย CI Dockerfile ดาวน์โหลด binary ณ build time แทนที่จะใช้ bind mount สำหรับ **Fly.io** ต้องใช้ Dockerfile แบบเดียวกัน
### Telemetry และความปลอดภัย
### Telemetry System
ระบบ telemetry แบบ opt-in (default: เปิดใช้) รายงาน crash, event loop stall ที่นานกว่า 5 วินาที, และ frustration pattern (การ fail ต่อเนื่อง 3 ครั้งขึ้นไปในแท็บเดียวกัน) ไปยัง Cloudflare Worker ที่ทำหน้าที่ relay ข้อมูลไปสร้าง GitHub Issue โดยอัตโนมัติ
กระบวนการ anonymize ข้อมูลมีความเข้มงวด domain ที่ไม่ใช่ public จะถูกแทนด้วย HMAC hash ที่ไม่สามารถย้อนกลับได้ path segments ถูกกำจัดทิ้ง, query parameters แสดงเฉพาะจำนวน ผู้ใช้สามารถ disable ด้วย `CAMOFOX_CRASH_REPORT_ENABLED=false` หรือชี้ไปยัง self-hosted endpoint ของตนเองได้
### Security Model
โครงสร้างความปลอดภัยถูกออกแบบให้ secrets ไม่ถูก embed ในโค้ด โดย environment variable ทั้งหมดถูก centralize ใน `lib/config.js` และ `child_process` ทั้งหมดถูกแยกไว้ใน `lib/launcher.js` กับ `plugins/youtube/youtube.js` เท่านั้น `CAMOFOX_ACCESS_KEY` ป้องกัน API ด้วย bearer token authentication สำหรับทุก route
### บริบทใน Ecosystem
camofox-browser ตั้งอยู่ในจุดตัดของ ecosystem สองกลุ่มหลัก คือ **browser automation** (Puppeteer, Playwright) และ **AI agent tooling** โดยออกแบบมาให้ทำงานเป็น tool ที่ AI agent framework เรียกใช้ผ่าน REST API หรือผ่าน **OpenClaw** ซึ่งเป็น open-source AI agent framework ที่ jo-inc พัฒนาควบคู่กัน โดยมี plugin สำเร็จรูปติดตั้งด้วย `openclaw plugins install @askjo/camofox-browser`
ในบริบทของการแข่งขัน โปรเจกต์นี้แตกต่างจาก `playwright-extra` + stealth plugin ตรงที่ไม่ใช้ JavaScript patches ซึ่งสามารถถูกตรวจพบได้ และแตกต่างจากบริการ commercial anti-detect browser ตรงที่เป็น open source, self-hosted, และออกแบบมาสำหรับการ integrate เข้ากับ agent pipeline โดยตรงผ่าน REST API แทนที่จะเป็น human-operated browser
