import { useState, useCallback, useRef } from 'react';
import {
    ReactFlow,
    ReactFlowProvider,
    addEdge,
    useNodesState,
    useEdgesState,
    Controls,
    Background,
    MiniMap,
    MarkerType,
    useReactFlow
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import TextNode from './components/TextNode';
import NodesPanel from './components/NodesPanel';
import SettingsPanel from './components/SettingsPanel';

const nodeTypes = {
    textNode: TextNode,
};



// Separate component for the ReactFlow canvas that can use useReactFlow hook
function FlowCanvas({
    nodes,
    setNodes,
    onNodesChange,
    edges,
    onEdgesChange,
    onConnect,
    onNodeClick,
    onPaneClick,
}) {

    const { screenToFlowPosition } = useReactFlow();

    // onDragOver, onDrop function for ReactFlow

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);


    const onDrop = useCallback(
        (event) => {
            event.preventDefault();;

            const type = "textNode";

            // screenToFlowPosition helps to translate screen position to flow position
            const position = screenToFlowPosition({
                x: event.clientX,
                y: event.clientY,
            });

            // create a new node where the node is dropped
            const newNode = {
                id: `textNode-${Date.now()}`,
                type: type,
                position: position,
                data: { text: 'Test message' },
            };

            setNodes((nds) => nds.concat(newNode));
        },
        [screenToFlowPosition, setNodes]
    );

    return (
        <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            nodeTypes={nodeTypes}
        >
            <Controls style={{ color: '#222', background: '#fff' }} />
            <MiniMap maskColor="#aaa" />
            <Background variant="dots" gap={20} size={0.5} />
        </ReactFlow>
    );
}


function FlowBuilder() {
    // useNodeState is similar to useState which also manage the position change of node
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [selectedNode, setSelectedNode] = useState(null);
    const [showSettings, setShowSettings] = useState(false);
    const reactFlowWrapper = useRef(null);

    // onConnect function it also checks that the there should be just one connection going from sourceHandle
    const onConnect = useCallback((params) => {
        setEdges((eds) => {
            if (eds.some(edge => edge.source === params.source)) {
                alert('Each node can have only one outgoing connection.');
                return eds;
            }
            // markerEnd is used to make the directional edge to show the source and target node.
            return addEdge({ ...params, markerEnd: { type: MarkerType.ArrowClosed } }, eds);
        });
    }, [setEdges]);

    // show the node info when clicked on the node
    const onNodeClick = useCallback((event, node) => {
        setSelectedNode(node);
        setShowSettings(true);
    }, []);

    // show the setting panel if no node is selected
    const onPaneClick = useCallback(() => {
        setSelectedNode(null);
        setShowSettings(false);
    }, []);

    //update the change in the seleted node
    const onUpdateNode = useCallback((nodeId, newData) => {
        setNodes((nds) =>
            nds.map((node) =>
                node.id === nodeId ? { ...node, data: { ...node.data, ...newData } } : node
            )
        );
    }, [setNodes]);


    const onDragStart = (event, nodeType) => {
        event.dataTransfer.setData(nodeType.type);
        event.dataTransfer.effectAllowed = 'move';
    };

    // validate function to find that each nod has one outgoing edge or not
    const validateFlow = () => {
        if (nodes.length <= 1) {
            return { isValid: true };
        }

        // Check if any node (except the last one) has no outgoing edges
        const nodesWithNoOutgoingEdges = nodes.filter(node => {
            const hasOutgoingEdge = edges.some(edge => edge.source === node.id);
            return !hasOutgoingEdge;
        });

        if (nodesWithNoOutgoingEdges.length > 1) {
            return {
                isValid: false,
                error: 'Multiple nodes have no outgoing connections. Only the last node in the flow should have no outgoing connections.'
            };
        }

        return { isValid: true };
    };

    // save the currwnt state of the node connection and returns in console.
    const onSave = () => {
        const validation = validateFlow();
        if (!validation.isValid) {
            alert(`Error: ${validation.error}`);
            return;
        }

        const flowData = {
            nodes: nodes.map(node => ({
                id: node.id,
                type: node.type,
                position: node.position,
                data: node.data
            })),
            edges: edges.map(edge => ({
                id: edge.id,
                source: edge.source,
                target: edge.target
            }))
        };

        console.log('Flow saved:', flowData);
        alert('Flow saved successfully!');
    };

    return (
        <div className="flow-builder">
            <div className="flow-builder-sidebar">
                {!showSettings ? (
                    <div>
                        <NodesPanel onDragStart={onDragStart} />
                    </div>
                ) : (
                    <SettingsPanel
                        selectedNode={selectedNode}
                        onUpdateNode={onUpdateNode}
                    />
                )}
            </div>

            <div className="flow-builder-main">
                <div className="flow-builder-header">
                    <h1>Chatbot Flow Builder</h1>
                    <div>
                        <button className="save-button" onClick={onSave}>
                            Save Flow
                        </button>
                    </div>
                </div>

                <div className="flow-builder-canvas" ref={reactFlowWrapper}>
                    <FlowCanvas
                        nodes={nodes}
                        setNodes={setNodes}
                        onNodesChange={onNodesChange}
                        edges={edges}
                        onEdgesChange={onEdgesChange}
                        onConnect={onConnect}
                        onNodeClick={onNodeClick}
                        onPaneClick={onPaneClick}
                    />
                </div>
            </div>
        </div>
    );
}

export default function FlowBuilderWrapper() {
    return (
        <ReactFlowProvider>
            <FlowBuilder />
        </ReactFlowProvider>
    );
}