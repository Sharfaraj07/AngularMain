# Angular People Management System

A modern Angular 7/8 Single Page Application for managing people with full CRUD functionality.

![Angular](https://img.shields.io/badge/Angular-7.2-red)
![TypeScript](https://img.shields.io/badge/TypeScript-3.2-blue)

## 🚀 Live Demo

[View Live Application](#) <!-- Add your deployment link here -->

## ✨ Features

- **View People** - Display users in a responsive table with avatars
- **Edit People** - Update first and last names with form validation
- **Delete People** - Confirmation dialog before deletion
- **Modern UI** - Gradient design with smooth animations
- **Responsive** - Works on all screen sizes

## 🛠️ Technologies

- Angular 7/8
- TypeScript
- RxJS
- HttpClient
- Reactive Forms
- Angular Router

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

2. Install dependencies:
```bash
npm install
```

3. Run the application:
```bash
npm start
```

4. Open browser:
```
http://localhost:4200
```

## 🎯 Usage

- **View List**: Navigate to `/people` to see all users
- **Edit User**: Click the green "Edit" button
- **Delete User**: Click the red "Delete" button and confirm

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── people-list/      # List view component
│   │   ├── person-edit/      # Edit form component
│   │   └── person-delete/    # Delete confirmation component
│   ├── models/               # TypeScript interfaces
│   ├── services/             # HTTP service layer
│   ├── app-routing.module.ts # Route configuration
│   └── app.module.ts         # Root module
```

## 🔧 Configuration

The application uses mock data by default. To switch to a real API:

1. Open `src/app/services/people.service.ts`
2. Change `useMockData = false` (line 11)

## 📝 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run unit tests
- `npm run lint` - Lint the code

## 🌐 Deployment

This application can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- Firebase Hosting

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed instructions.

## 📄 License

MIT License

## 👨‍💻 Author

Built with Angular 7/8 following best practices.
