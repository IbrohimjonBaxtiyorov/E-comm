import HeaderTop from "../../Components/HeaderTop";
import MobileCards from "../../Components/MobileCards";
import MobileHeader from "../../Components/MobileHeader";
import Navbar from "../../Components/Navbar";
import ProductCard from "../../Components/ProductCard";

import nike from "../../assets/Images/nikeair.png";
import mobileair from "../../assets/mobileimages/mobileair.png";
export default function Home() {
  return (
    <div>
      <div className="hidden sm:block">
        <HeaderTop />
        <Navbar />
      </div>
      <div className="block sm:hidden px-4">
        <MobileHeader />
      </div>
      <div
        className="rounded-[5px] mx-4 
          h-[206px]  sm:h-[650px] sm:rounded-none sm:mx-0
          bg-no-repeat bg-cover bg-center 
          flex items-center 
        "
        style={{
          backgroundImage: `url(${mobileair})`,
        }}
      >
        <div
          className="hidden sm:block  bg-cover bg-center bg-no-repeat "
          style={{
            backgroundImage: `url(${nike})`,
          }}
        ></div>

        <div className="container mx-auto px-4 sm:px-0 ">
          <h1 className="text-white text-[24px] sm:text-[64px] font-bold max-w-[600px] ">
            Super Flash Sale 50% Off
          </h1>
        </div>
      </div>
      <div className=" hidden md:block">
        <div className="flex items-center justify-center mt-30">
          <ProductCard />
        </div>
      </div>
      <div className="block px-4 sm:hidden">
        <MobileCards />
      </div>
    </div>
  );
}
