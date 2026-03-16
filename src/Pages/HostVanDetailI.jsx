import { useOutletContext } from "react-router-dom"

export default function HostVanDetailI() {
  const {currentvan} = useOutletContext()
  return (
    <div className="space-y-3 text-sm">

      <p>
        <span className="font-bold">Name:</span>{currentvan.name}
      </p>

      <p>
        <span className="font-bold">Category:</span> {currentvan.type}
      </p>

      <p>
        <span className="font-bold">Description:</span> {currentvan.description}
      </p>

      <p>
        <span className="font-bold">Visibility:</span> Public
      </p>

    </div>
  )
}