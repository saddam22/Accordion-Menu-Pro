const headers = document.querySelectorAll(".accordion-header");

headers.forEach(header =>{
	header.addEventListener("click", () =>{
		const body = header.nextElementSibling;
		const svg = header.querySelector("svg");
	
	// Toggle active state
		const isOpen = body.style.maxHeight && body.style.maxHeight !== "0px";


		if(isOpen){
			body.style.maxHeight = "0";
			svg.style.transform = "rotate(0deg)";
		}else{
			// Close other accordion items
			document.querySelectorAll(".accordion-body").forEach(b => b.style.maxHeight = "0");
			document.querySelectorAll(".accordion-header svg").forEach(s => s.style.transform = "rotate(0deg)");	
			
			body.style.maxHeight = body.scrollHeight + "px";
			svg.style.transform = "rotate(180deg)";
		}

	});
});