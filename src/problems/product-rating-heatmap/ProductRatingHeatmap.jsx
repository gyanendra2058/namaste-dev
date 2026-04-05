import React, { useState } from "react";
import "./styles.css";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    rating: 4.8,
    reviews: 1247,
    price: 199.99,
    description: "High-quality wireless headphones with noise cancellation",
  },
  {
    id: 2,
    name: "Smart Watch",
    rating: 4.2,
    reviews: 892,
    price: 299.99,
    description: "Fitness tracking smartwatch with heart rate monitor",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    rating: 3.9,
    reviews: 456,
    price: 79.99,
    description: "Portable speaker with 12-hour battery life",
  },
  {
    id: 4,
    name: "Gaming Mouse",
    rating: 4.6,
    reviews: 2341,
    price: 89.99,
    description: "Precision gaming mouse with RGB lighting",
  },
  {
    id: 5,
    name: "USB-C Cable",
    rating: 2.1,
    reviews: 123,
    price: 19.99,
    description: "Fast charging USB-C cable, 6ft length",
  },
  {
    id: 6,
    name: "Laptop Stand",
    rating: 4.4,
    reviews: 678,
    price: 49.99,
    description: "Adjustable aluminum laptop stand for ergonomics",
  },
  {
    id: 7,
    name: "Phone Case",
    rating: 3.2,
    reviews: 234,
    price: 29.99,
    description: "Protective case with shock absorption",
  },
  {
    id: 8,
    name: "Tablet",
    rating: 4.7,
    reviews: 1456,
    price: 399.99,
    description: "10-inch tablet with high-resolution display",
  },
  {
    id: 9,
    name: "Keyboard",
    rating: 4.1,
    reviews: 567,
    price: 129.99,
    description: "Mechanical keyboard with blue switches",
  },
  {
    id: 10,
    name: "Webcam",
    rating: 3.8,
    reviews: 345,
    price: 89.99,
    description: "HD webcam with built-in microphone",
  },
  {
    id: 11,
    name: "Monitor",
    rating: 4.5,
    reviews: 1234,
    price: 249.99,
    description: "24-inch 4K monitor with IPS panel",
  },
  {
    id: 12,
    name: "Desk Lamp",
    rating: 3.6,
    reviews: 189,
    price: 39.99,
    description: "LED desk lamp with adjustable brightness",
  },
];

export default function ProductRatingHeatmap() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getRatingColor = (rating) => {
    if (rating > 4.5) {
      return "#4CAF50";
    } else if (rating <= 4.5 && rating > 4.0) {
      return "#8BC34A";
    } else if (rating <= 4.0 && rating > 3.5) {
      return "#FFC107";
    } else if (rating <= 3.5 && rating > 3.0) {
      return "#FF9800";
    } else {
      return "#F44336";
    }
  };

  const getRatingIntensity = (rating) => {
    if (rating > 4.5) {
      return 1;
    } else if (rating <= 4.5 && rating > 4.0) {
      return 0.8;
    } else if (rating <= 4.0 && rating > 3.5) {
      return 0.6;
    } else if (rating <= 3.5 && rating > 3.0) {
      return 0.4;
    } else {
      return 0.2;
    }
  };

  // TODO: Implement handleProductClick function
  const handleProductClick = (product) => {
    // TODO: Set selected product and open modal
    setIsModalOpen(true);
    setSelectedProduct(product);
  };

  // TODO: Implement handleCloseModal function
  const handleCloseModal = () => {
    // TODO: Close modal and clear selected product
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  // TODO: Implement handleBackdropClick function
  const handleBackdropClick = (e) => {
    // TODO: Close modal when clicking backdrop
    // - Check if click target is the backdrop itself
    if (e.target === e.currentTarget) {
      // only true if you clicked the backdrop itself
      setIsModalOpen(false);
      setSelectedProduct(null);
    }
  };

  // TODO: Implement renderStars function
  const renderStars = (rating) => {
    const [filled, decimal] = String(rating)
      .split(".")
      .map((e) => Number(e));
    let empty = decimal === 0 ? 5 - filled : 5 - filled - 1;
    let half = decimal === 0 ? 0 : 1;
    let starArray = [];
    for (let i = 0; i < filled; i++) {
      starArray.push("filled");
    }
    for (let i = 0; i < half; i++) {
      starArray.push("half");
    }
    for (let i = 0; i < empty; i++) {
      starArray.push("empty");
    }
    return starArray.map((star, idx) => (
      <div key={idx} className={`star ${star}`}>
        ★
      </div>
    ));
  };

  return (
    <div className="heatmap-container" role="main">
      <h1>Product Rating Heatmap</h1>
      <p className="subtitle">Click on any product to see detailed information</p>

      <div className="product-grid" data-testid="product-grid">
        {products.map((product) => {
          // TODO: Calculate color and intensity based on rating
          const color = getRatingColor(product.rating);
          const intensity = getRatingIntensity(product.rating);

          return (
            <div
              key={product.id}
              className="product-item"
              data-testid="product-item"
              onClick={() => handleProductClick(product)}
              style={{
                backgroundColor: color,
                opacity: intensity,
              }}
            >
              <div className="product-content">
                <h3 className="product-name">{product.name}</h3>
                <div className="product-rating">
                  {renderStars(product.rating)}
                  <span className="rating-number">{product.rating}</span>
                </div>
                <p className="product-price">${product.price}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* TODO: Implement modal */}
      {isModalOpen && selectedProduct && (
        <div className="modal-backdrop" onClick={handleBackdropClick} data-testid="product-modal">
          <div className="modal-content">
            <button className="close-button" onClick={handleCloseModal} aria-label="Close modal">
              ×
            </button>

            <div className="modal-header">
              <h2>{selectedProduct.name}</h2>
              <div className="modal-rating">
                {renderStars(selectedProduct.rating)}
                <span className="rating-number">{selectedProduct.rating}</span>
              </div>
            </div>

            <div className="modal-body">
              <div className="product-stats">
                <div className="stat-item">
                  <span className="stat-label">Price:</span>
                  <span className="stat-value">${selectedProduct.price}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Reviews:</span>
                  <span className="stat-value">{selectedProduct.reviews.toLocaleString()}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Rating:</span>
                  <span className="stat-value">{selectedProduct.rating}/5.0</span>
                </div>
              </div>

              <div className="product-description">
                <h3>Description</h3>
                <p>{selectedProduct.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Rating({ rating }) {
  return (
    <div className="product-rating">
      {Array.from({ length: 5 }, (_, idx) => {
        return <div className="star"></div>;
      })}
    </div>
  );
}
