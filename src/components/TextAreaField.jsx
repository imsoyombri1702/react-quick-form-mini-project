import FormField from "./FormField";

// คอมโพเนนต์นี้สร้างช่องข้อความหลายบรรทัด และรับข้อมูลกับ handler ผ่าน props
// parent เป็นเจ้าของ state; TextAreaField รับ value มาแสดงแล้วส่ง event กลับไปเมื่อมีการพิมพ์
function TextAreaField({
  id,
  label,
  name,
  value,
  onChange,
}) {
  return (
    <FormField id={id} label={label}>
      {/* textarea เหมาะกับข้อความหลายบรรทัด ต่างจาก input ทั่วไป */}
      {/* value มาจาก state; ?? "" ช่วยให้ value เป็น string แม้ค่าเดิมเป็น null หรือ undefined */}
      {/* onChange ส่ง event กลับไปให้ parent; name ช่วยบอกว่าเป็นช่องไหน */}
      <textarea
        className="movie-survey-input movie-survey-textarea"
        id={id}
        name={name}
        value={value ?? ""}
        onChange={onChange}
      />
    </FormField>
  );
}

export default TextAreaField;
