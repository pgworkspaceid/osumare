function AdvantageCard({data}){

    return(
        <div className="flex gap-4 items-center">
            <img src={data?.image}/>
            <p>{data?.description}</p>
        </div>
    )
}

export default AdvantageCard;