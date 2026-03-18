const headers = document.querySelectorAll(".accordion-header");

headers.forEach(header =>{
	header.addEventListener("click", () =>{
		const body = header.nextElementSibling;
		const svg = header.querySelector("svg");
		const isOpen = body.style.maxHeight && body.style.maxHeight !== "0px";


		if(isOpen){
			body.style.maxHeight = "0";
			svg.style.transform = "rotate(0deg)";
		}else{
			 // Close all siblings (optional: comment this line if multiple open allowed)
			const allBodies = document.querySelectorAll(".accordion-body")
			const allSvgs = document.querySelectorAll(".accordion-header svg");
			allBodies.forEach(b => b.style.maxHeight = "0");
			allSvgs.forEach(s => s.style.transform = "rotate(0deg)");
			
			body.style.maxHeight = body.scrollHeight + "px";
			svg.style.transform = "rotate(180deg)";
		}

	});
});

 // Dark / Light Mode Toggle

const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () =>{
	document.body.classList.toggle("dark");
});