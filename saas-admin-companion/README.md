# SaaS Admin Companion

An open-source boilerplate to build a secure AI assistant for your SaaS or WordPress site using **Pylar AI**.

## 🚀 Concept
This project defines **Governed SQL Views**—a secure layer that sits between your database and your AI agent.
Instead of giving an AI full `SELECT *` access (which reveals password hashes, emails, PII), you create specific views that only expose:
- Aggregated stats (Daily Active Users, Revenue)
- Safe extracts (Error logs without user IDs)
- Public content (Post titles, status)

## 📂 Project Structure
- `sql/wordpress_views.sql`: Drop-in SQL to make your WordPress site AI-ready.
- `sql/generic_saas_views.sql`: SQL patterns for standard Web Apps (React/Node + Postgres).
- `src/agent.ts`: A demo CLI "companion" that acts as the user interface.

## 🛠️ Setup

### 1. Configure the Database (WordPress)
You need to create the "Safe Views" in your WordPress database. This does NOT change your data, it just creates a window for the AI to look through.

**Option A: Using phpMyAdmin (Most Common)**
1.  Log in to your hosting's cPanel or phpMyAdmin.
2.  Select your WordPress database (often named something like `wp_myblog`).
3.  Click the **"SQL"** tab at the top.
4.  Open the file `sql/wordpress_views.sql` from this project.
5.  Copy all the text and paste it into the phpMyAdmin SQL box.
6.  Click **"Go"** or **"Execute"**.

**Option B: Using Command Line**
If you have SSH access:
```bash
mysql -u your_user -p your_database_name < sql/wordpress_views.sql
```

### 2. Connect to Pylar
1.  Go to [Pylar.ai](https://pylar.ai) and create a new Project.
2.  Connect your database (you will need your DB host, user, and password).
3.  **Crucial**: When asked which tables to share, select **ONLY** the views we just created:
    - `view_wp_health_monitor`
    - `view_wp_recent_activity`
4.  Pylar will give you an **MCP Server URL**. Copy this!

### 3. Run the Companion
1.  Copy `.env.example` to `.env` (optional, for real configuration later).
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the demo agent:
    ```bash
    npm start
    ```
    *This runs the simulation. To make it real, you would edit `src/agent.ts` to use the Pylar URL.*
