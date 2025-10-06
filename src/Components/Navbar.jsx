import logo from "../assets/Images/logo_.svg";
export default function Navbar() {
  const navdata = [
    { text: "HOME" },
    { text: "BAGS" },
    { text: "SNEAKERS" },
    { text: "BELT" },
    { text: "CONTACT" },
  ];
  return (
    <div className="container mx-auto flex items-center justify-between py-[26px]">
      <img src={logo} alt="" />
      <div className="flex items-center gap-[97px] ">
        {navdata.map(({ text }) => {
          return (
            <h3 className="text-[#262626] font-medium text-[24px]" key={text}>
              {text}
            </h3>
          );
        })}
      </div>
    </div>
  );
}
