"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import CityWeatherCard from "@/components/CityWeatherCard";
import WeekForecast from "@/components/WeekForecast";
import Highlights from "@/components/Highlights";
import Calen_dar from "@/components/Calen_dar";
import CTA from "@/components/CTA";
import AddCityCard from "@/components/AddCityCard";

const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

const Dashboardpage = () => {
  const [inputCity, setInputCity] = useState(""); 
  const [city, setCity] = useState("Mumbai");      
  const [weatherData, setWeatherData] = useState(null);
  const [weeklyData, setWeeklyData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (cityName) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      if (data.cod !== 200) throw new Error(data.message);
      setWeatherData(data);
      setError("");
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchWeather(city);
  }, []); 

 
  const handleSearch = () => {
    if (inputCity.trim() !== "") {
      setCity(inputCity);
      fetchWeather(inputCity);
      setInputCity(""); 
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <motion.main
        className="flex-1 p-6 overflow-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <Header
          city={inputCity}
          setCity={setInputCity}
          onSearch={handleSearch}
        />

        {loading && (
          <div className="flex justify-center mt-10">
            <div className="animate-pulse p-6 bg-white rounded-lg shadow-md w-full max-w-md text-center">
              Loading...
            </div>
          </div>
        )}

        {error && (
          <p className="text-red-500 font-semibold mt-4 text-center">{error}</p>
        )}

        {weatherData && (
          <>
            <CityWeatherCard data={weatherData} />
            <WeekForecast
              city={city}
              weeklyData={weeklyData}
              setWeeklyData={setWeeklyData}
            />
            <Highlights data={weatherData} />
          </>
        )}
      </motion.main>

      <aside className="w-80 p-4 flex flex-col gap-4">
        <Calen_dar />
        <CTA />
        <AddCityCard setCity={setCity} />
      </aside>
    </div>
  );
};

export default Dashboardpage;
