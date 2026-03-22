import Card from "./Card";

function Cardgrid({data,type}){
    return(
        <>
        {data.map(item=>(
            <Card key={item.id} type={type} item={item}/>
        ))}
        </>
    )
}

export default Cardgrid;