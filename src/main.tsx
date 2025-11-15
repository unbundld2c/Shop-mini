import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import {MinisRouter} from '@shopify/shop-minis-react'
import {Routes, Route} from 'react-router'

import {App} from './App'
import WishlistSelection from './pages/WishlistSelection'
import RegistryDetailsForm from './pages/RegistryDetailsForm'
import ShareRegistry from './pages/ShareRegistry'
import MyRegistries from './pages/MyRegistries'
import RegistryDetail from './pages/RegistryDetail'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MinisRouter viewTransitions>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/create" element={<WishlistSelection />} />
        <Route path="/details" element={<RegistryDetailsForm />} />
        <Route path="/share" element={<ShareRegistry />} />
        <Route path="/registries" element={<MyRegistries />} />
        <Route path="/detail" element={<RegistryDetail />} />
      </Routes>
    </MinisRouter>
  </StrictMode>
)
