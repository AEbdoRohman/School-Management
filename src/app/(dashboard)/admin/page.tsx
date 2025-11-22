import CountChart from "@/components/CountChart";
import UserCart from "@/components/UserCart";

export default function Adminpage() {
  return (
    <div className="p-4 flex gap-4 flex-col md:flex-row">
      <div className="w-full md:w-2/3 space-y-4">
        <UserCart />
        <div className="flex gap-4 flex-col lg:flex-row">
          <div className="w-full lg:w-1/3 ">
            <CountChart />
          </div>
          <div className="w-full lg:w-2/3">chart</div>
        </div>
      </div>
      <div className="w-full md:w-1/3 bg-amber-300">ali</div>
    </div>
  );
}
