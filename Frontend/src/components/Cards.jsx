import React from "react";

function Cards({ item }) {
  return (
    <>
      <div className="mt-4 my-3 p-3">
        <div className="card bg-base-100 shadow-xl hover:scale-105 duration-200 dark:bg-slate-900 dark:text-white dark:border h-full flex flex-col">
          <figure className="h-64 md:h-72 overflow-hidden rounded-t-lg">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          </figure>
          <div className="card-body flex-1 flex flex-col justify-between">
            <div>
              <h2 className="card-title flex items-center justify-between">
                <span>{item.name}</span>
                <div className="badge badge-secondary ml-2">{item.category}</div>
              </h2>
              <p className="mt-2 text-sm">{item.title}</p>
            </div>
            <div className="card-actions justify-between items-end mt-4">
              <div className="flex items-center gap-3">
                {item.price === 0 ? (
                  <div className="badge badge-success">Free</div>
                ) : (
                  <div className="flex items-baseline gap-2">
                    {item.mrp && item.mrp > item.price ? (
                      <span className="text-sm line-through opacity-60">${item.mrp}</span>
                    ) : null}
                    <span className="font-semibold">${item.price}</span>
                  </div>
                )}
              </div>
              <div className=" cursor-pointer px-3 py-1 rounded-full border-[2px] hover:bg-pink-500 hover:text-white duration-200">
                Buy Now
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cards;
