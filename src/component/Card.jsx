function Card({item,type}){
    return(
        <>
            <div>
                <h3>{type==="users"?item.name:item.title}</h3>
                {type==="users" && <p>{item.address.city}</p>}
                {type!=="users" && <p>User_id:{item.userId}</p>}
            </div>
        </>
    )
}

export default Card;