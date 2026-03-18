 // Load open sections from LocalStorage
const storedOpen = JSON.parse(localStorage.getItem("accordionOpen") || "[]");

const headers = document.querySelectorAll(".accordion-header");

headers.forEach((header, index) =>{
		const body = header.nextElementSibling;
		const svg = header.querySelector("svg");

		 // Restore open sections
		if(storedOpen.includes(index)){
			body.style.maxHeight = body.scrollHeight + "px";
			svg.style.transform = "rotate(180deg)";
		}

		header.addEventListener("click", () =>{
			const isOpen = body.style.maxHeight && body.style.maxHeight !== "0px";


			if (isOpen) {
				body.style.maxHeight = "0";
				svg.style.transform = "rotate(0deg)";
			}else{
				body.style.maxHeight = body.scrollHeight + "px";
				svg.style.transform = "rotate(180deg)";
			}

			  // Save current open sections
			const openIndexes = [];
			headers.forEach((h, i) =>{
				const b = h.nextElementSibling;
				if(b.style.maxHeight && b.style.maxHeight !== "0px") { 
					openIndexes.push(i);
				}	
			});

			localStorage.setItem("accordionOpen", JSON.stringify(openIndexes));

		});
});

 // Dark / Light Mode Toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () =>{
	document.body.classList.toggle("dark");
});


 // Accordion Search / Filter
const searchInput = document.getElementById("accordionSearch");
searchInput.addEventListener("input", () =>{
	const query = searchInput.value.toLowerCase();
	headers.forEach(header => {
		const text = header.textContent.toLowerCase();
		header.parentElement.style.display = text.includes(query) ? "block" : "none";
	});
});