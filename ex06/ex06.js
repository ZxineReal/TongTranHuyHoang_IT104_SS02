const checkEndString = (string = "abc", end = "a") => {
  if (string.endsWith(end)) {
    console.log("true");
  } else {
    console.log("false");
  }
};

checkEndString("Hello world", "Hello");
checkEndString("Hello world", "world");
