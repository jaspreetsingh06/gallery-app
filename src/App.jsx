
import axios from 'axios'
import { useEffect, useState } from 'react'


const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserData(response.data)
  }

  useEffect(function () {
    getData()
  }, [index])

  let printUserData = <h3 className='text-gray-400 font-bold absolute top-1/2 left-1/2  translate-x-1/2  translate-y-1/2 '>Loading...</h3>

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {

      return <div key={idx}>
        <a href={elem.url} target='_blank'>
          <div className=' overflow-hidden w-70 h-60 rounded-2xl  '>
            <img className='h-full w-full' src={elem.download_url} alt="" />
          </div>
          <h2 className='font-bold text-lg'>{elem.author}</h2>
        </a>
      </div>
    })

  }

  return (
    <div className='h-screen bg-black overflow-auto text-white p-5'>
      
        <div className='flex flex-wrap gap-5 h-[80%]'>
          {printUserData}
        </div>
        <div className='flex gap-10 justify-center items-center mt-10'>
          <button onClick={() => {
            if (index > 1) {
              setIndex(index - 1)
              setUserData([])
            }

          }} className='bg-amber-500 text-black rounded px-5 py-2 font-bold text-lg active:scale-95 cursor-pointer '>Prev</button>
          <h2 className='text-gray-400 font-bold'>Page {index}</h2>
          <button onClick={() => {
            setIndex(index + 1)
            setUserData([])
          }} className='bg-amber-500 text-black rounded px-5 py-2 font-bold text-lg active:scale-95 cursor-pointer'>Next</button>
        </div>
      </div>

  

  )
}

export default App