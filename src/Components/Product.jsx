import vektor from "../assets/bottomImages/Vector.svg";
import rate from "../assets/Images/rate.svg";
const mock3 = [
  {
    img: vektor,
    text: "Blue Swade Nike Sneakers",
    price: "$499",
    oldPrice: "$599",
  },
  {
    img: vektor,
    date: "01 Jan, 2015",
    text: "Blue Swade Nike Sneakers",
    price: "$499",
    oldPrice: "$599",
  },
  {
    img: vektor,
    date: "01 Jan, 2015",
    text: "Blue Swade Nike Sneakers",
    price: "$499",
    oldPrice: "$599",
  },
];
export default function Product() {
  return (
    <div className="mt-[110px]">
      <h1 className="text-[#22262A] text-[34px] text-center font-semibold mb-[71px]">
        FEATURED PRODUCTS{" "}
      </h1>
      <div className="flex items-center justify-between">
        {mock3.map(({ text, price, img, oldPrice }) => {
          return (
            <div className="flex items-center gap-6">
              <img src={img} alt="" />
              <div className="max-w-[200px]">
                <p className="text-[#22262A] text-[22px]">{text}</p>
                <img src={rate} alt="" />
                <div className="flex gap-[5px]">
                  <p className="text-[#FF4858] text-[22px] font-medium">
                    {price}
                  </p>
                  <p className="text-[#C1C8CE] text-[20px]">{oldPrice}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
