import like from "../assets/mobileimages/like.svg";
import notification from "../assets/mobileimages/notification.svg";
import search from "../assets/Images/search-icon.svg";

export default function MobileHeader() {

  return (
    <div className="flex items-center gap-4">
      <div className="border border-[#EBF0FF] flex items-center gap-2 px-4 py-3 rounded-[5px] my-4 w-full">
        <img src={search} alt="" />
        <input
          type="text"
          className="focus:outline-none"
          placeholder="Search Product"
        />
      </div>
      <img src={like} alt="" />
      <img src={notification} alt="" />
    </div>
  );
}
