// WRITE YOUR JS CODE HERE
// API

const NASA_APOD_URL = "https://api.nasa.gov/planetary/apod";
const LAUNCHES_API_URL =
  "https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10";




// 
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".app-section");


function init() {
  navLinks.forEach(l => {
    l.classList.remove("bg-blue-500/10", "text-blue-400");
    l.classList.add("text-slate-300");
  });

  navLinks[0].classList.add("bg-blue-500/10", "text-blue-400");
  navLinks[0].classList.remove("text-slate-300");

sections.forEach((sec, i) => {
  if (i === 0) {
    sec.classList.remove("hidden");
  } else {
    sec.classList.add("hidden");
  }
});

}

init();


navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    const target = link.dataset.section;

    sections.forEach(sec => sec.classList.add("hidden"));
    document.getElementById(target).classList.remove("hidden");

    navLinks.forEach(l => {
      l.classList.remove("bg-blue-500/10", "text-blue-400");
      l.classList.add("text-slate-300");
    });

    link.classList.add("bg-blue-500/10", "text-blue-400");
    link.classList.remove("text-slate-300");
  });
});

// ================================
// get planet
// ================================

// ---------------------------
const planetsContainer = document.getElementById("planets-grid");

async function fetchPlanets() {
  try {
    const res = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets"
    );
    const data = await res.json();
    return data.bodies.filter((body) => body.isPlanet);
  } catch (err) {
    console.error(err);
    planetsContainer.innerHTML =
      '<p class="text-red-500">Failed to load planets</p>';
    return [];
  }
}


function getPlanetDescription(planet) {
  const planetDescriptions = {
    earth:
      "Earth is the third planet from the Sun and the only astronomical object known to harbor life. About 29% of Earth's surface is land consisting of continents and islands. The remaining 71% is covered with water.",
    mars: "Mars is the fourth planet from the Sun and the second-smallest planet in the Solar System. Named after the Roman god of war, it is often referred to as the 'Red Planet' due to its reddish appearance.",
    jupiter:
      "Jupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass one-thousandth that of the Sun, but two-and-a-half times that of all the other planets combined.",
    saturn:
      "Saturn is the sixth planet from the Sun and the second-largest in the Solar System. It is a gas giant with an average radius about nine times that of Earth, and is best known for its extensive ring system.",
    venus:
      "Venus is the second planet from the Sun. It is named after the Roman goddess of love and beauty. As the second-brightest natural object in the night sky after the Moon, Venus can cast shadows.",
    mercury:
      "Mercury is the smallest planet in the Solar System and the closest to the Sun. Its orbit around the Sun takes 87.97 Earth days, the shortest of all the planets in the Solar System.",
    uranus:
      "Uranus is the seventh planet from the Sun. It has the third-largest planetary radius and fourth-largest planetary mass in the Solar System. Uranus is unique in that it rotates on its side.",
    neptune:
      "Neptune is the eighth and farthest known planet from the Sun in the Solar System. It is the fourth-largest planet by diameter and the third-most-massive planet.",
  };

  return (
    planetDescriptions[planet.englishName.toLowerCase()] ||
    `${planet.englishName} is a fascinating celestial body in our Solar System with unique characteristics.`
  );
}



function createPlanetCards(planetsData) {
  planetsContainer.innerHTML = "";

  Object.entries(planetsData).forEach(([id, planet]) => {
    const card = document.createElement("div");
    card.classList.add(
      "planet-card",
      "bg-slate-800/50",
      "border",
      "border-slate-700",
      "rounded-2xl",
      "p-4",
      "transition-all",
      "cursor-pointer",
      "group"
    );
    card.dataset.planetId = id;

    const planetColor = planet.color || "#fff";
    card.style.setProperty("--planet-color", planetColor);
    card.onmouseover = () => (card.style.borderColor = planetColor + "80");
    card.onmouseout = () => (card.style.borderColor = "#334155");

    // استخدام englishName لتوليد اسم الصورة
    const imgSrc = `./assets/images/${planet.englishName.toLowerCase()}.png`;

    card.innerHTML = `
      <div class="relative mb-3 h-24 flex items-center justify-center">
        <img
          class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
          src="${imgSrc}"
          alt="${planet.name}"
          onerror="this.src='./assets/images/placeholder.png'"
        />
      </div>
      <h4 class="font-semibold text-center text-sm">${planet.name}</h4>
      <p class="text-xs text-slate-400 text-center">${
        planet.distance || "N/A"
      } AU</p>
    `;

    card.addEventListener("click", () => updatePlanetDetails(planetsData, id));

    planetsContainer.appendChild(card);
  });
}



