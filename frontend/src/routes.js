import Users from './Pages/Users/Users'
import Comments from './Pages/Comments/Comments'
import Offs from './Pages/Offs/Offs'
import Orders from './Pages/Orders/Orders'
import Products from './Pages/Products/Products';
import AddNewProducts from './Pages/AddNewProducts/AddNewProducts';
import LandingPage from './Pages/LandingPage/LandingPage';

const routes = [
    {path:"/",element:<LandingPage/>},
    {path:"/products",element:<Products/>},
    {path:"/comments",element:<Comments/>},
    {path:"/users",element:<Users/>},
    {path:"/orders",element:<Orders/>},
    {path:"/offs",element:<Offs/>},
    {path:"/addnewproducts", element:<AddNewProducts/>},
]

export default routes;