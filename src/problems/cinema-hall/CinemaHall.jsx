import { useState } from "react";
import "./styles.css";

const ROW = 10,
  COL = 10;

const numToLetter = (num) => String.fromCharCode(num + 65);

export default function CinemaHall() {
  // bookedSeats state bookedSeats ..light gray color
  // selectedSeats state .. light gray color
  const [bookedSeats, setBookedSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);

  // UI Action handlers
  function handleToggleSeatSelection(seat) {
    setSelectedSeats((prev) => (seat.selected ? [...prev, seat.seatKey] : prev.filter((s) => s !== seat.seatKey)));
  }

  function handleBookSeats() {
    if (selectedSeats.length === 0) {
      window.alert("Please select at least one seat");
      return;
    }
    setBookedSeats((prev) => [...prev, ...selectedSeats]);
    setSelectedSeats([]);
  }

  function handleClearSeats() {
    setSelectedSeats([]);
  }

  function handleResetSeats() {
    setBookedSeats([]);
    setSelectedSeats([]);
  }

  return (
    <div className="main-container">
      <h1>Cinema Hall</h1>
      <div className="button-section">
        <button data-testid="book-button" onClick={handleBookSeats}>
          Book Seats
        </button>
        <button data-testid="clear-button" onClick={handleClearSeats}>
          Clear
        </button>
        <button data-testid="reset-button" onClick={handleResetSeats}>
          Reset
        </button>
      </div>
      <div className="cinema-hall" data-testid="cinema-hall">
        {Array.from({ length: ROW }, (_, rowIdx) => (
          <div className="row" key={rowIdx}>
            {Array.from({ length: COL }, (_, colIdx) => {
              return (
                <CinemaSeat
                  key={`${numToLetter(rowIdx)}${colIdx}`}
                  rowIdx={rowIdx}
                  colIdx={colIdx}
                  updateCB={handleToggleSeatSelection}
                  bookedSeats={bookedSeats}
                  selectedSeats={selectedSeats}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function CinemaSeat({ rowIdx, colIdx, updateCB, bookedSeats, selectedSeats }) {
  const seatKey = `${numToLetter(rowIdx)}${colIdx}`;
  const isBooked = bookedSeats.includes(seatKey);
  const isSelected = selectedSeats.includes(seatKey);
  let className = "col seat";
  if (isBooked) {
    className = "col disabled-seat";
  } else if (isSelected) {
    className = "col selected-seat";
  }
  function toggleSelection() {
    if (isBooked) return;
    updateCB({ seatKey, selected: !isSelected });
  }
  return (
    <div data-testid={`seat-${seatKey}`} onClick={toggleSelection} className={className}>
      {seatKey}
    </div>
  );
}
