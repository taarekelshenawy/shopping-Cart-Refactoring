import {  products } from "../data";
import { useContext, useState,} from "react";
import { ShoppingContext } from "../Context/context";



type dataProps ={
          id:number,
          title:string,
          category:string,
          price:string,
        color?:string,
        salePrice:string,
        imageURL:string,
        quantity?:number,
      

}


export default function Home() {
const {dispatch,wishlist} = useContext(ShoppingContext);
const [searchtype,setSearchtype]=useState('');
const [searchvalue,setSearchvalue] = useState('');
const user = localStorage.getItem('user');
  const getHeight = (category:string) => {
   
   if (category === "phone") return "330px";
  if (category === "smart watch") return "240px";
  return "200px";

    };

    function Searchfunc(){
      if(searchvalue !== ""){
         if(searchtype === "searchTittle") {
        const data = products.filter((item)=>item.title.includes(searchvalue))
        return data;
      }else{
          const data = products.filter((item)=>item.category.includes(searchvalue))
        return data;

      }
        
      }
     
    }

    const Allproducts = searchvalue ? Searchfunc() : products

    function Addtocart(data:dataProps){
      if(user){
           dispatch({
        type:'Add_TO_CART',
        item:{
          id:data.id,
          title:data.title,
          category:data.category,
          price:data.price,
        color: data.color,
        salePrice:data.salePrice,
        imageURL:data.imageURL,
        quantity:0,
       
      }
    })

      }else{
        alert('You must Login')
      }
   


    }

  function toggleWishlist(data:dataProps) {
      const isInWishlist =wishlist.some((p) => p.id === data.id);
      if(user){
          if (isInWishlist) {
         dispatch({ type: "REMOVE_FROM_Favorite",id:data.id });
    
    } else {

      // //
        dispatch({ type: "Add_TO_Favorite", item:{
           
          id:data.id,
          title:data.title,
          category:data.category,
          price:data.price,
        color: data.color,
        salePrice:data.salePrice,
        imageURL:data.imageURL,
        quantity:0,
       
      
      } });
    }

      }else{
        alert('You must Login')
      }
  
  }



  return (
<>
 <main className="bg-light pt-4">
      <section className="searchDiv row container m-auto">
        <div id="btnSeach" className="form-group col-6 p-0 pr-3">
          <select style={{background:"#ffffff",color:"#2563eb"}} onChange={(e)=>setSearchtype(e.target.value)} className="form-control " id="searchOption">
            <option value="searchTittle">Search By Title</option>
            <option value="searchCategory">Search By Category</option>
          </select>
        </div>
        <input
        onChange={(e)=>setSearchvalue(e.target.value)}
          className="form-control mb-4 col-6 pl-3"
          type="text"
          id="search"
          placeholder={searchtype === "searchTittle" ? "Search By Title" :"Search By Category"}
          style={{height: "38px"}}
        />
      </section>
  </main>

    {/* /////////////////// */}
      <div className="Home m-0 mt-4">
      <div className="container">
          <div className="products row">
            {
              Allproducts?.map((item,index)=>{
                return(
                  <div className="product-item  col-lg-4 col-md-6 mb-4 p-4" key={index}>
                      <div className="card border border-info pt-3">
                        <img className="product-item-img card-img-top m-auto" 
                          src={item.imageURL} alt="Card image" style={{width:"80%",
                          height:getHeight(item.category)}}
                        />

                        <div className="product-itm-desc card-body pb-0 pl-4">
                          <p className="card-title">Product: ${item.title}.</p>
                          <p className="card-text">Category :${item.category}.</p>
                          <p className="color">Color: ${item.color}.</p>
                          <p className="card-price">Price: <span> <del>${item.price} EGP</del> ${item.salePrice} EGP</span></p>
                        </div>

                        <div className="product-item-action d-flex justify-content-between pr-4 pl-4" >
                          <button className="AddToCartBtn btn  mb-2" style={{background:"#2563eb",color:"#ffffff"}} onClick={()=>Addtocart(item)}>Add To Cart</button>
                          <div style={{fontSize:"30px",color:"red"}}>
                            {wishlist.some((fav:dataProps) => fav.id === item.id) ? (
                              <div>
                                <i
                                  className="fa-solid fa-heart text-red-500"
                                  onClick={() => toggleWishlist(item)}
                                ></i>

                              </div>
                            
                            ) : (
                            <div>
                            
                              <i
                              className="fa-regular fa-heart text-red-500"
                              onClick={() => toggleWishlist(item)}
                            ></i>

                            </div>
        
        )}

                      
                          </div>
                      
                        </div>

                      </div>
                  </div>
                )

              })
            }
         
          </div>
        </div>
      </div>
  

</>
   




  )
}
