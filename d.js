loginForm.addEventListener('submit' ,(e) => {
	e.preventDefault();
	const u = document.getElemenById('login-username'). value;
	const p = document.getElemenById('login-username'). value;

	if (u === "princessdimamay@gmail.com" && p ==="12345"){
		window.location.href = "princess profile.html";
	}
	if (u === "mae" && p ==="67890"){
		window.location.href = "profile.html";
	}
	            else {
                alert("Invalid username or password!");
         }  
    }
