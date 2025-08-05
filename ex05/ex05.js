const phoneBooks = [];

const addContact = (
  name = "Nguyễn Văn A",
  phone = "0123456789",
  email = "nva@gmail.com"
) => {
  const newContact = {
    name: name,
    phone: phone,
    email: email,
  };
  phoneBooks.push(newContact);
};

const displayContact = () => {
  phoneBooks.forEach((contact) => {
    console.log(
      `Tên: ${contact.name}, Số điện thoại: ${contact.phone}, Email: ${contact.email}`
    );
  });
};

addContact("Nguyễn An", "0123456788", "nv@gmail.com");
addContact("Trần Bo", "0123456787", "tb@gmail.com");
addContact("Lê Bảo", "0123456786", "lb@gmail.com");

displayContact();
