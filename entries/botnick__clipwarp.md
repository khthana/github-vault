---
url: "https://github.com/botnick/clipwarp"
displayName: "clipwarp"
category: "AI-Coding :: Tools & Frameworks"
tags:
  - "claude-code"
  - "cli"
  - "windows"
  - "clipboard"
  - "screenshots"
summary: "แปลงภาพหน้าจอหรือภาพใน clipboard บน Windows ให้เป็น path ของไฟล์ภาพ เพื่อให้วางลงใน Claude Code ด้วย Ctrl+V ได้ ทำงานในเครื่องทั้งหมดด้วย PowerShell"
addedDate: "2026-12-29"
---

**clipwarp** เป็น utility แบบ command line ขนาดเล็กสำหรับ Windows ที่ทำให้วางภาพจาก clipboard ลงใน **Claude Code** ด้วย `Ctrl+V` ได้ README ระบุว่า Claude Code บน **native Windows** อ่านภาพจาก clipboard โดยตรงไม่ได้ แต่จะแนบภาพให้อัตโนมัติเมื่อได้รับ **path** ของไฟล์ภาพเป็นข้อความ clipwarp จึงบันทึกภาพใน clipboard เป็นไฟล์ PNG แล้วใส่ path ของไฟล์นั้นกลับลงใน clipboard แทนการบันทึกไฟล์และพิมพ์ path ด้วยตนเอง

## ผู้พัฒนา

โปรเจกต์เผยแพร่ภายใต้บัญชี GitHub **botnick** และใช้สัญญาอนุญาตแบบ **MIT**

## สถาปัตยกรรมและเทคโนโลยีที่ใช้

clipwarp เขียนด้วย **PowerShell** และเรียกใช้ .NET class ที่มากับ Windows จึงไม่ต้องติดตั้ง dependency เพิ่ม ไม่ต้องใช้สิทธิ์ admin และไม่มี service การประมวลผลทั้งหมดเกิดขึ้นในเครื่องโดยไม่ใช้เครือข่าย

จุดสำคัญของการทำงานคือการอ่าน clipboard ตามรูปแบบที่แอปต้นทางใช้จริง ซึ่งครอบคลุมกรณีที่คำสั่ง `Get-Clipboard -Format Image` อ่านไม่ได้ รูปแบบที่รองรับมีดังนี้

- **CF_BITMAP / CF_DIB** จาก Snipping Tool, `Win+Shift+S` และ `PrtScn`
- **PNG stream** จาก Lightshot, Chrome, Firefox, Discord และ ShareX
- **CF_DIBV5** จากแอปที่รองรับ alpha channel โดย clipwarp ถอดรหัสเอง เนื่องจาก GDI+ อ่านรูปแบบนี้ไม่ได้
- **CF_HDROP** จากการคัดลอกไฟล์ภาพใน Explorer
- **HTML** ที่อ้างถึงภาพด้วย `data:` URI หรือ `file:///` ซึ่งใช้เป็นทางเลือกสำรองของคำสั่ง Copy image ในเบราว์เซอร์
- **ข้อความ** ที่เป็น path ของไฟล์ภาพอยู่แล้ว

ไฟล์ `.bmp` จะถูกแปลงเป็น PNG เพราะ Claude Code ไม่แนบไฟล์ชนิดนี้ หาก clipboard ถูกล็อกชั่วคราว clipwarp จะลองเข้าถึงซ้ำ ส่วนใน watcher mode จะตรวจ **clipboard sequence number** ก่อนเขียน เพื่อไม่ให้การแปลงที่ใช้เวลานานเขียนทับข้อมูลที่คัดลอกใหม่กว่า

## ฟีเจอร์หลัก

**Watcher mode** ทำงานอยู่เบื้องหลังและแปลงทุกภาพที่เข้ามาใน clipboard โดยอัตโนมัติ จึงใช้เพียง `Ctrl+C` แล้วตามด้วย `Ctrl+V` และตั้งให้เริ่มทำงานทุกครั้งที่ login ได้

