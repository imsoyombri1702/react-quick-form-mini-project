import "./MovieOptions.css";

// คอมโพเนนต์นี้รับรายการหนัง ค่าที่ถูกเลือก และ handler จาก parent ผ่าน props
function MovieOptions({ movies, selectedMovie, onChange, error }) {
  // id ใช้เชื่อมกลุ่ม radio กับหัวข้อ และเชื่อมข้อความ error กับกลุ่ม
  const errorId = "movie-error";
  const labelId = "movie-options-label";

  // map วนดูหนังแต่ละเรื่อง แล้วสร้าง JSX หนึ่งชุดต่อหนังหนึ่งเรื่อง
  const movieOptions = movies.map(function (movie) {
    return (
      <label className="movie-survey-brutal-radio-label" key={movie.title}>
        {/* key ที่ไม่ซ้ำกันบน label ช่วยให้ React ติดตามรายการเมื่อข้อมูลอัปเดต */}
        {/* radio นี้ถูกควบคุมด้วย selectedMovie และส่ง event ให้ parent อัปเดต state */}
        <input
          className="movie-survey-brutal-radio"
          type="radio"
          name="movie"
          value={movie.title}
          checked={selectedMovie === movie.title}
          onChange={onChange}
          required
        />
        <span className="movie-survey-brutal-radio-custom" aria-hidden="true" />
        <span className="movie-survey-brutal-radio-text">
          <span>
            {movie.title} ({movie.year})
          </span>
          <span className="movie-survey-brutal-radio-director">
            Director: {movie.director}
          </span>
        </span>
      </label>
    );
  });

  return (
    <div className="movie-survey-field">
      <p
        className="movie-survey-label movie-survey-movie-label"
        id={labelId}
      >
        เลือกภาพยนตร์ที่คุณชอบ
        <span className="movie-survey-required" aria-hidden="true">
          {" "}
          *
        </span>
      </p>

      <div className="movie-options-container">
        {/* fieldset จัดกลุ่ม radio ส่วน aria-describedby เชื่อมกลุ่มกับข้อความ error */}
        <fieldset
          className="movie-survey-movie-group"
          aria-labelledby={labelId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
        >
          {/* นำ array ของ radio ที่สร้างไว้ด้านบนมาแสดงในกลุ่มเดียวกัน */}
          <div className="movie-survey-brutal-radio-group">{movieOptions}</div>
        </fieldset>
      </div>

      {error && (
        <p
          className="movie-survey-movie-error"
          id={errorId}
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default MovieOptions;
