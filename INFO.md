# Eneba Home Task — Workflow Guide

## Overview

My approach on using AI agents, to recreate provided website and described functionality.

## Day 1 (research & plan)

1. **Uploaded provided screenshot**
   ```bash
   Create .md file with insttructions to replicate identical layout to provided screenshot.
   ```

2. **Created instructions.md files for agents**
   ```bash
   Create .md file for a senior front-end programmer AI agent. He will use React And tailwindCSS.
   ```
   ```bash
   Create .md file for a senior back-end programmer AI agent. He will use laravel, mariaDB.
   ```
   ```bash
   Create .md file for a senior QA engineer AI agent.
   ```

3. **Tasked agents to create a plan**
   ```bash
      Generate plan and structure using eneba-style.instructions.md, use front-end.instructions.md and back-end.instructions.md.
   ```

4. **Assets**
   Downloaded Cover arts, Logotypes, and certain UI elements for as close as possible identical look.

## Day 2 (implementation & iteration)

5. **Setup**
installed React + TwCSS for front-end;
installed Laravel, and set up mariaDB using XAMPP.

6. **Implementation**
   ```bash
      Use:  front-end.instructions.md
            back-end.instructions.md
            tester.instructions.md
            eneba-style.instructions.md
      Implement: plan.instructions.md
   ```

7. **Touch-ups**
      Added 4th game to seeder(Cyberpunk2077), to check how layout looks with more games.
      Manual TaiwlindCSS updates and small Ai promtps like "align left", add opacity, etc.
      ```bash
            Update: eneba-style.instructions.md
            Create: README.md for local setup instructions            
       ```

## Day 3-4
8. **Hosting**
      Changed from MariaDB to PostgreSQL, to be supported by fly.io
      Had to run multiple iterations to setup docker and finally launch the app.

      

9. **Challenges**
      I faced multiple challenges. Difficult to maintain and review code of AgenticAI and to keep up with the changes. Note to self that in the future, should give more time for research and planning phases. Biggest issue was with the hosting part, since i didn't have separate instructions.md for setting up docker and fly.io logics.
      The knowledge what to do was there, but the application was lacking on my part, felt too reliant on the AI.

10. **Summary**
   The app is hosted at:
      https://eneba-home-task.fly.dev
   Public API: 
      https://eneba-home-task.fly.dev/api/products

      instructions how to launch are added on README.md file.