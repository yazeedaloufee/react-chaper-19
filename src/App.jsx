import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Header from "./components/Header";
import Meals from "./components/Meals";
import { CartContestProvider } from "./store/CartContext";
import {UserProgressProvider} from "./store/UserProgressContext";

function App() {
  return (
    <>
      <UserProgressProvider>
        <CartContestProvider>
          <Header />
          <Meals />
          <Cart />
          <Checkout />
        </CartContestProvider>
      </UserProgressProvider>

    </>
  );
}

export default App;
