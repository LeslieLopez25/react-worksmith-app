# Worksmith: Frontend — Developer Log

A personal devlog documenting the building process of Worksmith, an all-in-one project documentation tool for developers, designers, animators, and creators of any kind.

---

## June 06, 2026

### Project Kickoff

Started this project as a simple private blog for tracking coding projects. Over the course of planning, the scope evolved into something broader — a full-stack project documentation tool for anyone who needs to track their work, progress, and ideas in one place.

---

### Frontend Setup

Initialized the frontend with the following stack:

-- **Framework** React JS
-- **CSS** Tailwind CSS

---

### Layouts Created

#### **Layout.jsx**

Components used: Header.jsx and Footer.jsx

Key decisions:

- Made it easier to have the Header and Footer on certain pages.
- Outlet used as a placeholder for these components.

### **AuthLayout.jsx**

Components used: Footer.jsx

Key decisions:

- Made a second layout component for the Register.jsx and Login.jsx pages.
- Only the Footer component would be seen and not the Header component.
- Outlet used as a placeholder for Footer component.

### Setting Main Page

#### **App.jsx**

- Removed App.css file and kept only the index.css file for Tailwind CSS setup.
- Installed daisyUI for Tailwind CSS.
- Used React Router for page(s) navigation.
- Using useState for login state temporary until Auth Context is created.
- Used a ternary operator to set up condition of whether user is logged in or not.
- Used Navigation from react router dom to have the login page be the default page.
- Added the layout and auth layout components with the current pages that will correspond to the pages using them.

## October 02, 2026

- Added Loading component to app.jsx.

## October 18, 2026

- Updated the routes and added useAuth hook to file.
- Added ProtectedRoute to routes where user must be authorized to access.

## October 24, 2026

- Added dynamic project route to App.jsx.

## November 09, 2026

- Updated the image card form path to have the project id.

## November 14, 2026

- Added the protected `/drafts` route.

#### **main.jsx**

- Added the function for Loading component to set the theme color to whatever the user has set.

## October 18, 2026

- Added AuthProvider to main to pass AuthContext.

---

### Pages Created

#### **Login.jsx**

Fields: email, password

- Used login page component from daisyUI with a basic form for entering your email and password.
- A link is located at the bottom that will direct you to the registration page if you don't have an account.
- No logic has been added to it yet.

## Updated September 30, 2026

- Added mobile design to login screen.

## Updated October 16, 2026

- Added logic to login page to connect to the backend and to let an existing user login to their account.
- Added toast component to login page.

## October 20, 2026

- Updated Login's CSS.

#### **Register.jsx**

Fields: name, email, password

- Used register page component from daisyUI with a basic form for entering your name, email, password.
- Link located at the bottom for those who already have an account and need to login.
- No logic has been added yet.

## September 30, 2026

- Added mobile design to register screen.

## October 15, 2026

- Added logic to the register page where it now connects to the backend.

## October 16, 2026

- Added the logic to connect to the backend and a new user can register or if user already exists, an error message is sent back from the backend to let the individual know.
- Added toast to register page.

## October 22, 2026

- Fixed the logic in register page so that after successful registration, user is redirected to home page instead of login.

---

## July 30, 2026

#### **Homepage.jsx**

- Used the Hero component from daisyUI as the foundation of the Homepage page but modified it to look the way I wanted it to.
- This page will be blank if you haven't created your first project yet.
- If a project already exists, then you'll be able to edit it to continue working on it.
- No logic added yet.

## October 01, 2026

- Added mobile design to the home page.

## September 17, 2026

- Created a layout to show projects on the home page.
- A boolean has been created to show projects if there are projects and to show a message if there are no projects and a create projects button.

## October 24, 2026

- Added logic to the home page by using useEffect to fetch all projects on page loading using getAllProjects from projectAPI.js.
- Loading state shows spinner while projects are being fetched.
- hasProjects is now derived from actual data instead of hardcoded boolean.
- Each project card navigates to /project/${project.\_id} when clicked.
- project.images?.[0]?.url shows the first image if one exists, falls back to placeholder.
- key={project.\_id} uses the real MongoDB ID instead of the array index.
- Added a function to change the color of the tags for the projectType using a case function.

