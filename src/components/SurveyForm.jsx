import MovieOptions from "./MovieOptions";
import TextAreaField from "./TextAreaField";
import TextField from "./TextField";
import "./SurveyForm.css";

// คอมโพเนนต์นี้แสดงหน้าฟอร์ม โดยรับข้อมูลและฟังก์ชันจาก parent ผ่าน props
// วิธีนี้แยกหน้าที่: parent จัดการ state ส่วน component นี้เน้นแสดงผล
function SurveyForm({
  formData,
  errors,
  movies,
  onFieldChange,
  onSubmit,
  onReset,
}) {
  return (
    <main className="movie-survey-page">
      {/* onSubmit/onReset เรียกฟังก์ชันจาก parent; noValidate ให้ parent ตรวจข้อมูลเอง */}
      <form
        className="movie-survey-form-card"
        onSubmit={onSubmit}
        onReset={onReset}
        noValidate
      >
        <div className="movie-survey-title-box">
          <h1 className="movie-survey-title">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="black"><path d="M6.11,6.67l3.17,6.44h5.28L11.39,6.67h3.58l3.17,6.44h5.28L20.25,6.67h3.58L27,13.11h5.28L29.11,6.67h4.78q1.12,0 1.95,0.83t0.83,1.95V30.56q0,1.12-0.83,1.95t-1.95,0.83H6.11q-1.12,0-1.95-0.83T3.33,30.56V9.44q0-1.12 0.83-1.95T6.11,6.67Zm0,9.22V30.56H33.89V15.89H6.11Zm0,0V30.56V15.89Z"/></svg>
            Movie Survey
            </h1>
        </div>


        {/* ส่งค่าและ error ของแต่ละช่องลงไป; onFieldChange ส่ง event กลับไปให้ parent อัปเดต state */}
        <TextField
          id="name"
          label="ชื่อ"
          name="name"
          placeholder="กรอกชื่อ-นามสกุล"
          value={formData.name}
          onChange={onFieldChange}
          error={errors.name}
          autoComplete="name"
        />
        <TextField
          id="email"
          label="อีเมล"
          name="email"
          type="email"
          placeholder="กรอกอีเมล"
          value={formData.email}
          onChange={onFieldChange}
          error={errors.email}
          autoComplete="email"
        />

        {/* ส่งรายการตัวเลือกกับค่าที่เลือกอยู่ให้ MovieOptions */}
        <MovieOptions
          movies={movies}
          selectedMovie={formData.movie}
          onChange={onFieldChange}
          error={errors.movie}
        />

        {/* ใช้ TextAreaField สำหรับข้อความหลายบรรทัด; แชร์ onFieldChange กับช่องอื่นได้ */}
        <TextAreaField
          id="comment"
          label="ความคิดเห็นเกี่ยวกับภาพยนตร์"
          name="comment"
          value={formData.comment}
          onChange={onFieldChange}
        />

        <div className="movie-survey-actions">
          {/* type="reset" ส่ง event รีเซ็ตของ form ไปยัง onReset ที่ parent */}
          <button
            className="movie-survey-button movie-survey-reset-button"
            type="reset"
          >
            รีเซ็ต
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#323232"><path d="M7,19V17h7.1q1.57,0 2.74-1T18,13.5T16.84,11T14.1,10H7.8l2.6,2.6L9,14L4,9L9,4l1.4,1.4L7.8,8h6.3q2.43,0 4.16,1.57T20,13.5t-1.74,3.93Q16.53,19 14.1,19H7Z"/></svg>
          </button>
          <button
            className="movie-survey-button movie-survey-submit-button"
            type="submit"
          >
            ส่งแบบสำรวจ 
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px"fill="#323232" ><path d="M9.58,12L5,7.4L6.4,6l6,6l-6,6L5,16.6L9.58,12Zm6.6,0L11.6,7.4L13,6l6,6l-6,6l-1.4-1.4L16.18,12Z"/></svg>
          </button>
        </div>
      </form>
    </main>
  );
}

export default SurveyForm;
