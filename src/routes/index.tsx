import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '../components/Layout'
import Home from '../pages/Home'
import VideoDetail from '../pages/VideoDetail'
import VideoForm from '../pages/VideoForm'
import Channel from '../pages/Channel'
import Categories from '../pages/Categories'
import Profile from '../pages/Profile'
import NotFound from '../pages/NotFound'

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/videos/:id', element: <VideoDetail /> },
      { path: '/videos/:id/editar', element: <VideoForm /> },
      { path: '/subir', element: <VideoForm /> },
      { path: '/canales/:id', element: <Channel /> },
      { path: '/categorias', element: <Categories /> },
      { path: '/perfil', element: <Profile /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
