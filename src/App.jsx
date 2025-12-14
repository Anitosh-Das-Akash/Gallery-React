import Card from './Component/Card'
import { useEffect, useState } from 'react'
import axios from 'axios'

import './App.css'

function App() {
  const [userData, setUserData] = useState([])

  const[index,setIndex]=useState(1);

  const getData=async()=>{

    const response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`);

    setUserData(response.data)
    console.log(response.data);
  }

  useEffect(function(){
    getData()
  },[index])


  let printUserData= <h3 className='text-xs text-gray-900 absolute top-1/2 left-1/2 -translate-y-1/2'>Loading...</h3>

  if(userData.length>0){
    printUserData=userData.map(function(elem,idx){
      return <Card elem={elem} key={idx}/>
    })
  }
  return (
    <>
          <div className=' text-white h-screen p-4 overflow-auto'>

            <h1 className='text-black text-6xl'>{index}</h1>

          
          <div className='flex flex-wrap gap-4 p-2'>
            {printUserData}
          </div>

          <div className='flex justify-center items-center p-4 gap-6'>
            <button
            
            style={{opacity:index==1?0.5:1}}
            onClick={()=>{

              if(index>1){



                setUserData([]);
                setIndex(index-1);

              }
              
            }}
            className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'>Prev</button>
            <button 
            onClick={()=>{
              setIndex(index+1);
              setUserData([]);
            }}
            className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'>Next</button>

          </div>


          </div>
    </>
  )
}

export default App
