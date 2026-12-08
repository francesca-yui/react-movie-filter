import './GenreFilter.css';

export const GenreFilter = props => (
  <select
    value={props.selectedGenre}
    onChange={e => props.setSelectedGenre(e.target.value)}
  >
    <option value="">All genres</option>
    <option value="Fantascienza">Fantascienza</option>
    <option value="Thriller">Thriller</option>
    <option value="Romantico">Romantico</option>
    <option value="Azione">Azione</option>
  </select>
);

export default GenreFilter;