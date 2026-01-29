const URL = "https://gorest.co.in/public/v2/users";
const TOKEN =
  "Bearer f111fdc5d7db1b641eb626fb6e912e73ecc516bd545e978f4c922de381d7055c";
let form = document.getElementById("regForm");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  var name = document.querySelector("#name").value.trim();
  var email = document.querySelector("#email").value.trim();
  var gender = document.querySelector("#gender").value.trim();

  var user = {
    name: name,
    email: email,
    gender: gender,
    status: "active",
  };

  const createUser = async (user) => {
    try {
      let response = await fetch(URL, {
        method: "POST",
        body: JSON.stringify(user),
        headers: {
          "Content-type": "application/json",
          Authorization: `${TOKEN}`,
        },
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      let users = await response.json();
      console.log(users);
      alert("Register Successfully!!");
      window.location.href = "./index.html";
      return users;
    } catch (error) {
      alert("Already Registered !!", error);

      // return false;
    }
  };

  createUser(user);
  // if (createUser(user)) {
  //   // alert("Register Successfully!!");
  //   window.location.href = "./index.html";
  //   // return true
  // } else {
  //   alert("Register Again...");
  //   window.location.href = "./register.html";
  //   //     return false;
  // }
});

// const deleteUser = async (id) => {
//   try {
//     let response = await fetch(URL, {
//       method: "DELETE",
//       headers: {
//         "Content-type": "application/json",
//         Authorization: `${TOKEN}`,
//       },
//     });
//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }
//     let users = await response.json();
//     console.log(users);
//     return users;
//   } catch (error) {
//     alert("Error fetching users:", error);
//     // return false;
//   }
// };

// deleteBtn.addEventListener("click", async() => {
//   const delId = await deleteUser("8025482");
//   console.log(delId);
//   console.log("deleted");
// })

// deleteUser("8025482");
