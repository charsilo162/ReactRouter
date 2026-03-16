import { Link, useLocation, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import { use, useEffect, useState } from "react";
export const VanDetail = () => {
    const {id} = useParams();
    const location = useLocation()
    const [item, setItem] = useState(null)
     console.log(location)
    useEffect(() => {
        fetch(`/api/vans/${id}`)
            .then(res => res.json())
            .then(data => setItem(data.vans))
    }, [id])
    const search = location.state?.search || "";
     const type = location.state?.type || "all vans!";
    // {console.log(item.imageUrl)}
    return (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Link to={`..${search}`} relative="path" className="inline-flex items-center text-teal-600 hover:text-teal-800 mb-8">
                ← Back to {type}
            </Link>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                {item ? <div className="md:flex">
                    <div className="md:w-3/5">
                        <img
                            src={item.imageUrl}
                            alt="Modest Explorer van by the sea"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="p-8 md:p-12 md:w-2/5 flex flex-col">
                        <span className="inline-block px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-medium w-fit mb-4">Simple</span>

                        <h1 className="text-4xl font-bold mb-4">{item.name}</h1>

                        <div className="text-4xl font-bold text-teal-700 mb-6">
                            $60<span className="text-xl font-normal text-gray-600">/day</span>
                        </div>

                        <p className="text-lg text-gray-700 leading-relaxed mb-8">
                           {item.description}
                        </p>

                        <a href="#"
                            className="mt-auto bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg py-5 px-10 rounded-xl text-center transition block">
                            Rent this van →
                        </a>
                    </div>
                </div> : <h2>Loading ........</h2>}
            </div>
        </main>
    )
}