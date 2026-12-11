import FormField from "./FormField";

// Function component สำหรับสร้างช่องกรอกข้อความที่นำกลับมาใช้ซ้ำได้
// parent ส่งข้อมูล เช่น label, value และ onChange เข้ามาให้ผ่าน props
function TextField({
  id,
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  autoComplete,
}) {
  // ถ้า parent ไม่ส่ง type มา จะใช้ "text" เป็นค่าเริ่มต้น
  // สร้าง id ของข้อความ error โดยอิงจาก id ของช่องกรอกนี้
  const errorId = `${id}-error`;

  // FormField ช่วยแสดง label และ error โดยให้ input นี้เป็น children
  return (
    <FormField id={id} label={label} error={error} required>
      {/* controlled input: value มาจาก state ของ parent และ onChange ส่ง event กลับไปให้ parent อัปเดต state */}
      {/* ?? "" ใช้ค่าว่างแทน null/undefined; aria-* แจ้งสถานะและตำแหน่ง error ให้ screen reader */}
      <input
        className="movie-survey-input"
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value ?? ""}
        onChange={onChange}   // onChange = {handleFieldChange} 
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        autoComplete={autoComplete}
      />
    </FormField>
  );
}

export default TextField;
