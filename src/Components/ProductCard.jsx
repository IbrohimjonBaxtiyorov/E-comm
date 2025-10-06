import { mockData } from "./Helper";
export default function ProductCard() {
  return (
    <div className="flex items-center  mx-auto mb-[63px] absolute    ">
      {mockData
        .slice(0, 3)
        .map(({ text, img, id, amount, oldPrice, discount }) => {
          return (
            <div key={id}
              className={`bg-[#F6F6F6] rounded-[5px] ${
                id == 2 ? "py-[34px]" : "py-[25px]"
              }  px-[30px]`}
            >
              <div className="flex items-center">
                <h3 className="text-[#223263] text-[20px] max-w-[200px] font-bold  flex items-center">
                  {text}
                </h3>
                {id == 2 ? (
                  <p className="text-[#40BFFF] font-bold text-[30px] ">
                    {amount}
                  </p>
                ) : null}
              </div>
              <img src={img} alt="" width={350} />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <p className="text-[#9098B1] text-[18px]">{oldPrice}</p>{" "}
                  <p className="text-[#FB7181] font-bold">{discount}</p>
                </div>
                {id != 2 ? (
                  <p className="text-[#40BFFF] font-bold text-[30px]">
                    {amount}
                  </p>
                ) : null}{" "}
              </div>
            </div>
          );
        })}
    </div>
  );
}
