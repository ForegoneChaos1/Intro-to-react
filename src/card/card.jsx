import React from 'react'
import { Link } from 'react-router-dom'

const Card = ({data}) => {
  return (
    <div>
        <div className="shadow-md rounded-sm dark:text-white dark:bg-blue-900">
            <figure className="h-40">
            <Link to={`/country/${data.name}`}>
                <img src={data.flags.png} className='rounded-t-sm h-full w-full' alt={data.name} />
            </Link>
            </figure>
            <div className=" p-4">
                <h2 className="font-extrabold mb-2">{data.name}</h2>
                <p><span className="font-bold">Population:</span> {data?.population.toLocaleString("en-US")}</p>
                <p><span className="font-bold">Region:</span> {data.region}</p>
                <p><span className="font-bold">Capital:</span> {data.capital}</p>
            </div>
        </div> 
    </div>
  )
}

export default Card