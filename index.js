function convertToCelsius(fahrenheit) {
  const celsius = ((fahrenheit - 32) * 5) / 9;
  return celsius;
}

function describeTemperature(fahrenheit) {
  const celsius = convertToCelsius(fahrenheit);

  if (celsius < 0) {
    console.log(`Very cold!!`);
  } else if (celsius < 20) {
    console.log(`cold`);
  } else if (celsius < 30) {
    console.log(`warm`);
  } else if (celsius < 40) {
    console.log(`hot`);
  } else {
    console.log(`very hot`);
  }
}

const userInputTemperature = prompt(`Provide a temperature in Fahrenheit`);
