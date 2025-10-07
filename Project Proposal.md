# Project Proposal: AI-powered Notetaking App

## Tech Stack

- Fronted(Web):
  - React: For building the web application, ensuring a consistent and interactive user experience across platforms.
- Backend:
  - Node.js with Express: For handling API requests, server-side logic, and integration with the database.
  - May use python for some AI models.
- Database:
  - MongoDB: A NoSQL database to store and manage static content and any additional data needed by the application.
  - May use a SQL database
- Content Management:
- Hosting:

## Focus of the Project:

The project will be an mostly focused on back-end application. The front-end should be simple and well-organized while the backend should be powerful, fast to make the whole application run seamlessly. 

## Project Type

- Website: A web application accessible through modern browsers.
- Others: Looking forward to make other application after finishing web version.

## Project Goal

The goal of the project is to provide a comfortable user interface with powerful tools that can organize and display the notes in optimal way. The app will serve as a a wonderful assistant tools to help people record and save their times. Provide a positive feedback on taking notes.

## User Demographic

The primary users of the app will be:

- People who like taking notes but not good at or have no time for organizing the notes, this app can automatically organize the notes for the user. User can just write their notes and leave the app, leave the boring and annoying things to the app.
- To learners who taking notes on many subjects or tasks but always lost their notes even they make great effort to organize their notes.
- To people who is taking small notes continuously like learning English vocabulary, this app would provide easy record and wonderful display service, help the user memorize the notes if they want. 

## Data and API

- Data: The content is basically notes of the users.
- API: The API will provide the user's notes.

## Project Approach

### Database Schema

<img src="./images/data-schema.png" alt="data-schema" style="zoom:50%;" />

### Core Functionality

- Smart Categorization
- AI Integration 
  - The AI automatically **analyzes and summarizes** each note.
  - It **classifies** notes into relevant categories based on user settings and content.
- Extendable

### User Flow

<img src="./images/User-flow.png" alt="data-schema" style="zoom: 50%;" />

### Stretch Goals

- **Markdown and Vim Support:** Notes should support Markdown formatting and simple Vim keybindings for fast editing.
- **Custom Modes:** I plan to include different modes, such as a **Learning Mode**, where notes are displayed scientifically and user-friendly — perhaps optimized for study or memory retention.
  Over time, I want users to be able to define their own display “modes” that customize how notes look and behave.