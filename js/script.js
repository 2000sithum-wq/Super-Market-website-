document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu Toggle
    const btn = document.querySelector('button.mobile-menu-button');
    const menu = document.querySelector('.mobile-menu');

    if(btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
    }

    // Navbar Scroll Effect (Glassmorphism on scroll)
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 10) {
                navbar.classList.add('shadow-md');
            } else {
                navbar.classList.remove('shadow-md');
            }
        });
    }

    // Interactive "Add to Cart" buttons
    const addToCartButtons = document.querySelectorAll('button'); // Selects all buttons for now, refine later if needed
    
    addToCartButtons.forEach(button => {
        // Check if it's an add to cart button (usually has an SVG or specific class - checking SVG content for simplicity or if it's the specific icon button)
        if(button.innerHTML.includes('<svg') && !button.classList.contains('mobile-menu-button')) {
             button.addEventListener('click', (e) => {
                // Determine product name from card
                const card = button.closest('.bg-white');
                let productName = "Item";
                if(card) {
                    const title = card.querySelector('h3');
                    if(title) productName = title.innerText;
                }
                
                // Simple feedback animation/alert
                const originalContent = button.innerHTML;
                button.innerHTML = '✔';
                button.classList.add('bg-green-600', 'text-white');
                
                // Optional: Simple toast notification
                alert(`${productName} added to cart!`);

                setTimeout(() => {
                    button.innerHTML = originalContent;
                    button.classList.remove('bg-green-600', 'text-white');
                }, 1500);
            });
        }
    });

    // Newsletter Subscription
    const subscribeForm = document.querySelector('form');
    if(subscribeForm) {
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = subscribeForm.querySelector('input[type="email"]');
            if(emailInput.value) {
                alert(`Thank you for subscribing with ${emailInput.value}! You'll receive fresh updates soon.`);
                emailInput.value = '';
            }
        });
    }
});
