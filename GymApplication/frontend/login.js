function flipCard() {
    const flipCard = document.querySelector('.flip-card');
    flipCard.classList.toggle('flipped');
  }

  // Toggle password visibility
  function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(inputId + 'Icon');

    if (input.type === 'password') {
      input.type = 'text';
      icon.classList.remove('fa-eye');
      icon.classList.add('fa-eye-slash');
    } else {
      input.type = 'password';
      icon.classList.remove('fa-eye-slash');
      icon.classList.add('fa-eye');
    }
  }

  if(loginForm){

    loginForm.addEventListener("submit",(e)=>{

      e.preventDefault();
      const username=document.getElementById("loginEmail");
      const password=document.getElementById("loginPassword");
      const selectedUserType = document.querySelector('input[name="userType"]:checked').value;
      console.log(selectedUserType);
      sessionStorage.setItem("selectedUserType",selectedUserType);

      fetch(`http://localhost:8080/backend/Login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username: username.value,
          password: password.value,
          selectedUserType: selectedUserType
        })
      }).then(response=>response.text())
      .then(data=>{
        alert(data);
        if(data=="User found")
        {
          sessionStorage.setItem("loginStatus","loggedIn");
          sessionStorage.setItem("specificUserId",username.value);
          sessionStorage.setItem("selectedUserType",selectedUserType);

          if(selectedUserType=="admin"){
            window.location.href="Home.html";
          }
          if(selectedUserType=="member"){
            window.location.href="Home.html";
          }
        }
      })
    })
  }

  if(registerForm){

    registerForm.addEventListener("submit",(e)=>{
      e.preventDefault();
      const username=document.getElementById("registerEmail");
      const password=document.getElementById("registerPassword");
      const dateOfBirth=document.getElementById("dateOfBirth");
      const mobileNumber=document.getElementById("mobileNumber");

      fetch(`http://localhost:8080/backend/Register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username: username.value,
          password: password.value,
          birthDate: dateOfBirth.value,
          mobileNumber: mobileNumber.value
        })
      }).then(response=>response.text())
      .then(data=>{
        alert(data);
        flipCard();
      })
    })
  }
