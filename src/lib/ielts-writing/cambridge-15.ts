// Cambridge IELTS 15 — Academic Writing tests (Task 1 + Task 2).
import type { IeltsWritingTest } from './cambridge-21';

export const CAMBRIDGE_15_WRITING: IeltsWritingTest[] = [
  {
    book: 15, n: 151, title: 'Test 1',
    task1: {
      prompt: 'The chart below shows the results of a survey about people’s coffee and tea buying and drinking habits in five Australian cities.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-15-test-1-task1.png',
      imageAlt: 'Bar chart, coffee and tea buying and drinking habits in five cities in Australia, as percentages on a scale from 0 to 70. Sydney, Melbourne, Brisbane, Adelaide and Hobart each have three bars: bought fresh coffee in last 4 weeks, bought instant coffee in last 4 weeks, and went to a café for coffee or tea in last 4 weeks.',
      visualType: 'Bar chart',
      keyFeatures: [
        'Bar chart, "Coffee and tea buying and drinking habits in five cities in Australia". Y-axis: percentage of people surveyed (0-70%). Three habits in the last 4 weeks. Values are approximate, read from the bars (accept reasonable estimates). There is no change over time to describe.',
        'Bought fresh coffee: Sydney 43%, Melbourne 42%, Brisbane 34%, Adelaide 34%, Hobart 38%. The lowest of the three habits in every city.',
        'Bought instant coffee: Sydney 45%, Melbourne 48%, Brisbane 53%, Adelaide 50%, Hobart 54%.',
        'Went to a café for coffee or tea: Sydney 61%, Melbourne 63%, Brisbane 55%, Adelaide 39%, Hobart 63%. The highest of the three habits in every city except Adelaide.',
        'Comparisons: Adelaide is the exception, with instant coffee (50%) ahead of café visits (39%). Sydney has the smallest gap between fresh and instant coffee (about 2 points), while Brisbane has the largest (about 19 points).',
        'Overview: going to a café was the most common habit in all the cities except Adelaide, and in all five cities more people bought instant coffee than fresh coffee.',
      ].join('\n'),
    },
    task2: {
      prompt: 'In some countries, owning a home rather than renting one is very important for people.\n\nWhy might this be the case? Do you think this is a positive or negative situation?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Double Question',
    },
  },
  {
    book: 15, n: 152, title: 'Test 2',
    task1: {
      prompt: 'The graph below shows the number of tourists visiting a particular Caribbean island between 2010 and 2017.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-15-test-2-task1.webp',
      imageAlt: 'Line graph, number of tourists visiting a Caribbean island (2010–2017), in millions of visitors on a scale from 0 to 4, with a point for each year for visitors staying on cruise ships, visitors staying on island, and the total.',
      visualType: 'Line graph',
      keyFeatures: [
        'Line graph, "Number of tourists visiting a Caribbean island (2010-2017)". Y-axis: millions of visitors (0-4). X-axis: each year from 2010 to 2017. Values are approximate (accept reasonable estimates).',
        'Total: 1m (2010), 1.25m (2011), 1.5m (2012), 2m (2013), 2.5m (2014), 2.75m (2015), 2.75m (2016), 3.5m (2017). Never fell; level only from 2015 to 2016.',
        'Visitors staying on island: 0.75m (2010, 2011), 1.25m (2012), 1.5m (2013, 2014, 2015), 1.25m (2016), 1.5m (2017). Doubled by 2013, then levelled off with a small dip in 2016.',
        'Visitors staying on cruise ships: 0.25m (2010), 0.5m (2011), 0.25m (2012), 0.5m (2013), 1m (2014), 1.25m (2015), 1.5m (2016), 2m (2017). Rose steadily from 2012, the largest growth (about eight times the 2010 figure).',
        'Comparison: more visitors stayed on the island until 2015; cruise ship visitors overtook them in 2016 and were well ahead by 2017.',
        'Overview: the total number of tourists rose considerably, to three and a half times the 2010 figure; both types of visitor increased, but cruise ship visitors grew far more and became the larger group by the end of the period.',
      ].join('\n'),
    },
    task2: {
      prompt: 'In the future, nobody will buy printed books or newspapers because they will be able to read everything they want online without paying.\n\nTo what extent do you agree or disagree with this statement?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Agree/Disagree',
    },
  },
  {
    book: 15, n: 153, title: 'Test 3',
    task1: {
      prompt: 'The diagram below shows how instant noodles are manufactured.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-15-test-3-task1.png',
      imageAlt: 'Process diagram, Manufacturing instant noodles, in eight numbered stages: 1 storage silos, filled with flour from a lorry; 2 mixer, where water and oil are added; 3 dough sheets, made by rollers; 4 dough strips; 5 noodle discs; 6 cooking in oil and drying; 7 vegetables and spices, added in cups; 8 labelling and sealing.',
      visualType: 'Process diagram',
      keyFeatures: [
        'Process diagram, "Manufacturing instant noodles" — a linear factory process in eight numbered stages (no data/figures). Use the present simple passive and sequencing language.',
        '(1) Flour is delivered by lorry/truck and stored in silos. (2) The flour goes into a mixer, where water and oil are added to make dough.',
        '(3) The dough passes through rollers and is formed into sheets. (4) The sheets are cut into strips.',
        '(5) The strips are formed into noodle discs. (6) The discs are cooked in oil and dried.',
        '(7) The noodles are put into cups, and vegetables and spices are added. (8) The cups are labelled and sealed, ready for distribution.',
        'Overview: there are eight stages, from the delivery and storage of flour to the labelling and sealing of the cups; the process can be divided into preparing and shaping the dough, cooking and drying the noodles, and packaging the product.',
      ].join('\n'),
    },
    task2: {
      prompt: 'Some people say that advertising is extremely successful at persuading us to buy things. Other people think that advertising is so common that we no longer pay attention to it.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Discussion',
    },
  },
  {
    book: 15, n: 154, title: 'Test 4',
    task1: {
      prompt: 'The chart below shows what Anthropology graduates from one university did after finishing their undergraduate degree course. The table shows the salaries of the anthropologists in work after five years.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-15-test-4-task1.webp',
      imageAlt: 'Pie chart, destination of Anthropology graduates (from one university): full-time work 52%, part-time work 15%, part-time work and postgrad study 5%, full-time postgrad study 8%, unemployed 12%, not known 8%. Table, salaries of Anthropology graduates after 5 years’ work, in the order $25,000–49,999, $50,000–74,999, $75,000–99,999, $100,000+: freelance consultants 5%, 15%, 40%, 40%; government sector 5%, 15%, 30%, 50%; private companies 10%, 35%, 25%, 30%.',
      visualType: 'Pie chart and table',
      keyFeatures: [
        'A pie chart ("Destination of Anthropology graduates (from one university)") and a table ("Salaries of Anthropology graduates (after 5 years\' work)").',
        'Pie chart: Full-time work 52% (largest, just over half), Part-time work 15%, Unemployed 12%, Full-time postgrad study 8%, Not known 8%, Part-time work + postgrad study 5% (smallest).',
        'Table (% of graduates in each salary band: $25,000-49,999 / $50,000-74,999 / $75,000-99,999 / $100,000+). Freelance consultants: 5 / 15 / 40 / 40. Government sector: 5 / 15 / 30 / 50. Private companies: 10 / 35 / 25 / 30.',
        'Useful comparisons: 80% of both freelance consultants and government employees earned $75,000 or more, compared with 55% of those in private companies. The government sector had the highest share earning $100,000+ (50%). Private companies had the highest shares in the two lower bands.',
        'Overview: most graduates went into work, mainly full-time, and only a small minority were unemployed or continued studying; after five years a large proportion were earning high salaries, especially in the government sector and as freelance consultants, with salaries in private companies more evenly spread.',
      ].join('\n'),
    },
    task2: {
      prompt: 'In some cultures, children are often told that they can achieve anything if they try hard enough.\n\nWhat are the advantages and disadvantages of giving children this message?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Advantages/Disadvantages',
    },
  },
];
