# Nuvolar Angular GitHub Revision Exercise

Welcome! 👋  
In this take-home challenge, you will step into the shoes of a new developer joining our team. The previous senior developer left the company abruptly, leaving behind **broken, incomplete, and unmaintained code**. The application is currently **not working and does not compile**.  

Your mission is to **fix, improve, and extend the application**, simulating a real-world scenario where you inherit code that needs immediate attention and long-term maintainability.

---

## Objective

Rebuild and improve a web application using **Angular** that interacts with the **GitHub API**.  
Start from this scaffold and address both the **existing issues** and the **missing functionality**.  

There are **orientative TODOs** in the codebase, but keep in mind that **some features are broken or missing without a TODO marker**. You’ll need to identify and fix them too.  

> 🔑 **Types are a strict requirement** — make sure your code is fully typed, avoiding `any`.

---

## Getting Started

1. Fork this repository  
2. Clone it locally and install dependencies:

   ```bash
   npm install
   ```

3. Try starting the development server:

   ```bash
   npm run start
   ```

   ⚠️ The app currently **does not compile**. Fix it so it can run.

---

## Tasks

Your work will be evaluated on correctness, architecture, code quality, and maintainability.  

### ✅ Mandatory Tasks

- [ ] 🔍 **Fix the search functionality** – The search bar is broken. Fix the call to GitHub API and show avatar + login in a list.  
- [ ] 💡 **Improve UX** – Add a loading spinner while data loads. Use RxJS properly.  
- [ ] 🧑‍💻 **Add user details page** – When clicking a user, route to `/user/:login` and show user info, followers, and repositories.  
- [ ] 🧠 **Add search-as-you-type** – The search should debounce input and fetch new results as the user types.  
- [ ] 🎨 **Support theming** – Add light/dark theme toggle (CSS variables or SCSS, up to you).  
- [ ] 📱 **Make it responsive** – Ensure it works well on mobile. Use responsive layout (Flexbox or CSS Grid).  
- [ ] 🧼 **Use a state management solution** – Use **Signals**, `ComponentStore`, or a library like **NgRx** for scalable state management.  
- [ ] 🔐 **Error handling** – Add a global error interceptor and show toast/snackbar on API failure.  
- [ ] 🧪 **Add at least 1 unit test** – E.g., test search component logic or GitHub service.  
- [ ] 🧱 **Reuse components** – Use shared components across the app (e.g., user card, loader, etc.).  
- [ ] 🚀 **Production ready** – Add build instructions and make sure it builds with `--configuration=production`.  
- [ ] 🌐 **URL shareable** – A page like `/user/octocat` should work when directly accessed.  
- [ ] 📏 **Remove px usage** – Enforce `rem` instead of `px`.  
- [ ] 📝 **Check variable naming standards** – Ensure consistency.  

---

### 🎁 Bonus / Optional Tasks

- [ ] 🐙 **Rate limit display** – Show GitHub API rate limits in the UI.  
- [ ] 🐛 **Handle pagination** – Load more results or paginate users/repos/followers.  
- [ ] ⚡ **Update project to the latest Angular version**.  
- [ ] 🧩 **Add DTOs (optional)** – Map GitHub API responses to strongly typed DTOs.  
- [ ] 🧹 **Linting & Prettier setup** – Configure ESLint + Prettier with consistent rules to enforce clean code.  
- [ ] ⚙️ **CI/CD pipeline** – Add a simple GitHub Action for linting/tests/build to simulate production readiness.  
- [ ] 🤖 **AI Assistant Configuration** – Include a folder structure with instructions, hooks, and skills for AI assistants (e.g., Copilot, Cursor, Antigravity). The specific folder structure is not important—focus on providing useful prompts and configurations.  
- [ ] 💬 **Prompting History** – Share your prompting history to demonstrate how you interacted with AI tools during development.  

---

## Deliverables

- Upload the project to Devskiller (make sure to delete any hidden files such as __MACOSX folder, node_modules, etc).
- If you can't upload the project to Devskiller, push your code to a **private GitHub repository**.  
- Deploy it (e.g., **Vercel, Netlify, Firebase Hosting**).  
- Share with us:  
  - The **repository link** if the project was not uploaded to devskiller
  - The link to the **deployed application** in the **THOUGHTS.md** file.
  - Your reflections in a **THOUGHTS.md** file (what you changed, why, and what you would improve if you had more time).  

---

Good luck, and have fun debugging! 🛠️  
