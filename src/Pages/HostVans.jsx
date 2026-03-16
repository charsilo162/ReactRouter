import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

export const HostVans = () =>{
    const [vans,setVans] = useState([]);
    useEffect(() =>{
        fetch("/api/host/vans")
        .then((resp)=> resp.json())
        .then((data)=> setVans(data.vans))
    },[])
    const details = vans.map((van)=>{
        return(
            <Link to={`/host/van/${van.id}`}>
    <div key={van.id} className="flex items-center bg-gray-100 p-4 rounded-lg space-x-4">
        <img src={van.imageUrl} className="w-20 h-20 rounded object-cover"/>

        <div>
        <p className="font-semibold">{van.name}</p>
        <p className="text-sm text-gray-500">{`$${van.price}/day`}</p>
        </div>

        </div>
        </Link>
        )
        })
    return(
 <>
<div className="px-8 flex-1">
<h2 className="text-2xl font-bold mb-6">Your listed vans</h2>

<div className="space-y-5">
{vans.length > 0 ? (details) : (<p>Is Loading .....</p>)}


</div>

</div>



</>
    )
}