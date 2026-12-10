function FormField({ id, label, error, children, required = false }) {
  // children คือ input หรือ textarea ที่ส่งเข้ามาจากคอมโพเนนต์ลูก
  const errorId = `${id}-error`;

  return (
    <div className="movie-survey-field">
      {/* htmlFor ต้องตรงกับ id เพื่อให้คลิก label แล้วโฟกัสช่องกรอกได้ */}
      <label className="movie-survey-label" htmlFor={id}>
        {label}
        {required && (
          <span className="movie-survey-required" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>

      {/* แสดง input หรือ textarea ที่ส่งเข้ามาใน children */}
      {children}

      {/* แสดงข้อความเฉพาะเมื่อมี error */}
      {error && (
        <p id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
