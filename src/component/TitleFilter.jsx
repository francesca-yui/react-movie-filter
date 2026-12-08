import './TitleFilter.css';

export const TitleFilter = props => (
  <input
    type="text"
    placeholder="Search movie"
    value={props.search}
    onChange={e => props.setSearch(e.target.value)}
  />
);

export default TitleFilter;