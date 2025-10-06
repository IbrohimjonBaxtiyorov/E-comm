import mshirt from "../assets/mobileimages/shirt.svg";
import mbag from "../assets/mobileimages/manbag.svg";
import mtshirt from "../assets/mobileimages/Tshirt.svg";
import mshoe from "../assets/mobileimages/manshoes.svg";
import mpants from "../assets/mobileimages/manpants.svg";
import munderwear from "../assets/mobileimages/manunderwear.svg";
import wdress from "../assets/mobileimages/dress.svg";
import wtshirt from "../assets/mobileimages/womantshirt.svg";
import wpants from "../assets/mobileimages/womanpants.svg";
import wbag from "../assets/mobileimages/womanbag.svg";
import binii from "../assets/mobileimages/bikini.svg";
import shoes from "../assets/mobileimages/womanshoes.svg";

export default function MobileCards() {
  const data = [
    { img: mshirt, text: "Man Shirt" },
    { img: mbag, text: "Man Work Equipment" },
    { img: mtshirt, text: "Man T-Shirt" },
    { img: mshoe, text: "Man Shoes" },
    { img: mpants, text: "Man Pants" },
    { img: munderwear, text: "Man Underwear" },
    { img: wdress, text: "Dress" },
    { img: wtshirt, text: "Woman T-Shirt" },
    { img: wpants, text: "Woman Pants" },
    { img: wbag, text: "Woman Bag" },
    { img: shoes, text: "High Heels" },
    { img: binii, text: "Bikini" },
  ];
  return (
    <div>
      <div className="flex items-center justify-between mt-6 mb-3">
        <p className="text-[#223263] font-bold text-[14px]">Category</p>
        <p className="text-[#40BFFF] font-bold text-[14px]">More Category</p>
      </div>
      <div className="flex items-center gap-4  overflow-scroll">
        {data.map(({ text, img }) => {
          return (
            <div key={text} className="">
              <div className="w-[70px] h-[70px] bg-[#F6F6F6] rounded-[50%] flex items-center justify-center p-[23px] border border-[#EBF0FF]">
                <img width={24} height={24} src={img} alt={text} />
              </div>
              <p className="text-[12px] mt-2 h-[35px] text-center">{text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
