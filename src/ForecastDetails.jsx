import { useSelector } from "react-redux"

function ForecastDetails() {
    
   const {forecast, error} = useSelector(state=>state.weatherReducer)
  
  if(!forecast) return null
  if(error) return <p>{error}</p>

    return (
   <div className="card bg-neutral text-neutral-content w-96">
  <div className="card-body items-center text-center">
    <h2 className="card-title">4 Days Forecast</h2>
     {forecast.map((item, i) => {
          return <p key={i}>{item.dt_txt} - {(item.main.temp).toFixed(1)} °C</p>
          
     })}

  </div>
</div>
    )
}

export default ForecastDetails