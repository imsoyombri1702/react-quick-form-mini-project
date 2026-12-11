// คอมโพเนนต์กลางที่ช่วยจัดรูปแบบ label, ช่องกรอก และข้อความ error ให้ใช้ซ้ำได้
// props คือข้อมูลจากคอมโพเนนต์ที่เรียกใช้; children คือเนื้อหาที่ครอบอยู่ภายใน <FormField>
// required มีค่าเริ่มต้นเป็น false ถ้าไม่ได้ส่ง prop นี้เข้ามา
function FormField({ id, label, error, children, required = false }) {
  // สร้าง id ให้ข้อความ error เพื่อให้ช่องกรอกเชื่อมโยงไปหาได้
  const errorId = `${id}-error`;

  return (
    <div className="movie-survey-field">
      {/* htmlFor ต้องตรงกับ id ของ input; คลิก label แล้วโฟกัสช่องกรอกได้ */}
      <label className="movie-survey-label" htmlFor={id}>
        {label}
        {/* ใช้ && แสดงเครื่องหมาย * เฉพาะเมื่อ required เป็น true */}
        {required && (
          <span className="movie-survey-required" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>

      {/* แสดง input หรือ textarea ที่ parent ส่งเข้ามาเป็น children */}
      {children}

      {/* แสดง error เฉพาะเมื่อมีค่า; role="alert" ช่วยแจ้งข้อความนี้แก่เทคโนโลยีช่วยเหลือ */}
      {error && (
        <p id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
