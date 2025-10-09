import booth from "../assets/Images/booth.png"
export default function RunCarrd() {
  return (
    <div className="bg-[#40BFFF] py-[162px]">
      <div className="container mx-auto flex items-center relative ">
        <div className="max-w-[600px]">
          <h2 className="text-[#FFFFFF] text-[55px] font-medium mb-6">Adidas Men Running Sneakers</h2>
          <p className="text-[#FFFFFF] text-[24px] mb-3">Performance and design. Taken right to the edge.</p>
          <button className="text-[#FFFFFF] font-semibold text-[20px]  border-b-[#FFFFFF] border-b-[3px]">SHOP NOW</button>
        </div>
        <div className="absolute right-0 bottom-[-100px]">
            <img src={booth}  alt="" />
        </div>
      </div>
    </div>
  );
}
