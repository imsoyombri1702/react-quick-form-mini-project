// Regular expression สำหรับตรวจอีเมลแบบเบื้องต้น:
// รูปแบบนี้ตรวจโครงสร้างทั่วไปเท่านั้น ไม่ได้ยืนยันว่าอีเมลมีอยู่จริง
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ฟังก์ชันช่วยตรวจข้อมูล แยกจาก UI เพื่อให้เรียกใช้และทดสอบได้ง่าย
// รับ object แล้วดึง name, email และ movie ออกมาใช้ด้วย parameter destructuring
// คืน object ที่ key ตรงกับชื่อช่อง; ถ้าถูกต้องทั้งหมดจะคืน object ว่าง
export function validateSurvey({ name, email, movie }) {
  // สะสมข้อความ error ที่พบ โดยยังไม่แก้ไขข้อมูล form ต้นฉบับ
  const errors = {};

  // trim() ตัดช่องว่างหัวท้าย เพื่อไม่ให้ช่องว่างอย่างเดียวผ่านการตรวจ
  if (!name.trim()) {
    errors.name = "โปรดใส่ชื่อของคุณ";
  }

  if (!email.trim()) {
    errors.email = "โปรดใส่อีเมลของคุณ";
  } else if (!emailPattern.test(email)) {
    // test() คืน true เมื่อ email ตรงกับรูปแบบ; else if ทำงานเมื่อช่องไม่ว่างเท่านั้น
    errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
  }

  // ต้องเลือกหนังอย่างน้อยหนึ่งเรื่อง
  if (!movie) {
    errors.movie = "กรุณาเลือกหนังที่คุณชอบ";
  }

  // object ว่างหมายถึงข้อมูลผ่านการตรวจทั้งหมด
  return errors;
}
