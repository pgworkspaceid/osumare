function ServiceCard({data}) {

    return(
        <div className="flex flex-col items-center gap-4 px-2 md:px-12">
            <img src={data?.image} />
            <p className="font-bold md:text-xl">{data?.title}</p>
            <p className="text-sm text-center font-light">{data?.description}</p>
        </div>
    )
}

export default ServiceCard;