# Chatbot Flow Builder

A simple and extensible chatbot flow builder built with React and React Flow. This application allows you to create conversation flows by connecting text message nodes together.

## Features

### ✅ Implemented Features

1. **Text Node**
   - Drag and drop text message nodes from the nodes panel
   - Each node has a source handle (bottom) and target handle (top)
   - Source handles can only have one outgoing connection
   - Target handles can have multiple incoming connections
   - Click on a node to edit its text content

2. **Nodes Panel**
   - Extensible design for adding new node types in the future
   - Currently supports Message nodes
   - Drag and drop functionality to add nodes to the canvas

3. **Settings Panel**
   - Replaces the nodes panel when a node is selected
   - Text area to edit the selected node's message content
   - Real-time updates as you type

4. **Flow Validation**
   - Save button validates the flow structure
   - Prevents saving flows with multiple nodes that have no outgoing connections
   - Only the last node in a flow should have no outgoing connections

5. **React Flow Integration**
   - Full React Flow functionality (zoom, pan, minimap, controls)
   - Custom node styling
   - Edge connections between nodes
   - Background grid for better visual guidance

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

```bash
npm run dev
```

The application will start on `http://localhost:5173`

## Usage

1. **Adding Nodes**: Drag a "Message" node from the left panel onto the canvas
2. **Connecting Nodes**: Click and drag from the bottom handle of one node to the top handle of another
3. **Editing Nodes**: Click on any node to open the settings panel and edit its text
4. **Saving**: Click the "Save Flow" button to save your flow (with validation)

## Project Structure

```
src/
├── components/
│   ├── TextNode.jsx          # Text message node component
│   ├── NodesPanel.jsx        # Left sidebar with draggable nodes
│   └── SettingsPanel.jsx     # Settings panel for editing nodes
├── FlowBuilder.jsx           # Main flow builder component
├── App.jsx                   # Root application component
├── App.css                   # Application styles
└── main.jsx                  # Application entry point
```

## Extensibility

The application is designed to be easily extensible:

- **Adding New Node Types**: Add new node types to the `nodeTypes` array in `NodesPanel.jsx`
- **Custom Node Components**: Create new node components following the pattern in `TextNode.jsx`
- **Additional Settings**: Extend the `SettingsPanel.jsx` to handle different node types

## Technologies Used

- **React 19** - UI framework
- **React Flow** - Flow diagram library
- **Vite** - Build tool and development server
- **CSS3** - Styling with modern CSS features

## Future Enhancements

- Add more node types (buttons, conditions, API calls, etc.)
- Save/load flows from local storage or API
- Export flows as JSON or images
- Undo/redo functionality
- Node grouping and subflows
- Real-time collaboration
- Flow templates and examples

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for your own chatbot flow builders!