// src/data.ts

// Define the structure of a single node in our wheel.
// A node can have children, making this a recursive type.
export interface FeelingNode {
    name: string;
    value?: number; // 'value' is optional, for the final leaves of the tree (needed for chart sizing)
    definition?: string; // 'definition' is optional, for the final leaves of the tree (used for descriptions)
    children?: FeelingNode[]; // 'children' is optional, for the branches
}

// Our data, now strongly typed as an array of FeelingNode.
export const feelingsData: FeelingNode[] = [
    {
        name: 'Happy',
        definition: 'Feeling or showing pleasure or contentment',
        children: [
            {
                name: 'Proud',
                value: 1,
                definition: 'Feeling deep satisfaction from one\'s own achievements',
                children: [{ name: 'Successful', value: 1, definition: 'Feeling accomplished and having achieved goals' }],
            },
            {
                name: 'Optimistic',
                children: [
                    { name: 'Hopeful', value: 1, definition: 'Having confidence about the future' },
                    { name: 'Inspired', value: 1, definition: 'Feeling motivated and creative' }
                ],
            },
        ],
    },
    {
        name: 'Sad',
        children: [
            {
                name: 'Lonely',
                children: [
                    { name: 'Isolated', value: 1, definition: 'Feeling cut off and separated from others' },
                    { name: 'Abandoned', value: 1, definition: 'Feeling left behind or deserted' }
                ],
            },
            {
                name: 'Guilty',
                children: [{ name: 'Ashamed', value: 1, definition: 'Feeling deep regret and embarrassment' }],
            },
        ],
    },
    {
        name: 'Angry',
        children: [
            {
                name: 'Hostile',
                children: [{ name: 'Infuriated', value: 1, definition: 'Feeling extremely angry and enraged' }],
            },
            {
                name: 'Frustrated',
                children: [{ name: 'Annoyed', value: 1, definition: 'Feeling mildly irritated or bothered' }],
            },
        ],
    },
];