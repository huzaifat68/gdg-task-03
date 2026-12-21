"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Fake request function that succeeds or fails based on input
function fakeApiCall(shouldFail) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            if (shouldFail === true) {
                reject(new Error("Server did not respond"));
            }
            else {
                resolve("Data received!");
            }
        }, 1000);
    });
}
// Function that updates and logs the state
async function runRequest(shouldFail) {
    let state = "idle";
    console.log("Current state:", state);
    try {
        state = "loading";
        console.log("Current state:", state);
        let data = await fakeApiCall(shouldFail);
        state = "success";
        console.log("Current state:", state);
        console.log("Result:", data);
    }
    catch (error) {
        state = "error";
        console.log("Current state:", state);
        if (error instanceof Error) {
            console.log("Error message:", error.message);
        }
    }
}
// Test success case, then error case
async function start() {
    console.log("--- Test 1: Success ---");
    await runRequest(false);
    console.log("\n--- Test 2: Error ---");
    await runRequest(true);
}
start();
//# sourceMappingURL=index.js.map