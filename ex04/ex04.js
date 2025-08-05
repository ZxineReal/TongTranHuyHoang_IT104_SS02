const checkElement = (arr = [1, 2, 3], value = 0) => {
  if (arr.includes(value)) {
    console.log("true");
  } else {
    console.log("false");
  }
};

checkElement([1, 2, 3, 4, 5], 3);
checkElement([1, 2, 3, 4, 5], 6);
