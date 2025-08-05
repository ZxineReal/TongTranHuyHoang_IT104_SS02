const displayUserInfo = (user) => {
  let {
    name = "unknown",
    age = "unknown",
    location = "unknown",
    contact = "unknown",
    job = "unknown",
  } = user;
  let { city = "unknown", country = "unknown" } = location;
  let { email = "unknown", phone = "unknown" } = contact;
  let { title = "unknown", company = "unknown" } = job;
  console.log(
    `${name} is ${age} years old, live in ${city}, ${country}, works as ${title} at ${company}, and can be contacted via ${email} or ${phone}`
  );
};

const user1 = {
  name: "John",
  age: 25,
  location: {
    city: "Hanoi",
    country: "Vietnam",
  },
  contact: {
    email: "john@example.com",
    phone: "0123456789",
  },
  job: {
    title: "Developer",
    company: "Tech Corp",
  },
};

const user2 = {
  name: "Anna",
  age: 20,
};

displayUserInfo(user1);
displayUserInfo(user2);
