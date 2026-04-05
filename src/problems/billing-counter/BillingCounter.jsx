import React, { useState, useRef, useEffect } from "react";
import "./styles.css";

export default function BillingCounter() {
  const [countersState, setCountersState] = useState([]);
  const [isAddingCounter, setIsAddingCounter] = useState(true);
  const [counterRouted, setCounterRouted] = useState(null);

  const inputRef = useRef(null);
  const quantityRef = useRef(null);

  useEffect(() => {
    if (!isAddingCounter && quantityRef.current) {
      quantityRef.current.value = "";
    }
  }, [isAddingCounter, counterRouted]);

  const handleSetCounters = () => {
    const count = Number(inputRef.current.value);

    if (count < 0) {
      return;
    }
    setIsAddingCounter(false);
    setCountersState(Array.from({ length: count }, (_, i) => ({ id: i + 1, count: [0] })));
  };

  const handleAddQuantity = () => {
    // route the customer to counter
    const count = Number(quantityRef.current.value);
    if (count < 0) return;
    const counters = [...countersState];
    const newCounterRouted = counters.sort((a, b) => {
      // Sort by count ascending, if counts equal, sort by id ascending
      return a.count.reduce((acc, curr) => acc + curr, 0) - b.count.reduce((acc, curr) => acc + curr, 0) || a.id - b.id;
    })[0];
    setCounterRouted(newCounterRouted);
    // find the routed counter and update the countersState
    setCountersState((prev) => {
      return prev.map((counter) => {
        if (counter.id === newCounterRouted.id) {
          return {
            ...counter,
            count: [...counter.count, count],
          };
        }
        return counter;
      });
    });
  };

  return (
    <div className="billing-container" data-testid="billing-container">
      <h2 data-testid="heading">Billing Counter System</h2>
      {isAddingCounter ? (
        <div className="input-section" data-testid="counter-input-section">
          <input
            ref={inputRef}
            id="counter-input"
            data-testid="counter-input"
            type="number"
            placeholder="Number of counters"
          />
          <button data-testid="set-counter-button" onClick={handleSetCounters}>
            Set Counters
          </button>
        </div>
      ) : (
        <div className="input-section" data-testid="customer-input-section">
          <input
            id="quantity-input"
            ref={quantityRef}
            data-testid="quantity-input"
            type="number"
            placeholder="Enter quantity"
            autoComplete="off"
          />
          <button data-testid="add-customer-button" onClick={handleAddQuantity}>
            Add Customer
          </button>
        </div>
      )}
      {counterRouted ? (
        <div className="assigned-msg" data-testid="assignment-msg">
          Customer assigned to Counter {counterRouted.id}
        </div>
      ) : (
        ""
      )}
      <div data-testid="counter-wrapper" className="counter-wrapper">
        {countersState.map((counter) => (
          <Counter key={counter.id} id={counter.id} countersState={countersState} />
        ))}
      </div>
    </div>
  );
}

const Counter = ({ id, countersState }) => {
  const customerCountQuantity = countersState.find((state) => state.id === id).count.filter((el) => el > 0);
  return (
    <div className="counter" data-testid={`counter-${id - 1}`}>
      <h4 data-testid="counter-heading">Counter {id}</h4>
      <div className="queue" data-testid={`queue-${id - 1}`}>
        {customerCountQuantity.map((count) => {
          return (
            <div data-testid="customer-box" className="customer-box">
              {count}
            </div>
          );
        })}
      </div>
    </div>
  );
};
