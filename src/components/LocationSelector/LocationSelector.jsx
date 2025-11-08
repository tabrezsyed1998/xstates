// src/components/LocationSelector/LocationSelector.jsx

import React, { useEffect, useState } from "react";
import styles from "./LocationSelector.module.css";
import {
  fetchCountries,
  fetchStates,
  fetchCities,
} from "../../api/locationApi";

const LocationSelector = () => {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  // Load countries on mount
  useEffect(() => {
    const loadCountries = async () => {
      try {
        const data = await fetchCountries();
        setCountries(data);
      } catch (error) {
        console.error("Error fetching countries:", error);
      }
    };
    loadCountries();
  }, []);

  // Load states when country changes
  useEffect(() => {
    const loadStates = async () => {
      if (!selectedCountry) return;
      try {
        const data = await fetchStates(selectedCountry);
        setStates(data);
        setCities([]);
        setSelectedState("");
        setSelectedCity("");
      } catch (error) {
        console.error("Error fetching states:", error);
      }
    };
    loadStates();
  }, [selectedCountry]);

  // Load cities when state changes
  useEffect(() => {
    const loadCities = async () => {
      if (!selectedState) return;
      try {
        const data = await fetchCities(selectedCountry, selectedState);
        setCities(data);
        setSelectedCity("");
      } catch (error) {
        console.error("Error fetching cities:", error);
      }
    };
    loadCities();
  }, [selectedState]);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Select Location</h1>

      <div className={styles.selectGroup}>
        {/* Country Dropdown */}
        <select
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
        >
          <option value="">Select Country</option>
          {countries.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>

        {/* State Dropdown */}
        <select
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
          disabled={!selectedCountry}
        >
          <option value="">Select State</option>
          {states.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>

        {/* City Dropdown */}
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          disabled={!selectedState}
        >
          <option value="">Select City</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Display selected location */}
      {selectedCountry && selectedState && selectedCity && (
        <p className={styles.selection}>
          You selected <strong>{selectedCity}</strong>, {selectedState},{" "}
          {selectedCountry}
        </p>
      )}
    </div>
  );
};

export default LocationSelector;
