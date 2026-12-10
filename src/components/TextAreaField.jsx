import FormField from "./FormField";

// รับค่าจาก SurveyForm ผ่าน props เพื่อให้ parent เป็นผู้เก็บข้อมูลใน state
// value เป็น string เสมอ เพื่อให้ textarea เป็น controlled component ของ React
function TextAreaField({
  id,
  label,
  name,
  value,
  onChange,
}) {
  return (
    <FormField id={id} label={label}>
      {/* textarea ใช้สำหรับข้อความที่อาจมีหลายบรรทัด */}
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
