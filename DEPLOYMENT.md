# 🚀 Deployment Guide: GitHub & Vercel

Follow these steps to share your project on GitHub and go live with Vercel.

## Part 1: Upload to GitHub

1.  **Create a New Repository**:
    *   Go to [GitHub.com](https://github.com/new).
    *   Name it `focus-flow`.
    *   Keep it **Public** (recommended).
    *   Do **NOT** initialize with a README, license, or gitignore (I've already handled these).
    *   Click **Create repository**.

2.  **Connect and Push**:
    *   Open your terminal in the project directory.
    *   Run the following commands (replace `YOUR_USERNAME` with your actual GitHub username):
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/focus-flow.git
    git branch -M main
    git push -u origin main
    ```

---

## Part 2: Deploy to Vercel

1.  **Sign Up / Log In**:
    *   Go to [Vercel.com](https://vercel.com/signup).
    *   Sign in with your **GitHub** account.

2.  **Import Project**:
    *   Click the **Add New...** button and select **Project**.
    *   Find your `focus-flow` repository and click **Import**.

3.  **Configure & Deploy**:
    *   Vercel will automatically detect it's a **Vite** project.
    *   Keep the default settings.
    *   Click **Deploy**.

4.  **Go Live!**:
    *   In a minute or two, your app will be live at a URL like `focus-flow.vercel.app`.

---

> [!TIP]
> **Why Vercel?** 
> Every time you `git push` new changes to GitHub, Vercel will automatically update your live website!
