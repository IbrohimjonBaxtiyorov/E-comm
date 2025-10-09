import rate from "../assets/Images/rate.svg";
import heart from "../assets/Images/hearts.svg";
import cart from "../assets/Images/cart_2.svg";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../lib/redux-toolkit/slices/slice";
export default function SellCard({
  id,
  text,
  img,
  oldPrice,
  amount,
  discount,
}) {
  const dispatch=useDispatch()
  const data=useSelector((state)=>state.ecommSlice.cart)
 
  function handleClick(obj){
    dispatch(addToCart(obj))
    
  }
  return (
    <div className="group">
      <div className="relative py-10 px-5 bg-[#F6F6F6] rounded-[5px] flex justify-center items-center">
        <img
          src={img}
          alt=""
          className="transition-opacity duration-300 group-hover:opacity-10"
        />

        <div className="absolute  flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="border-[#33A0FF] border rounded-full p-3 bg-white transition-colors duration-300 cursor-pointer">
            <img src={heart} alt="heart" className="w-5 h-5" />
          </div>
          <button  onClick={()=>handleClick({id,text,amount,oldPrice,discount})} className="border-[#33A0FF] border rounded-full p-3 bg-white transition-colors duration-300 cursor-pointer">
            <img src={cart} alt="cart" className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="border-[3px] border-[#F6F7F8] text-center">
        <h2 className="text-[#223263] font-bold my-[10px] text-[12px] md:text-[18px] ">
          {text}
        </h2>
        <div className="flex items-center justify-center ">
          <img className="hidden md:block" src={rate} alt="" />
        </div>
        <div className="flex items-center flex-col md:flex-row justify-center gap-[13px] mt-[6px] mb-[18px]">
          <p className="text-[#40BFFF] font-bold">{amount}</p>{" "}
          <p className="text-[#9098B1] text-[14px]">{oldPrice}</p>{" "}
          <p className="text-[#FB7181] text-[14px] font-bold">{discount}</p>
        </div>
      </div>
    </div>
  );
}
