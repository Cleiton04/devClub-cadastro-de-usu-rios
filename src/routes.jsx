import { createBrowserRouter } from "react-router-dom";
import Home from './pages/home';
import ListUsers from './listersUsers';


const router = createBrowserRouter([
{


path:'/',
element:<Home/>


},
{
path:'/lista-de-usuários',
element:<ListUsers/>

}



])

export default router

