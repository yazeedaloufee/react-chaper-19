import { useContext } from 'react'
import logoImage from '../assets/logo.jpg'
import Button from './ui/Button'
import CartContext from '../store/CartContext'
import UserProgressContext from '../store/UserProgressContext';
export default function Header () {
    const cartCtx = useContext(CartContext);
    const userProgressCtx = useContext(UserProgressContext);

    const totalCartItems = cartCtx.items.reduce((totalNumberOfItems, item) => totalNumberOfItems + item.quantity , 0);


    function handleShowCart() {
        userProgressCtx.showCart();
    }
    return(
        <header id="main-header">
            <div id="title">
                <img src={logoImage} alt='Logo image'></img>
                <h1> React Food</h1>
            </div>
            <nav>
                <Button textOnly onClick= {handleShowCart}>Cart ({totalCartItems})</Button>
            </nav>
        </header>
    )

}