

// Navbar Popup
const menuBtn = document. getElementById("menuBtn")
const popup = document.getElementById("popup")

function togglePopup(open) {
  if (!menuBtn || !popup) return;
  popup.hidden = !open
  menuBtn.setAttribute("aria-expanded", open)
}

if (menuBtn && popup) {
  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation()
    togglePopup(popup.hidden)
  })

  document.addEventListener("click", () => togglePopup(false))
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") togglePopup(false)
  })
}


// Description buttons (A - E)
const descriptionDisplay = document.getElementById("descriptionDisplay")
const buttonDescriptions = {
  btnA: "The Japanese language has various layers of formalities and informalities unlike English. Depending on the situations, you need to be formal, informal or somewhere between. Just translate English texts on the CTA button and you might see a funny face on Japanese users visiting your site.",
  btnB: "Whether website article, copy or social media content, your content needs to be adjusted according to the audience you are speaking to. That’s even more important if you are localizing content into Japanese whose cultural norms might be different from your culture.",
  btnC: "I will create beautiful responsive websites with localization in mind.",
  btnD: "Not only do I create beautiful, responsive websites and apps, I make sure that it helps you achieve your business goals.",
  btnE: "You explain in English but I can write in Japanese. No need to worry about missing cultural context.",
}


/*
// 2. Add event listener for Button A
if (descriptionDisplay) {
  if (btnA) {
    btnA.addEventListener('click', function() {
      descriptionDisplay.textContent = 'The Japanese language has various layers of formalities and informalities unlike English. Depending on the situations, you need to be formal, informal or somewhere between. Just translate English texts on the CTA button and you might see a funny face on Japanese users visiting your site.';
    })
  }
  // 3. Add event listener for Button B
  if (btnB) {
    btnB.addEventListener('click', function() {
      descriptionDisplay.textContent =
      'Whether website article, copy or social media content, your content needs to be adjusted according to the audience you are speaking to. That’s even more important if you are localizing content into Japanese whose cultural norms might be different from your culture.  ';
    });
  }

  // 4. Add event listener for Button C
  if (btnC) {
    btnC.addEventListener('click', function() {
      descriptionDisplay.textContent = 'I will create beautiful responsive websites with localization in mind.';
    });
  }
  // 5. Add event listener for Button D
  if (btnD) {
    btnD.addEventListener('click', function() {
        descriptionDisplay.textContent = 'Not only do I create beautiful, responsive websites and apps, I make sure that it helps you achieve your business goals';
    });
  }
  // 5. Add event listener for Button E
  if (btnE) {
  btnE.addEventListener('click', function() {
      descriptionDisplay.textContent = 'You explain in English but I can write in Japanese. No need to worry about missing cultural context.';
    });
  }
}
*/

if (descriptionDisplay) {
  Object.entries(buttonDescriptions).forEach(([id, text])=> {
    const btn = document.getElementById(id)
    if (btn){
      btn.addEventListener("click", () => {
          descriptionDisplay.textContent = text
      })
    }
  })
}

// Button active state (What I Do section)

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".skill-tag > button")

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((btn) => btn.classList.remove("active"))
      button.classList.add("active")
    })
  })
})



// Contact page

const form = document.getElementById("contactForm")
const statusMessage = document.getElementById("formStatus")


if (form && statusMessage) {
  form.addEventListener("submit", function (event) {
    // 1. Prevent the default page refresh
    event.preventDefault()

    // 2. Clear previous errors and status
    clearErrors()
    statusMessage.textContent = ""

    // 3. Grab values
    const firstName = document.getElementById("first-name").value.trim()
    const lastName = document.getElementById("last-name").value.trim()
    const email = document.getElementById("email").value.trim()
    const message = document.getElementById("message").value.trim()

  // 4. Validate inputs
    let isValid = true;

    if (firstName === "") {
      showError("firstNameError", "Please enter your first name.")
      isValid = false

    }
    if (lastName === "") {
      showError("lastNameError", "Please enter your last name.")
      isValid = false
    }

    if (!isValidEmail(email)) {
      showError("emailError", "Please enter a valid email address.")
      isValid = false
    }

    if (message.length < 10) {
      showError("messageError", "Message must be at least 10 characters long.")
      isValid = false
    }

    // 5. Handle valid submission
    if (isValid) {
  const formData = { firstName, lastName, email, message }

    // In a real app, you would send `formData` to a backend API here using fetch()
      console.log("Form submitted:", formData)

      statusMessage.style.color = "#188038"
      statusMessage.textContent = "Thank you! Your message has been sent."
      form.reset()
    }
  })

  // Helper function
  function showError(elementId, message) {
    document.getElementById(elementId).textContent = message
  }

  function clearErrors() {
    const errors = document.querySelectorAll(".error-message")
    errors.forEach(error => error.textContent = "")
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  }
}
