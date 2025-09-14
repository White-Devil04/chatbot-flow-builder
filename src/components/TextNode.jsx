import { Handle, Position } from '@xyflow/react';

// create the custom node which has two handles top-bottom with custom content
const TextNode = ({ data, isConnectable }) => {
    return (
        <div className="text-node">
            <Handle
                type="target"
                position={Position.Top}
                isConnectable={isConnectable}
                style={{ background: '#888' }}
            />
            <div className="text-node-content">
                <div className="text-node-header">
                    <span className="text-node-icon">💬</span>
                    <span className="text-node-title">Send Message</span>
                </div>
                <div className="text-node-body">
                    {data.text || 'Click to edit message...'}
                </div>
            </div>
            <Handle
                type="source"
                position={Position.Bottom}
                isConnectable={isConnectable}
                style={{ background: '#888' }}
            />
        </div>
    );
};

export default TextNode;
