import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchWeather } from './store/actions/weatherAction'
import Search from './component/Search'
import CurrentWeather from './component/CurrentWeather'
import ForecastDetails from './ForecastDetails'

function App() {
  
  const city = useSelector(state => state.weatherReducer.city)
  console.log(city);
  
  const dispatch = useDispatch()

useEffect(() => {
    dispatch(fetchWeather(city))
}, [])

  return (
    <>
    <div className='p-10 flex flex-col justify-center items-center gap-7'>
      <div className='sticky z-10 bg-base-100 flex items-center flex-col'>
        <h1 className='text-3xl mb-7 font-semibold'>Weather Dashboard</h1>
     <Search />
     </div>
     <CurrentWeather />
     <ForecastDetails />
     </div>

    </>
  )
}

export default App
