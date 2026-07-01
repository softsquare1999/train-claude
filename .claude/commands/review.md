ทำ code review นี้แบบ senior dev: $ARGUMENTS

หาปัญหาตามลำดับ:
1. Security — injection, secret หลุด, auth/authz, PII
2. Performance — N+1 query, loop ซ้อน, memory leak
3. Correctness — edge case, null/undefined, error handling
4. Convention — naming, structure, ตาม CLAUDE.md

ถ้ามี spec.md ในโปรเจคที่เกี่ยวข้อง ให้ตรวจเพิ่มด้วย:
- โจทย์นี้จำเป็นต้องแก้แบบนี้ไหม มีทางที่ง่ายกว่านี้หรือเปล่า
- โค้ดตรงกับ spec.md ทุกข้อไหม มีเคสไหนใน spec ที่ยังไม่ได้ทำ
- รัน test แล้วดูจริงว่าผ่านหรือไม่ ไม่ใช่แค่เชื่อว่าน่าจะผ่าน

Checklist ก่อนสรุป:
- จัดลำดับ issue: critical → major → minor พร้อมไฟล์:บรรทัด + เหตุผล + วิธีแก้
- แยกชัดว่าอันไหน "ต้องแก้" vs "ข้อเสนอแนะ"
- ไม่ comment เรื่อง style ที่ linter จับได้อยู่แล้ว

Output: สรุปภาพรวม 1-2 บรรทัด → รายการ issue เรียงตามความสำคัญ → verdict ว่าผ่านหรือควรแก้อะไรก่อน commit
