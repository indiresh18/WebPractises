
import { useState } from "react";
import Weather from "./components/Weather.jsx";
import "./App.css";

function App() {
    const [city, setCity] = useState("");
    const [data, setData] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

    async function searchWeather() {
        if (!city.trim()) {
            setError("Please enter a city name!");
            return;
        }

        console.log("Searching for:", city);

        setLoading(true);
        setError("");
        setData(null);

        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.trim())}&appid=${API_KEY}&units=metric`;

            const response = await fetch(url);
            const result = await response.json();

            console.log("API Response:", result);

            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error("Invalid API key or key not activated yet.");
                }

                if (response.status === 404) {
                    throw new Error("City not found. Try another city.");
                }

                if (response.status === 429) {
                    throw new Error("API request limit reached.");
                }

                throw new Error(result.message || "Something went wrong.");
            }

            setData(result);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="container">

            <h1>Weather App 🌤️</h1>

            <div className="search">

                <input
                    type="text"
                    placeholder="Enter city name..."
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            searchWeather();
                        }
                    }}
                />

                <button
                    type="button"
                    onClick={searchWeather}
                    disabled={loading}
                >
                    {loading ? "Loading..." : "Search"}
                </button>

            </div>

            {error && <p className="error">{error}</p>}

            {data && <Weather data={data} />}

        </div>
    );
}

export default App;
