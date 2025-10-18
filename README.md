# Secure Forum / Mini-Community (Secure Forum Project)

A simple yet fully functional web application (forum-style), created for learning and demonstrating modern security (DevSecOps) practices. The application allows users to register, log in, publish posts, and comment.



## Key Features

* 🔐 **Authentication:** Full user registration and login system (e.g., using JWT tokens)
* ✍️ **Posts:** Create, edit, and delete posts by logged-in users
* 💬 **Comments:** Ability to add comments to posts
* 👤 **Profiles:** Simple user profiles
* 🗨️ **Chat:**  Real-time chat feature

---

## 🏛️ System Architecture

The diagram below shows the general application architecture, data flow, and main system components.

![Web_app_mindmap](https://github.com/user-attachments/assets/1ca50a3e-46da-4347-90d3-21b4ce107536)




---

## 🛠️ Tech Stack

The project is flexible, but the proposed technology stack includes:

| Category | Technology | Description |
| :--- | :--- | :--- |
| 🖥️ **Backend** | `Django` / `Express.js` | The application's core, handling business logic and API |
| 🎨 **Frontend** | `HTML + Bootstrap` lub `React` | User interface (simple (Bootstrap) or reactive (React)) |
| 🗃️ **Database** | `PostgreSQL` | `PostgreSQL` for production|
| ☁️ **Cloud** | `AWS` | Platform for hosting the application |
| 🔄 **CI/CD** | `GitHub Actions` | Automation of testing and deployment |
| 📦 **Containerization** | `Docker` (`docker-compose`) | Ensuring a consistent runtime environment |
| 🏗️ **IaC** | `Terraform` | Managing cloud infrastructure as code |

---

## 🔒 Security Focus

The main goal of this project is to implement security best practices:

* **XSS Protection:** Sanitization of user inputs
* **CSRF Protection:** Use of anti-CSRF tokens in forms
* **Secure Headers:** Use of Helmet.js (for Express) or manual configuration of CSP (Content Security Policy) headers
* **Secure Authentication:** Hashing passwords (e.g., Bcrypt) and using JWT with short expiration times
* **Code Analysis (DevSecOps):** Integration of **SonarCloud** into the CI/CD pipeline for SAST/DAST scanning

---

## ⚙️ Local Setup

To be continued...


