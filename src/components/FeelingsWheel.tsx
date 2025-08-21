// src/components/FeelingsWheel.tsx

import React from 'react';
import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts'; // Import the type for ECharts options
import { feelingsData } from '../data'; // Import our typed data

const FeelingsWheel: React.FC = () => {
    // Give our configuration object the 'EChartsOption' type
    const option: EChartsOption = {
        series: {
            type: 'sunburst',
            data: feelingsData,
            radius: [0, '95%'],
            label: {
                rotate: 'radial',
            },
            emphasis: {
                focus: 'ancestor',
            },
        },
        tooltip: {
            trigger: 'item',
            formatter: function (params: any) {
                const data = params.data;
                if (data.definition) {
                    return `<strong>${data.name}</strong><br/>${data.definition}<br/><small>Click to view dictionary definition</small>`;
                }
                return `<strong>${data.name}</strong><br/><small>Click to view dictionary definition</small>`;
            }
        },
    };

    // Handle click events to open dictionary
    const onEvents = {
        click: (params: any) => {
            const word = params.data.name.toLowerCase();
            const url = `https://www.merriam-webster.com/dictionary/${word}`;
            window.open(url, '_blank');
        }
    };

    return <ReactECharts option={option} onEvents={onEvents} style={{ height: '80vh', width: '100%' }} />;
};

export default FeelingsWheel;