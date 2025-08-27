import "./Country.css";
import Medal from "./Medal";

function Country(props) {
  return (
    <div className="countryCard">
      <div className="cardHead">
        <h1>{props.data.name}: {props.data.gold + props.data.silver + props.data.bronze}</h1>
      </div>
      <div className="cardBody">
        <div className="medalsList">
          <Medal countryId={props.data.id} type={'Gold'} count={props.data.gold} onIncrement={props.onIncrement} onDecrement={props.onDecrement}></Medal>
          <Medal countryId={props.data.id} type={'Silver'} count={props.data.silver} onIncrement={props.onIncrement} onDecrement={props.onDecrement}></Medal>
          <Medal countryId={props.data.id} type={'Bronze'} count={props.data.bronze} onIncrement={props.onIncrement} onDecrement={props.onDecrement}></Medal>
        </div>
        <button
          className="addMedalBtn"
          onClick={() => props.onDelete(props.data.id)}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default Country;
