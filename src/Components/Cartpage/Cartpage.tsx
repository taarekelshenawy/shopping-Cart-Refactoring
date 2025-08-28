import { useContext } from "react"
import { ShoppingContext } from "../Context/context";
import type { Product } from "../Context/reducer";
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Import modules
import { Navigation, Pagination } from 'swiper/modules';


export default function Cartpage() {
  const { basket, dispatch, gettotalbasket, wishlist } = useContext(ShoppingContext);

  function Removeitem(data: Product) {
    dispatch({
      type: 'REMOVE_FROM_CART',
      id: data.id,
    })
  }

  function increase(data: Product) {
    dispatch({
      type: 'increase_product',
      id: data.id,
    })
  }

  function decrease(data: Product) {
    dispatch({
      type: 'decrease_product',
      id: data.id,
    })
  }

  const getHeight = (category: string) => {
    if (category === "phone") return "330px";
    if (category === "smart watch") return "240px";
    return "200px";
  };


  return (
    <div className="p-4">
      <section className="fav pt-4">
        <div className="container mt-4 pt-4">
          <div className="products row">
            {
              basket ?
                basket?.map((item, index) => {
                  return (
                    <div key={index} id="product-${item.id}" className="product-item col-lg-6 col-12 mb-4">
                      <div className="card border border-info">
                        <div className="row">
                          <div className="col-md-4 col-8">
                            <img className="card-img-top ml-3 mt-4" src={item.imageURL} alt="Card image" />
                          </div>
                          <div className="col-md-8">
                            <div className="product-item-desc card-body pb-0">
                              <p className="card-title">Product: ${item.title}.</p>
                              <p className="card-text">Category: ${item.category}.</p>
                              <p className="color">Color: ${item.color}.</p>
                              <p className="card-price">Price: <span><del>${item.price}</del> EGP ${item.salePrice}</span></p>
                            </div>

                            <div className="product-item-action d-flex justify-content-between align-items-center pr-4 pl-3">
                              <button
                                className="RemoveFromCartBtn btn btn-primary mb-2 d-inline-block"
                                onClick={() => Removeitem(item)}>
                                Remove From Cart
                              </button>
                              <span
                                className="text-danger mins p-0 m-0"
                                style={{ fontSize: "30px", cursor: "pointer" }}
                                onClick={() => item.quantity <= 1 ? Removeitem(item) : decrease(item)}>
                                -
                              </span>
                              <div className="text-primary" style={{ fontSize: "25px" }}>
                                {item.quantity}
                              </div>
                              <span
                                className="text-success pls p-0 m-0"
                                style={{ fontSize: "30px", cursor: "pointer" }}
                                onClick={() => increase(item)}>
                                +
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                }) : ""
            }
          </div>
        </div>
 


        <div
          className="d-flex justify-content-center align-items-center border-bottom mb-4 pt-2 pb-4"
          style={{ fontSize: "20px" }}
        >
          <div className="mr-3">Total : </div>
          <div className="mr-2"><span style={{color:'red'}}>{gettotalbasket()}</span></div>
        </div>
      </section>
      {/* ////////////////////// */}
      <h1 style={{ textAlign: 'center', color: "blue" }}>My Favourite</h1>
      {
        wishlist.length > 0 ?
          <div style={{ textAlign: 'center', background: "blue" }}>
            <Swiper
              style={{ width: "80%", background: "blue" }}
              modules={[Navigation, Pagination]}
              spaceBetween={50}
              slidesPerView={3}
              navigation
              pagination={{ clickable: true }}
              onSlideChange={() => console.log('slide change')}
              breakpoints={{
                320: {   // موبايل صغير
                  slidesPerView: 1,
                  spaceBetween: 10,
                },
                640: {   // موبايل كبير
                  slidesPerView: 1,
                  spaceBetween: 20,
                },
                1024: {  // تابلت و ديسكتوب
                  slidesPerView: 2,
                  spaceBetween: 30,
                },
                1440: {  // شاشات كبيرة جدًا
                  slidesPerView: 3,
                  spaceBetween: 40,
                },
              }}
            >
              {
                wishlist ?
                  wishlist.map((item, index) => {
                    return (
                      <SwiperSlide style={{ width: "900px" }} key={index}>
                        <div className="product-item col-12 mb-4 p-4" key={index}>
                          <div className="card border border-info pt-3">
                            <img
                              className="product-item-img card-img-top m-auto"
                              src={item.imageURL}
                              alt="Card image"
                              style={{ width: "80%", height: getHeight(item.category) }}
                            />
                            <div className="product-itm-desc card-body pb-0 pl-4">
                              <p className="card-title">Product: ${item.title}.</p>
                              <p className="card-text">Category :${item.category}.</p>
                              <p className="color">Color: ${item.color}.</p>
                              <p className="card-price">Price: <span><del>${item.price} EGP</del> ${item.salePrice} EGP</span></p>
                            </div>
                           
                          </div>
                        </div>
                      </SwiperSlide>
                    )
                  }) : ""
              }
            </Swiper>
          </div>
          :
          <p style={{
            textAlign: 'center',
            background: "blue",
            color: "#ffffff",
            height: "50px",
            padding: "10px"
          }}>
            There is No items Found
          </p>
      }
    </div>
  )
}



