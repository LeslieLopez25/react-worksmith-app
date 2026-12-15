# Worksmith

A private project journal for developers, designers, animators, and anyone who builds things. Keep a timestamped log of your progress, attach reference images, and track tasks on a kanban board, all in one place.

**Live demo:** https://worksmith.onrender.com
**Backend repository:** https://github.com/LeslieLopez25/react-worksmith-app-backend

> The API runs on Render's free plan and goes to sleep when idle, so the first visit after a quiet period can take up to a minute. The app shows a message while it wakes up. Registration is open, and you can delete your account (and everything in it) from the Profile page.

## Screenshots

| Home                                      | Project page                                    |
| ----------------------------------------- | ----------------------------------------------- |
| ![Home](assets/screenshots/home-page.png) | ![Project page](assets/screenshots/project.png) |

| Task board                                       | Create project                                           |
| ------------------------------------------------ | -------------------------------------------------------- |
| ![Task board](assets/screenshots/task-board.png) | ![Create project](assets/screenshots/create-project.png) |

| Dark theme                                       | Mobile                                   |
| ------------------------------------------------ | ---------------------------------------- |
| ![Dark theme](assets/screenshots/dark-theme.png) | ![Mobile](assets/screenshots/mobile.png) |

## Features

**Projects**

- Create projects with a rich-text description (bold, italic, underline, bulleted and numbered lists)
- Status (idea, in progress, on hold, completed, archived) and project type (frontend, backend, fullstack, design, research, documentation)
- Save as draft, then publish or delete from a Drafts page

**Progress log**

- Notes are bulleted, timestamped entries that can be edited or deleted
- Image cards with a title and description: upload with drag and drop and a live preview, replace, or delete
- A "View all images" modal for projects with more images than the layout can show

**Task board**

- Six columns: To Do, In Progress, Blocked, Completed, Revise, Strategizing
- Urgency tags and 17 task types, color coded
- Drag and drop between columns on desktop and touch screens; the board updates instantly and rolls back with an error message if saving fails
- Live task counts on the project page

**Accounts and settings**

- Register, log in, log out; the session survives a refresh
- Update your name and email, change your password, or delete your account (which also removes your projects, tasks, and images)
- Light and dark themes, saved to your account so they follow you across devices
- Fully responsive down to phone screens

## Tech stack

| Layer        | Tools                                                                 |
| ------------ | --------------------------------------------------------------------- |
| Frontend     | React 19, Vite, Tailwind CSS v4, DaisyUI, React Router, Axios         |
| UI libraries | TipTap (rich text), dnd-kit (drag and drop), DOMPurify, react-icons   |
| Backend      | Node.js, Express, Mongoose, JWT in httpOnly cookies, bcryptjs, Multer |
| Services     | MongoDB Atlas (database), Cloudinary (images)                         |
| Hosting      | Render (static site + web service)                                    |

## System Design

```

```

**Decisions worth explaining**

- **One address, no custom domain.** The static site rewrites `/api/*` to the backend, so the browser only ever talks to one origin. That keeps the login cookie first-party (`HttpOnly`, `Secure`, `SameSite=Lax`) and means CORS never comes into play in production.
- **Ownership is enforced in every query.** Projects, tasks, images, and notes are always looked up by `_id` and the logged-in user. Update routes accept only a whitelist of fields, so a request can't change things like a project's owner.
- **Cleanup is part of deleting.** Deleting a project or an account also removes its tasks and its files in Cloudinary. A replaced image is deleted from Cloudinary only after the new one is saved.
- **Optimistic drag and drop.** The board moves the card first and saves in the background, then restores the old position and shows an error if the request fails.
- **Built for a free tier that sleeps.** The startup auth check retries while the server wakes up and only treats a `401` as "logged out", so a returning user isn't bounced to the login page by a slow server.
- **Hardening.** Passwords are hashed with bcrypt, responses use generic error messages, login returns the same error for an unknown email and a wrong password, and auth routes are rate limited. `helmet` sets security headers, and saved HTML is sanitized with DOMPurify before it is shown.

## What I learned

- Tailwind v4 moves theming into CSS, and CSS written outside a layer beats DaisyUI's layered styles, so overriding component classes causes odd bugs. Defining both themes properly fixed the square close buttons and black hover borders.
- Behind several proxies, Express needs the right `trust proxy` hop count or the rate limiter sees every visitor as one IP. I measured it with a temporary endpoint instead of guessing.
- Cookies behave very differently across sites than within one, which shaped the whole deployment setup.
- A drag preview needs to render outside the scrolling columns and the modal, or it gets clipped.
- Keeping a devlog as I built made it much easier to explain why things are the way they are.

---

## Project structure (abridged)

```
src/
  api/          Axios instance and API calls
  components/   Header, Footer, ImageCard, Toast, Loading, ThemeController, ProtectedRoute
  constants/    Task board columns
  context/      Auth context and provider
  hooks/        useAuth, useToast
  layouts/      Layout (with header) and AuthLayout
  pages/        Home, Project, CreateProject, Drafts, Profile, ImageCardForm, TaskBoard, Login, Register, 404
  utils/        Theme and rich-text helpers
```

## Testing

I tested the whole app by hand, including a full pass as a new user on desktop and mobile in both themes, and checks with two accounts to confirm one user can't read, edit, or delete another user's data. There are no automated tests yet.

## What I'd do next

- Automated tests for the API routes and the main user flows
- Sanitize rich-text descriptions on the server as well as in the browser
- Pagination for projects with many notes and images
- Image resizing before upload

## Devlog

I kept a developer log while building this, with the decisions and bugs along the way. See `DEVLOG.md`.

## License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.
