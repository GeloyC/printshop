import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import AuthSessionWatcher from './components/AuthSessionWatcher'

import ClientLayout from './layouts/client.layout'
import Home from './pages/client/Home/Home' 
import AdminLayout from './layouts/admin.layout'
import ServiceClient from './pages/client/Service/ServiceClient'
import ServiceAdmin from './pages/admin/Services/ServiceAdmin'
import CreateService from './pages/admin/CreateService/CreateService'
import SelectedService from './pages/admin/SelectedService/SelectedService'
import Cart from './pages/client/Cart/Cart'
import OrderConfirmation from './pages/client/OrderConfirmation/OrderConfirmation'
import Orders from './pages/client/Orders/Orders'
import OrdersAdmin from './pages/admin/Orders/OrdersAdmin'
import OrderDetail from './pages/admin/Orders/OrderDetail'
import OrderItemDetail from './pages/client/OrderItemDetail/OrderItemDetail'
import Reviews from './pages/admin/Reviews/Reviews'

const router = createBrowserRouter([
    {
        element: <AuthSessionWatcher />,
        children: [
            {
                element: <ClientLayout />,
                children: [
                    { path: '/', element: <Home /> },
                    { path: '/service/:slug', element: <ServiceClient /> },
                    { path: '/cart', element: <Cart /> },
                    { path: '/order-confirmation', element: <OrderConfirmation /> },
                    { path: '/order', element: <Orders /> },
                    { path: '/order/:reference_number', element: <OrderItemDetail /> }
                ],
            },
            {
                element: <AdminLayout />, handle: { breadcrumb: 'Admin' },
                children: [
                    { path: '/admin/service', element: <ServiceAdmin />, handle: { breadcrumb: 'Service' } },
                    { path: '/admin/service/:slug', element: <SelectedService />, handle: { breadcrumb: 'Service details' } },
                    { path: '/admin/service/create', element: <CreateService />, handle: { breadcrumb: 'Create service' } },
                    { path: '/admin/orders', element: <OrdersAdmin />, handle: { breadcrumb: 'Orders' } },
                    { path: '/admin/orders/:reference_number', element: <OrderDetail />, handle: { breadcrumb: 'Order details' } },
                    { path: '/admin/reviews', element: <Reviews />, handle: { breadcrumb: 'Reviews' } }
                ],
            },
        ]
    }
]);



function App() {
    return <RouterProvider router={router}/>
}

export default App