#### **Project.jsx**

- Used the Textarea component from daisyUI which is the main part of where the notes will be created in the middle of the main page.
- The Textarea component has the ImageCard component on both the right side and left side of it.
- There is a save button at the bottom of the textarea component which you can save your notes.
- The notes and image card section is the left column while the right column is the task board which lets you keep track of how much progress you've made on your project.
- The task board will be styled similar to a kanban board but there will be some differences and the task board will have more functions once the logic is created.
- No logic added yet.

## October 27, 2026

- Added logic to the project page so that notes can be created, saved, and delete.
- Logic to be able to delete the project itself.
- Logic created to be able to save an image or update an image.
- Logic added to the activeTab state so that it shows which tab is active, Image Card or Notes.

## September 23, 2026

- Added another modal only this time it is for editing/deleting the image cards in the project file.
- No logic added yet.

## October 08, 2026

- Added mobile design to edit/delete modal.

## October 11, 2026

- Added mobile design to the project page itself.

## November 4, 2026

- Added the logic to have the project that is currently being created appear on the main board.
- Created logic to make notes in the form of bulletins. You can also edit or delete the notes.
- Created a delete button and added the logic to delete the project if the user wants to.
- Created logic to save and edit an image.
- Created logic so that in the edit image section, there is another tab so that you can add or edit notes.

## November 09, 2026

- Turned the Upload Image from a button to a link.

## November 12, 2026

- Reworked the edit/delete modal. A dropdown at the top lets you choose which image card or note to edit, and the fields fill in when you pick one (handleSelectImage and handleSelectNote).
- openEditModal opens the modal with the first image card and first note already selected.
- Save Changes and Delete follow whichever tab is active, and both are disabled while saving or when nothing is selected.
- Image cards: edit the title and description, optionally replace the image, or delete the card with a confirmation. The file input uses a `key` that changes so it clears after each save.
- Notes: edit a note or delete it from the modal. The X on the notes list now deletes by `note._id` instead of array position, and the list items use `_id` as their key.
- The Toast is also rendered inside the edit dialog, because an open dialog covers the page and a page-level toast would be hidden behind it.
- Added empty messages for when a project has no image cards or no notes yet.
- Fixed the right column getting clipped by the fixed footer. It is now `lg:h-screen` with `overflow-y-auto` and footer clearance at every width, and the task count boxes are tighter.

**Bugs fixed:**

- The old handleSaveImageEdit replaced the entire images array with a single item, which would have wiped every other image card. It was replaced by the new per-card save.
- Typo in openEditModal: `project.image` instead of `project.images`, so the fields opened empty and saving would have erased the card's text.
- Typo `Image.url` (capital I) in the left-hand image cards on desktop; it refers to the browser's built-in Image constructor, so the cards would always have shown the placeholder.
- Typo `createAt` instead of `createdAt` when adding a note.

## November 20, 2026

- The project description now shows under the title. It is rendered from HTML with `dangerouslySetInnerHTML` only after DOMPurify cleans it, so saved HTML can't run scripts. Installed `dompurify`.

**Bugs fixed:**

- The description block was inside the row with the title and Delete Project button, so it squeezed both. Moved it below the row.

## November 22, 2026

- The desktop layout only has room for two image cards on each side of the notes, so a fifth upload only showed on mobile. Added a "View all images" modal.
- A **View all images (N)** button appears below the three-column row, only on desktop and only when a project has more than four images. The first four cards stay where they are.
- The modal shows every image card in upload order, in a grid of two columns on smaller screens and three on desktop. The grid is sized to the ImageCard widths so no card is cut off, and the modal scrolls when there are many images.
- Mobile was not changed because its grid already showed every image.

**Decision:**

- Chose a modal over scrolling side columns or a grid below the notes, because it keeps the desktop layout that was already tuned and shows every image in one place.

**Bugs fixed (View all images):**

