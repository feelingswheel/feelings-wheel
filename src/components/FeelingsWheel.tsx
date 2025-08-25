// src/components/FeelingsWheel.tsx

import React, { useState, useMemo, useCallback } from 'react';
import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';
import Modal from 'react-modal';
import { Heart, Trash2 } from 'lucide-react';
import { feelingsData } from '../data';
import type { FeelingNode } from '../data';

// Set the app element for accessibility
Modal.setAppElement('#root');

interface Comment {
    id: string;
    text: string;
    timestamp: Date;
}

const FeelingsWheel: React.FC = () => {
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [selectedEmotion, setSelectedEmotion] = useState<FeelingNode | null>(null);
    const [showComments, setShowComments] = useState(false);
    const [comments, setComments] = useState<Comment[]>([]);
    const [newComment, setNewComment] = useState('');

    const openModal = (emotion: FeelingNode) => {
        setSelectedEmotion(emotion);
        setModalIsOpen(true);
        setShowComments(false);
        loadComments(emotion.name);
    };

    const closeModal = () => {
        setModalIsOpen(false);
        setSelectedEmotion(null);
        setShowComments(false);
        setNewComment('');
    };

    const loadComments = (emotionName: string) => {
        const saved = localStorage.getItem(`emotion-comments-${emotionName}`);
        if (saved) {
            const parsedComments = JSON.parse(saved).map((comment: any) => ({
                ...comment,
                timestamp: new Date(comment.timestamp)
            }));
            setComments(parsedComments);
        } else {
            setComments([]);
        }
    };

    const saveComments = (emotionName: string, commentsToSave: Comment[]) => {
        localStorage.setItem(`emotion-comments-${emotionName}`, JSON.stringify(commentsToSave));
    };

    const addComment = () => {
        if (!newComment.trim() || !selectedEmotion) return;

        const comment: Comment = {
            id: Date.now().toString(),
            text: newComment.trim(),
            timestamp: new Date()
        };

        const updatedComments = [...comments, comment];
        setComments(updatedComments);
        saveComments(selectedEmotion.name, updatedComments);
        setNewComment('');
    };

    const deleteComment = (commentId: string) => {
        if (!selectedEmotion) return;

        const updatedComments = comments.filter(comment => comment.id !== commentId);
        setComments(updatedComments);
        saveComments(selectedEmotion.name, updatedComments);
    };

    const toggleComments = () => {
        setShowComments(!showComments);
    };

    // Memoize the chart options to prevent re-renders
    const option: EChartsOption = useMemo(() => ({
        series: {
            type: 'sunburst',
            data: feelingsData,
            radius: [0, '100%'],
            label: {
                rotate: 'radial',
            },
            emphasis: {
                focus: 'ancestor',
            },
            nodeClick: false, // Disable the default expand/collapse behavior
        },
        tooltip: {
            trigger: 'item',
            formatter: function (params: any) {
                const data = params.data;
                if (data.definition) {
                    return `<strong>${data.name}</strong><br/>${data.definition}<br/>`;
                }
                return `<strong>${data.name}</strong><br/>`;
            }
        },
    }), []);

    // Memoize the event handlers to prevent re-renders
    const onEvents = useMemo(() => ({
        click: (params: any) => {
            const emotionData = params.data;
            openModal(emotionData);
        }
    }), []);

    // Memoize the chart style to prevent re-renders
    const chartStyle = useMemo(() => ({ height: '90vh', width: '90vh' }), []);

    const modalStyles = {
        overlay: {
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(5px)',
            zIndex: 1000,
        },
        content: {
            top: '50%',
            left: '50%',
            right: 'auto',
            bottom: 'auto',
            marginRight: '-50%',
            transform: 'translate(-50%, -50%)',
            width: '66vw',
            height: showComments ? '80vh' : '66vh',
            borderRadius: '12px',
            border: 'none',
            padding: '0',
            overflow: 'hidden',
            backgroundColor: '#242424',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            transition: 'height 0.3s ease-in-out',
        },
    };

    return (
        <>
            <ReactECharts option={option} onEvents={onEvents} style={chartStyle} />

            <Modal
                isOpen={modalIsOpen}
                onRequestClose={closeModal}
                style={modalStyles}
                contentLabel="Emotion Details"
            >
                {selectedEmotion && (
                    <div className="h-full flex flex-col">
                        <div className="flex flex-1">
                            {/* Left side - Icon */}
                            <div className="w-1/3 bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                                <Heart size={120} color="white" fill="white" className="opacity-80" />
                            </div>

                            {/* Right side - Content */}
                            <div className="w-2/3 p-8 flex flex-col justify-between">
                                <div className="flex-1 flex flex-col justify-center">
                                    <h2 className="text-3xl font-bold text-white mb-4 capitalize">
                                        {selectedEmotion.name}
                                    </h2>

                                    <div className="mb-6">
                                        <h3 className="text-lg font-semibold text-gray-300 mb-2">Definition</h3>
                                        <p className="text-gray-400 leading-relaxed">
                                            {selectedEmotion.definition || 'No definition available.'}
                                        </p>
                                    </div>

                                    <div className="mb-6">
                                        <h3 className="text-lg font-semibold text-gray-300 mb-2">Personal Story</h3>
                                        <p className="text-gray-400 leading-relaxed">
                                            {selectedEmotion.personalDescription || 'No personal story available yet. This is where you can add your own insights and experiences about this emotion.'}
                                        </p>
                                    </div>
                                </div>

                                {/* Bottom buttons */}
                                <div className="flex justify-end mt-6">
                                    <button className="mr-2 mb-2 mt-2 ml-2 px-6 py-2 bg-gray-600 text-gray-200 rounded-lg hover:bg-gray-500 transition-colors" style={{ margin: '0.5rem' }}>
                                        Edit Story
                                    </button>
                                    <button
                                        onClick={toggleComments}
                                        className="mr-2 mb-2 mt-2 ml-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                        style={{ margin: '0.5rem' }}
                                    >
                                        {showComments ? 'Hide Comments' : 'Show Comments'}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Comments Section */}
                        {showComments && (
                            <div className="border-t border-gray-600 p-6 bg-gray-800">
                                <h3 className="text-lg font-semibold text-white" style={{ marginLeft: '0.5rem' }}>Comments</h3>

                                {/* Add Comment */}
                                <div className="mb-4" style={{ marginLeft: '0.5rem' }}>
                                    <div className="flex space-x-2">
                                        <textarea
                                            value={newComment}
                                            onChange={(e) => setNewComment(e.target.value)}
                                            placeholder="Add a comment..."
                                            className="flex-1 p-3 bg-gray-700 text-white rounded-lg resize-none border border-gray-600 focus:border-blue-500 focus:outline-none"
                                            rows={1}
                                            style={{ fontSize: '16px' }}
                                        />
                                        <button
                                            onClick={addComment}
                                            disabled={!newComment.trim()}
                                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors self-start"
                                            style={{ margin: '0.5rem' }}
                                        >
                                            Save
                                        </button>
                                    </div>
                                </div>

                                {/* Comments List */}
                                <div
                                    className="space-y-3 overflow-y-auto"
                                    style={{
                                        maxHeight: comments.length > 2 ? '200px' : 'auto',
                                        minHeight: comments.length > 0 ? '100px' : 'auto',
                                        margin: '0.5rem'
                                    }}
                                >
                                    {comments.length === 0 ? (
                                        <p className="text-gray-400 text-center py-4">No comments yet. Add one above!</p>
                                    ) : (
                                        comments
                                            .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                                            .map((comment) => (
                                                <div key={comment.id} className="bg-gray-700 p-4 rounded-lg" style={{ margin: '0.5rem' }}>
                                                    <span className="text-sm text-gray-400 font-bold" style={{ fontStyle: 'bold' }}>
                                                        {comment.timestamp.toLocaleString()}
                                                    </span>
                                                    <div className="flex justify-between items-start">
                                                        <p className="text-white whitespace-pre-wrap">{comment.text}</p>
                                                        <button
                                                            onClick={() => deleteComment(comment.id)}
                                                            className="text-red-400 hover:text-red-300 transition-colors"
                                                            title="Delete comment"
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </>
    );
};

export default FeelingsWheel;