import { useState } from "react";

function Country() {
  const [countryName, _] = useState("United States");
  const [medalCount, setMedalCount] = useState(0);

  return (
    <>
      <div className="cardHead">
        <h1>{countryName}</h1>
      </div>
      <div className="cardBody">
        <p>
          Gold medals: {medalCount}{" "}
          <button
            className="addMedalBtn"
            onClick={() => setMedalCount((medalCount) => medalCount + 1)}
          >
            +
          </button>
        </p>
      </div>
    </>
  );
}

export default Country;
