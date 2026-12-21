// Function that returns a Promise for login
function loginMember(email, password) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      // Check if both email and password are not empty
      if (email !== "" && password !== "") {
        let memberData = {
          email: email,
          role: "Web Team Member"
        };
        resolve(memberData);
      } else {
        reject(new Error("Invalid credentials"));
      }
    }, 1500); // wait 1.5 seconds
  });
}

// Test with valid and invalid inputs
async function testLogin() {
  // Test 1: Valid login
  console.log("Testing valid login...");
  try {
    let result = await loginMember("ali@comsats.edu.pk", "123456");
    console.log("Login Success:", result);
  } catch (error) {
    console.log("Login Failed:", error.message);
  } finally {
    console.log("First login attempt finished.\n");
  }

  // Test 2: Invalid login (empty password)
  console.log("Testing invalid login...");
  try {
    let result = await loginMember("ali@comsats.edu.pk", "");
    console.log("Login Success:", result);
  } catch (error) {
    console.log("Login Failed:", error.message);
  } finally {
    console.log("Second login attempt finished.");
  }
}

testLogin();