- The button never showed because the condition used `project.image` instead of `project.images`.
- The button had been placed after the whole page layout, so it would have rendered below everything. Moved it into the left column, between the three-column row and the mobile image grid.
- Restored the helper text under "All Images" in the modal header, which had been left empty.

## November 23, 2026

- Image cards are now clickable. Clicking a card opens the Edit modal already set on that card, so a specific card can be updated or deleted without finding it in the dropdown.
- openEditModal takes an optional image ID and falls back to the first card. The Edit button in the right column still opens on the first card.
- Clicking works from the side columns, the mobile grid, and the View all images modal (which closes first, then opens the Edit modal).
- The Edit modal shows a thumbnail of the selected card, and the delete confirmation names the card.
- The image card lists now use the image `_id` as the key instead of the array index.

**Why:**

- The Edit modal always opened on the first card, so deleting a specific card meant picking it from a list of similar titles and it was easy to choose the wrong one.

**Decision:**

- Notes keep their own X button, but image cards are deleted through the Edit modal. That way someone who only wants to update a card isn't looking at a delete button on every one.

## November 26, 2026

**Testing:**

- Tested clicking a card from each place (side columns, mobile grid, View all images modal) and deleting a card other than the first one.

- The delete X on each note is now a `btn-circle` so it is a real circle like the modal close buttons.

---

## August 23, 2026

#### **TaskBoard.jsx**

- Created a task board that is meant to be similar to a kanban board.
- Each card will have a title, a description, and 2 tags; 1 for level of urgency and the other for the type of card that it is (frontend, backend, etc.,).
- No logic added yet.

## August 15, 2026

- Made the Task Board heading into a link to give access to the actually full page of the task board.

## September 11, 2026

- Added another column called "Blocked" for tasks that can't be completed at the moment.
- Created a "Create Task" modal for creating tasks, giving level of urgency, and the type of task it is.

## October 08, 2026

- Added mobile design to the task creation modal.

## October 09, 2026

- Added mobile design to the task board modal.

## November 4, 2026

- Added the logic with columns having its own array and set up to respond to the task types and has its own border color.
- Tasks are filtered per column by status, and each column header shows a count.
- One modal handles create and edit. Clicking the card fills the form and shows "Edit Task" with a delete button. Clicking "Create Task" resets the form and hides delete.
- Select values are real backend values. The old <option> text would have been rejected.

## November 12, 2026

- TaskBoard now takes an `onTasksLoaded` prop and sends its loaded tasks up to the Project page, so the task counts in the right column stay in sync after every create, edit, and delete.
- Fetching tasks now happens inside the useEffect with an `ignore` flag and a `refreshKey` that reloads the list. This fixed the "Calling setState synchronously within an effect" warning, and it stops a slow response from updating state after switching projects.
- Updated formatLabel so acronyms show fully capitalized (UI, UX, API) in the dropdowns and on the badges, and so labels with more than one hyphen work.

**Bugs fixed:**

- handleChange used `e.target.value` as the key instead of `e.target.name`, so none of the inputs or selects in the task modal could be typed in or changed.

## November 13, 2026

- Added drag and drop with `@dnd-kit/core`. Tasks can be dragged between columns to change their status.
- Split the board into small components: TaskCardBody (the card content, shared by the real card and the dragged copy), DraggableTask, and DroppableColumn.
- The mouse sensor needs 8px of movement before a drag starts, so a plain click still opens the edit modal. The touch sensor needs a 250ms press and hold, so normal swiping still scrolls the board on mobile.
- The card being dragged is drawn with DragOverlay through `createPortal` into an empty fixed div inside the dialog. Without that, the scrolling columns and the modal would clip it. The original card stays in its column at 40% opacity, and the column under the cursor gets a blue ring.
- moveTask updates the board immediately, saves with updateTask in the background, and puts the card back with an error toast if the save fails.
- moveTask also calls onTasksLoaded, so the task counts in the Project page right column update at the same time.

## November 14, 2026

**Bugs fixed:**