function transformPlanetData(apiPlanets) {
  const planetsData = {};

  apiPlanets.forEach((p) => {
    const planetName = p.englishName.toLowerCase();
    const imgSrc = `./assets/images/${planetName}.png`;

    planetsData[planetName] = {
      englishName: p.englishName,
      name: p.englishName,
      image: imgSrc, // اسم الصورة مبني على englishName
      distance: p.semimajorAxis
        ? (p.semimajorAxis / 1e6).toFixed(1) + "M km"
        : "N/A",
      radius: p.meanRadius ? p.meanRadius + " km" : "N/A",
      mass: p.mass
        ? `${p.mass.massValue} × 10^${p.mass.massExponent} kg`
        : "N/A",
      density: p.density ? `${p.density} g/cm³` : "N/A",
      orbitalPeriod: p.sideralOrbit ? `${p.sideralOrbit} days` : "N/A",
      rotation: p.sideralRotation ? `${p.sideralRotation} hours` : "N/A",
      moons: p.moons ? p.moons.length : 0,
      gravity: p.gravity ? `${p.gravity} m/s²` : "N/A",
      discoverer: p.discoveredBy || "Unknown",
      discoveryDate: p.discoveryDate || "Unknown",
      bodyType: p.bodyType || "N/A",
      volume: p.vol ? `${p.vol.volValue} × 10^${p.vol.volExponent} km³` : "N/A",
      perihelion: p.perihelion
        ? (p.perihelion / 1e6).toFixed(1) + "M km"
        : "N/A",
      aphelion: p.aphelion ? (p.aphelion / 1e6).toFixed(1) + "M km" : "N/A",
      eccentricity: p.eccentricity || "N/A",
      inclination: p.inclination || "N/A",
      axialTilt: p.axialTilt || "N/A",
      temperature: "N/A",
      escape: p.escape || "N/A",
      facts: ["Data from Solar System OpenData API"],
      color: "#fff",
    };
  });

  return planetsData;
}



function updatePlanetDetails(planetsData, planetId) {
  const planet = planetsData[planetId];
  if (!planet) return;


  document.getElementById("planet-detail-image").src = planet.image;
  document.getElementById("planet-detail-name").textContent = planet.name;

  const description = getPlanetDescription(planet);
  document.getElementById("planet-detail-description").textContent =
    description;


  document.getElementById("planet-distance").textContent = planet.distance;
  document.getElementById("planet-radius").textContent = planet.radius;
  document.getElementById("planet-mass").textContent = planet.mass;
  document.getElementById("planet-density").textContent = planet.density;
  document.getElementById("planet-orbital-period").textContent =
    planet.orbitalPeriod;
  document.getElementById("planet-rotation").textContent = planet.rotation;
  document.getElementById("planet-moons").textContent = planet.moons;
  document.getElementById("planet-gravity").textContent = planet.gravity;
  document.getElementById("planet-discoverer").textContent = planet.discoverer;
  document.getElementById("planet-discovery-date").textContent =
    planet.discoveryDate;
  document.getElementById("planet-body-type").textContent = planet.bodyType;
  document.getElementById("planet-volume").textContent = planet.volume;
  document.getElementById("planet-perihelion").textContent = planet.perihelion;
  document.getElementById("planet-aphelion").textContent = planet.aphelion;
  document.getElementById("planet-eccentricity").textContent =
    planet.eccentricity;
  document.getElementById("planet-inclination").textContent =
    planet.inclination;
  document.getElementById("planet-axial-tilt").textContent = planet.axialTilt;
  document.getElementById("planet-temp").textContent = planet.temperature;
  document.getElementById("planet-escape").textContent = planet.escape;


  const factsList = document.getElementById("planet-facts");
  if (factsList) {

    const facts = getPlanetFacts(planet);
    factsList.innerHTML = facts
      .map(
        (f) => `<li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">${f}</span>
               </li>`
      )
      .join("");
  }
}



