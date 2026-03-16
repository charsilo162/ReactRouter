import { useEffect, useState } from "react"
import { Link, NavLink, Outlet, useParams } from "react-router-dom"

export default function HostVanDetailLayout() {
  const {id} = useParams()
  //console.log(id)
  const [currentvan,setCurrentvan] = useState('')
  useEffect(()=>{
fetch(`/api/host/vans/${id}`)
    .then(resp => resp.json())
    .then(data => setCurrentvan(data.vans))
        },[])
    //console.log(currentvan);
  return (
    <div className="px-8 py-6">

      {/* Back link */}
      <Link to=".." relative="path" className="text-sm underline flex items-center mb-6">
        ← Back to all vans
      </Link>

      {/* Card */}
      <div className="bg-gray-100 p-6 rounded-lg">

        {/* Top section */}
        <div className="flex gap-6 mb-6">
          <img
            src={currentvan.imageUrl}
            className="w-28 h-28 object-cover rounded"
          />

          <div>
            <span className="bg-orange-400 text-white text-xs px-2 py-1 rounded">
              {currentvan.type}
            </span>

            <h2 className="text-2xl font-bold mt-2">
              {currentvan.name}
            </h2>

            <p className="text-sm font-semibold">$60/day</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 text-sm font-semibold mb-6">
          <NavLink  to="." end className={({isActive})=> isActive ? "font-semibold underline" : ""}>
            Details
          </NavLink>

          <NavLink to="pricing" className={({isActive})=> isActive ? "font-semibold underline" : ""}>
            Pricing
          </NavLink>

          <NavLink to="photos" className={({isActive})=> isActive ? "font-semibold underline" : ""}>
            Photos
          </NavLink>
        </div>

        {/* Nested content */}
        <Outlet context={{currentvan}}/>

      </div>
    </div>
  )
}