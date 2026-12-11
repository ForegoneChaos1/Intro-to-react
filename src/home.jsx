import React, { useEffect, useState } from 'react'
import Nav from './navbar/nav'
import Filter from './filter/filter'
import Card from './card/card'
import { getCountries } from './service/country'

const Home = () => {
    
    const [data, setData] = useState([])
    
    useEffect(()=>{
    const fetchData = async () => {
    const response = await getCountries()
    setData(response)
    }
    fetchData()
    }, [])

  return (
   <div className="App">
        <main  className="bg-backgroundlight dark:bg-blue-950">

          <Nav />
          <section className="h-[calc(100vh-70px)] mt-[70px] py-10 px-20">
            <Filter /> 
            <div className="mt-10 grid grid-cols-4 gap-16" id="countriesdisplay">
              {
                data.map((item, ind)=> (<Card data={item} key={ind} />))
              }

            </div>
          </section>
        </main>
      </div>
  )
}

export default Home