function getPlanetFacts(planet) {
  const facts = [];

  if (planet.mass && planet.mass !== "N/A") {
    facts.push(`Mass: ${planet.mass}`);
  }

  if (planet.gravity && planet.gravity !== "N/A") {
    facts.push(`Surface gravity: ${planet.gravity}`);
  }

  if (planet.density && planet.density !== "N/A") {
    facts.push(`Density: ${planet.density}`);
  }

  if (planet.discoverer && planet.discoverer !== "Unknown") {
    facts.push(`Discovered by: ${planet.discoverer}`);
  }

  if (planet.axialTilt && planet.axialTilt !== "N/A") {
    facts.push(`Axial tilt: ${planet.axialTilt}`);
  }

  if (facts.length < 3) {
    if (planet.radius && planet.radius !== "N/A") {
      facts.push(`Mean radius: ${planet.radius}`);
    }
    if (planet.moons) {
      facts.push(`Has ${planet.moons} moon(s)`);
    }
  }

  return facts.slice(0, 4);
}



async function initPlanets() {
  const apiPlanets = await fetchPlanets();
  const planetsData = transformPlanetData(apiPlanets);
  createPlanetCards(planetsData);
}

window.addEventListener("DOMContentLoaded", initPlanets);

// ============================================================
// lunshes
// ============================================================

const launchesGrid = document.getElementById("launches-grid");
const featuredLaunch = document.getElementById("featured-launch");

async function fetchLaunches() {
  try {
    const res = await fetch(
      "https://ll.thespacedevs.com/2.2.0/launch/upcoming/?limit=9"
    );
    const data = await res.json();
    const launches = data.results;

    if (launches.length === 0) return;

    // ===== Featured Launch =====
    const first = launches[0];
    const launchDate = new Date(first.net);
    const statusLabel = first.status?.name === "Go" ? "Go" : "TBD";
    const featuredImage = first.image || first.rocket?.configuration?.image_url;

    featuredLaunch.innerHTML = `
      <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
        <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
          <div class="flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-3 mb-4">
                <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                  <i class="fas fa-star"></i> Featured Launch
                </span>
                <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                  ${statusLabel}
                </span>
              </div>
              <h3 class="text-3xl font-bold mb-3 leading-tight">${
                first.name
              }</h3>
              <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                <div class="flex items-center gap-2">
                  <i class="fas fa-building"></i>
                  <span>${first.launch_service_provider.name}</span>
                </div>
                <div class="flex items-center gap-2">
                  <i class="fas fa-rocket"></i>
                  <span>${
                    first.rocket?.configuration?.name || "Unknown Rocket"
                  }</span>
                </div>
              </div>
              <div class="grid xl:grid-cols-2 gap-4 mb-6">
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-calendar"></i> Launch Date
                  </p>
                  <p class="font-semibold">${launchDate.toLocaleDateString()}</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-clock"></i> Launch Time
                  </p>
                  <p class="font-semibold">${launchDate.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })} UTC</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-map-marker-alt"></i> Location
                  </p>
                  <p class="font-semibold text-sm">${
                    first.pad?.location?.name || "Unknown"
                  }</p>
                </div>
                <div class="bg-slate-900/50 rounded-xl p-4">
                  <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                    <i class="fas fa-globe"></i> Country
                  </p>
                  <p class="font-semibold">${
                    first.pad?.location?.country_code || "N/A"
                  }</p>
                </div>
              </div>
            </div>
          </div>
          <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50 flex items-center justify-center">
            ${
              featuredImage
                ? `<img src="${featuredImage}" alt="${first.name}" class="object-cover w-full h-full"/>`
                : `<i class="fas fa-rocket text-9xl text-slate-700/50"></i>`
            }
          </div>
        </div>
      </div>
    `;

    // ===== Other Launches =====
    launches.slice(1).forEach((launch) => {
      const card = document.createElement("div");
      const date = new Date(launch.net);
      const status = launch.status?.name === "Go" ? "Go" : "TBD";
      const imageUrl = launch.image || launch.rocket?.configuration?.image_url;

      card.className =
        "bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer";
      card.innerHTML = `
        <div class="relative h-48 bg-slate-900/50 flex items-center justify-center overflow-hidden rounded-t-2xl">
          ${
            imageUrl
              ? `<img src="${imageUrl}" alt="${launch.name}" class="object-cover w-full h-full"/>`
              : `<i class="fas fa-rocket text-5xl text-slate-700"></i>`
          }
          <div class="absolute top-3 right-3">
            <span class="px-3 py-1 bg-${
              status === "Go" ? "green" : "yellow"
            }-500/90 text-white rounded-full text-xs font-semibold">${status}</span>
          </div>
        </div>
        <div class="p-5">
          <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">${
            launch.name
          }</h4>
          <p class="text-sm text-slate-400 flex items-center gap-2">
            <i class="fas fa-building text-xs"></i> ${
              launch.launch_service_provider.name
            }
          </p>
          <div class="space-y-2 mb-4">
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-calendar text-slate-500 w-4"></i> <span class="text-slate-300">${date.toLocaleDateString()}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-clock text-slate-500 w-4"></i> <span class="text-slate-300">${date.toLocaleTimeString(
                [],
                { hour: "2-digit", minute: "2-digit" }
              )} UTC</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-rocket text-slate-500 w-4"></i> <span class="text-slate-300">${
                launch.rocket?.configuration?.name || "Unknown Rocket"
              }</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-map-marker-alt text-slate-500 w-4"></i> <span class="text-slate-300 line-clamp-1">${
                launch.pad?.location?.name || "Unknown"
              }</span>
            </div>
          </div>
          <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
            <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">Details</button>
            <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
              <i class="far fa-heart"></i>
            </button>
          </div>
        </div>
      `;
      launchesGrid.appendChild(card);
    });
  } catch (err) {
    console.error("Error fetching launches:", err);
    featuredLaunch.innerHTML = `<p class="text-red-500">Failed to load launches.</p>`;
  }
}


