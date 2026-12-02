// Greeting
document.addEventListener("DOMContentLoaded", function () {
    const greetingElement = document.getElementById("greeting");

    if (greetingElement) {
      greetingElement.textContent = getGreeting();
    }
  });

  function getGreeting() {
    const hour = new Date().getHours();

    if (hour < 12) {
      return "Good morning";
    } else if (hour < 18) {
      return "Good afternoon";
    } else {
      return "Good evening";
    }
  }