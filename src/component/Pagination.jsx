function Pagination({page,setPage,total}){
    return(
        <>
        <div>
            <button onClick={()=>setPage(p=>Math.max(p-1,1))}>Prev</button>
            <span>Page:{page}</span>
            <button onClick={()=>setPage(p=>Math.min(p+1,total))} disabled={page>=total}>Next</button>
        </div>
        </>
    )
}
export default Pagination;