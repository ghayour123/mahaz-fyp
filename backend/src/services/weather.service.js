const axios = require('axios');

const getWeather = async (lat, lon) => {
  if (!process.env.OPENWEATHER_API_KEY) {
    return {
      temp: 18,
      conditions: 'Partly Cloudy',
      humidity: 65,
      windSpeed: 12,
      icon: '02d',
    };
  }

  try {
    const response = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params: {
        lat,
        lon,
        appid: process.env.OPENWEATHER_API_KEY,
        units: 'metric',
      },
    });

    return {
      temp: Math.round(response.data.main.temp),
      conditions: response.data.weather[0].main,
      humidity: response.data.main.humidity,
      windSpeed: response.data.wind.speed,
      icon: response.data.weather[0].icon,
    };
  } catch (error) {
    return {
      temp: 18,
      conditions: 'Partly Cloudy',
      humidity: 65,
      windSpeed: 12,
      icon: '02d',
    };
  }
};

module.exports = { getWeather };
