อ่าน spec.md (หรือ spec ที่ระบุใน $ARGUMENTS ถ้ามี)

ระบุ test case ที่ต้องผ่านให้ครบ ก่อนเริ่มเขียน unit test จริง แยกตาม:
- happy path
- edge case / boundary
- validation ที่ spec ระบุไว้ (required, format, business rule)

แต่ละ test case ให้บอก input, expected output/behavior สั้นๆ เป็นข้อๆ ห้ามเดาเคสที่ spec ไม่ได้พูดถึง
