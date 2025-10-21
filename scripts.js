// Nav toggle, dynamic year, projects filter, and contact form validation

document.addEventListener('DOMContentLoaded', () => {
    // Nav toggle
    const toggle = document.querySelector('.nav-toggle')
    const menu = document.getElementById('primary-menu')
    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            const expanded = toggle.getAttribute('aria-expanded') === 'true'
            toggle.setAttribute('aria-expanded', String(!expanded))
            menu.classList.toggle('open')
        })
    }

    // Dynamic year
    const yearEl = document.getElementById('year')
    if (yearEl) yearEl.textContent = new Date().getFullYear()

    // Projects filter
    const filterSelect = document.getElementById('project-filter')
    const projectsGrid = document.getElementById('projects-grid')
    const projects = projectsGrid ? Array.from(projectsGrid.querySelectorAll('.project-card')) : []

    function applyFilter(value) {
        projects.forEach((p) => {
            const cat = p.dataset.category || ''
            if (value === 'all' || cat === value) {
                p.style.display = ''
                p.setAttribute('aria-hidden', 'false')
            } else {
                p.style.display = 'none'
                p.setAttribute('aria-hidden', 'true')
            }
        })
    }

    if (filterSelect) {
        filterSelect.addEventListener('change', (e) => applyFilter(e.target.value))
        // initialize
        applyFilter(filterSelect.value || 'all')
    }

    // Contact form validation (custom with accessible error messages)
    const form = document.querySelector('.contact-form')
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault()
            const name = form.querySelector('#name')
            const email = form.querySelector('#email')
            const message = form.querySelector('#message')
            let valid = true

            clearError(name)
            clearError(email)
            clearError(message)

            // Name validation
            if (!name.value.trim() || name.value.trim().length < 2) {
                showError(name, 'Please enter your name (at least 2 characters).')
                valid = false
            }

            // Email validation (simple regex)
            const emailValue = email.value.trim()
            const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            if (!emailValue || !emailRe.test(emailValue)) {
                showError(email, 'Please enter a valid email address.')
                valid = false
            }

            // Message validation
            if (!message.value.trim() || message.value.trim().length < 10) {
                showError(message, 'Please enter a message (at least 10 characters).')
                valid = false
            }

            if (!valid) {
                const firstInvalid = form.querySelector('[aria-invalid="true"]')
                if (firstInvalid) firstInvalid.focus()
                return
            }

            // Simulate successful submission (replace with real submit code)
            form.reset()
            const success = document.createElement('div')
            success.className = 'form-success'
            success.setAttribute('role', 'status')
            success.setAttribute('aria-live', 'polite')
            success.textContent = 'Message sent — thank you!'
            form.querySelector('.form-actions').prepend(success)
            setTimeout(() => success.remove(), 5000)
        })

        function showError(input, message) {
            input.setAttribute('aria-invalid', 'true')
            let err = input.parentElement.querySelector('.input-error')
            if (!err) {
                err = document.createElement('div')
                err.className = 'input-error'
                err.setAttribute('aria-live', 'polite')
                err.style.color = '#ffb4b4'
                err.style.marginTop = '0.35rem'
                err.style.fontSize = '0.9rem'
                input.parentElement.appendChild(err)
            }
            err.textContent = message
        }

        function clearError(input) {
            input.removeAttribute('aria-invalid')
            const err = input.parentElement.querySelector('.input-error')
            if (err) err.remove()
        }
    }
})
