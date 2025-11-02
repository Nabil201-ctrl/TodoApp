# Next.js HNG Todo App with Convex

This is a simple Todo application built with Next.js, Convex, and Tailwind CSS. It allows users to create, manage, and filter their todos. The application features a clean interface with both light and dark themes.

## Features

*   **Create Todos**: Quickly add new tasks to your list.
*   **Mark as Complete**: Toggle the completion status of each todo.
*   **Delete Todos**: Remove tasks you no longer need.
*   **Filter Todos**: View all, active, or completed tasks.
*   **Clear Completed**: Easily remove all completed todos at once.
*   **Light & Dark Mode**: Switch between light and dark themes for comfortable viewing.
*   **Drag and Drop**: Reorder your todos with a simple drag-and-drop interface.

## Tech Stack

*   [Next.js](https://nextjs.org/) - The React framework for building full-stack web applications.
*   [Convex](https://www.convex.dev/) - A modern backend-as-a-service platform for building real-time applications.
*   [React](https://reactjs.org/) - A JavaScript library for building user interfaces.
*   [TypeScript](https://www.typescriptlang.org/) - A typed superset of JavaScript that compiles to plain JavaScript.
*   [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework for rapid UI development.
*   [Lucide React](https://lucide.dev/guide/packages/lucide-react) - A library of simply designed, beautiful icons.

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

*   Node.js (version 14 or later)
*   npm or yarn

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/Nabil201-ctrl/your-repo-name.git
    cd your-repo-name
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Set up Convex:**

    *   Sign up for a free Convex account at [https://www.convex.dev/](https://www.convex.dev/).
    *   Install the Convex CLI:

        ```bash
        npm install -g convex
        ```

    *   Initialize Convex in your project:

        ```bash
        npx convex dev
        ```

        This command will guide you through logging in and creating a new project. It will also generate a `.env.local` file with your Convex credentials.

4.  **Run the development server:**

    ```bash
    npm run dev
    # or
    yarn dev
    ```

    Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Folder Structure

```
.
├── app/
│   ├── components/       # Reusable UI components
│   ├── context/          # React context providers
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page component
├── convex/
│   ├── schema.ts         # Convex database schema
│   └── todos.ts          # Convex query and mutation functions
├── public/
│   └── ...               # Static assets
└── ...
```

## Deployment

This application is ready to be deployed to [Vercel](https://vercel.com/). For detailed instructions, refer to the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

When deploying, you will need to set up your Convex environment variables in your Vercel project settings.

## Contributing

Contributions are welcome! If you have any suggestions or find any bugs, please open an issue or submit a pull request.