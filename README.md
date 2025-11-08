# 📍 Location Selector

An interactive React application built with **Vite**, allowing users to dynamically select a **Country**, then a **State**, and finally a **City** based on real-time API data.

This app demonstrates cascading dropdowns — where each selection (Country → State → City) dynamically updates based on user input — using public APIs from [Location API](https://location-selector.labs.crio.do).

---

## 🚀 Features

✅ Fetches live data from REST APIs (Countries → States → Cities)  
✅ Dynamic dropdowns that enable progressively  
✅ Proper error handling and API abstraction  
✅ Clean, modular component structure  
✅ Styled using CSS Modules  
✅ Built with **Vite + React** for performance

---

## 🧩 Tech Stack

- **React 18**
- **Vite**
- **CSS Modules**
- **Fetch API** for data retrieval

---

## 🌐 API Endpoints

### 🗺 Get All Countries

```http
GET https://location-selector.labs.crio.do/countries
```

### 🏛 Get States of a Specific Country

```http
GET https://location-selector.labs.crio.do/country={countryName}/states
```

### 🏙 Get Cities of a Specific State

```http
GET https://location-selector.labs.crio.do/country={countryName}/state={stateName}/cities
```
