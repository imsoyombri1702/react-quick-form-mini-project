import FormField from "./FormField";

// Function component นี้สร้างช่องกรอกข้อความที่นำกลับมาใช้ซ้ำได้ เช่น ชื่อและอีเมล
// ค่าต่าง ๆ ที่รับเข้ามาจาก parent เรียกว่า props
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
  // type มีค่าเริ่มต้นเป็น "text" หาก parent ไม่ได้ส่ง prop type มา
  // สร้าง id สำหรับข้อความ error เพื่อให้ input อ้างอิงได้
  const errorId = `${id}-error`;

  // ใช้ FormField ช่วยจัดการ label และข้อความ error รอบ input
  return (
    <FormField id={id} label={label} error={error} required>
      {/* value ทำให้ช่องนี้แสดงค่าจาก state ของ parent; onChange ส่ง event กลับไปให้ parent อัปเดต state */}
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
