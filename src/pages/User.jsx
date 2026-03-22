import { useState } from "react";
import useFetch from "../hook/useFetch";
import Searchbar from "../component/Searchbar";
import Cardgrid from "../component/Cardgrid";
import Pagination from "../component/Pagination";

function User(){
    const {data,loading}=useFetch("https://jsonplaceholder.typicode.com/users");
    const [search,setSearch]=useState("");
    const [page,setPage]=useState(1);

    const filtered=data.filter(t=>t.name.toLowerCase().includes(search.toLowerCase()));
    const paginate=filtered.slice((page-1)*6,page*6);
    if(loading)
        return <p>Loading...</p>
    return(
        <>
            <Searchbar search={search} setSearch={setSearch}/>
            <Cardgrid data={paginate} type="users"/>
            <Pagination page={page} setPage={setPage} total={Math.ceil(filtered.length/6)}/>
        </>
    )
}

export default User;