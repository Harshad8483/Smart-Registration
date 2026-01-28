function generatePass() {
  let name = document.getElementById("name").value;
  let vehicle = document.getElementById("vehicle").value;
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;
  let error = document.getElementById("error");

  let vehiclePattern = /^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$/;

  if (!name || !vehicle || !email || !pass) {
    error.innerText = "All fields required!";
    return;
  }

  if (!vehicle.match(vehiclePattern)) {
    error.innerText = "Invalid vehicle number format!";
    return;
  }

  if (pass.length < 6) {
    error.innerText = "Password too weak!";
    return;
  }

  document.getElementById("register").style.display = "none";
  document.getElementById("pass").style.display = "block";

  document.getElementById("passData").innerHTML =
    `<b>Name:</b> ${name}<br>
     <b>Vehicle:</b> ${vehicle}<br>
     <b>Email:</b> ${email}<br>
     <b>Status:</b> <span class="status">Active</span>`;
}

document.getElementById("password").addEventListener("input", function () {
  let strength = document.getElementById("strength");
  let p = this.value;

  if (p.length < 4) {
    strength.innerText = "Weak";
    strength.style.color = "red";
  } else if (p.length < 7) {
    strength.innerText = "Medium";
    strength.style.color = "orange";
  } else {
    strength.innerText = "Strong";
    strength.style.color = "green";
  }
});

function goBack() {
  document.getElementById("pass").style.display = "none";
  document.getElementById("register").style.display = "block";
}
