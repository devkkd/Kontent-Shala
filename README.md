# Kontent Shala website

React (JSX) + Tailwind CSS + GSAP (ScrollTrigger) + React Router.

    npm install
    npm run dev

- All text, contact details, courses, FAQs: `src/data/content.js`
- Colors / fonts (from the logo): `tailwind.config.js` (ks-navy, ks-royal, ks-blue, ks-mist, ks-ice; Poppins + DM Sans)
- Scroll reveals: add `data-reveal` to any element inside a page that calls `useReveal(ref)`
- Contact form submit: see the TODO in `src/pages/Contact.jsx`
