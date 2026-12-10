// ตรวจรูปแบบอีเมลเบื้องต้น:
// มีข้อความก่อน @, มีข้อความหลัง @ และมีจุดในส่วนโดเมน
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// รับข้อมูลแบบสำรวจ แล้วคืน object ที่มี error แยกตามชื่อช่อง
export function validateSurvey({ name, email, movie }) {
  const errors = {};

  // trim() ตัดช่องว่างหัวท้าย เพื่อไม่ให้ช่องว่างอย่างเดียวผ่านการตรวจ
  if (!name.trim()) {
    errors.name = "โปรดใส่ชื่อของคุณ";
  }

  if (!email.trim()) {
    errors.email = "โปรดใส่อีเมลของคุณ";
  } else if (!emailPattern.test(email)) {
    // test() คืน true เมื่อข้อความตรงกับรูปแบบที่กำหนด
    errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
  }

  // ต้องเลือกหนังอย่างน้อยหนึ่งเรื่อง
  if (!movie) {
    errors.movie = "กรุณาเลือกหนังที่คุณชอบ";
  }

  // object ว่างหมายถึงข้อมูลผ่านการตรวจทั้งหมด
  return errors;
}
