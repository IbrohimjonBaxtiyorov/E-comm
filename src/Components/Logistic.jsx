import logistic from "../assets/bottomImages/shipping.svg";
import refound from "../assets/bottomImages/refund.svg";
import support from "../assets/bottomImages/support.svg";
const data = [
  {
    img: logistic,
    name: "FREE SHIPPING",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    img: refound,
    name: "100% REFUND",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    img: support,
    name: "100% REFUND",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
];
export default function Logistic() {
  return (
    <div className="flex items-center justify-between text-center mt-[97px]">
      {data.map(({ img, text, name }) => {
        return (
          <div className="max-w-[200px] flex flex-col items-center justify-center">
            <img src={img} alt="" />
            <h3 className="text-[#22262A] font-medium text-[27px] mt-[53px]">{name}</h3>
            <p className="text-[#22262A] text-[18px] mt-1">{text}</p>
          </div>
        );
      })}
    </div>
  );
}
