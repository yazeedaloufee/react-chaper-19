import { useContext } from "react";
import CartContext from "../store/CartContext";
import Modal from "./ui/Modal";
import { currencyFormatter } from "../utils/formatting";
import Button from "./ui/Button";
import UserProgressContext from "../store/UserProgressContext";
import CartItem from "./CartItem";

export default function Cart() {
    const cartCtx = useContext(CartContext);
    const userProgressCtx = useContext(UserProgressContext);

    const cartTotal = cartCtx.items.reduce(
        (totalPrice, item) => totalPrice + item.quantity * item.price
    , 0)

    function handleCloseCart() {
        userProgressCtx.hideCart();
    }
    function handleGoToCheckout() {
        userProgressCtx.showCheckout();
    }
    return(
        <Modal className="cart" open={userProgressCtx.progress === 'cart'}>
            <h2>Your Cart</h2>

            <ul>
                {cartCtx.items.map((item) => (
                    <CartItem  key={item.id} {...item} onIncrease={() => cartCtx.addItem(item)} onDecrease={() => cartCtx.removeItem(item)} />
                ))}
            </ul>
            <p className="cart-total"> {currencyFormatter.format(cartTotal)}</p>
            <p className="modal-actions">
                <Button textOnly onClick = {handleCloseCart}>Close</Button>
                {cartCtx.items.length >0 && <Button onClick = {handleGoToCheckout}>Go to checkout</Button>}
            </p>
        </Modal>
    )
}