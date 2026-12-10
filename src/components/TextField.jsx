import FormField from "./FormField";

// ช่องกรอกข้อความที่ใช้ซ้ำได้ เช่น ชื่อและอีเมล
// value มาจาก state ของ parent และ onChange ส่งค่าที่พิมพ์กลับไปอัปเดต state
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
  // id นี้ใช้เชื่อมช่องกรอกกับข้อความ error สำหรับ screen reader
  const errorId = `${id}-error`;

  // FormField แสดง label และข้อความ error คู่กับ input นี้
  return (
    <FormField id={id} label={label} error={error} required>
      {/* name ใช้ให้ handler รู้ว่ากำลังแก้ช่องไหน ส่วน type และ placeholder กำหนดลักษณะช่อง */}
      {/* value อ่านจาก state และ onChange ส่งการแก้ไขกลับไป ทำให้ input ถูกควบคุมโดย React */}
      {/* ?? "" ใช้ string ว่างแทน null/undefined เพื่อให้ value เป็น string เสมอ */}
      {/* required ระบุว่าต้องกรอก ส่วน aria-* แจ้งสถานะให้ screen reader */}
      <input
        className="movie-survey-input"
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value ?? ""}
        onChange={onChange}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        autoComplete={autoComplete}
      />
    </FormField>
  );
}

export default TextField;
