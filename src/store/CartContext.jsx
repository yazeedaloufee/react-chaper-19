import { createContext, useReducer } from "react";

const CartContext = createContext({
  items: [],
  addItem: () => {},
  removeItem: () => {},
  clearCart:() =>{}
});

function cartReducer(state, action) {
    if(action.type === 'ADD-ITEM'){
        const existingCartItemIndex = state.items.findIndex(item=> item.id === action.item.id);
        const updatedItems = [...state.items];
        if(existingCartItemIndex > -1) {
            const existingItem = state.items[existingCartItemIndex];
            const updatedItem = {
                ...existingItem
                , quantity: existingItem.quantity +1
            }
            updatedItems[existingCartItemIndex]= updatedItem;
        }else {
            updatedItems.push({...action.item, quantity: 1});
        }
        return {...state, items:updatedItems}
    }
    if (action.type === 'REMOVE-ITEM') {
        const existingCartItemIndex = state.items.findIndex(item=> item.id === action.item.id);
        const existingItem = state.items[existingCartItemIndex];
        let updatedItems= [...state.items]
        if(existingItem.quantity === 1) {
            updatedItems.splice(existingCartItemIndex,1);
        } else if (existingItem.quantity > 1){
            const updatedItem = {...existingItem, quantity: existingItem.quantity-1};
            updatedItems[existingCartItemIndex] = updatedItem;
        }
        return{...state, items:updatedItems}

    }
    if(action.type === 'CLEAR_CART'){
        return {...state, items:[]}
    }
    return state;
}
export function CartContestProvider({children}) {
    const [cart, dispatchCartAction]=  useReducer(cartReducer, {items:[]});
 
    function addItem(item) {
        dispatchCartAction({type: 'ADD-ITEM', item:item})
    }
    function removeItem(item) {
        dispatchCartAction({type: 'REMOVE-ITEM', item:item})

    }
     function clearCart() {
        dispatchCartAction({type: 'CLEAR_CART'})

    }
       const cartContext = {
        items:cart.items,
        addItem,removeItem,clearCart
    }
    console.log(cartContext);
    

    return <CartContext.Provider value={cartContext} >{children}</CartContext.Provider>
}
export default CartContext;