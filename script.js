// Greet visitor based on time
window.onload = function () {
  const now = new Date();
  const hour = now.getHours();
  let greeting;

  if (hour < 12) {
    greeting = "Good morning, welcome to my portfolio!";
  } else if (hour < 18) {
    greeting = "Good afternoon, explore my portfolio!";
  } else {
    greeting = "Good evening, thanks for visiting!";
  }

  alert(greeting);
};