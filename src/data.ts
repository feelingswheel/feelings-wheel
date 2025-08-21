// src/data.ts

// Define the structure of a single node in our wheel.
// A node can have children, making this a recursive type.
export interface FeelingNode {
    name: string;
    value?: number; // 'value' is optional, for the final leaves of the tree (needed for chart sizing)
    definition?: string; // 'definition' is optional, for the final leaves of the tree (used for descriptions)
    itemStyle?: {
        color?: string; // Optional color for the item
    };
    children?: FeelingNode[]; // 'children' is optional, for the branches
}

// Our data, now strongly typed as an array of FeelingNode.
export const feelingsData: FeelingNode[] = [
    {
        name: 'Happy',
        definition: 'Feeling or showing pleasure or contentment',
        itemStyle: {
            color: '#5A8A5A' // Muted green for happiness and growth
        },
        children: [
            {
                name: 'Proud',
                value: 1,
                definition: 'Feeling deep satisfaction from one\'s own achievements',
                children: [{ name: 'Successful', value: 1, definition: 'Feeling accomplished and having achieved goals' }],
            },
            {
                name: 'Optimistic',
                definition: 'Hopeful and confident about the future',
                children: [
                    { name: 'Hopeful', value: 1, definition: 'Having confidence about the future' },
                    { name: 'Inspired', value: 1, definition: 'Feeling motivated and creative' }
                ],
            },
        ],
    },
    {
        name: 'Sad',
        definition: 'Feeling or showing sorrow and unhappiness',
        itemStyle: {
            color: '#5B7FA6' // Muted blue-gray for sadness
        },
        children: [
            {
                name: 'Lonely',
                definition: 'Feeling sad because of lack of friends or company',
                children: [
                    { name: 'Isolated', value: 1, definition: 'Feeling cut off and separated from others' },
                    { name: 'Abandoned', value: 1, definition: 'Feeling left behind or deserted' }
                ],
            },
            {
                name: 'Guilty',
                definition: 'Feeling culpable for wrongdoing or failure',
                children: [{ name: 'Ashamed', value: 1, definition: 'Feeling deep regret and embarrassment' }],
            },
        ],
    },
    {
        name: 'Angry',
        definition: 'Feeling or showing strong annoyance or displeasure',
        itemStyle: {
            color: '#A85454' // Muted red for anger
        },
        children: [
            {
                name: 'Hostile',
                definition: 'Showing aggressive opposition or dislike',
                children: [{ name: 'Infuriated', value: 1, definition: 'Feeling extremely angry and enraged' }],
            },
            {
                name: 'Frustrated',
                definition: 'Feeling annoyed as a result of being unable to achieve something',
                children: [{ name: 'Annoyed', value: 1, definition: 'Feeling mildly irritated or bothered' }],
            },
        ],
    },
];