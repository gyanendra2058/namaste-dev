import React, { useState } from "react";
import "./styles.css";

function Carousel({ cards }) {
  const [currIndex, setCurrIndex] = useState(0);
  const handlePrev = () => {
    if (currIndex > 0) setCurrIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (currIndex < cards.length - 1) setCurrIndex((prev) => prev + 1);
  };
  return cards.length === 0 ? (
    <div>No cards Available</div>
  ) : (
    <div style={{ textAlign: "center" }}>
      <Card card={cards[currIndex]} />
      <div>
        <button onClick={handlePrev} disabled={currIndex === 0}>
          Previous
        </button>
        <span style={{ margin: "0px 10px" }}>
          {currIndex + 1} of {cards.length}
        </span>
        <button onClick={handleNext} disabled={currIndex === cards.length - 1}>
          Next
        </button>
      </div>
    </div>
  );
}

const Card = ({ card }) => {
  return (
    <>
      <h2>{card.title}</h2>
      <p>{card.description}</p>
    </>
  );
};

export default Carousel;
