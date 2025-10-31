import {createBrowserRouter} from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/Contact"

const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Home/>
    },
    {
        path: "/contact",
        element: <Contact />
    },
    {
        path: "/about",
        element: <About/>
    }
])

export default myRouter