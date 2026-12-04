
function PlantCard({ plant, addToCart }) {
  return (
    <div className="plant-card">
      <img src={plant.image} alt={plant.name} />

      <div className="plant-info">
        <span className="plant-category">
          {plant.category}
        </span>

        <h3>{plant.name}</h3>

        <p>{plant.description}</p>

        <div className="plant-bottom">
          <strong>${plant.price.toFixed(2)}</strong>

          <button onClick={() => addToCart(plant)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default PlantCard;
