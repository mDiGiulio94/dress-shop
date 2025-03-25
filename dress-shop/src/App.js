import Header from "./components/Header.js";
import Shop from "./components/Shop.js";
import { DUMMY_PRODUCTS } from "./dummy-products.js";
import { CartContext } from "./Contex/shopping-cart-contex.js";
import Product from "./components/Product.js";
import CartContextProvider from "./Contex/shopping-cart-contex.js";

function App() {

  return (
    <>
      <CartContextProvider >
        <Header
        />
        <Shop >
        {DUMMY_PRODUCTS.map((product) => (
          <li key={product.id}>
            <Product {...product} />
          </li>
        ))}
        </Shop>
      </CartContextProvider>
{/* in versioni precedenti la 19 andava creato un provider  */}
      {/* <CartContext.Provider>
        <Header
          cart={shoppingCart}
          onUpdateCartItemQuantity={handleUpdateCartItemQuantity}
        />
        <Shop onAddItemToCart={handleAddItemToCart} />
      </CartContext.Provider> */}
    </>
  );
}

export default App;
