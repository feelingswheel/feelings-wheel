// src/data.ts

// Define the structure of a single node in our wheel.
// A node can have children, making this a recursive type.
export interface FeelingNode {
    name: string;
    value?: number; // 'value' is optional, for the final leaves of the tree (needed for chart sizing)
    definition?: string; // 'definition' is optional, for the final leaves of the tree (used for descriptions)
    personalDescription?: string,
    itemStyle?: {
        color?: string; // Optional color for the item
    };
    children?: FeelingNode[]; // 'children' is optional, for the branches
}

// Our data, now strongly typed as an array of FeelingNode.
export const feelingsData: FeelingNode[] = [
    {
        name: 'Disgusted',
        definition: 'Feeling or showing revulsion or strong disapproval',
        itemStyle: { color: '#40433aff' },
        children: [
            {
                name: 'Disapproving',
                definition: 'Feeling or showing disapproval',
                itemStyle: { color: '#40433aff' },
                children: [
                    {
                        name: 'Judgmental',
                        definition: 'Feeling or showing a critical attitude',
                        itemStyle: { color: '#40433aff' },
                        value: 1,
                    }, {
                        name: 'Embarrassed',
                        definition: 'Feeling or showing embarrassment',
                        itemStyle: { color: '#40433aff' },
                        value: 1,
                    },
                ]
            },
            {
                name: 'Disappointed',
                definition: 'Feeling or showing sadness or displeasure',
                itemStyle: { color: '#40433aff' },
                children: [
                    {
                        name: 'Appalled',
                        definition: 'Feeling or showing shock or dismay',
                        itemStyle: { color: '#40433aff' },
                        value: 1,
                    }, {
                        name: 'Revolted',
                        definition: 'Feeling or showing strong dislike or disgust',
                        itemStyle: { color: '#40433aff' },
                        value: 1,
                    },
                ]
            },
            {
                name: 'Awful',
                definition: 'Feeling or showing extreme distaste or disgust',
                itemStyle: { color: '#40433aff' },
                children: [
                    {
                        name: 'Nauseated',
                        definition: 'Feeling or showing a strong dislike or disgust',
                        itemStyle: { color: '#40433aff' },
                        value: 1,
                    }, {
                        name: 'Detestable',
                        definition: 'Feeling or showing strong dislike or disgust',
                        itemStyle: { color: '#40433aff' },
                        value: 1,
                    },
                ]
            },
            {
                name: 'Repelled',
                definition: 'Feeling or showing strong disapproval or distaste',
                itemStyle: { color: '#40433aff' },
                children: [
                    {
                        name: 'Horrified',
                        definition: 'Feeling or showing horror',
                        itemStyle: { color: '#40433aff' },
                        value: 1,
                    }, {
                        name: 'Hesitant',
                        definition: 'Feeling or showing uncertainty or indecision',
                        itemStyle: { color: '#40433aff' },
                        value: 1,
                    },
                ]
            },
        ]
    },
    {
        name: 'Happy',
        definition: 'Feeling or showing pleasure or contentment',
        itemStyle: {
            color: '#5A8A5A'
        },
        children: [
            {
                name: 'Playful',
                definition: 'Feeling or showing lightheartedness and fun',
                personalDescription: 'When you are giggling slightly along with wanting to do something fun and child-like',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [

                    {
                        name: 'Aroused',
                        definition: 'Feeling or showing sexual excitement',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Cheeky',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            }, {
                name: 'Content',
                definition: 'Feeling or showing satisfaction and ease',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [

                    {
                        name: 'Free',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Joyful',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            }, {
                name: 'Interested',
                definition: 'Feeling or showing interest or curiosity',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [

                    {
                        name: 'Curious',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Inquisitive',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            }, {
                name: 'Proud',
                definition: 'Feeling or showing pride',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [

                    {
                        name: 'Successful',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Confident',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            }, {
                name: 'Accepted',
                definition: 'Feeling or showing approval or acceptance',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [

                    {
                        name: 'Respected',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Valued',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            }, {
                name: 'Powerful',
                definition: 'Feeling or showing strength and confidence',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [

                    {
                        name: 'Courageous',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Creative',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            }, {
                name: 'Peaceful',
                definition: 'Feeling or showing peace and tranquility',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [

                    {
                        name: 'Loving',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Thankful',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            }, {
                name: 'Trusting',
                definition: 'Feeling or showing trust in someone or something',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [

                    {
                        name: 'Sensitive',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Intimate',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            }, {
                name: 'Optimistic',
                definition: 'Feeling or showing hopefulness and confidence about the future',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [

                    {
                        name: 'Hopeful',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Inspired',
                        definition: '...',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            },
        ]
    },
    {
        name: 'Sad',
        definition: 'Feeling or showing sorrow and unhappiness',
        itemStyle: {
            color: '#5B7FA6'
        },
        children: [
            {
                name: 'Hurt',
                definition: 'Feeling or showing pain or distress',
                itemStyle: {
                    color: '#5B7FA6'
                },
                children: [
                    {
                        name: 'Embarrassed',
                        definition: 'Feeling self-conscious or ashamed',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }, {
                        name: 'Disappointed',
                        definition: 'Feeling sad or displeased because something has not happened or been as good as expected',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Depressed',
                definition: 'Feeling or showing severe despondency and dejection',
                itemStyle: {
                    color: '#5B7FA6'
                },
                children: [
                    {
                        name: 'Inferior',
                        definition: 'Feeling lower in status or quality than others',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }, {
                        name: 'Empty',
                        definition: 'Feeling a lack of meaning or purpose',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Guilty',
                definition: 'Feeling or showing remorse or responsibility for a perceived offense',
                itemStyle: {
                    color: '#5B7FA6'
                },
                children: [
                    {
                        name: 'Ashamed',
                        definition: 'Feeling self-conscious or ashamed',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }, {
                        name: 'Remorseful',
                        definition: 'Feeling regret or guilt for a wrong committed',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Despair',
                definition: 'Feeling or showing the loss of hope',
                itemStyle: {
                    color: '#5B7FA6'
                },
                children: [
                    {
                        name: 'Powerless',
                        definition: 'Feeling unable to control or influence events',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }, {
                        name: 'Grief',
                        definition: 'Feeling intense sorrow, especially due to loss',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Vulnerable',
                definition: 'Feeling exposed to the possibility of being attacked or harmed, either physically or emotionally',
                itemStyle: {
                    color: '#5B7FA6'
                },
                children: [
                    {
                        name: 'Fragile',
                        definition: 'Feeling delicate and easily broken or damaged',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }, {
                        name: 'Victimised',
                        definition: 'Feeling targeted or persecuted',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Lonely',
                definition: 'Feeling sad because one has no friends or company',
                itemStyle: {
                    color: '#5B7FA6'
                },
                children: [
                    {
                        name: 'Isolated',
                        definition: 'Feeling separated from others, lacking social connections',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }, {
                        name: 'Abandoned',
                        definition: 'Feeling sad because one has no friends or company',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }
                ]
            },
        ]
    },
    {
        name: 'Angry',
        definition: 'Feeling or showing strong annoyance or displeasure',
        itemStyle: {
            color: '#A85454'
        },
        children: [
            {
                name: 'Let Down',
                definition: 'Feeling disappointed or betrayed',
                itemStyle: {
                    color: '#A85454'
                },

                children: [
                    {
                        name: 'Betrayed',
                        definition: '...',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }, {
                        name: 'Resentful',
                        definition: '...',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Humiliated',
                definition: '...',
                itemStyle: {
                    color: '#A85454'
                },
                children: [
                    {
                        name: 'Disrespected',
                        definition: '...',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }, {
                        name: 'Ridiculed',
                        definition: '...',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Bitter',
                definition: '...',
                itemStyle: {
                    color: '#A85454'
                },
                children: [
                    {
                        name: 'Indignant',
                        definition: '...',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }, {
                        name: 'Violated',
                        definition: '...',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Mad',
                definition: 'Feeling angry or annoyed',
                itemStyle: {
                    color: '#A85454'
                },
                children: [
                    {
                        name: 'Furious',
                        definition: '...',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }, {
                        name: 'Jealous',
                        definition: '...',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Aggressive',
                definition: 'Feeling or showing a readiness to attack or confront',
                itemStyle: {
                    color: '#A85454'
                },
                children: [
                    {
                        name: 'Provoked',
                        definition: '...',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }, {
                        name: 'Hostile',
                        definition: '...',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Frustrated',
                definition: 'Feeling or showing distress and annoyance resulting from an inability to change or achieve something',
                itemStyle: {
                    color: '#A85454'
                },
                children: [
                    {
                        name: 'Infuriated',
                        definition: '...',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }, {
                        name: 'Annoyed',
                        definition: '...',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Distant',
                definition: 'Feeling or showing a lack of interest or involvement',
                itemStyle: {
                    color: '#A85454'
                },
                children: [
                    {
                        name: 'Withdrawn',
                        definition: '...',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }, {
                        name: 'Numb',
                        definition: '...',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Critical',
                definition: 'Expressing adverse or disapproving comments or judgments',
                itemStyle: {
                    color: '#A85454'
                },
                children: [
                    {
                        name: 'Sceptical',
                        definition: '...',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }, {
                        name: 'Dismissive',
                        definition: '...',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }
                ]
            },
        ]
    },
    {
        name: 'Fearful',
        definition: 'Feeling afraid or anxious about something',
        itemStyle: {

            color: '#B8860B'
        },
        children: [
            {
                name: 'Scared',
                definition: 'Feeling frightened or worried',
                itemStyle: {

                    color: '#B8860B'
                },
                children: [
                    {
                        name: 'Helpless',
                        definition: 'Feeling unable to defend oneself or act effectively',
                        itemStyle: {

                            color: '#B8860B'
                        },
                        value: 1
                    }, {
                        name: 'Frightened',
                        definition: 'Feeling scared or afraid',
                        itemStyle: {

                            color: '#B8860B'
                        },
                        value: 1
                    },
                ]
            }, {
                name: 'Anxious',
                definition: 'Feeling worried or uneasy about something',
                itemStyle: {

                    color: '#B8860B'
                },
                children: [
                    {
                        name: 'Overwhelmed',
                        definition: 'Feeling unable to defend oneself or act effectively',
                        itemStyle: {

                            color: '#B8860B'
                        },
                        value: 1
                    }, {
                        name: 'Worried',
                        definition: 'Feeling anxious or concerned about something',
                        itemStyle: {

                            color: '#B8860B'
                        },
                        value: 1
                    },
                ]
            }, {
                name: 'Insecure',
                definition: 'Feeling uncertain or anxious about oneself',
                itemStyle: {

                    color: '#B8860B'
                },
                children: [
                    {
                        name: 'Inadequate',
                        definition: 'Feeling insufficient or not good enough',
                        itemStyle: {

                            color: '#B8860B'
                        },
                        value: 1
                    }, {
                        name: 'Inferior',
                        definition: 'Feeling less important or not as good as others',
                        itemStyle: {

                            color: '#B8860B'
                        },
                        value: 1
                    },
                ]
            }, {
                name: 'Weak',
                definition: 'Feeling fragile or lacking strength',
                itemStyle: {

                    color: '#B8860B'
                },
                children: [
                    {
                        name: 'Worthless',
                        definition: 'Feeling without value or importance',
                        itemStyle: {

                            color: '#B8860B'
                        },
                        value: 1
                    }, {
                        name: 'Insignificant',
                        definition: 'Feeling unimportant or not valued',
                        itemStyle: {

                            color: '#B8860B'
                        },
                        value: 1
                    },
                ]
            }, {
                name: 'Rejected',
                definition: 'Feeling unwanted or not accepted',
                itemStyle: {

                    color: '#B8860B'
                },
                children: [
                    {
                        name: 'Excluded',
                        definition: 'Feeling left out or not included',
                        itemStyle: {

                            color: '#B8860B'
                        },
                        value: 1
                    }, {
                        name: 'Persecuted',
                        definition: 'Feeling attacked or harassed',
                        itemStyle: {

                            color: '#B8860B'
                        },
                        value: 1
                    },
                ]
            }, {
                name: 'Threatened',
                definition: 'Feeling afraid or anxious about something',
                itemStyle: {

                    color: '#B8860B'
                },
                children: [
                    {
                        name: 'Nervous',
                        definition: 'Feeling anxious or apprehensive',
                        itemStyle: {

                            color: '#B8860B'
                        },
                        value: 1
                    }, {
                        name: 'Exposed',
                        definition: 'Feeling vulnerable or at risk',
                        itemStyle: {

                            color: '#B8860B'
                        },
                        value: 1
                    },
                ]
            },
        ]
    },

    {
        name: 'Bad',
        definition: 'Feeling or showing disapproval or disappointment',
        itemStyle: {
            color: '#6B5B4A'
        },
        children: [
            {
                name: 'Bored',
                definition: 'Feeling weary and impatient because one is unoccupied or lacks interest in one’s current activity',
                itemStyle: {
                    color: '#6B5B4A'
                },
                children: [
                    {
                        name: 'Indifferent',
                        definition: 'Feeling no interest or concern',
                        itemStyle: {

                            color: '#6B5B4A'
                        },
                        value: 1
                    }, {
                        name: 'Apathetic',
                        definition: 'Feeling disinterested or unconcerned',
                        itemStyle: {

                            color: '#6B5B4A'
                        },
                        value: 1
                    },
                ]
            },
            {
                name: 'Busy',
                definition: 'Feeling or showing an excessive amount of activity or engagement',
                itemStyle: {
                    color: '#6B5B4A'
                },
                children: [
                    {
                        name: 'Pressured',
                        definition: 'Feeling pressured or overwhelmed',
                        itemStyle: {

                            color: '#6B5B4A'
                        },
                        value: 1
                    }, {
                        name: 'Rushed',
                        definition: 'Feeling hurried or pressed for time',
                        itemStyle: {

                            color: '#6B5B4A'
                        },
                        value: 1
                    },
                ]
            },
            {
                name: 'Stressed',
                definition: 'Feeling or showing mental or emotional strain',
                itemStyle: {
                    color: '#6B5B4A'
                },
                children: [
                    {
                        name: 'Overwhelmed',
                        definition: 'Feeling unable to cope or manage',
                        itemStyle: {

                            color: '#6B5B4A'
                        },
                        value: 1
                    }, {
                        name: 'Out of control',
                        definition: 'Feeling unable to manage or regulate',
                        itemStyle: {

                            color: '#6B5B4A'
                        },
                        value: 1
                    },
                ]
            },
            {
                name: 'Tired',
                definition: 'Feeling weary or in need of rest',
                itemStyle: {
                    color: '#6B5B4A'
                },
                children: [
                    {
                        name: 'Sleepy',
                        definition: 'Feeling drowsy or in need of sleep',
                        itemStyle: {

                            color: '#6B5B4A'
                        },
                        value: 1
                    }, {
                        name: 'Unfocused',
                        definition: 'Feeling unable to concentrate or focus',
                        itemStyle: {

                            color: '#6B5B4A'
                        },
                        value: 1
                    },
                ]
            },
        ]
    },

    {
        name: 'Surprised',
        definition: 'Feeling shocked or taken aback by something unexpected',
        itemStyle: {
            color: '#6B5B95'
        },
        children: [
            {
                name: 'Startled',
                definition: 'Feeling shocked or surprised',
                itemStyle: {
                    color: '#6B5B95'
                },
                children: [
                    {
                        name: 'Shocked',
                        definition: 'Feeling very surprised or taken aback',
                        itemStyle: {
                            color: '#6B5B95'
                        },
                        value: 1
                    }, {
                        name: 'Dismayed',
                        definition: 'Feeling distressed or disappointed',
                        itemStyle: {
                            color: '#6B5B95'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Confused',
                definition: 'Feeling unable to think clearly or understand something',
                itemStyle: {
                    color: '#6B5B95'
                },
                children: [
                    {
                        name: 'Disillusioned',
                        definition: 'Feeling disappointed or let down',
                        itemStyle: {
                            color: '#6B5B95'
                        },
                        value: 1
                    }, {
                        name: 'Perplexed',
                        definition: 'Feeling confused or baffled',
                        itemStyle: {
                            color: '#6B5B95'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Amazed',
                definition: 'Feeling great surprise or wonder',
                itemStyle: {
                    color: '#6B5B95'
                },
                children: [
                    {
                        name: 'Astonished',
                        definition: 'Feeling very surprised or impressed',
                        itemStyle: {
                            color: '#6B5B95'
                        },
                        value: 1
                    }, {
                        name: 'Awe',
                        definition: 'Feeling a mix of wonder and reverence',
                        itemStyle: {
                            color: '#6B5B95'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Excited',
                definition: 'Feeling very enthusiastic and eager',
                itemStyle: {
                    color: '#6B5B95'
                },
                children: [
                    {
                        name: 'Eager',
                        definition: 'Feeling very enthusiastic and excited',
                        itemStyle: {
                            color: '#6B5B95'
                        },
                        value: 1
                    }, {
                        name: 'Energetic',
                        definition: 'Feeling very active and lively',
                        itemStyle: {
                            color: '#6B5B95'
                        },
                        value: 1
                    }
                ]
            },
        ]
    },
];