- DraggableTask was missing its base `p-2` (only `sm:p-3` was left), so on mobile the text and badges touched the colored border.
- DndContext was still wrapped in the old scroll container, which subtracted the 80px height twice and created two nested scroll areas.
- There was a duplicate `modal-backdrop` form at the top of the dialog.
- The badge text had changed to `formatLabel(task.urgency) || "low"`, which would crash for a task with no urgency. Restored `formatLabel(task.urgency || "low")`.

**Testing:**

- Tested the rollback by setting the browser's Network tab to Offline and dragging a card. It snaps back with the error toast and the counts return. Stopping the backend with Ctrl+C on Windows first asks "Terminate batch job (Y/N)?", so the server kept running until answered, which is why the first test failed.

---

## August 27, 2026

#### **CreateProject.jsx**

- Created a page for creating your projects similar to the design of when your creating articles for blogs.
- The page will only appear when your creating your project for the first time and from there you can update and edit your project from the project page.
- No logic added yet.

## October 04, 2026

- Added mobile design for the create project page.

## October 24, 2026

- formData state tracks title, description, status and projectType.
- Status and project type radio button are now controlled -- they update formData when selected and the Publish card shows the currently selected status.
- handleSubmit handles both Save Draft and Create Project -- the draft boolean differentiates them.
- Title is required -- shows and error toast if empty.
- After successful creation navigate to the new project's page using the returned \_id.
- Status and project type options use .map() so adding new options is just adding to the arrays at the top.

## November 14, 2026

- Save as Draft now sends the user to `/drafts` instead of the project page. Create Project still opens the new project.

## November 20, 2026

- Replaced the description textarea with a TipTap rich-text editor so the toolbar buttons actually work: bold, italic, underline, numbered list, and bulleted list.
- The toolbar is built from a config array. Each button highlights when its formatting is active at the cursor.
- `onMouseDown` with `preventDefault` on each button keeps the text selection when a button is clicked.
- The description is saved as HTML. An empty editor saves an empty string instead of `<p></p>`.
- Installed `@tiptap/react`, `@tiptap/pm`, `@tiptap/starter-kit`, and `@tiptap/extension-placeholder`.

**Bugs fixed:**

- Typo in the editor's class name (`rice-text` instead of `rich-text`). The lists were being created, but Tailwind removes bullets and numbers by default, and the list styles never applied.

## November 26, 2026

- Added `btn-info` to the Save as Draft button. An outline button with no color class falls back to the base text color, which is black in the light theme.

---

## September 03, 2026

#### **Profile.jsx**

- Created a profile page for the user with basic functions.
- There is a section for the user to update their name and email address.
- There is a section for the user to change their password.
- There is a danger zone for when you want to delete your account.
- There will be a modal that will appear if you choose to delete your account asking you to type something out if you are certain that you want to delete your account.
- No logic added at the moment.

## October 07, 2026

- Added mobile design to profile page.

## October 21, 2026

- Added logic to the profile page that handles updating account info, updating password, changing password, using the user's initials for the avatar, and deleting the account.
- The handles were then applied to the divs that corresponded to them.

## October 22, 2026

- Added logic to call updateUser after successful account update.

---

## September 17, 2026

#### **NotFound.jsx**

- Created a 404 page for pages that don't exist.
- Custom made with a simple design and buttons that lead back to projects or to create a new project.
- There is also an animated red tab that reads "Page not found" to make it clear that it is an error page.
- Logic not yet added.

## October 01, 2026

- Added mobile design to the 404 page.

## September 04, 2026

#### **ImageCardForm.jsx**

- Created image card form page that lets you add an image that shows your current progress, a title, and a short description for the image.
- There is also a save button at the header as well as a preview button that opens a modal that lets see what the image card will look like before you save it.
- No logic added at the moment.

## October 27, 2026

- Created logic for the image card so that an image, its title, and its description are passed through.
- Through the image card form it can be updated.

## October 08, 2026

- Added mobile design to image card form.

## November 09, 2026

