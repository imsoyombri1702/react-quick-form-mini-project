import { useState } from "react";
import { movies } from "../constants/movies";
import { validateSurvey } from "../utils/validation";
import SurveyForm from "./SurveyForm";
import SurveySummary from "./SurveySummary";

// ค่าเริ่มต้นของข้อมูลที่ผู้ใช้กรอก ใช้ชุดเดิมตอนเริ่มและตอนรีเซ็ตฟอร์ม
const initialFormData = {
  name: "",
  email: "",
  movie: "",
  comment: "",
};

function MovieSurveyForm() {
  const [formData, setFormData] = useState(initialFormData);      // formData เก็บคำตอบที่กรอก 
  const [errors, setErrors] = useState({});                       // ส่วน errors เก็บข้อความเตือน
  const [submission, setSubmission] = useState(null);             // submission เก็บคำตอบเมื่อส่งผ่านการตรวจแล้ว

  function handleFieldChange(event) {                              // event.target คือ input ที่เกิดการเปลี่ยน; ดึง name และ value จากช่องนั้น
    const { name, value } = event.target;                          // input แต่ละช่องมี name ตรงกับ key ใน formData

    // สร้าง object ใหม่จาก state เดิม แล้วเปลี่ยนเฉพาะช่องที่กำลังพิมพ์
    // การสร้างค่าใหม่ช่วยให้ React ตรวจพบการเปลี่ยนแปลงของ state
    const updatedFormData = { ...formData };
    updatedFormData[name] = value;
    setFormData(updatedFormData);

    // คัดลอก error เดิมแล้วลบเฉพาะช่องที่กำลังแก้ เพื่อให้ข้อความเตือนช่องอื่นยังอยู่
    const updatedErrors = { ...errors };
    delete updatedErrors[name];
    setErrors(updatedErrors);
  }

  function handleSubmit(event) {
    // ป้องกัน browser reload หน้า เพื่อให้ React จัดการการส่งฟอร์มเอง
    event.preventDefault();

    // ตรวจข้อมูลปัจจุบัน; ฟังก์ชันนี้คืน object ที่มีข้อความ error ของแต่ละช่อง
    const validationErrors = validateSurvey(formData);
    setErrors(validationErrors);

    // Object.keys() สร้างรายการ key ของ error; ถ้าไม่มี key แสดงว่าผ่าน
    // ถ้าไม่มี key ใน object แสดงว่าไม่มี error จึงเก็บคำตอบเป็น submission
    if (Object.keys(validationErrors).length === 0) {
      // คัดลอกคำตอบ ณ เวลาส่ง เพื่อใช้แสดงหน้าสรุป
      setSubmission({ ...formData });
    }
  }

  function resetSurvey() {
    // ล้างทั้งคำตอบ ข้อความ error และสถานะการส่งสำเร็จ
    setFormData({ ...initialFormData });
    setErrors({});
    setSubmission(null);
  }

  // Conditional rendering: เมื่อส่งผ่าน validation แล้ว แสดงหน้าสรุปแทนฟอร์ม
  // เมื่อมี submission ให้แสดงสรุปแทนฟอร์ม
  if (submission) {
    return (
      <SurveySummary
        survey={submission}
        movies={movies}
        onRestart={resetSurvey}
      />
    );
  }

  // ส่งข้อมูลและ event handlers ให้ SurveyForm ผ่าน props
  // ส่ง state และฟังก์ชันลงไปยัง SurveyForm ผ่าน props
  // SurveyForm แสดง UI ส่วน MovieSurveyForm เป็นผู้เก็บและอัปเดต state
  return (
    <SurveyForm
      formData={formData}
      errors={errors}
      movies={movies}
      onFieldChange={handleFieldChange}
      onSubmit={handleSubmit}
      onReset={resetSurvey}
    />
  );
}

export default MovieSurveyForm;
