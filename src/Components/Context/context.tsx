import { createContext} from "react";
import { useReducer } from "react";
import { reducer ,initialstate } from "./reducer";
import type { Dispatch } from "react";
import type { Action } from "./reducer";
import type { Product } from "./reducer";



type childrenProps ={
    children:React.ReactNode,
}
type ShoppingContextType = {
  dispatch: Dispatch<Action>;
  basket: Product[];
 gettotalbasket:()=>number,
 wishlist:Product[] 
};
// eslint-disable-next-line react-refresh/only-export-components
export const ShoppingContext = createContext<ShoppingContextType>({
  dispatch: () => {},
  gettotalbasket:()=>0, 
  basket:[],
  wishlist:[]
});


 const Shoppingcontextprovider=(props:childrenProps)=>{

    const [state, dispatch] = useReducer(reducer,initialstate);


    function gettotalbasket(){
        const result = state.basket.reduce(
              (accumulator,item) => accumulator + +item.salePrice * item.quantity,0
            )
            return result;
    }

     localStorage.setItem('Basket',JSON.stringify(state.basket))


const contextvalue ={dispatch:dispatch,basket:state?.basket,gettotalbasket,wishlist:state.Wishlist}
    return (
        <ShoppingContext.Provider value={contextvalue}>
            {props.children}
        </ShoppingContext.Provider>
    )
}

export default Shoppingcontextprovider;