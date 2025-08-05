const typeConsole = (type = "log") => {
  if (type === "log") {
    console.log("Đây là type: ", type);
  }
  if (type === "warn") {
    console.warn("Đây là type: ", type);
  }
  if (type === "error") {
    console.error("Đây là type: ", type);
  }
};

typeConsole("log");
typeConsole("warn");
typeConsole("error");
typeConsole();