fetchLaunches();



// ========================================
// TODAY IN SPACE
// ========================================



const API_KEY = "04tRamLvnV4gW3BYBxByR2SSDa5NqhXep0IsBTSC";

const dateInput = document.getElementById("apod-date-input");
const loadBtn = document.getElementById("load-date-btn");
const todayBtn = document.getElementById("today-apod-btn");
const selectedDateText = document.getElementById("apod-selected-date");


const image = document.getElementById("apod-image");
const title = document.getElementById("apod-title");
const explanation = document.getElementById("apod-explanation");
const dateText = document.getElementById("apod-date");
const dateDetail = document.getElementById("apod-date-detail");
const dateInfo = document.getElementById("apod-date-info");
const mediaType = document.getElementById("apod-media-type");
const copyright = document.getElementById("apod-copyright");
const loading = document.getElementById("apod-loading");

// ============================
// APOD
// ============================
async function loadAPOD(date = "") {
  try {
    
    loading.classList.remove("hidden");
    image.classList.add("opacity-0");

    let url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`;
    if (date) {
      url += `&date=${date}`;
    }

    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("Failed to fetch APOD");
    }

    const data = await res.json();
    selectedDateText.textContent = formatDate(data.date);


    title.textContent = data.title;
    explanation.textContent = data.explanation;

    dateText.textContent = `Astronomy Picture of the Day - ${data.date}`;
    dateDetail.innerHTML = `<i class="far fa-calendar mr-2"></i>${data.date}`;
    dateInfo.textContent = data.date;

    mediaType.textContent = data.media_type === "image" ? "Image" : "Video";

    copyright.textContent = data.copyright ? `© ${data.copyright}` : "© NASA";

  
    if (data.media_type === "image") {
      image.src = data.hdurl || data.url;
    } else {
      image.src = "./assets/images/placeholder.webp";
    }

   
    image.onload = () => {
      loading.classList.add("hidden");
      image.classList.remove("opacity-0");
    };
  } catch (err) {
    loading.classList.add("hidden");
    image.classList.remove("opacity-0");
    console.error(err);
  }
}


loadBtn.addEventListener("click", () => {
  const selectedDate = dateInput.value;
 
  loadAPOD(selectedDate);
});

todayBtn.addEventListener("click", () => {
  loadAPOD(); 
});


function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
dateInput.addEventListener("change", () => {
  selectedDateText.textContent = formatDate(dateInput.value);
});

loadAPOD();

const viewFullBtn = document.getElementById("view-full-btn");

viewFullBtn.addEventListener("click", () => {
  
  const imgSrc = image.src; 
  window.open(imgSrc, "_blank"); 
});




