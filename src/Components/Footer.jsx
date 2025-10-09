import logo from "../assets/Images/logo_.svg";
import twit from "../assets/Images/twitter.svg";
import facebook from "../assets/Images/facebook.svg";

const bottomData = [
  {
    img: logo,
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever.Since the 1500s, when an unknown printer.",
  },
  {
    top: "Follow Us",
    text: "Since the 1500s, when an unknown printer took a galley of type and scrambled.",
    img1: facebook,
    img2: twit,
  },
  {
    top: "Contact Us",
    text: "E-Comm , 4578 Marmora Road, Glasgow D04 89GR",
  },
];
const textdata = [
  {
    text: "Infomation",
    paragraf: "About Us Infomation Privacy PolicyTerms & Conditions",
  },
  {
    text: "Service",
    paragraf: "About Us Infomation Privacy PolicyTerms & Conditions",
  },
  {
    text: "My Account",
    paragraf: "About Us Infomation Privacy PolicyTerms & Conditions",
  },
  {
    text: "Our Offers",
    paragraf: "About Us Infomation Privacy PolicyTerms & Conditions",
  },
];
export default function Footer() {
  return (
    <div className="bg-[#BCDDFE] ">
      <div className="container mx-auto pt-[150px] mt-[95px]">
        <div className="flex  justify-between pb-20">
          {bottomData.map(({ text, top, img1, img2, img }) => {
            return (
              <div>
                {img ? (
                  <img src={img} alt="" />
                ) : (
                  <h4 className="text-[#22262A] font-medium text-[18px]">
                    {top}
                  </h4>
                )}
                <p className="max-w-[250px] mt-4 text-[#22262A] text-[12px]">
                  {text}
                </p>
                {img1 && img2 ? (
                  <div className="flex items-center gap-10 mt-5">
                    <img src={img1} /> <img src={img2} />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-between pb-[64px]">
          {textdata.map(({ text, paragraf }) => {
            return (
              <div className="max-w-[140px]">
                <p className="text-[#22262A] text-[18px] mb-[34px]">{text}</p>
                <p className="text-[14px] text-[#262626]">{paragraf}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
