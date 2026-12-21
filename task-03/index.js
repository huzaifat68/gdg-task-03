// Helper function to wait
function wait(ms) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve();
    }, ms);
  });
}

// Gets 2 announcements after 2 seconds
async function getAnnouncements() {
  await wait(2000);
  let announcements = [
    "Web Dev workshop is on Friday!",
    "Submit your tasks before Sunday."
  ];
  return announcements;
}

// Gets 2 upcoming events after 2 seconds
async function getUpcomingEvents() {
  await wait(2000);
  let events = [
    "Async JS & TypeScript Session",
    "GDG Hackathon 2026"
  ];
  return events;
}

// Load both at the same time
async function loadDashboard() {
  console.log("Loading dashboard...");
  let startTime = Date.now();

  let results = await Promise.all([
    getAnnouncements(),
    getUpcomingEvents()
  ]);

  let announcements = results[0];
  let events = results[1];

  let totalTime = (Date.now() - startTime) / 1000;

  console.log("Announcements:", announcements);
  console.log("Upcoming Events:", events);
  console.log("Loaded in " + totalTime + " seconds");
}

loadDashboard();