- Added the logic to the form. Created the logic for allowing the image types that will be accepted and the max size of 5MB.
- The logic to free the preview URL when it changes or the page closes.
- The logic to select the file and only allow the types that are accepted and the max size.
- The logic to handle dropping and dragging the image.
- The logic to save the image and it must include an image and title. The information file, description, and title get passed through and saved and if an error occurs, an error message is displayed.

## November 12, 2026

**Bugs fixed:**

- After saving, the page redirected to the 404 page. `navigate("project/...")` had no leading slash, so React Router treated it as relative to the current URL. Changed it to `navigate("/project/...")`.

## November 26, 2026

- Added `btn-info` to the Preview and Go Back outline buttons, for the same reason.

#### **Drafts.jsx**

## November 14, 2026

- Created a Drafts page at `/drafts` for projects saved with Save as Draft.
- Fetches the drafts with getDraftProjects. Each draft shows its title, a two-line snippet of the description, project type and status badges, and the date it was last edited.
- Three actions per draft: Open (goes to the project page), Publish (sets `isDraft` to false and removes it from the list), and Delete (asks for confirmation first).
- Shows a loading spinner while fetching and a "No drafts" message with a Create a project button when the list is empty.

## November 18, 2026

**Bugs fixed:**

- The empty state had its own `py-16` padding on top of the page padding, which made a small scrollbar on mobile. Changed it to `flex-1 justify-center` so it fills the remaining space.

## November 20, 2026

- Descriptions are rich text now, so the snippet uses toPlainText to strip the tags.

**Bugs fixed:**

- `sm:p-8` overrode `pb-24` at 640px and wider, so the last draft sat under the fixed footer. Added `sm:pb-24`.

---

### Components Created

#### **Footer.jsx**

- Used a footer component from daisyUI that has the logo of the website.
- Has the year automated with the basic copyright info which I added.

## October 01, 2026

- Added mobile design to footer.

## October 02, 2026

- Updated the CSS for the footer.

#### **Header.jsx**

- Used a header component from daisyUI that has the logo and name of the app on the far left while on the far right is the name of the user and a drop down menu with the options of portfolio and logout.
- Currently does not have the logic yet.

## October 01, 2026

- Added mobile design to header.

## October 20, 2026

- Create a handleLogout function to Header.

## November 14, 2026

- Added a Drafts link to the desktop menu and the mobile dropdown.
- It lives in the Header instead of the home page because the home page header is hidden when there are no published projects, which would leave a user with only drafts unable to reach it.

#### **Hero.jsx**

- Used a hero component from daisyUI that has a short summary of the project on the left side along with a button at the bottom that will either say "Create Project" or "Edit" depending if a project exists or not.
- An image will be on the right side representing the project.
- No logic added yet.

## October 03, 2026

- Added mobile design for hero page.

#### **ThemeController.jsx**

- Used a toggle component from daisyUI that allows you to toggle from light theme to dark theme.
- This will be added with the header component.

## September 27, 2026

- Finished setting up the light theme for the project.
- Had to make a few adjustments for the light theme to go through the project such as adding borders for certain sections and such.

## September 29, 2026

- Finished setting up the dark theme for the project.
- Few adjustments had to be fixed for the dark theme on a few pages.

## September 30, 2026

- Updated the theme controller so that when the user is changing pages and they have dark theme active, it stays on dark theme and not switch back to light theme.
- Added to useEffect localStorage to save the user's preferred theme.

## October 01, 2026

- Updated theme controller by adding a customized size for the icons and a statement whether the screen was compact or not.

## November 20, 2026

- The theme toggle now saves the user's choice to their account instead of only the browser.
- The account's saved theme wins when there is one, and `localStorage` is the fallback for someone who isn't logged in.
- Toggling updates the app right away through `updateUser`, then saves with updateTheme in the background, so the toggle never waits on the network.
- The desktop and mobile toggles in the Header both read the theme from the auth state, so they always agree with each other.

## November 22, 2026

**Testing:**

