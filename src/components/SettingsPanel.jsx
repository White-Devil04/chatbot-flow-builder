import { useState, useEffect } from "react";

const SettingsPanel = ({ selectedNode, onUpdateNode }) => {
    const [text, setText] = useState("");

    // set the selected node text
    useEffect(() => {
        if (selectedNode) {
            setText(selectedNode.data?.text || "");
        }
    }, [selectedNode]);

    // trigger when there is any change/update in the node name
    const handleTextChange = (event) => {
        const newText = event.target.value;
        setText(newText);

        if (selectedNode && onUpdateNode) {
            onUpdateNode(selectedNode.id, { ...selectedNode.data, text: newText });
        }
    };

    // just for checking if the selectedNode is null then return which in mostl case don't work but for worst case checking
    if (!selectedNode) {
        return (
            <div className="settings-panel">
                <div className="settings-panel-header">
                    <h3>Settings</h3>
                </div>
                <div className="settings-panel-content">
                    <p>Select a node to edit its properties</p>
                </div>
            </div>
        );
    }

    // return the setting of the selected node
    return (
        <div className="settings-panel">
            <div className="settings-panel-header">
                <h3>Settings</h3>
            </div>
            <div className="settings-panel-content">
                <div className="setting-group">
                    <label htmlFor="message-text">Message Text</label>
                    <textarea
                        id="message-text"
                        value={text}
                        onChange={handleTextChange}
                        placeholder="Enter your message..."
                        rows={1}
                    />
                </div>
            </div>
        </div>
    );
};

export default SettingsPanel;
