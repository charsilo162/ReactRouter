import { useOutletContext } from "react-router-dom"

export default function HostVanPhotos() {
    const {currentvan} = useOutletContext()
  return (
    <img
      src={currentvan.imageUrl}
      className="w-40 rounded-lg"
    />
  )
}