// Remova os comentários a medida que for implementando as funções

export const searchCities = async (term) => {
  const API_TOKEN = import.meta.env.VITE_TOKEN;
  const API_URL = `http://api.weatherapi.com/v1/search.json?lang=pt&key=${API_TOKEN}&q=${term}`;
  const FETCH_API = await fetch(API_URL);
  const response = await FETCH_API.json();
  if (response.length === 0) window.alert('Nenhuma cidade encontrada');
  return response;
};

export const getWeatherByCity = async (cityURL) => {
  const API_TOKEN = import.meta.env.VITE_TOKEN;
  const API_URL = `http://api.weatherapi.com/v1/current.json?lang=pt&key=${API_TOKEN}&q=${cityURL}`;
  const FETCH_API = await fetch(API_URL);
  const response = await FETCH_API.json();
  const { current: { temp_c: temp, condition: { text, icon } } } = response;
  return ({
    temp,
    condition: text,
    icon,
  });
};
