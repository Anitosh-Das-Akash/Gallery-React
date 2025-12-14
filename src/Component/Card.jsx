const Card=(props)=>{
    return(
        <div>
            <a href={props.elem.url}>

         <div>
        <div className='h-40 w-44 bg-black overflow-hidden'>
        <img className='h-full w-full object-cover' src={props.elem.download_url} alt="" />
      </div>
      <h2 className='font-bold text-md text-black'>{props.elem.author}</h2>
      </div>
      </a>
      
        </div>
    )
}
export default Card;