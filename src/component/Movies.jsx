import { IcofontBin } from './icon/IcofontBin';
import './AddMovie.css';

export const Movies = props => (
  <ul className="movies-list">
    {props.movies.map(movie => (
      <li className="movie-card" key={movie.title}>
        <h2 className="title">{movie.title}</h2>
        <p className="genre">{movie.genre}</p>

        <button
          className="delete-button"
          onClick={() =>
            props.setMovies(
              props.movies.filter(
                _movie => _movie !== movie
              )
            )
          }
        >
          <IcofontBin />
        </button>
      </li>
    ))}
  </ul>
);