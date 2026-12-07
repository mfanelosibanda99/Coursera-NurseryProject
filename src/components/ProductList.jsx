
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/CartSlice";

const plants = [
  // Indoor plants
  { id: 1, name: "Monstera", price: 25, category: "Indoor", image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400" },
  { id: 2, name: "Snake Plant", price: 18, category: "Indoor", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400" },
  { id: 3, name: "Peace Lily", price: 22, category: "Indoor", image: "https://images.unsplash.com/photo-1597055181300-a8c7d1e1e7b5?w=400" },
  { id: 4, name: "Rubber Plant", price: 20, category: "Indoor", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400" },
  { id: 5, name: "Pothos", price: 15, category: "Indoor", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=400" },
  { id: 6, name: "Areca Palm", price: 30, category: "Indoor", image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=400" },

  // Succulents
  { id: 7, name: "Aloe Vera", price: 12, category: "Succulents", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400" },
  { id: 8, name: "Echeveria", price: 10, category: "Succulents", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400" },
  { id: 9, name: "Jade Plant", price: 14, category: "Succulents", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=400" },
  { id: 10, name: "Haworthia", price: 11, category: "Succulents", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400" },
  { id: 11, name: "Zebra Cactus", price: 13, category: "Succulents", image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400" },
  { id: 12, name: "Burro's Tail", price: 16, category: "Succulents", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400" },

  // Flowering plants
  { id: 13, name: "Rose Plant", price: 20, category: "Flowering", image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=400" },
  { id: 14, name: "Orchid", price: 28, category: "Flowering", image: "https://images.unsplash.com/photo-1566907225472-514a6b7fbd24?w=400" },
  { id: 15, name: "Hibiscus", price: 19, category: "Flowering", image: "https://images.unsplash.com/photo-1563281577-a7be47e20db9?w=400" },
  { id: 16, name: "African Violet", price: 17, category: "Flowering", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=400" },
  { id: 17, name: "Anthurium", price: 24, category: "Flowering", image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=400" },
  { id: 18, name: "Begonia", price: 21, category: "Flowering", image: "https://images.unsplash.com/photo-1563281577-a7be47e20db9?w=400" }
];

function ProductList() {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);

  const categories = ["Indoor", "Succulents", "Flowering"];

  return (
    <section className="product-list">
      <h1>Our Beautiful Plants</h1>

      {categories.map(category => (
        <div key={category}>
          <h2>{category} Plants</h2>

          <div className="product-grid">
            {plants
              .filter(plant => plant.category === category)
              .map(plant => {
                const added = cart.some(item => item.id === plant.id);

                return (
                  <div className="product-card" key={plant.id}>
                    <img src={plant.image} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p>${plant.price.toFixed(2)}</p>

                    <button
                      disabled={added}
                      onClick={() => dispatch(addToCart(plant))}
                    >
                      {added ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
          </div>
        </div>
      ))}
    </section>
  );
}

export default ProductList;
