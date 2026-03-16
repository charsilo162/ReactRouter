import { ListVan } from "../../components/ListVan";

export const Dashboard = () => {
  return (
  
      <>
      {/* Welcome Card */}
      <div className="bg-[#E4C8A3] px-8 py-10 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold mb-2">Welcome!</h2>
          <p className="text-sm">
            Income last <span className="underline">30 days</span>
          </p>
          <p className="text-4xl font-bold mt-2">$2,260</p>
        </div>

        <a className="text-sm font-semibold">Details</a>
      </div>

      {/* Review Score */}
      <div className="bg-[#F1D2AE] px-8 py-6 flex justify-between items-center">
        <p className="font-semibold">
          Review score <span className="text-orange-500">★</span> 5.0/5
        </p>

        <a className="text-sm font-semibold">Details</a>
      </div>

      {/* Vans */}
    <ListVan />

    </>
  );
};