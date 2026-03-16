import {NavLink, Outlet } from "react-router-dom"

export const HostLayout
 = () => {
    return (
        <>
        <nav>
        <div className="px-8 flex space-x-6 text-sm mb-6 pt-6">
        <NavLink end to={"/host"}  className={({isActive}) => isActive ? "font-semibold underline" : ""}>Dashboard</NavLink>
        <NavLink to={"income"} className={({isActive}) => isActive ? "font-semibold underline" : ""}>Income</NavLink>
        <NavLink to={"van"} className={({isActive}) => isActive ? "font-semibold underline" : ""}>Van</NavLink>
        <NavLink to={"reviews"}className={({isActive}) => isActive ? "font-semibold underline" : ""}>Reviews</NavLink>
      </div>

        </nav>
        <Outlet/>
  </>
    );
}

