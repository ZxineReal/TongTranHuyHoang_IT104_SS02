const greetingWithWeather = (name = "Nguyễn Văn A", weather = "cloudy") => {
  if (weather === "sunny") {
    console.log(`Chào ${name}! Hôm nay trời nắng tuyệt vời!`);
  } else if (weather === "rainy") {
    console.log(`Chào ${name}! Hôm nay trời mưa, hãy mang theo ô!`);
  } else {
    console.log(`Chào ${name}! Hôm nah thời tiết không xác định!`);
  }
};

greetingWithWeather("Nguyễn An", "sunny");
greetingWithWeather("Lê Nam", "rainy");
greetingWithWeather("Trần Tâm", "cloudy");
