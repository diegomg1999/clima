import styles from "./App.module.css"
import Form from './Components/form/Form'
import Spinner from "./Components/spinner/Spinner"
import WeatherDetail from "./Components/weatherDetail/WeatherDetail"
import useWeather from "./Hooks/useWeather"
import Alert from "./Components/alert/Alert"

function App() {

  const { weather, fetchWeather, hasWeatherData, loading, notFound } = useWeather()


  return (
    <>
      <h1 className={styles.title} >Buscador de clima</h1>

      <div className={styles.container} >
        <Form 
          fetchWeather={fetchWeather}
        />

        {loading && <Spinner />}
        {hasWeatherData && <WeatherDetail 
        weather={weather}
        />
        }
        {notFound && <Alert>Ciudad no encontrada</Alert>}
      </div>
    </>
  )
}

export default App
