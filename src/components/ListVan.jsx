import { useEffect, useState } from "react"
import { data } from "react-router-dom";

export const ListVan = () => {
    const [vans, setVans] = useState([]);
    useEffect(() => {
        fetch("/api/vans")
            .then(res => res.json())
            .then(data => setVans(data.vans))
    }, [])

    return (

        <div className="px-8 py-8 flex-1">

            <div className="flex justify-between mb-6">
                <h2 className="font-bold text-lg">Your listed vans</h2>
                <a className="text-sm">View all</a>
            </div>

            <div className="space-y-4">

                {vans.map((vand) => {
                    return (
                        <div className="flex items-center justify-between bg-gray-100 p-4 rounded-lg">
                            <div className="flex items-center space-x-4">
                                <img src={vand.imageUrl} className="w-16 h-16 rounded object-cover" />

                                <div>
                                    <p className="font-semibold">{vand.name}</p>
                                    <p className="text-sm text-gray-500">${vand.price}/day</p>
                                </div>
                            </div>

                            <a className="text-sm font-semibold">Edit</a>
                        </div>
                    )

                }
                )}

            </div>
        </div>
    )
}