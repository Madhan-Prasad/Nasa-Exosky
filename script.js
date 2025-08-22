// Fetch exoplanet data from NASA Exoplanet Archive
async function getExoplanets() {
  const url = "https://exoplanetarchive.ipac.caltech.edu/TAP/sync?query=select+pl_name,hostname,ra,dec,sy_dist+from+ps&format=json";
  
  try {
    const res = await fetch(url);
    const data = await res.json();
    console.log("Exoplanet Data:", data);

    // Fill dropdown with exoplanet names
    const dropdown = document.getElementById("exoplanetSelect");
    data.forEach(planet => {
      const option = document.createElement("option");
      option.value = planet.pl_name;
      option.textContent = planet.pl_name;
      dropdown.appendChild(option);
    });
  } catch (err) {
    console.error("Error fetching exoplanet data:", err);
  }
}

// Call the function when page loads
window.onload = getExoplanets;
