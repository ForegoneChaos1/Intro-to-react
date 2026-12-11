import React, { useEffect, useState } from 'react'
import Nav from './navbar/nav'
import { ArrowLeftIcon } from '@phosphor-icons/react'
import { useNavigate, useParams } from 'react-router-dom'
import { getCountries } from './service/country'

const Country = () => {
    const navigate = useNavigate()
    const { id } = useParams()

    const [data, setData] = useState([])

    useEffect(() => {
        const fetchdata = async () => {
            const response = await getCountries()
            const country = response.filter((country) => country.name.toLowerCase() === id.toLowerCase())
            console.log(country)
            setData(country)
        }
        fetchdata()
    }, [])

    return (
        <main className="bg-backgroundlight dark:bg-blue-950">
            <Nav />
            <section id="countrydetails" className="h-[calc(100vh-70px)] mt-[70px] py-10 px-20 bg-backgroundlight dark:bg-blue-950 dark:text-white">

                <div>
                    <button onClick={() => navigate(-1)}
                        className="h-12 w-28 flex gap-1.5 items-center shadow-md rounded-md justify-center border border-gray-200 dark:border-0">
                        <ArrowLeftIcon />
                        Back</button>
                </div>

                <div className="h-[calc(100%-48px)] flex py-6 gap-[12%]">
                    <div className="w-[40%] h-[300px]">
                        <img id="countryimg" src={data[0]?.flags.png} className="h-full  w-full" alt="" />
                    </div>
                    <div className="w-[48%] h-full">
                        <h1 className="font-extrabold text-2xl mb-4">{data[0]?.name}</h1>
                        <div className="flex mb-10 gap-30">
                            <div className="flex flex-col gap-1.5">
                                <p><span className="font-semibold">Native Name:</span> {data[0]?.nativeName}</p>
                                <p><span className="font-semibold">Population:</span> {data[0]?.population.toLocaleString("en-US")}</p>
                                <p><span className="font-semibold">Region:</span> {data[0]?.region}</p>
                                <p><span className="font-semibold">Sub Region:</span> {data[0]?.subregion}</p>
                                <p><span className="font-semibold">Capital:</span> {data[0]?.capital}</p>
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <p><span className="font-semibold">Top Level Domain:</span> {data[0]?.topLevelDomain[0]}</p>
                                <p><span className="font-semibold">Currencies:</span> {data[0]?.currencies[0]?.name}</p>
                                <p className='font-semibold'>Languages:</p>
                                {data[0]?.languages.map(
                                    (language) => (<span className='font-normal'>{language?.name}</span>)

                                )}

                            </div>
                        </div>
                        {/* <div className="flex gap-8 ">
                            <p className="font-semibold">Border Countries:</p>
                            <div className="grid grid-cols-4 justify-center gap-2">
                                ${
                                    borderCountries.length
                                        ? borderCountries
                                            .map(
                                                (border) =>
                                                    `<span className="shadow-md border border-gray-200 rounded-sm px-3 flex items-center dark:border-0">${codeToNameMap[border] ?? border}</span>`,
                                            )
                                            .join("")
                                        : "None"
                                }
                            </div>
                        </div> */}
                    </div>
                </div>
            </section>
        </main>

    )
}

export default Country