---
url: "https://github.com/eyaltoledano/claude-task-master"
displayName: "claude-task-master"
category: "AI-Coding :: Workflows & Orchestration"
tags:
  - "task-management"
  - "mcp-servers"
  - "prd"
  - "cursor"
  - "claude-code"
summary: "ระบบจัดการ task สำหรับเขียนโค้ดกับ AI แตก PRD เป็น task ย่อย ใช้ผ่าน MCP ใน Cursor, Claude Code และ editor อื่น"
addedDate: "2025-11-24"
---

Taskmaster MCP : เป็น MCP Server ที่ใช้ Claude อยู่เบื้องหลัง ในการช่วยออกแบบงานเขียนโปรแกรมของเรา ออกมาเป็น Task ย่อยๆ (ดีงามมากก) ไปที่นี่ -\> [https://github.com/eyaltoledano/claude-task-master](https://l.facebook.com/l.php?u=https%3A%2F%2Fgithub.com%2Feyaltoledano%2Fclaude-task-master%3Ffbclid%3DIwZXh0bgNhZW0CMTAAYnJpZBExaVlRSzVOQkJQSjU3YWtGOXNydGMGYXBwX2lkEDIyMjAzOTE3ODgyMDA4OTIAAR4ogWvuyofhZxjZz6qCfM-GcxfyFjLeOJbpHfOdsSWwgoYYpEk9tZLJ6RT7Pw_aem_NlQUYb9zb5faQsiZm-xtiA&h=AT3rtsetu7OIkxVF9saQl884og9f551ki5pGyaL5RlTXDOttu0c6G_EZeMR-1bddSZm-29-oufmHJjS2M6coD_JAIrs50TYXFcj_hkDSV28TCGJlTQE74BxPt_DaaLLlQejKygLtyuoBua7wIB5mka-bFzlKGA&__tn__=-UK-y-R&c[0]=AT0nK4qpQl8wRvRrcdh9JDqTsLbbOQ452u7l8ugj9JtGT0yMImREua4LXALHQM5QSXNqURZtJmTWey7hAsRjiHAeyn_4SWR0XaHIjVS9nQPUTZzA-qI1R4r8uTKTq1QN2xWGFr8r2Dc-PWeLmbCRfmIpDPmR3kXJ2yaGcUaR5RMEmltG7zi6WOXAzg_TxSGuE9D4RGhLbAs)
แล้วติดตั้งใน Cursor เลย
ไปที่ Cursor Setting -\> Tools & Integration -\> แล้ว ติดตั้งด้วยการ แปะโค้ดจากในเว็บเลย (อย่าลืมใส่ API Key ก็พอ ตรงนี้แหละที่เสียเงิน
![](https://static.xx.fbcdn.net/images/emoji.php/v9/t53/1/16/1f605.png)
)
- ---
เตรียมเสร็จละ
![](https://static.xx.fbcdn.net/images/emoji.php/v9/t8c/1/16/1f389.png)
ต่อไปไปลองทำกัน
[#Step1](https://www.facebook.com/hashtag/step1?__eep__=6&__cft__[0]=AZWG62rPij0A2USb3JdVPpfS6wkjoxdp1-1a3f39hlhZr1TxJxnk5sBBSqxuJqP2zPoHFGdkpRNtD2KlD5U2Vcu07ka_DOwMXeGPqUevM3oRWLcAsv6aivy7qaZ5mNkoQs6c6vp2B5OkQSjm0dgI0-kW_AP_r7YmZHgkAC-kqnBLjhdwU2NKEsHcTj36GNJ6rUQ&__tn__=*NK-y-R) : เตรียม PRD ฉบับ เป็นมิตรกับ AI ก่อน ซึ่งใช้ Claude หรือ ChatGPT ช่วยทำได้ (Prompt ให้รัดกุมนะฮะ) เพื่อให้เราได้ PRD ออกมา
\[คืออะหยัง PRD : PRD ย่อมาจาก Product Requirement Document ซึ่งเป็นเอกสารที่เขียนรายละเอียดของโปรแกรมของเราลงไปทั้งหมด ซึ่งจำเป็นมากๆ กับยุค AI Coding แบบนี้ครับ รู้ไหม AI ไปอ่าน PRD มันเข้าใจกว่าเราพิมพ์สั่งอีกนะ
![](https://static.xx.fbcdn.net/images/emoji.php/v9/t52/1/16/1f923.png)
\]
- --
[#Step2](https://www.facebook.com/hashtag/step2?__eep__=6&__cft__[0]=AZWG62rPij0A2USb3JdVPpfS6wkjoxdp1-1a3f39hlhZr1TxJxnk5sBBSqxuJqP2zPoHFGdkpRNtD2KlD5U2Vcu07ka_DOwMXeGPqUevM3oRWLcAsv6aivy7qaZ5mNkoQs6c6vp2B5OkQSjm0dgI0-kW_AP_r7YmZHgkAC-kqnBLjhdwU2NKEsHcTj36GNJ6rUQ&__tn__=*NK-y-R) : เข้าไปที่ Cursor เตรียม Project ที่จะทำให้พร้อมครับ ทั้งทำเอาไว้แล้วหรือทำใหม่เลย ค่าเท่ากัน ไม่มีปัญหา ให้พิมพ์ไปที่ หน้าต่าง Agent ครับ (อย่าลืมเปิด ให้เชื่อม MCP นะ) เขียนว่า
“init taskmaster”
ถ้าใช้งานได้ ตัว Cursor จะสร้าง Files จำเป็นเอาไว้ให้ หลังจากทำเสร็จแล้วจะถามเราว่ามี File PRD ไหม แบบนี้สวยเลย ไปขั้นต่อไปกัน
- --
[#Step3](https://www.facebook.com/hashtag/step3?__eep__=6&__cft__[0]=AZWG62rPij0A2USb3JdVPpfS6wkjoxdp1-1a3f39hlhZr1TxJxnk5sBBSqxuJqP2zPoHFGdkpRNtD2KlD5U2Vcu07ka_DOwMXeGPqUevM3oRWLcAsv6aivy7qaZ5mNkoQs6c6vp2B5OkQSjm0dgI0-kW_AP_r7YmZHgkAC-kqnBLjhdwU2NKEsHcTj36GNJ6rUQ&__tn__=*NK-y-R): ให้ทำการเอา File PRD ที่เราเตรียมไว้ใน Step 1 ไปเก็บไว้ใน Project ของเราใน Doc หรืออาจจะเป็น folder อื่นๆ (ไม่ใช่ประเด็นเท่าไร) ทีนี้ ไปพิมพ์ที่ Agent ของ Cursor ว่า
“From the PRD file (ลากไฟล์ PRD มาวางเลย), please analyze it thoroughly and break down the project into clearly defined tasks.
Sort all tasks step-by-step from the initial setup by using prd-parse to the final complete solution.
Your focus is on generating a task list specifically for building a fully functional application, where each task can be implemented and tested one by one to ensure clarity and progress.”
จากนั้น Taskmaster จะทำการ สร้าง Tasks.json ขึ้นมาครับ (ส่วนนี้จะมีการหักเงินเล็กน้อย จากการเรียกใช้ AI ครับ)
- --
[#Step4](https://www.facebook.com/hashtag/step4?__eep__=6&__cft__[0]=AZWG62rPij0A2USb3JdVPpfS6wkjoxdp1-1a3f39hlhZr1TxJxnk5sBBSqxuJqP2zPoHFGdkpRNtD2KlD5U2Vcu07ka_DOwMXeGPqUevM3oRWLcAsv6aivy7qaZ5mNkoQs6c6vp2B5OkQSjm0dgI0-kW_AP_r7YmZHgkAC-kqnBLjhdwU2NKEsHcTj36GNJ6rUQ&__tn__=*NK-y-R)
: Save File ก่อน เดี๋ยวหาย (โดนมาแล้ว
![](https://static.xx.fbcdn.net/images/emoji.php/v9/t73/1/16/1f979.png)
)
ให้สั่งว่า
After generating the task list and any other related files, please save each file in an organized structure.
Ensure all files are properly named, formatted, and stored so they can be indexed, referenced, and retrieved easily later.
Your final output should include: A clearly structured task list file, Any supporting files and all files organized and saved in preparation for indexing and future access
ระบบจะทำการบันทึก file เอาไว้ให้ครับ (บางทีเค้า Draft ไว้ครับ ไม่จำเฉย เลยต้องสั่งแบบนี้กันไว้)
- --
[#Step5](https://www.facebook.com/hashtag/step5?__eep__=6&__cft__[0]=AZWG62rPij0A2USb3JdVPpfS6wkjoxdp1-1a3f39hlhZr1TxJxnk5sBBSqxuJqP2zPoHFGdkpRNtD2KlD5U2Vcu07ka_DOwMXeGPqUevM3oRWLcAsv6aivy7qaZ5mNkoQs6c6vp2B5OkQSjm0dgI0-kW_AP_r7YmZHgkAC-kqnBLjhdwU2NKEsHcTj36GNJ6rUQ&__tn__=*NK-y-R): เปลี่ยนมาเปิด Claude code ใน cursor terminal แทน แล้วสั่งว่า
Next, carefully read and understand both the PRD file and the tasks.json file.
Once you have fully understood the context and structure, proceed to execute Task 1.
For Task 1, you are required to:
Design a step-by-step internal To-Do List that outlines all necessary sub-steps and actions required to complete this task
Ensure that the To-Do List is tailored to the nature of Task 1 and reflects the actual workflow needed to carry it out smoothly
The To-Do List should be written in a way that supports clear execution, prevents bottlenecks, and follows a logical sequence
The goal is to make the implementation of each task highly efficient and frictionless.
Treat the To-Do List as a mini roadmap for execution.
หลังจากนั้น ให้ Claude Code เฉิดฉายไปเลย ยาวๆครับ พอจบ Task 1 ก็ Copy Prompt เดิมไปใช้กับ task ต่อๆไปได้เลยครับ
…
เสริมๆๆ ถ้าใช้แบบนี้แล้ว บางครั้งใน Claude Code จะสร้าง file ใหม่มาทับด้วย อย่าลืมไปบอกเขาให้สร้างต่อนะครับ ไม่ใช่สร้างใหม่ ดังนั้น อย่าปล่อย
..
การทำแบบนี้ คือ เป็นการใช้เครื่องมือแบบ ผสมผสาน เพื่อให้การทำงานออกมาได้ดีที่สุด
Taskmaster MCP ผมว่า แบ่ง Tasks ออกมาได้เยี่ยมสุดๆละ
Claude Code ตอนนี้ผมก็ว่า เขียนโปรแกรมได้เนียนตา และ Error น้อยกว่าเพื่อนแล้วครับ (มี แต่ น้อย)
Cursor อันนี้ จะใช้ก็ได้ หรือตัวอื่นๆ เช่น Windsurf, VS Code ได้หมดแหละ ผมแค่ชินเฉยๆ
![](https://static.xx.fbcdn.net/images/emoji.php/v9/td0/1/16/1f602.png)
…
บางขั้นตอนอาจจะต้องไปต่อสารพัดก่อนนะ
- พวกเชื่อม Database หรือ
- เชื่อม API อาจจะต้องมีการเตรียมตัวก่อนด้วย ไม่ว่าจะเป็น การเชื่อมกับ Supabase หรือ เชื่อมกับ AI เป็นต้น ไม่งั้นถึงเวลา เค้าจะถามเราอยู่ดี
…
ลองไปทำตามดูนะครับ
งานจะดีไม่ดี อยู่ที่ PRD ของเราเลยครับ ถ้าเขียนดี โอกาสสร้างงานสำเร็จมีสูงมากๆ
ผมว่า ต่อไปอีกไม่นานหรอก เราจะใช้ Prompt ที่น้อยลงเรื่อยๆ แต่งานเสร็จเร็วขึ้นมาก ขึ้นกับเอกสารชิ้นแรก พวกนี้แหละ
ดังนั้นต่อไป ควรฝึกฝน Soft Skill ด้านการกำหนด Spec หรือ นักวิเคราะห์ระบบเอาไว้ให้แม่นๆครับ
ถ้าคุณได้ลงมือทำ [#จริงๆจังๆ](https://www.facebook.com/hashtag/%E0%B8%88%E0%B8%A3%E0%B8%B4%E0%B8%87%E0%B9%86%E0%B8%88%E0%B8%B1%E0%B8%87%E0%B9%86?__eep__=6&__cft__[0]=AZWG62rPij0A2USb3JdVPpfS6wkjoxdp1-1a3f39hlhZr1TxJxnk5sBBSqxuJqP2zPoHFGdkpRNtD2KlD5U2Vcu07ka_DOwMXeGPqUevM3oRWLcAsv6aivy7qaZ5mNkoQs6c6vp2B5OkQSjm0dgI0-kW_AP_r7YmZHgkAC-kqnBLjhdwU2NKEsHcTj36GNJ6rUQ&__tn__=*NK-y-R) คุณจะเห็นเองแหละว่า มันแทน Software House ไปได้ เกือบทั้งบริษัทแล้ว โดยเฉพาะกลุ่ม Junior Programmer ทั้งหลาย ถ้าไม่เจ๋งจริง ไม่เก่งจริง [#อยู่ยากมาก](https://www.facebook.com/hashtag/%E0%B8%AD%E0%B8%A2%E0%B8%B9%E0%B9%88%E0%B8%A2%E0%B8%B2%E0%B8%81%E0%B8%A1%E0%B8%B2%E0%B8%81?__eep__=6&__cft__[0]=AZWG62rPij0A2USb3JdVPpfS6wkjoxdp1-1a3f39hlhZr1TxJxnk5sBBSqxuJqP2zPoHFGdkpRNtD2KlD5U2Vcu07ka_DOwMXeGPqUevM3oRWLcAsv6aivy7qaZ5mNkoQs6c6vp2B5OkQSjm0dgI0-kW_AP_r7YmZHgkAC-kqnBLjhdwU2NKEsHcTj36GNJ6rUQ&__tn__=*NK-y-R) บอกเลย
ยิ่งทำ ยิ่งรู้สึกว่า [#ยุคใหม่](https://www.facebook.com/hashtag/%E0%B8%A2%E0%B8%B8%E0%B8%84%E0%B9%83%E0%B8%AB%E0%B8%A1%E0%B9%88?__eep__=6&__cft__[0]=AZWG62rPij0A2USb3JdVPpfS6wkjoxdp1-1a3f39hlhZr1TxJxnk5sBBSqxuJqP2zPoHFGdkpRNtD2KlD5U2Vcu07ka_DOwMXeGPqUevM3oRWLcAsv6aivy7qaZ5mNkoQs6c6vp2B5OkQSjm0dgI0-kW_AP_r7YmZHgkAC-kqnBLjhdwU2NKEsHcTj36GNJ6rUQ&__tn__=*NK-y-R) ก้าวมา [#โคตรไว](https://www.facebook.com/hashtag/%E0%B9%82%E0%B8%84%E0%B8%95%E0%B8%A3%E0%B9%84%E0%B8%A7?__eep__=6&__cft__[0]=AZWG62rPij0A2USb3JdVPpfS6wkjoxdp1-1a3f39hlhZr1TxJxnk5sBBSqxuJqP2zPoHFGdkpRNtD2KlD5U2Vcu07ka_DOwMXeGPqUevM3oRWLcAsv6aivy7qaZ5mNkoQs6c6vp2B5OkQSjm0dgI0-kW_AP_r7YmZHgkAC-kqnBLjhdwU2NKEsHcTj36GNJ6rUQ&__tn__=*NK-y-R)
อย่าใช้คำว่า [#ใครไหวไปก่อนเลย](https://www.facebook.com/hashtag/%E0%B9%83%E0%B8%84%E0%B8%A3%E0%B9%84%E0%B8%AB%E0%B8%A7%E0%B9%84%E0%B8%9B%E0%B8%81%E0%B9%88%E0%B8%AD%E0%B8%99%E0%B9%80%E0%B8%A5%E0%B8%A2?__eep__=6&__cft__[0]=AZWG62rPij0A2USb3JdVPpfS6wkjoxdp1-1a3f39hlhZr1TxJxnk5sBBSqxuJqP2zPoHFGdkpRNtD2KlD5U2Vcu07ka_DOwMXeGPqUevM3oRWLcAsv6aivy7qaZ5mNkoQs6c6vp2B5OkQSjm0dgI0-kW_AP_r7YmZHgkAC-kqnBLjhdwU2NKEsHcTj36GNJ6rUQ&__tn__=*NK-y-R) เพราะ คนไปก่อน ไปแบบไม่เห็นฝุ่น
และจะทิ้งไปหลายช่วงตัวเลย แบบข้ามคืน