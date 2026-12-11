// คอมโพเนนต์กลางที่ใช้ซ้ำเพื่อจัดวาง label, ช่องกรอก และข้อความ error
// รับข้อมูลผ่าน props; children คือช่อง input/textarea ที่ใส่ไว้ภายใน <FormField>
// required มีค่าเริ่มต้นเป็น false หากคอมโพเนนต์ที่เรียกใช้ไม่ได้ส่งค่านี้มา
function FormField({ id, label, error, children, required = false }) {
  // สร้าง id ที่ช่องกรอกสามารถอ้างอิงผ่าน aria-describedby เพื่ออ่าน error ได้
  const errorId = `${id}-error`;

  return (
    <div className="movie-survey-field">
      {/* htmlFor ต้องตรงกับ id ของ input; เมื่อคลิกข้อความ label จะโฟกัสช่องกรอกนั้น */}
      <label className="movie-survey-label" htmlFor={id}>
        {label}
        {/* เงื่อนไข && จะแสดงเครื่องหมาย * เมื่อช่องนี้ถูกกำหนดว่าจำเป็นเท่านั้น */}
        {required && (
          <span className="movie-survey-required" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>

      {/* แสดงช่องกรอกที่ส่งเข้ามาเป็น children ทำให้ FormField ใช้ได้กับหลายชนิดของ input */}
      {children}

      {/* ถ้ามี error จะแสดงข้อความ; role="alert" */}
      {error && (
        <p id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
