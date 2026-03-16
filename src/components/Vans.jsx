import { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { Link, useSearchParams } from "react-router-dom";
export const Vans = () => {
    const [searchparams,setSearchparams] = useSearchParams()
    const typefilter = searchparams.get("type")
    const [vans, setVans] = useState([]);
    useEffect(() => {
        fetch("/api/vans")
            .then(res => res.json())
            .then(data => setVans(data.vans))
    }, [])
    const displayvan = typefilter ? vans.filter((van) => van.type === typefilter) : vans
    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Explore our van options</h1>

            {/* <!-- Filters --> */}
            <div className="flex flex-wrap justify-center gap-3 mt-8 mb-12">
                <button onClick={()=>setSearchparams({type:'simple'})} className="px-6 py-2 bg-teal-100 text-teal-800 rounded-full font-medium hover:bg-teal-200 transition">Simple</button>
                <button onClick={()=>setSearchparams({type:'luxury'})} className="px-6 py-2 bg-purple-100 text-purple-800 rounded-full font-medium hover:bg-purple-200 transition">Luxury</button>
                <button onClick={()=>setSearchparams({type:'rugged'})} className="px-6 py-2 bg-amber-100 text-amber-800 rounded-full font-medium hover:bg-amber-200 transition">Rugged</button>
                {typefilter && (<button onClick={()=>setSearchparams({})} className="px-6 py-2 bg-gray-200 text-gray-700 rounded-full font-medium hover:bg-gray-300 transition">Clear filters</button>)}
            </div>

            {/* <!-- Vans Grid --> */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                {/* <!-- Card 1 --> */}
                {displayvan.map((item) => {
                    return (

                      
                <div key={item.id}>
                        < Link to={`/vans/${item.id}`} state={{search:`?${searchparams.toString()}`,type:typefilter}}  className = "group block bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition" >
                    <div className="aspect-[4/3] relative">
                        <img src={item.imageUrl}
                            alt="Modest Explorer" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    </div>
                    <div className="p-5">
                        <h3 className="text-xl font-bold">{item.name}</h3>
                        <div className="flex items-center justify-between mt-2">
                            <span className="inline-block px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-sm font-medium">{item.type}</span>
                            <span className="text-xl font-bold">${item.price}<span className="text-base font-normal">/day</span></span>
                        </div>
                    </div>
                </Link>
               
                </div>
            )
                })}


          
        </div>
        </main >

    )
}