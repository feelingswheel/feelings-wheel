// src/components/FeelingsWheel.tsx

import React, { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';
import Modal from 'react-modal';
import { Heart } from 'lucide-react';
import { feelingsData } from '../data';
import type { FeelingNode } from '../data';

// Set the app element for accessibility
Modal.setAppElement('#root');

const FeelingsWheel: React.FC = () => {
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [selectedEmotion, setSelectedEmotion] = useState<FeelingNode | null>(null);

    const openModal = (emotion: FeelingNode) => {
        setSelectedEmotion(emotion);
        setModalIsOpen(true);
    };

    const closeModal = () => {
        setModalIsOpen(false);
        setSelectedEmotion(null);
    };

    // Give our configuration object the 'EChartsOption' type
    const option: EChartsOption = {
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
    };

    // Handle click events to open modal
    const onEvents = {
        click: (params: any) => {
            const emotionData = params.data;
            openModal(emotionData);
        }
    };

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
            height: '66vh',
            borderRadius: '12px',
            border: 'none',
            padding: '0',
            overflow: 'hidden',
            backgroundColor: '#242424',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        },
    };

    return (
        <>
            <ReactECharts option={option} onEvents={onEvents} style={{ height: '90vh', width: '90vh' }} />

            <Modal
                isOpen={modalIsOpen}
                onRequestClose={closeModal}
                style={modalStyles}
                contentLabel="Emotion Details"
            >
                {selectedEmotion && (
                    <div className="h-full flex">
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
                            <div className="flex justify-end space-x-3 mt-6">
                                <button className="px-6 py-2 bg-gray-600 text-gray-200 rounded-lg hover:bg-gray-500 transition-colors">
                                    Edit Story
                                </button>
                                <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                                    Save Note
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </>
    );
};

export default FeelingsWheel;