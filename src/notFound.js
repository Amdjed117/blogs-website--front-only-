import { Link } from "react-router-dom/cjs/react-router-dom.min";
const notFound = () => {
    return ( 
        <div className="not-found">
            <h2>SORRY</h2>
            <p>404</p>
            <Link to="/">return to home page</Link>
        </div>
     );
}
 
export default notFound;