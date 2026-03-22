import { useState } from "react";
import useFetch from "../hook/useFetch";
import Searchbar from "../component/Searchbar";
import Cardgrid from "../component/Cardgrid";
import Pagination from "../component/Pagination";

function Album(){
    const {data,loading}=useFetch("https://jsonplaceholder.typicode.com/albums")
    const [search,setSearch]=useState("");
    const [page,setPage]=useState(1);

    const filtered=data.filter(a=>a.title.toLowerCase().includes(search.toLowerCase()));
    const paginate=filtered.slice((page-1)*6,page*6);
    if(loading)
        return <p>Loading...</p>
    return(
        <>
            <Searchbar search={search} setSearch={setSearch}/>
            <Cardgrid data={paginate} type="album"/>
            <Pagination page={page} setPage={setPage} total={Math.ceil(filtered.length/6)}/>
        </>
    )
}
export default Album;