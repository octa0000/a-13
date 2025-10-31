import { createBrowserRouter } from "react-router-dom"
import Home from "./pages/Home"
import Service from "./pages/Service"
import Profile from "./pages/Profile"
import Notfoud from "./pages/Notfound"
import Layout from "./components/Layout/Layout"
import Accout from "./pages/Accout"
import Contact from "./pages/Contact"
import Detail from "./pages/Detail"
const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "",
                element: <Home />
            },
            {
                path: "service",
                element: <Service />
            },
            {
                path: "profile",
                element: <Profile />,
                children: [
                    {
                        path: "contact",
                        element: <Contact />
                    },
                    {
                        path: "accout",
                        element: <Accout />
                    }
                ]
            },
            {
                path: "*",
                element: <Notfoud />
            },
            {
                path: "detail/:id",
                element: <Detail/>
            }
        ]
    },

])

export default myRouter