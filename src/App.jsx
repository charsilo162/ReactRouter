import { Route, Routes } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Home } from './Pages/Home';
import { Vans } from './components/Vans';
import { VanDetail } from './components/VanDetail';
import { Income } from './Pages/Host/Income';
import { Dashboard } from './Pages/Host/Dashboard';
import { Layout } from './components/Layout';
import {HostLayout } from './components/HostLayout';
import { Reviews } from './Pages/Host/Reviews';
import HostVanDetailLayout from './components/HostVanDetailLayout';
import HostVanDetailI from './Pages/HostVanDetailI';
import { HostVans } from './Pages/HostVans';
import HostVanPricing from './Pages/HostVanPricing';
import HostVanPhotos from './Pages/HostVanPhotos';
import { Page404 } from './Pages/Page404';

function App() {


  return (
<div>

  <div className="min-h-screen bg-[#E9E4DD] flex flex-col">

<Routes>
  <Route element={<Layout/>}>
  <Route path="/" element={<Home />} />
  <Route path="*" element={<Page404 />} />
  <Route path="/vans" element={<Vans />} />
  <Route path="vans/:id" element={<VanDetail />} />

  <Route path="/host" element={<HostLayout />} >
  <Route index element={<Dashboard />} />
  <Route path="income" element={<Income />} />
  <Route path="reviews" element={<Reviews />} />
  <Route path="van" element={<HostVans />} />
  <Route path="van/:id" element={<HostVanDetailLayout/>}>
  <Route index element={<HostVanDetailI />} />
  <Route path="pricing" element={<HostVanPricing />} />
  <Route path="photos" element={<HostVanPhotos />} />
  </Route>
  </Route>
  </Route>
</Routes>
</div>

</div>
   
  )
}

export default App
