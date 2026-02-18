import { useContext } from "react";
import { currencyFormatter } from "../utils/formatting";
import Modal from "./ui/Modal";
import UserProgressContext from "../store/UserProgressContext";
import CartContext from "../store/CartContext";
import Input from "./ui/Input";
import Button from "./ui/Button";
import useHttp from "../hooks/useHttp";
import Error from "./Error";

const requestConfig={
    method:'POST',
    headers:{
        'Content-Type':'application/json'
    },
}
export default function Checkout() {
    const cartCtx = useContext(CartContext);

    const userProgressCtx = useContext(UserProgressContext);
    const{data,isLoading,error,sendRequest, clearData}=useHttp('http://localhost:3000/orders', requestConfig)
    const cartTotal = cartCtx.items.reduce(
        (totalPrice, item) => totalPrice + item.quantity * item.price
        , 0)

    function handleClose() {
        userProgressCtx.hideCheckout();
    }

    function handleFinish() {
        userProgressCtx.hideCheckout();
        cartCtx.clearCart();
        clearData();
    }
    function handleSubmit(event) {
        event.preventDefault();
        const fd = new FormData(event.target);
        const customerData = Object.fromEntries(fd.entries());

        sendRequest(JSON.stringify({
                order: {
                    items: cartCtx.items,
                    customer: customerData
                }
            }));
        // fetch('http://localhost:3000/orders', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json'
        //     },
        // });
    }

    let actions = (
        <>
         <Button onClick={handleClose} type='button'>Close</Button>
                    <Button >Submit Order</Button>
        </>
    )
    if(isLoading) {
        actions=<span>Sending order data....</span>
    }

    if(data && !error) {
        return <Modal open={userProgressCtx.progress === 'checkout'} onClose = {handleFinish}>
            <h2>Success!</h2>
            <p>Your order was submitted successfully.</p>
            <p>We will get to you via email</p>
            <p>
                <Button onClick={handleFinish}>Okay</Button>
            </p>
        </Modal>
    }


    return (
        <Modal open={userProgressCtx.progress === 'checkout'}>
            <form onSubmit={handleSubmit}>
                <h2>Checkout</h2>
                <p>Total Amount: {currencyFormatter.format(cartTotal)}</p>
                <Input label="FullName" type="text" id="name"></Input>
                <Input label="E-Mail Address" type="email" id="email"></Input>
                <Input label="Street" type="text" id="street"></Input>
                <div>
                    <Input label="Postal Code" type="text" id="postal-code"></Input>
                    <Input label="City" type="text" id="city"></Input>
                </div>
                {error && <Error title="Failed to submit order" message={error} />}
                <p className="modal-actions">
                   {actions}
                </p>
            </form>
        </Modal>
    )
}