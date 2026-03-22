import { Link } from "react-router-dom";

function Sidebar(){
    return(
        <>
        <div className="">
            <nav>
                <Link to="/">Users</Link>
                <Link to="/posts">post</Link>
                <Link to="/albums">album</Link>
            </nav>
        </div>
        </>
    )
}
export default Sidebar;