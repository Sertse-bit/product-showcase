import ProductList from "./components/ProductList";
import products from "./data/products";

function App() {
  return (
    <div>
      <h1>Product Showcase</h1>
      <ProductList products={products} />
    </div>
  );
}

export default App;
