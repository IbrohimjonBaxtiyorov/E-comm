import nike from "../assets/bottomImages/Nike_.svg";
import figma from "../assets/bottomImages/figma.svg";
import kronos from "../assets/bottomImages/kronos.svg";
const mock2 = [
  {
    img: nike,
    date: "01 Jan, 2015",
    name: "Fashion Industry",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    img: figma,
    date: "01 Jan, 2015",
    name: "Best Design Tools",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    img: kronos,
    date: "01 Jan, 2015",
    name: " HR Community",
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
  },
];
export default function NewsCard() {
  return (
    <div className="mt-[121px]">
      <h1 className="text-[#22262A] text-[34px] text-center font-semibold mb-[71px]">LATEST NEWS</h1>
      <div className="flex items-center justify-between">
        {mock2.map(({ text, name, img, date }) => {
          return (
            <div className="flex items-center gap-[10px]">
              <img src={img} alt="" />
              <div className="max-w-[200px]">
                <p className="text-[#C1C8CE] font-medium">{date}</p> <p className="text-[#22262A] text-[22px] font-semibold">{name}</p>
                <p className="text-[#22262A] text-[18px]">{text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
