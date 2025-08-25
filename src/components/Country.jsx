import "./Country.css";
import Medal from "./Medal";

function Country(props) {
  return (
    <div className="countryCard">
      <div className="cardHead">
        <h1>{props.name}</h1>
      </div>
      <div className="cardBody">
        <div className="medalsList">
          {props.medals.map((medal) => (
            <Medal key={medal.id} medalName={medal.name} />
          ))}
        </div>
        <button
          className="addMedalBtn"
          onClick={() => props.onDelete(props.id)}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default Country;
