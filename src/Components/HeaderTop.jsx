import arrow from "../assets/Images/arrowdown.svg";
import profile from "../assets/Images/profile_.svg";
import cart from "../assets/Images/cartimg.svg";
import search from "../assets/Images/search-icon.svg";
import { useSelector } from "react-redux";

export default function HeaderTop() {
  const data = useSelector((state) => state.ecommSlice.cart);
  console.log(data);

  return (
    <div className="mt-[26px] border-b-[2px] border-[#FAFAFB] pb-[14px]">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <p className="flex items-center gap-[6px] text-[20px] text-[#262626]">
            ENG <img src={arrow} width={6} alt="" />
          </p>
          <p className="flex items-center gap-[6px] text-[20px] text-[#262626]">
            USD <img src={arrow} width={6} alt="" />
          </p>
        </div>
        <div className="flex items-center gap-8">
          <p className="flex items-center gap-[6px] text-[20px] text-[#262626]">
            <img src={profile} alt="" /> My profile
          </p>

          <div className="relative">
            <img src={cart} alt="" width={24} height={24} />
            {data.length >= 1 ? (
              <div className="bg-[#FB7181] w-5 h-5 rounded-[50%] text-[#FFFFFF] flex items-center justify-center text-[14px] font-bold absolute top-[-10px] left-4">
                {data.length}
              </div>
            ) : null}
          </div>
          <p className="flex items-center gap-[6px] text-[20px] text-[#262626]">
            Items
          </p>
          <p className="flex items-center gap-[6px] text-[#929292] text-[20px]">
            $0.00 <img src={search} alt="" />
          </p>
        </div>
      </div>
    </div>
  );
}
