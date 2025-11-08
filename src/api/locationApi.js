const BASE_URL = "https://location-selector.labs.crio.do";

export const fetchCountries = async () => {
  try {
    const response = await fetch(`${BASE_URL}/countries`);
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching countries:", error);
    throw error;
  }
};

export const fetchStates = async (country) => {
  try {
    const response = await fetch(`${BASE_URL}/country=${country}/states`);
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching states:", error);
    throw error;
  }
};

export const fetchCities = async (country, state) => {
  try {
    const response = await fetch(
      `${BASE_URL}/country=${country}/state=${state}/cities`
    );
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Error fetching cities:", error);
    throw error;
  }
};