- Tested theme persistence: the toggle saves and returns a 200, the theme survives a refresh, a second browser logged into the same account opens with the saved theme, a change made in one browser shows up in the other after a refresh, and the theme still matches after logging out and back in. The `theme` field also shows on the user document in Atlas.

---

## June 20, 2026

## Components Created

#### **FABSpeedDial.jsx**

- Used a FAB Speed Dial component from daisyUI that shows additional buttons once clicked and it stays at the bottom right of the screen.
- This will be added to the user's dashboard so that they can create, edit, or delete a project.
- The CSS will be updated for this and all other components once the logic for the frontend has been completed.
- No logic added yet.

## October 01, 2026

- I went ahead a deleted this as I made new adjustments to the app.

---

## August 07, 2026

#### **Loading.jsx**

- Used the Loading component from daisyUI to create the loader.
- No logic added yet.

## October 02, 2026

- Added mobile design to Loading component.
- Added it to app.jsx.

## August 14, 2026

#### **ImageCard.jsx**

- Used the Card component from daisyUI to create the image card component where an image can be added to show how much you've progressed on your project, of something you want to add to your project, etc., and a title for the image as well as a short description for the image.
- This will be connected to the project page itself.
- No logic added yet.

## October 07, 2026

- Added mobile design to image card component.

## November 23, 2026

- Added an optional `onClick` prop. When it is passed the card gets a pointer cursor, a hover shadow, and a "Click to edit or delete" tooltip. Without it the card looks and behaves as before.

## October 16, 2026

#### **Toast.jsx**

- Created Toast component for alerts of success and error.
- Added logic for the toast component.

## October 18, 2026

#### **ProtectedRoute.jsx**

- Created protected route file to protect a user's info and not allow an unauthorized user to try and access a protected URL.

---

### API Created

#### **axios.jsx**

- Created axios instance file so that the url would not need to be hardcoded and for when I connect to AWS, it won't break.

## November 12, 2026

- The base URL reads from `VITE_API_URL` in the frontend `.env`, with `http://localhost:7000` as a fallback, and `withCredentials: true` is set once on the instance so cookies are sent with every request.

## December 10, 2026

- Set it up so that requests stay relative.

## October 24, 2026

#### **projectAPI.jsx**

- Created projectAPI to keep all project API calls in one place.

## October 27, 2026

-Create tasksAPI to keep all the tasks API calls in one place.

## November 09, 2026

- Added the call, uploadProjectImage, to the api file.

## November 12, 2026

- Added updateProjectImage, deleteProjectImage, updateProjectNote, and deleteProjectNote.

## November 14, 2026

- Added getDraftProjects.

## December 11, 2026

- In the production build the base URL is an empty string, so requests like `/api/auth/login` stay relative and go to the same address the page was loaded from. In development it still uses `VITE_API_URL` or `http://localhost:7000`.
- It uses `import.meta.env.PROD` to tell the two apart, so no environment variable is needed on the static site.

#### **userAPI.jsx**

## November 20, 2026

- Created userAPI with updateTheme.

---

## October 16, 2026

## Hooks Created

#### **useToast.jsx**

- Created custom hook to manage toast state so that it can be used anywhere.

## October 18, 2026

#### **useAuth.jsx**

- Created useAuth hook to pass the AuthContext.

---

### Utils Created

#### **richText.js**

## November 20, 2026

- Created toPlainText, which strips the HTML tags from a rich-text description. It adds a space after each paragraph and list item so lists and paragraphs don't run together.
- It also works on older plain-text descriptions, since text without tags comes through unchanged.

## November 20, 2026

- Created one place for theme names (`THEMES`) and one function, applyTheme, that sets `data-theme` on the page and saves it to `localStorage`.
- applyTheme ignores anything that isn't one of the two theme names, which handles accounts that have no saved theme yet.

---

## October 18, 2026

## Context Created

#### **AuthContext.jsx**

- Created AuthContext to pass user authentication globally.

## October 20, 2026

- There was an issue with AuthContext due to there being another React function so a new file was created just for the AuthProvider to be in and the AuthContext in another file.
- Had to also go to other files that had AuthContext and update those with AuthProvider.

