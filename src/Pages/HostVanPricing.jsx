import { useOutletContext } from "react-router-dom"

export default function HostVanPricing() {
  const {currentvan} = useOutletContext()
  //console.log(currentvan);
  return (
    <div className="text-2xl font-bold">
      ${currentvan.price}<span className="text-sm text-gray-500">/day</span>
    </div>
  )
}