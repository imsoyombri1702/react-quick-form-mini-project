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

  function handleFieldChange(event) {
    const { name, value } = event.target;                          // input แต่ละช่องมี name ตรงกับ key ใน formData

    // คัดลอกข้อมูลเดิม แล้วแทนค่าของช่องที่ผู้ใช้กำลังแก้
    const updatedFormData = { ...formData };
    updatedFormData[name] = value;
    setFormData(updatedFormData);

    // ลบ error ของช่องที่กำลังแก้ โดยคง error ของช่องอื่นไว้
    const updatedErrors = { ...errors };
    delete updatedErrors[name];
    setErrors(updatedErrors);
  }

  function handleSubmit(event) {
    // ป้องกัน browser reload หน้า เพื่อให้ React จัดการการส่งฟอร์มเอง
    event.preventDefault();

    const validationErrors = validateSurvey(formData);
    setErrors(validationErrors);

    // Object.keys() สร้างรายการ key ของ error; ถ้าไม่มี key แสดงว่าผ่าน
    if (Object.keys(validationErrors).length === 0) {
      setSubmission({ ...formData });
    }
  }

  function resetSurvey() {
    // ล้างทั้งคำตอบ ข้อความ error และสถานะการส่งสำเร็จ
    setFormData({ ...initialFormData });
    setErrors({});
    setSubmission(null);
  }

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