**Dual format** คือการเขียน clipboard ให้มีทั้ง path และภาพต้นฉบับ เมื่อวางใน terminal จะได้ path ส่วนแอปที่รับภาพ เช่น Photoshop, Word หรือ Discord ยังคงได้ภาพตามเดิม หากข้อมูลที่คัดลอกมีข้อความสำคัญอยู่คู่กับภาพ เช่น ย่อหน้าจาก Word clipwarp จะไม่แก้ไขข้อมูลนั้น

**Manual mode** แปลงภาพใน clipboard ครั้งละหนึ่งภาพด้วยคำสั่ง `cw` โดยไม่ต้องเปิด watcher

**การลบไฟล์อัตโนมัติ** ภาพที่บันทึกไว้ใน `%USERPROFILE%\.claude\pasted-images` จะถูกลบเมื่อมีอายุเกิน 7 วัน

**การใช้ใน script** คำสั่ง `clipwarp` ส่ง path ของไฟล์ที่บันทึกออกมาเป็นผลลัพธ์ จึงนำไปใช้ต่อใน script ได้ โดยมี `-Quiet` สำหรับแสดงเฉพาะ path, `-OutDir` สำหรับกำหนดโฟลเดอร์ปลายทาง และ `-KeepImage` สำหรับเขียนแบบ dual format

## การติดตั้งและการใช้งาน

clipwarp รองรับ **Windows 10 และ 11** ใช้ได้กับทั้ง **Windows PowerShell 5.1** และ **PowerShell 7** และต้องมี Claude Code ที่ทำงานใน terminal ของ native Windows เช่น Windows Terminal, PowerShell, cmd หรือ terminal ใน VS Code การติดตั้งใช้คำสั่งเดียวใน PowerShell

```powershell
irm https://raw.githubusercontent.com/botnick/clipwarp/main/install.ps1 | iex
```

ตัวติดตั้งจะคัดลอก script ไปไว้ใน `%USERPROFILE%\.claude\scripts` และเพิ่มคำสั่ง `clipwarp` กับ `cw` ลงใน profile ของ PowerShell ทั้งสองรุ่น จากนั้นต้องเปิด terminal ใหม่จึงจะเรียกใช้ได้ การรันคำสั่งเดิมซ้ำเป็นการอัปเดต

คำสั่งสำหรับควบคุม watcher มีดังนี้

- `clipwarp watch` เริ่ม watcher
- `clipwarp autostart` ตั้งให้ watcher เริ่มทำงานเมื่อ login
- `clipwarp status` ตรวจสถานะของ watcher และ autostart
- `clipwarp stop` หยุด watcher
- `clipwarp unautostart` ยกเลิกการเริ่มทำงานเมื่อ login

README แนะนำให้ **หยุด watcher เมื่อไม่ได้ใช้ Claude Code** เพราะระหว่างที่ watcher ทำงาน การวางภาพลงในช่องที่รับเฉพาะข้อความจะได้ path ของไฟล์แทน

การถอนการติดตั้งใช้ `uninstall.ps1` ซึ่งอยู่ในโฟลเดอร์เดียวกับ script ที่ติดตั้งไว้ และเพิ่ม `-PurgeImages` ได้หากต้องการลบภาพที่บันทึกไว้ด้วย

## บริบทในระบบนิเวศ

clipwarp เป็นเครื่องมือเสริมของ Claude Code สำหรับ native Windows โดยเฉพาะ ส่วนการใช้งานผ่าน **WSL** นั้น README ระบุว่า `Alt+V` ของ Claude Code มักใช้วางภาพได้อยู่แล้ว

ทางเลือกอื่นสำหรับการแนบภาพคือ [claude-code-chat](https://github.com/andrepimenta/claude-code-chat) ซึ่งเป็น VS Code Extension ที่ให้ graphical chat interface แก่ Claude Code และรองรับการแนบภาพด้วยการ paste หรือ file picker เครื่องมือนี้เปลี่ยน interface จาก terminal มาอยู่ใน VS Code ขณะที่ clipwarp คงการใช้งานใน terminal ไว้และจัดการเฉพาะขั้นตอนของ clipboard