const TOKEN =
  "Bearer f111fdc5d7db1b641eb626fb6e912e73ecc516bd545e978f4c922de381d7055c";
const URL = "https://gorest.co.in/public/v2/users";

let table = document.querySelector("table");

const deleteUser = async (id) => {
  try {
    let response = await fetch(`${URL}/${id}`, {
      method: "DELETE",
      headers: {
        "Content-type": "application/json",
        Authorization: `${TOKEN}`,
      },
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    // let users = await response.json();
    // console.log(users);
    console.log(`User with ID ${id} deleted successfully.`);
    alert(`User deleted successfully.`);
    window.location.reload();
    return id;
  } catch (error) {
    alert("Error in delete fetching users:", error);
    return false;
  }
};

const updateUser = async (user, id) => {
  try {
    let response = await fetch(`${URL}/${id}`, {
      method: "PUT",
      body: JSON.stringify(user),
      headers: {
        "Content-type": "application/json",
        Authorization: `${TOKEN}`,
      },
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    // let users = await response.json();
    // console.log(users);
    console.log(`User with ID ${id} updated successfully.`);
    alert("User Updated Successfully!!");
    window.location.reload();
    return id;
  } catch (error) {
    alert("Error in update fetching users:", error);
    return false;
  }
};

const displayUsers = async () => {
  try {
    let response = await fetch(URL, {
      method: "GET",
      headers: {
        "Content-type": "application/json",
        Authorization: `${TOKEN}`,
      },
    });
    console.log(response);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    let users = await response.json();
    console.log(users);
    users.forEach((user) => {
      // console.log(user);
      // console.log(user.id)
      let tRow = document.createElement("tr");

      // let tId = document.createElement("tD");
      // tId.innerText = user.id;
      // tRow.append(tId);

      let tName = document.createElement("td");
      tName.innerText = user.name;
      tRow.append(tName);

      let tEmail = document.createElement("td");
      tEmail.innerText = user.email;
      tRow.append(tEmail);

      let tGender = document.createElement("td");
      tGender.innerText = user.gender;
      tRow.append(tGender);

      let tStatus = document.createElement("td");
      tStatus.innerText = user.status;
      tRow.append(tStatus);

      let tUBtn = document.createElement("td");
      let updateBtn = document.createElement("img");
      updateBtn.src = "./Pictures/edit.svg";
      // let updateBtn = document.createElement("button");
      // updateBtn.innerHTML = "Update";
      updateBtn.classList.add("updateBtn");
      tUBtn.append(updateBtn);
      tRow.append(tUBtn);

      updateBtn.addEventListener("click", async () => {
        let updatedName = prompt("Enter Name");
        console.log(updatedName);
        let updatedEmail = prompt("Enter Email");
        let updatedGender = prompt("Enter Gender");

        const newUser = {
          name: updatedName,
          email: updatedEmail,
          gender: updatedGender,
          status: "active",
        };
        const newuserId = await updateUser(newUser, user.id);
        console.log(newuserId);
      });

      let tDBtn = document.createElement("th");
      const deleteBtn = document.createElement("img");
      deleteBtn.src = "/Pictures/delete.svg";
      // const deleteBtn = document.createElement("button");
      // // deleteBtn.innerText = "Delete";
      // // deleteBtn.classList.add("deleteBtn");
      // deleteBtn.setAttribute("data-id", user.id);
      tDBtn.append(deleteBtn);
      tRow.append(tDBtn);

      deleteBtn.addEventListener("click", async () => {
        // const userId = deleteBtn.getAttribute(user.id);
        const delId = await deleteUser(user.id);
        console.log(delId);
      });

      table.append(tRow);
    });
  } catch (error) {
    alert("Error fetching users:", error);
    // return false;
  }
};

displayUsers();
