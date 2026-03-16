import React from "react";

export const Income = () => {

  const bars = [
    { month: "Ju", height: "90%", color: "#FFEAD0" },
    { month: "Au", height: "60%", color: "#FFEAD0" },
    { month: "Se", height: "30%", color: "#FFEAD0" },
    { month: "Oc", height: "45%", color: "#FFEAD0" },
    { month: "No", height: "35%", color: "#FF8C38" },
    { month: "De", height: "10%", color: "#FF8C38" },
  ];

  return (
    <>
      <main className="max-w-md mx-auto p-4">

        {/* Income Section */}
        <section>
          <h2 className="text-2xl font-bold">Income</h2>
          <p className="text-sm text-gray-600">Last 30 days</p>
          <p className="text-4xl font-bold">$2,260</p>
        </section>

        {/* Chart */}
        <section className="mt-6 relative">

          <div className="relative h-40 flex items-end justify-between pl-8">

            {/* Y Axis */}
            <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500">
              <span>$5k</span>
              <span>$4k</span>
              <span>$3k</span>
              <span>$2k</span>
              <span>$1k</span>
              <span>$0</span>
            </div>

            {/* Bars */}
            {bars.map((bar, index) => (
              <div key={index} className="flex flex-col items-center w-1/6">

                <div
                  className="w-6 rounded-t"
                  style={{
                    height: bar.height,
                    backgroundColor: bar.color
                  }}
                ></div>

                <span className="text-xs text-gray-500 mt-1">
                  {bar.month}
                </span>

              </div>
            ))}

          </div>

          {/* Grid Lines */}
          <div className="absolute left-0 top-0 w-full h-40 pointer-events-none">

            <div
              className="border-t border-dashed border-gray-200 absolute w-full"
              style={{ top: "20%" }}
            ></div>

            <div
              className="border-t border-dashed border-gray-200 absolute w-full"
              style={{ top: "40%" }}
            ></div>

            <div
              className="border-t border-dashed border-gray-200 absolute w-full"
              style={{ top: "60%" }}
            ></div>

            <div
              className="border-t border-dashed border-gray-200 absolute w-full"
              style={{ top: "80%" }}
            ></div>

          </div>

        </section>

        {/* Transactions */}
        <section className="mt-8">

          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-bold">
              Your transactions (3)
            </h3>

            <p className="text-sm text-gray-600">
              Last 30 days
            </p>
          </div>

          <div className="space-y-2">

            <div className="bg-white rounded-md p-4 flex justify-between items-center shadow-sm">
              <p className="text-2xl font-bold">$720</p>
              <p className="text-sm text-gray-600">1/12/22</p>
            </div>

            <div className="bg-white rounded-md p-4 flex justify-between items-center shadow-sm">
              <p className="text-2xl font-bold">$560</p>
              <p className="text-sm text-gray-600">10/11/22</p>
            </div>

            <div className="bg-white rounded-md p-4 flex justify-between items-center shadow-sm">
              <p className="text-2xl font-bold">$980</p>
              <p className="text-sm text-gray-600">23/11/22</p>
            </div>

          </div>

        </section>

      </main>
    </>
  );
};