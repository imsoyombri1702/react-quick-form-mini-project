import "./MovieOptions.css";

function MovieOptions({ movies, selectedMovie, onChange, error }) {
  const errorId = "movie-error";
  const labelId = "movie-options-label";

  // สร้าง array ของ label/radio ทีละเรื่องก่อนนำไปแสดง
  const movieOptions = movies.map(function (movie) {
    return (
      <label className="movie-survey-brutal-radio-label" key={movie.title}>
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
          {/* แสดงรายการที่สร้างจาก movies */}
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
