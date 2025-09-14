// defining the the node type - TextNode
const nodeTypes = [
    {
        type: 'textNode',
        label: 'Message',
        icon: '💬',
        description: 'Send a text message'
    }
];

// create the custom nodeType to show the new node button
const NodeType = ({ nodeType, onDragStart }) => {
    return (
        <div
            className="node-type"
            draggable
            onDragStart={(event) => onDragStart(event, nodeType)}
        >
            <div className="node-type-icon">{nodeType.icon}</div>
            <div className="node-type-info">
                <div className="node-type-label">{nodeType.label}</div>
                <div className="node-type-description">{nodeType.description}</div>
            </div>
        </div>
    );
};

// create the node panel which allows to drag and drop new nodes
const NodesPanel = ({ onDragStart }) => {
    return (
        <div className="nodes-panel">
            <div className="nodes-panel-header">
                <h3>Nodes</h3>
                <p>Drag nodes to the canvas</p>
            </div>
            <div className="nodes-panel-content">
                {nodeTypes.map((nodeType) => (
                    <NodeType
                        key={nodeType.type}
                        nodeType={nodeType}
                        onDragStart={onDragStart}
                    />
                ))}
            </div>
        </div>
    );
};

export default NodesPanel;
