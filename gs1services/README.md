# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
Vp@1856

Roofing - comm / personal

Make this more better by creating a seperate component for the blog in this there is a blogs-container,make it in a seperate component named BlogComponent  
 D:\Websites\gs1services\gs1services\src\Components\ServiceLayout\ServiceLayout.jsx, Also in this folder there are files & all files have defined blogs component in them , create a  
 json file which contain the blog data and share the data from the file to the files in Service D:\Websites\gs1services\gs1services\src\Pages\Service , so basically for the blog part in this website i want a different component & and a json file to save the blog data and the data will be added to the Service files by pointing out the data from the json file


Create a Switch mode Component in my website which converts the design from light to dark and apply it in the header with svg in the design so when i click it the design becomes light and when i click it again the design becomes dark so basically a day and night mode         

---

## Service Pages Component Architecture

This section details the architecture of the service-related pages, explaining how data flows from JSON files to the various React components to create a dynamic and content-rich user experience.

### 1. Overview

The service pages are designed to be modular and data-driven. The main goal is to separate the data (content, images, details) from the UI components. This is achieved by using two primary JSON files that act as a database, and a set of React components that consume this data and render it.

The flow is as follows:
- A user navigates to the main services page.
- They click on a specific service, which takes them to a detailed page for that service.
- This detailed page displays various sub-categories of the service in a tabbed interface.

### 2. Data Sources

There are two main JSON files that power the service pages:

- **`serviceDetails.json`**: This file contains high-level details for each main service category (e.g., "Roofing", "Kitchen"). For each service, it defines content for sections like "Why Choose Us?", "Benefits", and image galleries. This content is typically used on the main page for each service.

- **`serviceSubcatagory.json`**: This file contains the granular details for the sub-categories within each main service. For example, under "Roofing", it has detailed entries for "Asphalt Shingles", "Metal Roofing", etc. Each entry includes a title, image, a detailed description, and a list of key points. This is the primary data source for the `ServiceSubcatagoryTable` component.

### 3. Component Breakdown

#### `OurServices.jsx`
- **UI Part**: This component displays a grid of all the main services offered (Roofing, Siding, etc.). Each service is presented as a card with an icon, title, a brief description, and a "Learn More" link. It uses `framer-motion` for visually appealing animations.
- **Data Part**: The data for the service cards is hardcoded as an array of objects within the component itself. Each object contains the `icon`, `title`, `description`, and the `path` for the link.
- **Communication**: It doesn't fetch external data. Its main purpose is to act as a navigation hub to the individual service pages. Clicking a card navigates the user to the corresponding service page (e.g., `/service-roof`).

#### `ServiceSubcatagoryPage.jsx`
- **UI Part**: This is a simple container page. Its main role is to host the `ServiceSubcatagoryTable` component.
- **Data Part**: It uses the `useParams` hook from `react-router-dom` to extract the `service` name from the URL (e.g., "roofing" from `/service-roof`).
- **Communication**: It acts as a bridge. It gets the service name from the URL and passes it as a `prop` to the `ServiceSubcatagoryTable` component.

#### `ServiceSubcatagoryTable.jsx`
- **UI Part**: This is the core component for displaying detailed service information. It features a two-panel layout:
    - **Left Panel**: A navigation menu with tabs for each sub-category of the selected service.
    - **Right Panel**: The content area, which dynamically displays the details of the selected sub-category. This includes a title, a large image, descriptive paragraphs, a bulleted list of key points with checkmark icons, and a "Request a Free Quote" button. It uses `framer-motion` to animate the content changes in the right panel, providing a smooth user experience.
- **Data Part**:
    - It imports the entire `serviceSubcatagory.json` file.
    - It receives the main `service` name as a prop from `ServiceSubcatagoryPage`.
    - It uses this `service` prop to look up the relevant section in the imported JSON data (e.g., `subcatagoryData['roofing']`).
    - It uses React's `useState` hook to manage which sub-category tab is currently active (`selectedSubcatagory`).
- **Communication**:
    - It gets the main service category from its parent page.
    - When a user clicks a tab in the left panel, the component updates its internal state (`selectedSubcatagory`).
    - This state change triggers a re-render, and the component looks up the new details from the JSON data and displays them in the right panel.

### 4. Data Flow Summary

1.  **User Clicks a Service**: A user on the `/services` page clicks the "Roofing" card in the `OurServices` component.
2.  **Navigation**: The app navigates to `/service-roof`.
3.  **Page Load**: The `ServiceSubcatagoryPage` component loads. It captures the `service` parameter ("roof") from the URL.
4.  **Component Render**: `ServiceSubcatagoryPage` renders the `ServiceSubcatagoryTable` component, passing "roof" as a prop.
5.  **Data Fetching (Local)**: `ServiceSubcatagoryTable` receives the "roof" prop. It imports `serviceSubcatagory.json` and accesses `data['roof']`.
6.  **Initial State**: The component sets its initial state to display the first sub-category in the "roofing" section (e.g., "Asphalt Shingle Roofing").
7.  **Display**: The left panel is populated with tabs for all roofing sub-categories. The right panel displays the detailed content for "Asphalt Shingle Roofing".
8.  **User Interaction**: The user clicks a different tab, for example, "Metal Roofing".
9.  **State Update**: The `onClick` handler updates the `selectedSubcatagory` state to "metal".
10. **Re-render**: The component re-renders. The right panel now looks up and displays the content for "Metal Roofing" from the JSON data, with a smooth animation.