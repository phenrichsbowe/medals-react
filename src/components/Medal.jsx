function Medal(props) {
  return (
    <div>
      {props.type}:{" "}
      <button
        onClick={() => props.onIncrement(props.countryId, props.type.toLowerCase())}
      >
        +
      </button>{" "}
      {props.count}{" "}
      <button
        onClick={() => props.onDecrement(props.countryId, props.type.toLowerCase())}
        disabled={props.count === 0}
        style={{
          color: props.count === 0 ? "gray" : "black",
          cursor: props.count === 0 ? "not-allowed" : "pointer"
        }}
      >
        -
      </button>
    </div>
  );
}

export default Medal;
