function Weather({ data }) {
    if (!data) return null;

    return (
        <div className="weather">
            <h2>{data.name}, {data.sys.country}</h2>

            <img
                src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
                alt="Weather"
            />

            <h1>{Math.round(data.main.temp)}°C</h1>

            <h3>{data.weather[0].description}</h3>

            <p>Feels like: {Math.round(data.main.feels_like)}°C</p>
            <p>Humidity: {data.main.humidity}%</p>
            <p>Wind speed: {data.wind.speed} m/s</p>
        </div>
    );
}

export default Weather;