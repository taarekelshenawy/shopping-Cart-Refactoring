
        ///////////////////////////////////
export type Product = {
  id: number;
  title: string;
  category: string;
  price: string;
  color?: string;
  salePrice: string;
  imageURL:string;
  quantity:number,

};

type State = {
  basket: Product[] 
  Wishlist:Product[]
};

export const initialstate: State = {
  basket:JSON.parse(localStorage.getItem('Basket') || "[]") || [] ,
  Wishlist:[],
};



export type Action =
  | { type: "Add_TO_CART"; item: Product }
  | { type: "REMOVE_FROM_CART"; id: number }
  | {type :"increase_product" ;id:number}
  | {type:'decrease_product',id:number}
  | {type:'Add_TO_Favorite',item:Product}
  | {type: 'REMOVE_FROM_Favorite',id:number}


export const reducer = (state: State = initialstate, action: Action): State => {
  switch (action.type) {
    case "Add_TO_CART": {
        const existingitem = state.basket.find((item)=>item.id === action.item?.id);
        if(existingitem){
            const cartproduct = state.basket.map((item)=>{
                if(item.id === action.item.id){
                    return {...item,quantity:item.quantity+1}
                }else{
                    return item
                }
            })
            
            return {
                ...state,basket:cartproduct,
            }
        }
    //  ///////////////////////////
        return {
          ...state,
          basket: [...state.basket,{...action.item,quantity:1}],
        };
      
    }
    case 'REMOVE_FROM_CART':{
      const removeitem = state.basket.filter((item)=>item.id != action.id)
      return {...state,basket:[...removeitem]}
    }
    case 'increase_product':{
      const result = state.basket.map((item)=>{
        if(item.id===action.id){
          return {...item,quantity:item.quantity +1}
        }else{
          return item
        }

      })
      return {...state,basket:result}

    }
       case 'decrease_product':{
      const result = state.basket.map((item)=>{
       
        if(item.id===action.id){
          return {...item,quantity:item.quantity -1}
        }else{
          return item
        }

      })
      return {...state,basket:result}

    }
    case "Add_TO_Favorite":{
    
     return{
      ...state,Wishlist:[...state.Wishlist,action.item]
     }
   
    }
     case 'REMOVE_FROM_Favorite':{
      const removeitem = state.Wishlist.filter((item)=>item.id != action.id)
      return {...state,Wishlist:[...removeitem]}
    }

    default:
      return state;
  }
};

