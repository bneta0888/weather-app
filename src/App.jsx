import { useState } from "react"

function App() {
  const [city, setCity] = useState("")
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const API_KEY = "20c22aa083773f206e6f3709768fb303"

  const getWeather = async () => {
    if (!city) return
    setLoading(true)
    setError("")
    setWeather(null)

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      )
      const data = await res.json()

      if (data.cod !== 200) {
        setError("City not found. Try again!")
      } else {
        setWeather(data)
      }
    } catch (err) {
      setError("Something went wrong. Check your internet.")
    }

    setLoading(false)
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #74ebd5, #ACB6E5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Arial"
    }}>
      <div style={{
        background: "white",
        borderRadius: "16px",
        padding: "2rem",
        width: "100%",
        maxWidth: "400px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
      }}>
        <h1 style={{ textAlign: "center", marginBottom: "1.5rem" }}>🌤️ Weather App</h1>

        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem" }}>
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && getWeather()}
            style={{
              flex: 1,
              padding: "0.7rem 1rem",
              borderRadius: "8px",
              border: "1px solid #ddd",
              fontSize: "1rem"
            }}
          />
          <button
            onClick={getWeather}
            style={{
              padding: "0.7rem 1.2rem",
              background: "#4a90e2",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "1rem"
            }}
          >
            Search
          </button>
        </div>

        {loading && <p style={{ textAlign: "center" }}>Loading...</p>}
        {error && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}

        {weather && (
          <div style={{ textAlign: "center" }}>
            <h2>{weather.name}, {weather.sys.country}</h2>
            <p style={{ fontSize: "4rem", margin: "0.5rem 0" }}>
              {Math.round(weather.main.temp)}°C
            </p>
            <p style={{ textTransform: "capitalize", color: "#555", fontSize: "1.2rem" }}>
              {weather.weather[0].description}
            </p>
            <div style={{ display: "flex", justifyContent: "space-around", marginTop: "1.5rem" }}>
              <div>
                <p style={{ fontWeight: "bold" }}>💧 Humidity</p>
                <p>{weather.main.humidity}%</p>
              </div>
              <div>
                <p style={{ fontWeight: "bold" }}>💨 Wind</p>
                <p>{weather.wind.speed} m/s</p>
              </div>
              <div>
                <p style={{ fontWeight: "bold" }}>🌡️ Feels Like</p>
                <p>{Math.round(weather.main.feels_like)}°C</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App