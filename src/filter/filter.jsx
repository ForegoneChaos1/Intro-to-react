import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import React from 'react'

const Filter = () => {
  return (
    <div>
        <div className=" flex justify-between items-center">
            <div className="relative w-[300px] h-10 shadow-sm bg-elementlight">
                <MagnifyingGlassIcon size={16} className="absolute top-1/2 left-4 -translate-y-1/2 dark:text-white" />
                <input type="text" className="shadow-sm w-full h-full rounded-sm pl-10 text-sm dark:bg-blue-900 dark:text-white"
                    placeholder="Search for a country..." id="search-input" />
            </div>
            <div className="h-10">
                <select defaultValue={''} name="region" id="region-select"
                    className="h-full text-sm p-2.5 w-[160px] shadow-sm border-none outline-none focus:ring-0 bg-transparent dark:bg-blue-900 dark:text-white">
                    <option value="" disabled selected hidden>Filter by Region</option>
                    <option value="Africa">Africa</option>
                    <option value="Americas">Americas</option>
                    <option value="Asia">Asia</option>
                    <option value="Europe">Europe</option>
                    <option value="Oceania">Oceania</option>
                </select>
            </div>
        </div>
    </div>
  )
}

export default Filter