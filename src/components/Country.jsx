import { useState } from "react";

function Country(props) {
  return (
    <>
      <div className="cardHead">
        <h1>{props.name}</h1>
      </div>
      <div className="cardBody">
        <p>
          Gold medals: {props.medals}{" "}
          <button
            className="addMedalBtn"
            onClick={() => props.onDelete(props.id)}
          >
            🗑️
          </button>
        </p>
      </div>
    </>
  );
}

export default Country;
