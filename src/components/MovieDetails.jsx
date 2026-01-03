import { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { clearSelectedMovie } from "../reducers/selectedMovieReducer";

const API_KEY = "e366d974f73ae203397850eadc7bce1f";

function MovieDetails({ movieId }) {
  const dispatch = useDispatch();
  const [details, setDetails] = useState(null);
  const [cast, setCast] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get(`https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}`),
      axios.get(`https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${API_KEY}`),
      axios.get(`https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}`),
    ])
      .then(([d, c, v]) => {
        setDetails(d.data);
        setCast(c.data.cast.slice(0, 6));
        setTrailer(v.data.results.find((t) => t.type === "Trailer"));
        setLoading(false);
      });
  }, [movieId]);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="details-overlay">
      <div className="details-modal">
        <button className="close-btn" onClick={() => dispatch(clearSelectedMovie())}>
          ❌
        </button>

        <img
          className="backdrop"
          src={`https://image.tmdb.org/t/p/original${details.backdrop_path}`}
          alt={details.title}
        />

        <h2>{details.title}</h2>
        <p>⭐ {details.vote_average}</p>
        <p>{details.release_date?.slice(0, 4)} • {details.runtime} min</p>
        <p>{details.genres.map((g) => g.name).join(", ")}</p>
        <p>{details.overview}</p>

        {trailer && (
          <iframe
            src={`https://www.youtube.com/embed/${trailer.key}`}
            title="Trailer"
            allowFullScreen
          />
        )}

        <h3>Cast</h3>
        {cast.map((c) => (
          <p key={c.id}>{c.name} as {c.character}</p>
        ))}
      </div>
    </div>
  );
}

export default MovieDetails;
