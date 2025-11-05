
```
# SimpleChat

A minimal chatbot interface built with React. It simulates real-time user–bot interactions using the **premium-chatbot** library and includes a typing spinner, header, and clean visual layout.

## Features
- User and bot message display with avatars  
- Loading spinner during bot reply generation  
- Auto-scroll to latest message  
- Centralized primary color via CSS variable  
- Modular React components for clarity and reusability  

## Folder Structure
```

simple-chat/
│
├── public/
│   ├── robot.png
│   ├── user.png
│   └── spinner.gif
│
└── src/
├── components/
│   ├── ChatHeader.jsx
│   ├── ChatMessages.jsx
│   ├── ChatMessage.jsx
│   └── ChatInput.jsx
│
├── App.css
├── index.css
├── App.jsx
└── main.jsx

````

## Setup
```bash
git clone https://github.com/your-username/simple-chat.git
cd simple-chat
npm install
npm run dev
````

## Usage

1. Type a message in the input box.
2. Click **Send** or press **Enter**.
3. The bot will display a typing spinner before responding automatically.

## Technologies

* React
* premium-chatbot
* Vanilla CSS

## License

MIT License

```
```
