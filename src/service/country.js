
export const getCountries = async () => {
const response =await  fetch('/data.json') 
const data = await response.json()
return data;
}
