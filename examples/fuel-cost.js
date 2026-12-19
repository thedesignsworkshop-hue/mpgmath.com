// Demo only: a simplified fuel cost formula.
// Full calculator: https://mpgmath.com/fuel-cost-calculator/

function fuelCost(distanceMiles, mpg, pricePerGallon) {
  return (distanceMiles / mpg) * pricePerGallon;
}

// Example: 300 miles at 30 MPG with fuel at 3.50 per gallon.
console.log(fuelCost(300, 30, 3.5)); // 35
