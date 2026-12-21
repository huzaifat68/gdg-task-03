// Define the shape of an event object
interface EventItem {
  id: number;
  title: string;
  speaker: string;
  isOnline: boolean;
}

// Async function that returns a Promise with EventItem data
async function fetchEventById(id: number): Promise<EventItem> {
  let eventPromise = new Promise<EventItem>(function (resolve) {
    setTimeout(function () {
      let event: EventItem = {
        id: id,
        title: "Intro to TypeScript",
        speaker: "GDG Web Team",
        isOnline: true
      };
      resolve(event);
    }, 1000);
  });

  let result = await eventPromise;
  return result;
}

// Call the function and print the event
async function main() {
  console.log("Fetching event...");
  let myEvent = await fetchEventById(101);
  console.log("Event loaded:", myEvent);
}

main();
