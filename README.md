# Frontend Mentor - Interactive Card Details Form Solution

This is my solution to the [Interactive card details form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-card-details-form-XpS8cKZDWw). The challenge helped me practice building responsive forms and interactive UI components.

## Table of Contents

- [Overview](#overview)
  - [The Challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My Process](#my-process)
  - [Built With](#built-with)
  - [What I Learned](#what-i-learned)
  - [Continued Development](#continued-development)
  - [Useful Resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The Challenge

Users should be able to:

- Fill in the form and see the card details update after submitting the form
- Receive error messages if:
  - Any input field is empty
  - The card number, expiry date, or CVC fields are in the wrong format
- View the optimal layout depending on their device's screen size
- See hover, active, and focus states for interactive elements

### Screenshot

![Screenshot of my solution](./images/interactive-card-desktop.png)
![Screenshot of my solution](./images/interactive-card-mobile.png)

### Links

- Live Site URL: [\[Add your live site URL here\]](https://interactive-card-nma01.netlify.app/)

## My Process

### Built With

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- Vanilla JavaScript

### What I Learned

- How to use CSS Grid to align form fields responsively
- How to update card details dynamically using JavaScript after form submission
- How to use media queries for responsive design

**Example code snippet for updating card details:**
```js
form.addEventListener('submit', function (e) {
  e.preventDefault();
  cardNameDisplay.textContent = nameInput.value || 'Jane Appleseed';
  cardNumberDisplay.textContent = cardNumberInput.value || '0000 0000 0000 0000';
  cardExpiryDisplay.textContent = expiryInput.value || '00/00';
  cardCvcDisplay.textContent = cvcInput.value || '000';
});
```

### Continued Development

- Improve form validation and error handling
- Add accessibility features for better usability
- Refactor CSS for even more consistency and maintainability

### Useful Resources

- [The Markdown Guide](https://www.markdownguide.org/) - Helped me write better documentation.
- [MDN Web Docs](https://developer.mozilla.org/) - Reference for CSS Grid and Flexbox.

## Author

- Frontend Mentor - [@nma01](https://www.frontendmentor.io/profile/nma01)

## Acknowledgments

Thanks to Frontend Mentor and the community for helpful feedback and resources.