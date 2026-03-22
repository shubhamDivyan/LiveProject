import Cardgrid from "../component/Cardgrid";
import Pagination from "../component/Pagination";
import Searchbar from "../component/Searchbar";
import useFetch from "../hook/useFetch";
import { useState } from "react";

function Post() {
  const { data, loading } = useFetch(
    "https://jsonplaceholder.typicode.com/posts",
  );
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [userId,setUserId]=useState("")

  const filtered = data.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()) && (userId?p.userId==userId:true)
  );
  const paginate = filtered.slice((page - 1) * 6, page * 6);

  if (loading) return <p>Loading...</p>;
  return (
    <>
      <Searchbar search={search} setSearch={setSearch} />
      <Cardgrid data={paginate} type="post" />
      <Pagination
        page={page}
        setPage={setPage}
        total={Math.ceil(filtered.length / 6)}
      />
    </>
  );
}

export default Post;
