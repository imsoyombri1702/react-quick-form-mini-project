// คอมโพเนนต์นี้รับคำตอบ รายการหนัง และฟังก์ชันเริ่มใหม่จาก parent ผ่าน props
function SurveySummary({ survey, movies, onRestart }) {
  // find() วนหารายการแรกที่ title ตรงกับคำตอบ; ถ้าไม่พบ selectedMovie จะเป็น undefined
  const selectedMovie = movies.find((movie) => movie.title === survey.movie);

  return (
    <main className="movie-survey-page">
      <section className="movie-survey-form-card movie-survey-summary-card">
        <div className="movie-survey-success-heading">
          <h1 className="movie-survey-title-summary">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="28px" width="28px" fill="rgb(7, 100, 7)"><path d="M5,21q-0.83,0-1.41-0.59T3,19V5Q3,4.17 3.59,3.59T5,3H19q0.2,0 0.38,0.04t0.35,0.11L17.88,5H5V19H19V12.35l2-2V19q0,0.82-0.59,1.41T19,21H5Zm6.53-4L5.88,11.35l1.4-1.4l4.25,4.25L20.7,5.02L22.13,6.4L11.53,17Z"/></svg>
            ส่งแบบสำรวจสำเร็จ!
            </h1>
        </div>

        {/* dl ใช้จัดข้อมูลเป็นคู่: dt คือหัวข้อ และ dd คือค่าคำตอบ */}
        <dl className="movie-survey-summary-list">
          <div className="movie-survey-summary-item">
            <dt className="movie-survey-label">ชื่อ</dt>
            <dd className="movie-survey-summary-value">{survey.name.trim()}</dd>
          </div>

          <div className="movie-survey-summary-item">
            <dt className="movie-survey-label">อีเมล</dt>
            <dd className="movie-survey-summary-value">{survey.email}</dd>
          </div>

          <div className="movie-survey-summary-item">
            <dt className="movie-survey-label">หนังที่คุณชอบ</dt>
            <dd className="movie-survey-summary-value">
              {/* ใช้ ternary เลือกข้อความ: ถ้าหาหนังเจอแสดงรายละเอียด ถ้าไม่เจอแสดงค่าที่บันทึกไว้ */}
              {selectedMovie
                ? `${selectedMovie.title} (${selectedMovie.year}) - ${selectedMovie.director}`
                : survey.movie}
            </dd>
          </div>

          {/* trim() ช่วยให้ข้อความที่มีแต่ช่องว่างถูกมองว่าว่าง และไม่แสดงส่วนความคิดเห็น */}
          {survey.comment.trim() && (
            <div className="movie-survey-summary-item">
              <dt className="movie-survey-label">ความคิดเห็น</dt>
              <dd className="movie-survey-summary-value">
                {survey.comment.trim()}
              </dd>
            </div>
          )}
        </dl>

        {/* เมื่อคลิก เรียก callback จาก parent เพื่อรีเซ็ตข้อมูลและกลับไปแสดงฟอร์ม */}
        <button
          className="movie-survey-button movie-survey-summary-button"
          type="button"
          onClick={onRestart}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#323232"><path d="M5.1,16.05Q4.55,15.1 4.28,14.1T4,12.05Q4,8.7 6.33,6.35T12,4h0.18l-1.6-1.6L11.98,1l4,4l-4,4l-1.4-1.4L12.18,6H12Q9.5,6 7.75,7.76T6,12.05q0,0.65 0.15,1.28T6.6,14.55l-1.5,1.5ZM12.03,23l-4-4l4-4l1.4,1.4L11.83,18H12q2.5,0 4.25-1.76T18,11.95q0-0.65-0.15-1.28T17.4,9.45l1.5-1.5Q19.45,8.9 19.73,9.9T20,11.95q0,3.35-2.32,5.7T12,20H11.83l1.6,1.6L12.03,23Z"/></svg>
          เริ่มทำแบบสำรวจใหม่
        </button>
      </section>
    </main>
  );
}

export default SurveySummary;
