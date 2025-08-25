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
        definition: 'A strong feeling of revulsion or profound disapproval.',
        personalDescription: 'TODO',
        itemStyle: { color: '#40433aff' },
        children: [
            {
                name: 'Disapproving',
                definition: 'Holding an unfavorable opinion.',
                personalDescription: 'TODO',
                itemStyle: { color: '#40433aff' },
                children: [
                    {
                        name: 'Judgmental',
                        definition: 'Displaying an overly critical point of view.',
                        personalDescription: 'TODO',
                        itemStyle: { color: '#40433aff' },
                        value: 1,
                    }, {
                        name: 'Embarrassed',
                        definition: 'Feeling awkward, self-conscious, or ashamed.',
                        personalDescription: 'TODO',
                        itemStyle: { color: '#40433aff' },
                        value: 1,
                    },
                ]
            },
            {
                name: 'Disappointed',
                definition: 'Sadness from the non-fulfillment of one\'s hopes.',
                personalDescription: 'TODO',
                itemStyle: { color: '#40433aff' },
                children: [
                    {
                        name: 'Appalled',
                        definition: 'Greatly dismayed or horrified.',
                        personalDescription: 'TODO',
                        itemStyle: { color: '#40433aff' },
                        value: 1,
                    }, {
                        name: 'Revolted',
                        definition: 'Feeling intense disgust.',
                        personalDescription: 'TODO',
                        itemStyle: { color: '#40433aff' },
                        value: 1,
                    },
                ]
            },
            {
                name: 'Awful',
                definition: 'Experiencing extreme revulsion.',
                personalDescription: 'TODO',
                itemStyle: { color: '#40433aff' },
                children: [
                    {
                        name: 'Nauseated',
                        definition: 'Feeling sick with an inclination to vomit.',
                        personalDescription: 'TODO',
                        itemStyle: { color: '#40433aff' },
                        value: 1,
                    }, {
                        name: 'Detestable',
                        definition: 'Deserving intense dislike; hateful.',
                        personalDescription: 'TODO',
                        itemStyle: { color: '#40433aff' },
                        value: 1,
                    },
                ]
            },
            {
                name: 'Repelled',
                definition: 'Driven away by intense disgust.',
                personalDescription: 'TODO',
                itemStyle: { color: '#40433aff' },
                children: [
                    {
                        name: 'Horrified',
                        definition: 'Filled with intense fear, shock, or disgust.',
                        personalDescription: 'TODO',
                        itemStyle: { color: '#40433aff' },
                        value: 1,
                    }, {
                        name: 'Hesitant',
                        definition: 'Tentative, unsure, or slow in acting or speaking.',
                        personalDescription: 'TODO',
                        itemStyle: { color: '#40433aff' },
                        value: 1,
                    },
                ]
            },
        ]
    },
    {
        name: 'Happy',
        definition: 'A sense of pleasure, contentment, or joy.',
        personalDescription: 'TODO',
        itemStyle: {
            color: '#5A8A5A'
        },
        children: [
            {
                name: 'Playful',
                definition: 'Fond of games and amusement; lighthearted.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [
                    {
                        name: 'Aroused',
                        definition: 'Feeling sexual excitement.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Cheeky',
                        definition: 'Showing a lack of respect in an amusing way.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            }, {
                name: 'Content',
                definition: 'In a state of peaceful satisfaction.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [
                    {
                        name: 'Free',
                        definition: 'Able to act or be done as one wishes.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Joyful',
                        definition: 'Feeling, expressing, or causing great pleasure.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            }, {
                name: 'Interested',
                definition: 'Showing curiosity or concern about something.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [
                    {
                        name: 'Curious',
                        definition: 'Eager to know or learn something.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Inquisitive',
                        definition: 'Unduly curious about the affairs of others.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            }, {
                name: 'Proud',
                definition: 'Deep pleasure from one\'s own achievements.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [
                    {
                        name: 'Successful',
                        definition: 'Accomplishing a desired aim or result.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Confident',
                        definition: 'Feeling certain about oneself or a course of action.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            }, {
                name: 'Accepted',
                definition: 'Feeling welcomed and that one belongs.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [
                    {
                        name: 'Respected',
                        definition: 'Admired for one\'s abilities or qualities.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Valued',
                        definition: 'Considered important or beneficial; cherished.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            }, {
                name: 'Powerful',
                definition: 'Having great power or strength.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [
                    {
                        name: 'Courageous',
                        definition: 'Possessing bravery to do something that is frightening.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Creative',
                        definition: 'Feeling imaginative and inventive.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            }, {
                name: 'Peaceful',
                definition: 'Free from disturbance; tranquil.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [
                    {
                        name: 'Loving',
                        definition: 'Feeling or showing deep affection.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Thankful',
                        definition: 'Pleased and relieved; expressing gratitude.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            }, {
                name: 'Trusting',
                definition: 'Believing in the reliability or truth of someone.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [
                    {
                        name: 'Sensitive',
                        definition: 'Having a quick appreciation of others\' feelings.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Intimate',
                        definition: 'Feeling closely acquainted; familiar and close.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    },
                ]
            }, {
                name: 'Optimistic',
                definition: 'Hopeful and confident about the future.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#5A8A5A'
                },
                children: [
                    {
                        name: 'Hopeful',
                        definition: 'Feeling optimism about a future event.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5A8A5A'
                        },
                        value: 1,
                    }, {
                        name: 'Inspired',
                        definition: 'Feeling mentally stimulated to do something creative.',
                        personalDescription: 'TODO',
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
        definition: 'Feeling or showing sorrow; unhappy.',
        personalDescription: 'TODO',
        itemStyle: {
            color: '#5B7FA6'
        },
        children: [
            {
                name: 'Hurt',
                definition: 'Feeling emotional pain or distress.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#5B7FA6'
                },
                children: [
                    {
                        name: 'Embarrassed',
                        definition: 'Feeling awkward, self-conscious, or ashamed.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }, {
                        name: 'Disappointed',
                        definition: 'Sadness from the non-fulfillment of one\'s hopes.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Depressed',
                definition: 'A state of general unhappiness or despondency.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#5B7FA6'
                },
                children: [
                    {
                        name: 'Inferior',
                        definition: 'Feeling lower in rank, status, or quality.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }, {
                        name: 'Empty',
                        definition: 'Lacking meaning, purpose, or fulfillment.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Guilty',
                definition: 'Feeling responsible for a specified wrongdoing.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#5B7FA6'
                },
                children: [
                    {
                        name: 'Ashamed',
                        definition: 'Embarrassed or guilty because of one\'s actions.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }, {
                        name: 'Remorseful',
                        definition: 'Feeling deep regret or guilt for a wrong committed.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Despair',
                definition: 'The complete loss or absence of hope.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#5B7FA6'
                },
                children: [
                    {
                        name: 'Powerless',
                        definition: 'Lacking the ability, strength, or authority to act.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }, {
                        name: 'Grief',
                        definition: 'Deep sorrow, especially caused by loss.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Vulnerable',
                definition: 'Feeling susceptible to physical or emotional harm.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#5B7FA6'
                },
                children: [
                    {
                        name: 'Fragile',
                        definition: 'Feeling easily broken or damaged.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }, {
                        name: 'Victimised',
                        definition: 'Feeling singled out for cruel or unjust treatment.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Lonely',
                definition: 'Sadness from having no friends or company.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#5B7FA6'
                },
                children: [
                    {
                        name: 'Isolated',
                        definition: 'Feeling far apart from others.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#5B7FA6'
                        },
                        value: 1
                    }, {
                        name: 'Abandoned',
                        definition: 'Feeling left behind and deserted.',
                        personalDescription: 'TODO',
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
        definition: 'A strong feeling of annoyance, displeasure, or hostility.',
        personalDescription: 'TODO',
        itemStyle: {
            color: '#A85454'
        },
        children: [
            {
                name: 'Let Down',
                definition: 'Disappointment from someone\'s failure to meet expectations.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#A85454'
                },
                children: [
                    {
                        name: 'Betrayed',
                        definition: 'Feeling harmed by the breaking of trust.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }, {
                        name: 'Resentful',
                        definition: 'Feeling bitterness at having been treated unfairly.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Humiliated',
                definition: 'Feeling ashamed and foolish, especially publicly.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#A85454'
                },
                children: [
                    {
                        name: 'Disrespected',
                        definition: 'Feeling a lack of due respect.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }, {
                        name: 'Ridiculed',
                        definition: 'Feeling mocked or made fun of.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Bitter',
                definition: 'Hurt and resentful because of past bad experiences.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#A85454'
                },
                children: [
                    {
                        name: 'Indignant',
                        definition: 'Anger at perceived unfair treatment.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }, {
                        name: 'Violated',
                        definition: 'Feeling one\'s rights have been transgressed.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Mad',
                definition: 'Very angry.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#A85454'
                },
                children: [
                    {
                        name: 'Furious',
                        definition: 'Extremely angry.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }, {
                        name: 'Jealous',
                        definition: 'Feeling envy of someone\'s achievements or advantages.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Aggressive',
                definition: 'Ready or likely to attack or confront.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#A85454'
                },
                children: [
                    {
                        name: 'Provoked',
                        definition: 'Stirred to action or anger.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }, {
                        name: 'Hostile',
                        definition: 'Showing or feeling opposition or dislike; unfriendly.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Frustrated',
                definition: 'Upset at being unable to change or achieve something.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#A85454'
                },
                children: [
                    {
                        name: 'Infuriated',
                        definition: 'Feeling extremely angry and impatient.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }, {
                        name: 'Annoyed',
                        definition: 'Slightly angry; irritated.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Distant',
                definition: 'Emotionally remote and uncommunicative.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#A85454'
                },
                children: [
                    {
                        name: 'Withdrawn',
                        definition: 'Not wanting to communicate with other people.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }, {
                        name: 'Numb',
                        definition: 'Deprived of feeling or responsiveness.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Critical',
                definition: 'Expressing disapproving comments or judgments.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#A85454'
                },
                children: [
                    {
                        name: 'Sceptical',
                        definition: 'Having doubts or reservations.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#A85454'
                        },
                        value: 1
                    }, {
                        name: 'Dismissive',
                        definition: 'Feeling that something is unworthy of consideration.',
                        personalDescription: 'TODO',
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
        definition: 'Feeling afraid, anxious, or apprehensive.',
        personalDescription: 'TODO',
        itemStyle: {
            color: '#B8860B'
        },
        children: [
            {
                name: 'Scared',
                definition: 'Feeling fear or worry.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#B8860B'
                },
                children: [
                    {
                        name: 'Helpless',
                        definition: 'Unable to defend oneself or act without help.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#B8860B'
                        },
                        value: 1
                    }, {
                        name: 'Frightened',
                        definition: 'Afraid or anxious.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#B8860B'
                        },
                        value: 1
                    },
                ]
            }, {
                name: 'Anxious',
                definition: 'Worry or unease about an uncertain outcome.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#B8860B'
                },
                children: [
                    {
                        name: 'Overwhelmed',
                        definition: 'Feeling buried beneath an excessive amount of pressure.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#B8860B'
                        },
                        value: 1
                    }, {
                        name: 'Worried',
                        definition: 'Feeling troubled about actual or potential problems.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#B8860B'
                        },
                        value: 1
                    },
                ]
            }, {
                name: 'Insecure',
                definition: 'Lacking confidence; not feeling firm or secure.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#B8860B'
                },
                children: [
                    {
                        name: 'Inadequate',
                        definition: 'Lacking the quality or quantity required.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#B8860B'
                        },
                        value: 1
                    }, {
                        name: 'Inferior',
                        definition: 'Feeling lower in rank, status, or quality.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#B8860B'
                        },
                        value: 1
                    },
                ]
            }, {
                name: 'Weak',
                definition: 'Lacking physical strength and energy.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#B8860B'
                },
                children: [
                    {
                        name: 'Worthless',
                        definition: 'Having no real value or use.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#B8860B'
                        },
                        value: 1
                    }, {
                        name: 'Insignificant',
                        definition: 'Too small or unimportant to be worth consideration.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#B8860B'
                        },
                        value: 1
                    },
                ]
            }, {
                name: 'Rejected',
                definition: 'Feeling dismissed as inadequate or unwanted.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#B8860B'
                },
                children: [
                    {
                        name: 'Excluded',
                        definition: 'Feeling denied access to a place, group, or privilege.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#B8860B'
                        },
                        value: 1
                    }, {
                        name: 'Persecuted',
                        definition: 'Feeling subjected to hostility and ill-treatment.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#B8860B'
                        },
                        value: 1
                    },
                ]
            }, {
                name: 'Threatened',
                definition: 'Feeling vulnerable or at risk.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#B8860B'
                },
                children: [
                    {
                        name: 'Nervous',
                        definition: 'Easily agitated or alarmed; anxious.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#B8860B'
                        },
                        value: 1
                    }, {
                        name: 'Exposed',
                        definition: 'Feeling vulnerable or unprotected.',
                        personalDescription: 'TODO',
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
        definition: 'A general state of being unwell or unhappy.',
        personalDescription: 'TODO',
        itemStyle: {
            color: '#6B5B4A'
        },
        children: [
            {
                name: 'Bored',
                definition: 'Feeling weary due to lack of interest or occupation.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#6B5B4A'
                },
                children: [
                    {
                        name: 'Indifferent',
                        definition: 'Having no particular interest or sympathy; unconcerned.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#6B5B4A'
                        },
                        value: 1
                    }, {
                        name: 'Apathetic',
                        definition: 'Showing or feeling no interest, enthusiasm, or concern.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#6B5B4A'
                        },
                        value: 1
                    },
                ]
            },
            {
                name: 'Busy',
                definition: 'Having a great deal to do.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#6B5B4A'
                },
                children: [
                    {
                        name: 'Pressured',
                        definition: 'Feeling the stress of persuasion or intimidation.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#6B5B4A'
                        },
                        value: 1
                    }, {
                        name: 'Rushed',
                        definition: 'Feeling forced to act with excessive haste.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#6B5B4A'
                        },
                        value: 1
                    },
                ]
            },
            {
                name: 'Stressed',
                definition: 'Experiencing mental or emotional strain or tension.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#6B5B4A'
                },
                children: [
                    {
                        name: 'Overwhelmed',
                        definition: 'Feeling buried beneath an excessive amount of pressure.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#6B5B4A'
                        },
                        value: 1
                    }, {
                        name: 'Out of control',
                        definition: 'No longer possible to manage.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#6B5B4A'
                        },
                        value: 1
                    },
                ]
            },
            {
                name: 'Tired',
                definition: 'In need of sleep or rest; weary.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#6B5B4A'
                },
                children: [
                    {
                        name: 'Sleepy',
                        definition: 'Needing or ready for sleep.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#6B5B4A'
                        },
                        value: 1
                    }, {
                        name: 'Unfocused',
                        definition: 'Lacking a clear aim or purpose.',
                        personalDescription: 'TODO',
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
        definition: 'Mild astonishment or shock from an unexpected event.',
        personalDescription: 'TODO',
        itemStyle: {
            color: '#6B5B95'
        },
        children: [
            {
                name: 'Startled',
                definition: 'Feeling sudden shock or alarm.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#6B5B95'
                },
                children: [
                    {
                        name: 'Shocked',
                        definition: 'A sudden upsetting or surprising event.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#6B5B95'
                        },
                        value: 1
                    }, {
                        name: 'Dismayed',
                        definition: 'Feeling consternation and distress.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#6B5B95'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Confused',
                definition: 'Unable to think clearly or understand something.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#6B5B95'
                },
                children: [
                    {
                        name: 'Disillusioned',
                        definition: 'Disappointed in something one discovers is not as good as believed.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#6B5B95'
                        },
                        value: 1
                    }, {
                        name: 'Perplexed',
                        definition: 'Completely baffled; very puzzled.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#6B5B95'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Amazed',
                definition: 'Filled with great surprise or wonder.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#6B5B95'
                },
                children: [
                    {
                        name: 'Astonished',
                        definition: 'Greatly surprised or impressed; amazed.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#6B5B95'
                        },
                        value: 1
                    }, {
                        name: 'Awe',
                        definition: 'A feeling of reverential respect mixed with fear or wonder.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#6B5B95'
                        },
                        value: 1
                    }
                ]
            }, {
                name: 'Excited',
                definition: 'Very enthusiastic and eager.',
                personalDescription: 'TODO',
                itemStyle: {
                    color: '#6B5B95'
                },
                children: [
                    {
                        name: 'Eager',
                        definition: 'Strongly wanting to do or have something.',
                        personalDescription: 'TODO',
                        itemStyle: {
                            color: '#6B5B95'
                        },
                        value: 1
                    }, {
                        name: 'Energetic',
                        definition: 'Showing or involving great activity or vitality.',
                        personalDescription: 'TODO',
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