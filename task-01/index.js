// This function waits for the given milliseconds
function wait(ms) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve();
    }, ms);
  });
}

// Async function that prints messages with delays
async function startOnboarding() {
  console.log("1. Connecting to GDG Server...");
  await wait(1000); // wait 1 second

  console.log("2. Fetching Member Badge...");
  await wait(1500); // wait 1.5 seconds

  console.log("3. Welcome to GDG COMSATS Attock!");
}

// Run the function
startOnboarding();
