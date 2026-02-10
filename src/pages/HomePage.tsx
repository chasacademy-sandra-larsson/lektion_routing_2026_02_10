
import { Link } from "react-router"


export default function HomePage() {



    return (
        <>
           <h1>Welcome to Home Page</h1>
           {/* För att navigera mellan sidor använder man <Link to="/path"></Link>. Det går inte att använda <a></a> */}
           <Link to={"/dashboard"} className="text-blue-500">Take me to this site</Link>
        </>
    )

}