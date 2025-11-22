function toggleMenu() {
            const navLinks = document.querySelector('.nav-links');
            navLinks.classList.toggle('active');
        }

        
        const form = document.getElementById('myForm');
        form.addEventListener('submit', function(event) {
            event.preventDefault(); // Stops page from reloading
            alert("Thank you! Your message has been sent.");
            form.reset(); // Clears the form
        });