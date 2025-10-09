import { useEffect, useState } from "react";
import { mockData, sellerCategory } from "./Helper";
import SellCard from "./SellCard";
import { SkeletonCard } from "./Skleton";

export default function SellerCart() {
  const [clicked, setClicked] = useState(false);
  useEffect(() => {
    if (clicked) {
      const timer = setTimeout(() => {
        setClicked(false);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [clicked]);

  function handleClick() {
    setClicked(true);
  }
  return (
    <div>
      <div className="flex items-center justify-center gap-[50px] pt-6 pb-6">
        {sellerCategory.map(({ text, id }) => (
          <button
            onClick={() => handleClick(id)}
            key={id}
            className="hover:text-[#33A0FF] hover:border-[#33A0FF] cursor-pointer border-b-[3px] border-transparent transition-all duration-300 text-[22px] text-[#262626]"
          >
            {text}
          </button>
        ))}
      </div>

      {clicked == true ? (
        <div className="grid grid-cols-4 gap-8">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div className=" flex gap-4 overflow-scroll md:grid grid-cols-4 sm:gap-8 sm:overflow-auto">
          {mockData
            .slice(3)
            .map(({ id, img, discount, text, amount, oldPrice }) => (
              <div key={id} className="min-w-[220px] sm:min-w-0 flex-shrink-0">
                <SellCard
                  id={id}
                  img={img}
                  oldPrice={oldPrice}
                  discount={discount}
                  text={text}
                  amount={amount}
                />
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
