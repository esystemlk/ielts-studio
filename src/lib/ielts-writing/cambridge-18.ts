// Cambridge IELTS 18 — Academic Writing tests (Task 1 + Task 2).
import type { IeltsWritingTest } from './cambridge-21';

export const CAMBRIDGE_18_WRITING: IeltsWritingTest[] = [
  {
    book: 18, n: 181, title: 'Test 1',
    task1: {
      prompt: 'The graph below gives information about the percentage of the population in four Asian countries living in cities from 1970 to 2020, with predictions for 2030 and 2040.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-18-test-1-task1.png',
      imageAlt: 'Line graph, percentage of the population living in cities, on a scale from 0 to 90 per cent, with points every ten years from 1970 to 2040 for the Philippines, Malaysia, Thailand and Indonesia.',
      visualType: 'Line graph',
      keyFeatures: [
        'Line graph, "Percentage of the population living in cities". Y-axis: percentage of total population (0-90). X-axis: every ten years, 1970-2040. 2030 and 2040 are PREDICTIONS, so future/predictive language is needed for them. Values are approximate (accept reasonable estimates).',
        'Malaysia: 30 (1970), 40 (1980), 45 (1990), 60 (2000), 70 (2010), 76 (2020), 81 (2030), 83 (2040). Highest from 2000 onwards.',
        'Philippines: 32 (1970), 34 (1980), 48 (1990, a peak), 46 (2000), 42 (2010), 45 (2020), 51 (2030), 56 (2040). The only country with a period of decline (1990-2010).',
        'Indonesia: 14 (1970, the lowest), 17 (1980), 25 (1990), 30 (2000), 43 (2010), 52 (2020), 60 (2030), 63 (2040). Rose continuously; level with Thailand in 2000 and overtook the Philippines around 2010.',
        'Thailand: 18 (1970), 23 (1980), 30 (1990), 30 (2000), 32 (2010), 33 (2020), 40 (2030), 50 (2040). Almost flat from 1990 to 2020; predicted to be the lowest in 2040.',
        'Overview: the percentage living in cities increased overall in all four countries and is predicted to keep rising. Malaysia has the highest figures from 2000; Malaysia and Indonesia show by far the largest increases (about 50 percentage points each by 2040).',
      ].join('\n'),
    },
    task2: {
      prompt: 'The most important aim of science should be to improve people’s lives.\n\nTo what extent do you agree or disagree with this statement?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Agree/Disagree',
    },
  },
  {
    book: 18, n: 182, title: 'Test 2',
    task1: {
      prompt: 'The chart below shows the number of households in the US by their annual income in 2007, 2011 and 2015.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-18-test-2-task1.png',
      imageAlt: 'Bar chart, number of US households in millions by annual income, on a scale from 0 to 35, in 2007, 2011 and 2015. Five income groups, left to right in each year: less than $25,000; $25,000–$49,999; $50,000–$74,999; $75,000–$99,999; $100,000 or more.',
      visualType: 'Bar chart',
      keyFeatures: [
        'Bar chart, "Number of US households (in millions), by annual income" in 2007, 2011 and 2015. Five income groups. Values are approximate, read from the bars (accept reasonable estimates). The figures are numbers of households, not amounts of income.',
        'Less than $25,000: about 25m (2007) → 29m (2011) → 28m (2015).',
        '$25,000-$49,999: about 27m (2007) → 30m (2011) → 29m (2015).',
        '$50,000-$74,999: about 21m in all three years (almost unchanged).',
        '$75,000-$99,999: about 14.5m (2007) → 14m (2011) → 15m (2015). The smallest group in every year.',
        '$100,000 or more: about 29.5m (2007) → 28m (2011) → 33m (2015). The largest group in 2007 and 2015, but below the two lowest income groups in 2011.',
        'Overview: the number of households in the highest income group dipped and then rose to become clearly the largest by 2015; the two lowest income groups increased in 2011 and fell only slightly afterwards; the two middle groups changed little, with $75,000-$99,999 always the smallest.',
      ].join('\n'),
    },
    task2: {
      prompt: 'Some university students want to learn about other subjects in addition to their main subjects. Others believe it is more important to give all their time and attention to studying for a qualification.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Discussion',
    },
  },
  {
    book: 18, n: 183, title: 'Test 3',
    task1: {
      prompt: 'The diagram below shows the floor plan of a public library 20 years ago and how it looks now.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-18-test-3-task1.png',
      imageAlt: 'Two floor plans of Central Library with the entrance at the bottom centre. 20 years ago: left side, from top, CDs, videos and computer games; adult fiction books; reading room (newspapers and magazines). Centre, tables and chairs. Right side, from top, children’s books; adult non-fiction books; enquiry desk (tickets, book returns, etc.). Today: left side, from top, children’s fiction books with storytelling events and two sofas; all reference books; computer room. Centre empty. Right side, from top, lecture room; adult fiction books with an information desk and self-service machines; café.',
      visualType: 'Map/Plan',
      keyFeatures: [
        'Two floor plans of "Central Library": 20 years ago and today. No compass is shown; judge locations by position on the plan (top/bottom, left/right) or relative to the entrance at the bottom centre. The outer shape, the entrance and the general arrangement of areas on either side of a central space are unchanged.',
        'Centre: the tables and chairs have been removed, leaving an open space.',
        'Left side, top: the room for CDs, videos and computer games is now a larger children\'s area with children\'s fiction books, storytelling events and two sofas.',
        'Left side, middle and bottom: the adult fiction area now holds all the reference books; the reading room (newspapers and magazines) is now a computer room.',
        'Right side, top: the children\'s books room is now a lecture room.',
        'Right side, middle: adult non-fiction books have been replaced by adult fiction books, and this area now also has an information desk and three self-service machines.',
        'Right side, bottom: the enquiry desk (tickets, book returns, etc.) next to the entrance has been replaced by a café.',
        'Overview: the library has been modernised and almost every area has a new use. It now offers more technology (computer room, self-service machines) and more social or public facilities (café, lecture room, storytelling area), while the basic structure is the same.',
      ].join('\n'),
    },
    task2: {
      prompt: 'In many countries around the world, rural people are moving to cities, so the population in the countryside is decreasing.\n\nDo you think this is a positive or a negative development?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Advantages/Disadvantages',
    },
  },
  {
    book: 18, n: 184, title: 'Test 4',
    task1: {
      prompt: 'The graph below shows the average monthly change in the prices of three metals during 2014.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-18-test-4-task1.png',
      imageAlt: 'Line graph, average monthly change in prices of copper, nickel and zinc (2014). The vertical axis is the percentage change in price compared with the previous month, from minus 4 to 7; the horizontal axis is the months January to December.',
      visualType: 'Line graph',
      keyFeatures: [
        'Line graph, "Average monthly change in prices of copper, nickel and zinc (2014)". Y-axis: % change in price compared with the previous month (-4 to 7). X-axis: January to December 2014. Values are approximate.',
        'IMPORTANT: the graph shows the rate of change, not the price. A falling line above 0 still means the price rose, only more slowly; prices fell only where the line is below 0. A student who reports these figures as prices, or says that prices fell whenever the line goes down, has misread the graph.',
        'Copper: 2 (Jan), 1 (Feb), 0.5 (Mar, Apr), -0.5 (May, Jun), 1 (Jul, Aug, Sep), 0.5 (Oct, Nov), 1.5 (Dec). The most stable of the three; below zero only in May and June.',
        'Nickel: 6 (Jan, the highest figure on the graph), 4 (Feb), 1 (Mar, Apr), 0.5 (May), -3 (Jun, the lowest figure), -1 (Jul, Aug, Sep), -2 (Oct), 1 (Nov, Dec). The greatest variation.',
        'Zinc: 1 (Jan), 3 (Feb, its peak), 2 (Mar), 1.5 (Apr), 1 (May), -1 (Jun), -0.5 (Jul, Aug, Sep), -1 (Oct), 1.5 (Nov), 2 (Dec).',
        'Overview: all three metals rose in price at the start and end of the year and fell in June. Nickel fluctuated the most and copper the least; nickel and zinc fell from June to October, whereas copper was rising again from July.',
      ].join('\n'),
    },
    task2: {
      prompt: 'In many countries, people are now living longer than ever before. Some people say an ageing population creates problems for governments. Other people think there are benefits if society has more elderly people.\n\nTo what extent do the advantages of having an ageing population outweigh the disadvantages?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Advantages/Disadvantages',
    },
  },
];
