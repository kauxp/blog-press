# Blog Platform

This is a blog platform built with Next.js, TypeScript, tRPC, Drizzle ORM, and Tailwind CSS.

## Features

- Create, edit, and delete blog posts.
- Markdown support for post content.
- Category management.
- Dark mode toggle.
- Category based filter

## Technologies Used

-   **Next.js**: React framework for building full-stack web applications.
-   **TypeScript**: Strongly typed programming language that builds on JavaScript.
-   **tRPC**: End-to-end typesafe APIs.
-   **Drizzle ORM**: TypeScript ORM for PostgreSQL.
-   **Tailwind CSS**: A utility-first CSS framework for rapidly building custom designs.
-   **next-themes**: For managing light and dark themes.
-   **Zustand**: A small, fast and scalable bearbones state-management solution.
-   **Radix UI**: UI components.

## Getting Started

### Prerequisites

-   Node.js (v18 or later)
-   npm 
-   PostgreSQL database

### Installation

1.  Clone the repository:
    ```bash
    git clone https://your-repository-url.git
    cd blog-platform
    ```
2.  Install dependencies:
    ```bash
    npm install
    # or
    yarn install
    ```
3.  Set up your environment variables. Create a `.env` file in the root of the project and add the following:
    ```
    DATABASE_URL="postgresql://user:password@host:port/database"
    
    ```
    Replace the placeholder values with your actual database connection string and AWS credentials.

4.  Run database migrations:
    ```bash
    npm run migrate
    # or
    yarn migrate
    ```

### Running the Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Building for Production

```bash
npm run build
# or
yarn build
```

This command builds the application for production to the `.next` folder.

## Linting

```bash
npm run lint
# or
yarn lint
```

## Trade-offs and Decisions

-   **next-themes for Dark Mode**: Chose `next-themes` for its ease of integration with Next.js and its ability to handle system theme preferences, providing a seamless user experience.
-   **Centralized ThemeProvider**: Wrapped the entire application with `ThemeProvider` in `app/layout.tsx` to ensure theme context is available globally and to manage theme changes efficiently.
-   **Category Handling in PostForm**: The initial `PostForm` expected `categories` directly on the `post` object. Since categories are linked via a separate `posts_categories` table, the `getById` tRPC procedure was updated to explicitly fetch and include category data, ensuring the form receives the necessary information for editing.

## tRPC Router Structure

The tRPC router is organized into two main parts: `posts` and `categories`.

-   **`postsRouter`**: Handles all post-related operations, including creating, reading, updating, and deleting posts. It also includes procedures for listing posts and retrieving a post by its slug or ID.
-   **`categoriesRouter`**: Manages categories, with procedures for creating, listing, updating, and deleting categories.
