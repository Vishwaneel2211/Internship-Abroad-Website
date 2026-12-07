function slugify(name) {
  if (name === null || name === undefined) {
    return '';
  }

  return String(name)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function getAllCities() {
  var config = window.InternAbroadConfig;
  if (!config || !Array.isArray(config.destinations)) {
    throw new Error('InternAbroadConfig.destinations must be loaded before city-utils.js is used.');
  }

  var cities = [];

  config.destinations.forEach(function (destination) {
    function addCity(city, country) {
      cities.push({
        name: city.name,
        slug: slugify(city.name),
        country: country,
        destinationId: destination.id,
        image: city.image,
        imageAlt: city.imageAlt,
        description: city.description
      });
    }

    if (Array.isArray(destination.countries)) {
      destination.countries.forEach(function (country) {
        (country.cities || []).forEach(function (city) {
          addCity(city, country.name);
        });
      });
      return;
    }

    (destination.cities || []).forEach(function (city) {
      addCity(city, destination.formCountry || destination.name);
    });
  });

  return cities;
}

function getCityBySlug(slug) {
  var targetSlug = slugify(slug);
  return getAllCities().find(function (city) {
    return city.slug === targetSlug;
  }) || null;
}

function getListingsForCity(cityName) {
  var listings = window.InternAbroadInternships;
  if (!Array.isArray(listings)) {
    throw new Error('InternAbroadInternships must be loaded before requesting city listings.');
  }

  var targetSlug = slugify(cityName);
  return listings.filter(function (listing) {
    return slugify(listing.city) === targetSlug;
  });
}

window.InternAbroadCityUtils = {
  slugify: slugify,
  getAllCities: getAllCities,
  getCityBySlug: getCityBySlug,
  getListingsForCity: getListingsForCity
};
