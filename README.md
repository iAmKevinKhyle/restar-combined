# Project Title: RESTAR SYSTEM

This is the frontend repository for our application, built using React and powered by Node.js. This guide will walk you through setting up, installing dependencies, and running the project locally.

## 🚀 1. Prerequisites (Software Requirements)

Before you begin, ensure you have the following software installed on your machine.

| **Software** | **Version Required** | **Purpose** |
| :------ | :---------- | :------ |
| Node.js [install here](https://nodejs.org/en/download) | >= 18.x | *JavaScript runtime environment.* |
| npm [installed along w/ node.js] | >= 8.x | *Node Package Manager (comes with Node.js).* |
| Git [install here](https://git-scm.com/install/windows) | Latest | *Version control for cloning the repository.* |
### 🛠️ Checking Installation

You can verify your installations by running these commands in your terminal:

```
node -v
npm -v
git --version
```

If you need to install or update Node.js, it's highly recommended to use a version manager like NVM (Node Version Manager).

## 📦 2. Setup and Installation

Follow these steps to get the project running on your local machine.

### 2.1. Clone the Repository

First, use Git to clone the project from its remote source:

### 1. Navigate to the directory where you want to store the project (or create Projects folder in desktop)
```
cd ~/Projects/
```
### 2. Clone the repository using HTTPS or SSH
```
git clone https://github.com/iAmKevinKhyle/restar-combined.git
```
### 3. Enter the project directory
```
cd restar-combined
```

### 2.2. Install Dependencies

Once inside the project folder, install all the required Node.js packages (dependencies).

### Use npm (Node Package Manager)(eto ang gagamitin)
```
npm install
```
### OR, if the project uses Yarn (wag na pansinin to):
```
yarn install
```

This command reads the package.json file and downloads all necessary libraries into the node_modules folder.

## ▶️ 3. Running the Application

After installing the packages, you can start the local development server.

### 3.1. Start the Development Server

Execute the start script defined in the package.json file. This command typically:

Bundles the React code (using tools like Webpack or Vite).

Starts a live-reloading development server.

Automatically opens the application in your default web browser.
```
npm run dev
```
or
```
npm start
```

The application should automatically open at http://localhost:[PORT_NUMBER] (usually http://localhost:5173).

The terminal will usually display the exact URL where the application is running.

---------------------------------------------
### 3.2. Building for Production (for deployment only, ignore this line in development)

To create an optimized, static version of the application ready for deployment:
```
npm run build
```

This command generates the optimized static files in a directory (typically named build or dist). These files are what you would push to a hosting provider.

## 🧩 4. Available Scripts

In the project directory, you can run the following standard scripts:

| **Script** | **Command** | **Description** |
| :------ | :---------- | :------ |
| Start | `npm start` | *Starts the development server with hot reloading.* |
| Build | `npm run build` | *Builds the app for production to the build folder.* |
| Test | `npm test` | *Launches the test runner in interactive watch mode.* |
| Eject | `npm run eject` | *Removes the single build dependency from your project. (Use with caution)* |

## 🤝 5. Contribution

Please read the [CONTRIBUTING.md] file (if available) for details on our code of conduct and the process for submitting pull requests to us.