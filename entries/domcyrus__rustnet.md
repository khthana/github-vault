---
url: "https://github.com/domcyrus/rustnet"
displayName: "RustNet"
category: "Cyber Security :: Tools"
tags:
  - "networking"
  - "rust"
  - "cli"
summary: "network monitoring แบบ cross-platform ที่พัฒนาด้วยภาษา Rust"
addedDate: "2026-05-09"
---

**RustNet** เป็นเครื่องมือ network monitoring แบบ cross-platform ที่พัฒนาด้วยภาษา Rust มีจุดเด่นคือการนำเสนอข้อมูลผ่าน **Terminal User Interface (TUI)** ที่ทำงานได้โดยตรงในหน้าต่าง terminal โดยไม่ต้องพึ่งพา GUI framework แยกต่างหาก โปรเจกต์นี้ถูกสร้างโดย **domcyrus** นักพัฒนาอิสระบน GitHub และเผยแพร่ภายใต้ Apache License 2.0 ในช่วงเวลาที่เข้าถึงข้อมูล repository นี้มี star มากกว่า 2,200 และมี commit สะสมกว่า 430 ครั้ง แสดงถึงการพัฒนาอย่างต่อเนื่องตั้งแต่ release แรกจนถึง version 1.1.0 ในเดือนมีนาคม 2026
จุดประสงค์หลักของ RustNet คือการเติมเต็มช่องว่างระหว่างเครื่องมือระดับ socket อย่าง `netstat` หรือ `ss` ที่แสดงเพียง snapshot ของ connection state กับเครื่องมือ packet forensics อย่าง Wireshark หรือ tcpdump ที่มีความซับซ้อนสูงและไม่สามารถระบุ process ที่เป็นเจ้าของ connection ได้ RustNet รวมความสามารถทั้งสองเข้าด้วยกัน ได้แก่ การดักจับ packet แบบ real-time พร้อมกับการระบุตัวตนของ process ที่สร้าง connection นั้นโดยใช้ OS-level API
---
### สถาปัตยกรรมและเทคโนโลยีหลัก
RustNet ใช้ **multi-threaded architecture** ที่ออกแบบมาเพื่อรองรับ throughput สูงบน multi-core system โดยแบ่งการทำงานออกเป็น component หลายส่วนที่สื่อสารกันผ่าน **Crossbeam channel** ซึ่งเป็น lock-free communication mechanism
**Packet Capture Thread** ทำหน้าที่ดักจับ packet ดิบจาก network interface โดยอาศัย **libpcap** ซึ่งเป็น library มาตรฐานสำหรับงาน packet capture บน Unix และ **Npcap** บน Windows การดักจับดำเนินการในโหมด non-promiscuous และ read-only เพื่อความปลอดภัย จากนั้น packet จะถูกส่งผ่าน channel ไปยัง **Packet Processor Thread** จำนวนสูงสุด 4 thread (ปรับตาม CPU core) ซึ่งทำหน้าที่ parse header ทุก layer ตั้งแต่ Ethernet ลงไปจนถึง application protocol
สำหรับการจัดเก็บข้อมูล connection แบบ concurrent นั้น RustNet เลือกใช้ **DashMap** ซึ่งเป็น concurrent hashmap ที่ใช้ per-shard locking แทนที่การล็อกทั้งโครงสร้าง ทำให้ thread หลาย thread สามารถอ่านและเขียนข้อมูลได้พร้อมกันโดยมี contention ต่ำ การแสดงผลบน TUI ไม่ได้อ่านจาก DashMap โดยตรง แต่ผ่าน **Snapshot Provider** ที่สร้าง immutable snapshot ปกป้องด้วย `RwLock<Vec<Connection>>` ในช่วงเวลาที่กำหนด เพื่อป้องกัน race condition ระหว่าง UI thread กับ processing thread
ส่วนของการแสดงผล TUI สร้างบนไลบรารี **ratatui** ซึ่งเป็น Rust framework สำหรับงาน terminal UI รองรับการเรนเดอร์ widget ประเภทต่าง ๆ ร่วมกับ **crossterm** สำหรับ cross-platform terminal manipulation
---
### กลไก Process Identification ตามแพลตฟอร์ม
ความสามารถด้าน process attribution เป็นหนึ่งในคุณสมบัติที่แตกต่าง RustNet จากเครื่องมืออื่น และการทำงานแตกต่างกันตาม operating system ดังนี้
บน **Linux** RustNet ใช้ **eBPF (extended Berkeley Packet Filter)** เป็นค่าเริ่มต้น โดย attach eBPF program เข้ากับ socket syscall ใน kernel เพื่อดักจับ event การสร้าง socket พร้อม process context ซึ่งให้ overhead ต่ำกว่าการ scan `/proc` filesystem อย่างมีนัยสำคัญ อย่างไรก็ตาม eBPF มีข้อจำกัดในการแสดงชื่อ process เนื่องจาก kernel field `comm` มีความยาวสูงสุด 16 ตัวอักษรและแสดงชื่อ thread แทนชื่อ executable จริง ตัวอย่างเช่น Firefox อาจปรากฏเป็น "Socket Thread" หรือ Chrome เป็น "Chrome_IOThread" เมื่อ eBPF โหลดไม่สำเร็จจากการขาด permission ระบบจะ fallback ไปยังโหมด **procfs** ที่อ่านจาก `/proc/net/tcp` และ `/proc/<pid>/fd/` โดยอัตโนมัติ
บน **macOS** ระบบใช้ **PKTAP (Packet Tap)** kernel interface เมื่อรันด้วยสิทธิ์ root ซึ่งให้ข้อมูล process โดยตรงจาก packet metadata และมีความแม่นยำสูง หากไม่มีสิทธิ์จะ fallback ไปใช้ **lsof** ซึ่ง parse output คำสั่งเพื่อ map socket กับ process บน **Windows** ใช้ IP Helper API ผ่านฟังก์ชัน `GetExtendedTcpTable` และ `GetExtendedUdpTable` เพื่อดึง connection table พร้อม PID แล้วแปลงชื่อ process ด้วย `QueryFullProcessImageNameW`
---
### Deep Packet Inspection และการตรวจจับ Protocol
**DPI (Deep Packet Inspection)** ใน RustNet ทำงานภายใน Packet Processor Thread โดยวิเคราะห์ payload ของแต่ละ packet เพื่อระบุ application protocol ที่ใช้งานอยู่ protocol ที่รองรับการตรวจจับมีดังนี้ HTTP พร้อมข้อมูล host, **HTTPS/TLS พร้อม SNI (Server Name Indication)** ซึ่งช่วยระบุปลายทางของ encrypted connection ได้โดยไม่ต้อง decrypt, DNS ทั้ง query และ response, SSH พร้อม version detection, **QUIC** พร้อมการตรวจจับ CONNECTION_CLOSE frame, และ protocol อื่น ๆ อีกจำนวนมากได้แก่ NTP, mDNS, LLMNR, DHCP, SNMP, SSDP และ NetBIOS
นอกจากการระบุ protocol แล้ว RustNet ยังติดตาม **TCP Network Analytics** ประกอบด้วยการตรวจจับ TCP retransmission, out-of-order packet และ fast retransmit ทั้งในระดับ per-connection และ aggregate ซึ่งมีประโยชน์ในการวินิจฉัยปัญหาคุณภาพเครือข่าย
ผู้ใช้สามารถปิด DPI ด้วย flag `--no-dpi` เพื่อลด CPU usage ลง 20–40% ในกรณีที่ใช้งานบนเครือข่ายที่มี traffic สูงและไม่ต้องการข้อมูล protocol detail
---
### ฟีเจอร์หลักที่ครอบคลุม
RustNet รวบรวมความสามารถหลายด้านไว้ในเครื่องมือเดียว **GeoIP Lookup** แสดง country code ของ remote IP โดยใช้ฐานข้อมูล GeoLite2 ที่สามารถค้นหาอัตโนมัติหรือระบุ path ด้วยตนเอง **Reverse DNS** ทำงานแบบ asynchronous ใน background พร้อม caching เพื่อไม่ให้กระทบ UI responsiveness **Interface Statistics** รวบรวมตัวชี้วัดทุก 2 วินาที ประกอบด้วย bytes/packets (RX/TX), error counter และ packet drop โดยใช้ sysfs บน Linux, getifaddrs บน macOS/FreeBSD และ GetIfTable2 API บน Windows
**Smart Connection Lifecycle** ใช้ timeout ที่ปรับตาม protocol แต่ละชนิด เช่น HTTP/HTTPS มี timeout 10 นาทีเพื่อรองรับ keep-alive, SSH มี 30 นาที, DNS มีเพียง 30 วินาที ก่อนถึง timeout ระบบแสดง **visual staleness indicator** โดยเปลี่ยนสีจาก white (active) เป็น yellow (75–90% ของ timeout) และ red (\>90%) เพื่อเตือนล่วงหน้า
**PCAP Export** เป็นฟีเจอร์ขั้นสูงที่ช่วยเชื่อมต่อการทำงานกับ Wireshark โดย RustNet จะสร้าง `.pcap` file มาตรฐานควบคู่กับ `.connections.jsonl` sidecar ที่บันทึกข้อมูล PID, process name และ timestamp ไว้ จากนั้น script `pcap_enrich.py` ที่รวมมาในโปรเจกต์จะ correlate ข้อมูลทั้งสองและฝัง process attribution เป็น PCAPNG packet comment ที่สามารถอ่านได้ใน Wireshark ทำให้ได้ภาพรวมที่สมบูรณ์ทั้ง process ที่สร้าง connection และ packet payload
**Security Sandboxing** บน Linux kernel 5.13 ขึ้นไปใช้ **Landlock** ซึ่งเป็น LSM (Linux Security Module) สำหรับจำกัดสิทธิ์ filesystem และ network access ของกระบวนการ RustNet เองให้แคบลงหลังจาก initialize เสร็จ
---
### ระบบ Filtering และ Keyboard Navigation
RustNet ให้ระบบ filtering แบบ real-time ที่ได้รับแรงบันดาลใจจาก vim และ fzf โดยกด `/` เพื่อเข้าสู่โหมด filter แล้วพิมพ์คำค้นหาซึ่งรองรับ keyword พิเศษ เช่น `port:443` สำหรับกรองตาม port, `process:firefox` สำหรับกรองตาม process, `sni:github.com` สำหรับกรองตาม SNI hostname, `state:established` สำหรับกรองตาม connection state และสามารถรวม keyword หลายตัวไว้ในคำค้นเดียวกันเช่น `dport:443 sni:google.com`
การ sorting ทำได้โดยกด `s` เพื่อ cycle ผ่าน column ที่ sortable ได้แก่ Protocol, Address, State, Service, Bandwidth และ Process ส่วน `S` ใช้สลับทิศทางการเรียง navigation ใช้คีย์แบบ vim (`j/k` สำหรับ up/down, `g/G` สำหรับ first/last) นอกจากนี้ยังรองรับการจัดกลุ่ม connection ตาม process ด้วย `a` และการ expand/collapse group
---
### การติดตั้ง
RustNet รองรับหลาย distribution และ package manager บน **macOS และ Linux** ติดตั้งผ่าน Homebrew ด้วยคำสั่ง `brew tap domcyrus/rustnet && brew install rustnet` บน **Ubuntu 25.10+** ใช้ PPA repository, บน **Fedora 42+** ใช้ COPR repository, บน **Arch Linux** มีใน official repository ด้วย `pacman -S rustnet` สำหรับผู้ใช้ Rust toolchain โดยตรงสามารถติดตั้งจาก crates.io ด้วย `cargo install rustnet-monitor` และบน **Windows** ใช้ Chocolatey พร้อมติดตั้ง Npcap ก่อน
การรันต้องการ elevated privilege เนื่องจากการดักจับ packet บน Linux สามารถใช้ `setcap 'cap_net_raw,cap_bpf,cap_perfmon=eip'` เพื่อกำหนด Linux capability แทนการรันด้วย `sudo` ซึ่งเป็นวิธีที่แนะนำเพราะจำกัดสิทธิ์ให้แคบกว่าการให้ root privilege เต็มรูปแบบ
---
### บริบทใน Ecosystem
RustNet เป็นส่วนหนึ่งของกระแสที่นักพัฒนาหันมาเขียน system tools ด้วย **Rust** เพื่อแทนที่เครื่องมือ C รุ่นเก่า ดังที่เห็นใน `bandwhich` และ `sniffnet` ซึ่งเป็น network tool ที่เขียนด้วย Rust เช่นกัน ความที่ Rust รับประกัน memory safety ในระดับ compile time ทำให้เหมาะอย่างยิ่งกับงานที่ต้องจัดการ raw pointer และ concurrent data structure เช่นในกรณีนี้
ในบริบทของเครื่องมือ network monitoring RustNet อยู่ในตำแหน่งที่ครอบคลุมกว่า `bandwhich` ซึ่งเน้น bandwidth per process แต่ไม่มี DPI และมีความเฉพาะทางน้อยกว่า Wireshark ที่รองรับ protocol dissector มากกว่า 3,000 ชนิดแต่ไม่สามารถระบุ process ได้ ความสามารถ PCAP Export พร้อม process attribution เป็นจุดที่ RustNet เชื่อมทั้งสองโลกเข้าด้วยกันอย่างชัดเจน นับเป็น use case ที่มีประโยชน์สำหรับงาน incident response และ security auditing ในระดับ server
