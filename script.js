const TOKEN =
  "Bearer f111fdc5d7db1b641eb626fb6e912e73ecc516bd545e978f4c922de381d7055c";
const URL = "https://gorest.co.in/public/v2/users?page=1&per_page=20";

var form = document.getElementById("myForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  var email = document.querySelector("#email").value.trim();
  var password = document.querySelector("#pass").value.trim();

  console.log("Email: ", email);
  console.log("Password: ", password);

  let checkUsers = async (email, password) => {
    try {
      let response = await fetch(URL, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Authorization: `${TOKEN}`,
        },
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      let users = await response.json();

      const user = users.find((u) => u.email == email && u.id == password);
      console.log(users);
      if (user) {
        alert("Login Successfully!!");
        window.location.href = "./dashboard.html";
        // return true
      } 
      else {
        const existingUser = users.find((u) => u.email == email);
        console.log(existingUser);
        if (existingUser) {
          alert("Invalid Password");
        } else {
          alert("No user exists. Register...");
          window.location.href = "./register.html";
        }

        //     return false;
      }
    } catch (error) {
      alert("Error fetching users:", error);
      // return false;
    }
  };
  checkUsers(email, password);
});

// checkUsers("dhana_jd_mehrotra@wolff-zboncak.test","8024887");
