# 🤖 Chatbot Flow Builder

[![React](https://img.shields.io/badge/React-19-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0+-purple.svg)](https://vitejs.dev/)
[![React Flow](https://img.shields.io/badge/React%20Flow-12.0+-green.svg)](https://reactflow.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green.svg)](https://nodejs.org/)

A modern, extensible chatbot flow builder built with React and React Flow. Create conversation flows by connecting text message nodes with drag-and-drop functionality, perfect for designing chatbot interactions and decision trees.

## ✨ Core Features

### 🎯 Node Management
- 🔍 Drag and drop text message nodes from the nodes panel
- 👥 Each node has directional handles (source at bottom, target at top)
- 📝 Click any node to edit its message content in real-time
- 🎨 Custom node styling with modern UI design

### 🔗 Flow Connections
- ➡️ One-way connections: each node can have only one outgoing connection
- ↗️ Multiple incoming connections allowed per node
- 🎯 Visual edge arrows showing flow direction
- ⚡ Real-time connection validation

### ⚙️ Settings & Validation
- 📋 Dynamic settings panel that appears when selecting nodes
- ✅ Flow validation on save (ensures proper flow structure)
- 🚫 Prevents invalid flows with multiple disconnected branches
- 💾 Save flows with comprehensive error checking

### 🎮 Interactive Canvas
- 🖱️ Full React Flow functionality (zoom, pan, minimap, controls)
- 🎨 Grid background for precise node placement
- 📱 Responsive design for different screen sizes
- 🔄 Smooth animations and transitions

## 🛠️ Technical Implementation

### 🎨 Frontend (React + Vite)
- **UI Framework**: React 19 with modern hooks and components
- **Flow Engine**: React Flow for interactive node-based diagrams
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: CSS3 with custom properties and modern layouts
- **State Management**: React state with optimized re-renders

### 🔧 Architecture
- **Component Structure**: Modular, reusable components
- **Node System**: Extensible node types with custom handles
- **Event Handling**: Optimized callbacks for drag, drop, and connections
- **Validation Logic**: Comprehensive flow structure checking

## 📁 Project Structure

```bash
├── public/
│   └── vite.svg              # Vite logo asset
├── src/
│   ├── components/
│   │   ├── TextNode.jsx      # Text message node component
│   │   ├── NodesPanel.jsx    # Left sidebar with draggable nodes
│   │   └── SettingsPanel.jsx # Settings panel for node editing
│   ├── FlowBuilder.jsx       # Main flow builder component
│   ├── App.jsx               # Root application component
│   ├── App.css               # Global application styles
│   ├── index.css             # Base CSS styles
│   └── main.jsx              # Application entry point
├── package.json              # Project dependencies and scripts
├── vite.config.js            # Vite configuration
└── eslint.config.js          # ESLint configuration
```

## ⚙️ Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/White-Devil04/chatbot-flow-builder.git
   cd chatbot-flow-builder
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   - Navigate to `http://localhost:5173`
   - Start building your chatbot flows!

## 📝 Usage

1. **Add Nodes**: Drag "Message" nodes from the left panel onto the canvas
2. **Connect Nodes**: Drag from the bottom handle of one node to the top handle of another
3. **Edit Content**: Click any node to open the settings panel and modify its text
4. **Validate & Save**: Click "Save Flow" to validate and save your conversation flow
5. **Navigate**: Use zoom, pan, and minimap controls for better canvas navigation

## 📋 Requirements

- Node.js 18+
- npm or yarn
- Modern web browser with ES6+ support
- Minimum screen resolution: 1024x768

## 💻 Development

The project uses modern web development practices:

- **React 19**: Latest React features with concurrent rendering
- **Vite**: Lightning-fast development server and optimized builds
- **React Flow**: Powerful library for node-based interfaces
- **ESLint**: Code quality and consistency
- **CSS3**: Modern styling with custom properties

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🔧 Extensibility

The application is designed for easy extension:

- **New Node Types**: Add to `nodeTypes` array in components
- **Custom Components**: Follow the `TextNode.jsx` pattern
- **Additional Settings**: Extend `SettingsPanel.jsx` for new node properties
- **Validation Rules**: Modify validation logic in `FlowBuilder.jsx`

## 🚀 Future Enhancements

- [ ] Multiple node types (buttons, conditions, API calls)
- [ ] Flow persistence (localStorage, database)
- [ ] Export flows as JSON/images
- [ ] Undo/redo functionality
- [ ] Node grouping and subflows
- [ ] Real-time collaboration
- [ ] Flow templates and examples
- [ ] Integration with chatbot platforms

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


---

**Built with ❤️ using React, Vite, and React Flow**