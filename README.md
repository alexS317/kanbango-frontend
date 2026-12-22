<a id="readme-top"></a>
<!-- PROJECT SHIELDS -->
<!--
*** I'm using markdown "reference style" links for readability.
*** Reference links are enclosed in brackets [ ] instead of parentheses ( ).
*** See the bottom of this document for the declaration of the reference variables
*** https://www.markdownguide.org/basic-syntax/#reference-style-links
-->

<!-- PROJECT LOGO -->
<br />
<div align="center">
<h1 align="center">KanbanGo (Frontend)</h1>

  <p align="center">
    Project and task management application with collaborative features.
    <br />
        <a href="https://github.com/alexS317/kanbango-backend"><strong>Backend repository</strong></a>
    <br />
  </p>
</div>

<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->

## About The Project

This is the frontend part of my full stack project KanbanGo. It is an application for managing projects boards and tasks on them, with the additional option of working in collaboration with other board members.
I started this project because I wanted to go through the full process of building everything myself, in this part I'm trying to build a web application that looks nice and is easy to use.

<p align="right">(<a href="#readme-top">back to top</a>)</p>

### Built With

- [![Nuxt][Nuxt.com]][Nuxt-url]
- [![Tailwind CSS][TailwindCSS.com]][TailwindCSS-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- GETTING STARTED -->

## Getting Started

Here you find the instructions on how to set up the project locally.

### Prerequisites

Make sure you have the following installed:

- [node.js](https://nodejs.org/en/download) (v22 or later, LTS is recommended)

### Installation

1. Clone the repo (or download the project as a zip file)
   ```sh
   git clone https://github.com/alexS317/kanbango-frontend.git
   cd kanbango-frontend
   ```
2. Install NPM dependencies
   ```sh
   npm install
   ```
3. Start the development server
   ```sh
   npm run dev
   ```
4. Open your browser at http://localhost:3000/

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- USAGE EXAMPLES -->

## Usage

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ROADMAP -->

## Roadmap

- [ ] Add basic user authentication
- [ ] Add personal user dashboard and navigation
- [ ] Add board view and edit form(s)
  - [ ] Add customizable categories
  - [ ] Implement draggable category reordering
- [ ] Add task view and edit form(s)
  - [ ] Implement task status change via dragging
- [ ] Add collaboration features
  - [ ] Invite users to boards via email
  - [ ] Manage member roles
  - [ ] Implement notifications (task assignment, status change of assigned task, etc.)
- [ ] Improve authentication (email verification when signing up, password resetting)
- [ ] Add extra user profile customisation features (profile picture etc.)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- ACKNOWLEDGMENTS -->

## Acknowledgments

- Based on [Best README Template](https://github.com/othneildrew/Best-README-Template)

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

<!-- Shields.io badges. You can a comprehensive list with many more badges at: https://github.com/inttter/md-badges -->

[Nuxt.com]: https://img.shields.io/badge/Nuxt-00DC82?style=for-the-badge&logo=nuxt&logoColor=white
[Nuxt-url]: https://nuxt.com/
[TailwindCSS.com]: https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white
[TailwindCSS-url]: https://tailwindcss.com/