## October 22, 2026

#### **AuthProvider**

- Added logic of updateUser so that it updates the user state directly.

## November 20, 2026

- checkAuth and login now call applyTheme with the user's saved theme, so the right theme appears as soon as someone logs in or refreshes, with no flash of the wrong one.
- `main.jsx` was not changed. It still applies the theme from `localStorage` before the first render.

---

## November 07, 2026

## Constants

#### **taskColumns.jsx**

- Moved the columns function that existed in the task board page into it's own separate file due to both project and task board files needing access to the function.
- It is in its own separate file so that the count in the right column in the project file goes up or down depending on how many tasks there are for each task type and it allows both the project and task board page to stay sync together.

---

## November 09, 2026

## CSS File

#### **index.css**

- Added a custom `short` variant (`@custom-variant short (@media (max-height: 600px))`) so the Project page right column gets compact sizing only on very short windows.
- The first version triggered at 760px, which shrank the task count boxes and the buttons on normal laptop windows and left a big gap. Lowered it to 600px.

## November 20, 2026

- Added `.rich-text` styles for the editor and the project description: bullets, numbers, and indentation for lists, which Tailwind removes by default, plus styling for the editor's placeholder text.
- Spacing between blocks uses one rule (`.rich-text > * + *`, 12px) so a paragraph, bulleted list, and numbered list are all spaced evenly. Before, each element had its own margin and a bulleted list and numbered list were squished together.
- After editing `index.css` the lists disappeared even though the CSS was valid. Restarting the Vite dev server fixed it, so a stale build was the cause.

## November 26, 2026

- Rewrote the theme setup. The light theme is now declared with `@plugin "daisyui/theme"` like the dark theme, instead of only being an `@theme` color block, and both themes set their corner radius, sizes, border width, depth, and noise explicitly.
- Buttons get their 5px corners from `--radius-field: 5px` in each theme. `--depth: 0` and `--noise: 0` turn off the 3D gradient and grain on buttons.
- Deleted every `.btn` override for borders and corner radius from both themes.

**Bugs fixed:**

- The X close buttons looked square, and the note delete X too. My `.btn { border-radius: 5px }` rule sat outside any CSS layer, and CSS outside a layer beats DaisyUI's layered styles no matter how specific they are, so it overrode `btn-circle`.
- Outline and dashed buttons showed a black border on hover. The overrides set `border-color: currentColor`, and on hover the text color becomes `info-content`, which is black in the light theme, so the border went black. Removing the overrides fixed it.
- The X buttons had a grainy, semi-transparent look. The light theme was never a full DaisyUI theme, so depth and noise were never set.

**Lesson:**

- Custom CSS that overrides DaisyUI components wins over everything, so it's better to set theme variables than to override component classes.

## November 27, 2026

**Testing:**

- Tested both themes: filled, outline, and dashed buttons at rest and on hover, the modal X buttons, and the note X buttons. No black borders, no grain, and the X buttons are circles.

---

### Deployment (Render)

## December 11, 2026

- Deployed the frontend as a Render Static Site from the frontend GitHub repository: build command `npm install && npm run build`, publish directory `dist`, no environment variables.
- Added two rewrite rules, in this order:
  - `/api/*` rewrites to the backend's `/api/*` on its Render address.
  - `/*` rewrites to `/index.html`, so refreshing on a page like `/project/123` loads instead of showing an error, since React Router handles those paths.
- The first rule has to be a Rewrite, not a Redirect. A redirect sends the browser to the API's own address, which would break the single-address setup.

**Why:**

- The browser only ever sees the static site's address, so the login cookie is first-party and works without a custom domain, and CORS never comes into play.

## December 12, 2026

**Testing:**

- Tested the live site: registering works, and the `token` cookie shows up on the static site's address as HttpOnly, Secure, and SameSite Lax. Refreshing, including on a deep link, keeps the user logged in. Creating a project, adding a note, uploading an image, dragging a task, and changing the theme all worked, and deleting the test account removed its data from the database.
