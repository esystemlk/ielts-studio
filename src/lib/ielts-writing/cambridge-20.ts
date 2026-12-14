// Cambridge IELTS 20 — Academic Writing tests (Task 1 + Task 2).
import type { IeltsWritingTest } from './cambridge-21';

export const CAMBRIDGE_20_WRITING: IeltsWritingTest[] = [
  {
    book: 20, n: 201, title: 'Test 1',
    task1: {
      prompt: 'The first table below shows changes in the total population of New York City from 1800 to 2000. The second and third tables show changes in the population of the five districts of the city (Manhattan, Brooklyn, Bronx, Queens, Staten Island) over the same period.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-20-test-1-task1.png',
      imageAlt: 'Three tables. New York City (all five districts), population: 1800 79,216; 1900 3,437,202; 2000 8,009,185. Manhattan, population and percentage of total: 1800 60,515, 76%; 1900 1,850,093, 54%; 2000 1,538,096, 19%. Other districts (Brooklyn, Bronx, Queens, Staten Island): 1800 18,701, 24%; 1900 1,587,109, 46%; 2000 6,471,089, 81%.',
      visualType: 'Table',
      keyFeatures: [
        'Three tables with figures for 1800, 1900 and 2000 only (no data for the years in between). The four other districts are given as one combined figure, not separately.',
        'New York City total: 79,216 (1800) → 3,437,202 (1900) → 8,009,185 (2000). Growth in every period.',
        'Manhattan: 60,515 (1800, 76% of the total) → 1,850,093 (1900, 54%) → 1,538,096 (2000, 19%). The population rose sharply, then fell by about 312,000 between 1900 and 2000; its share fell throughout.',
        'Other districts (Brooklyn, Bronx, Queens, Staten Island combined): 18,701 (1800, 24%) → 1,587,109 (1900, 46%) → 6,471,089 (2000, 81%). Both population and share rose throughout; the population roughly quadrupled between 1900 and 2000.',
        'Overview: the population of New York City grew enormously over the 200 years, and the distribution reversed: Manhattan went from about three quarters of the population to about one fifth, while the other districts went from about a quarter to about four fifths.',
      ].join('\n'),
    },
    task2: {
      prompt: 'Access to clean water is a basic human right. Therefore, every home should have a water supply that is provided free of charge.\n\nDo you agree or disagree?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Agree/Disagree',
    },
  },
  {
    book: 20, n: 202, title: 'Test 2',
    task1: {
      prompt: 'The plans below show the site of a farm in 1950 and the same site today.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-20-test-2-task1.webp',
      imageAlt: 'Two plans of Beechwood Farm. 1950: a main road and a river, with fruit trees, soft fruits and vegetables between the river and a track, a large area for sheep on the other side of the track, and a barn, farmhouse and chickens inside the bend of the river. Today: the tracks are roads, there is a farm shop and parking by the main road, the sheep area is now a camping field and solar panels with a second parking area, the old barn is holiday cottages and a new barn stands at the end of the road. The fruit trees, soft fruits, vegetables, farmhouse and chickens remain.',
      visualType: 'Map/Plan',
      keyFeatures: [
        'Two plans of the same site, "Beechwood Farm": 1950 and today. There is no compass and no scale, so compass directions are not shown; judge locations by position on the plan (top/bottom, left/right) or by nearby features.',
        'Unchanged: the main road (top left) and the river around the bottom of the site; the fruit trees, soft fruits and vegetables between the river and the track/road; the farmhouse; the chicken area next to it; the overall layout of the access routes, including the triangular junction.',
        '1950: a purely agricultural site. Tracks led from the main road into the farm. A large area on the upper right was used for sheep. A barn stood above the farmhouse, next to the track.',
        'Today, access: the tracks have been turned into roads, and the road at the triangular junction now continues a short way to a new barn.',
        'Today, the former sheep area: divided into a camping field (with tents and a tree) on the left and solar panels on the right. The sheep are no longer shown. A parking area has been added by the main road entrance and another beside the road below the solar panels, opposite the holiday cottages.',
        'Today, buildings: a farm shop has been built near the main road entrance, on part of the fruit tree area. The original barn has been replaced by / converted into holiday cottages, and a smaller barn now stands to the left of the farmhouse at the end of the road.',
        'Overview: the farm has changed from a site used only for agriculture to one that also serves tourists and customers (camping, holiday cottages, farm shop, parking) and has solar panels, while the crop-growing areas, farmhouse and chickens have stayed the same.',
      ].join('\n'),
    },
    task2: {
      prompt: 'In many countries, primary and secondary schools close for two months or more in the summer holidays.\n\nWhat is the value of long school holidays? What are the arguments in favour of shorter school holidays?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Double Question',
    },
  },
  {
    book: 20, n: 203, title: 'Test 3',
    task1: {
      prompt: 'The charts below give information about a public library in a town called Little Chalfont.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-20-test-3-task1.png',
      imageAlt: 'Little Chalfont Library. Pie chart, age of library members (2016): children 22, young adults 13–17 15, adults 18–64 51, adults 65 and over 12. Table, total loans by category (2016): children’s fiction 38%, children’s non-fiction 6%, children’s DVDs 1%, young adults 2%, adult fiction 38%, adult non-fiction 13%, adult audio books 2%. Bar chart, total number of loans each year from 2007 to 2016, on a scale from 0 to 25,000.',
      visualType: 'Pie chart, table and bar chart',
      keyFeatures: [
        'Three visuals about Little Chalfont Library: a pie chart ("Age of library members (2016)"), a table ("Total loans by category (2016)") and a bar chart ("Total number of loans (2007-2016)").',
        'Pie chart (the figures add up to 100, so they can be reported as percentages): Adults 18-64 51 (largest, about half), Children 22, Young adults 13-17 15, Adults 65 and over 12 (smallest).',
        'Table: Children\'s fiction 38%, Adult fiction 38% (joint highest), Adult non-fiction 13%, Children\'s non-fiction 6%, Young adults 2%, Adult audio books 2%, Children\'s DVDs 1% (lowest).',
        'Bar chart, approximate values read from the bars (accept reasonable estimates): 2007 about 15,700 (lowest); 2008 about 18,900; 2009 about 19,000; 2010 about 20,600; 2011 about 21,000; 2012 about 20,700; 2013 about 19,600 (a dip); 2014 about 20,700; 2015 about 21,200; 2016 about 21,600 (highest).',
        'Useful comparisons: fiction for children and adults together made up 76% of loans. Children were only 22% of members, yet children\'s items made up 45% of loans. Young adults were 15% of members but their category was only 2% of loans.',
        'Overview: loans rose overall between 2007 and 2016 despite a dip in 2013; adults aged 18-64 were the largest group of members; fiction was by far the most borrowed type of item.',
      ].join('\n'),
    },
    task2: {
      prompt: 'Some people have decided to reduce the number of times they fly every year or to stop flying altogether.\n\nDo you think the environmental benefits of this development outweigh the disadvantages for individuals and businesses?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Advantages/Disadvantages',
    },
  },
  {
    book: 20, n: 204, title: 'Test 4',
    task1: {
      prompt: 'The diagram below shows how fabric is manufactured from bamboo.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-20-test-4-task1.webp',
      imageAlt: 'Process diagram, How bamboo fabric is made, in nine numbered stages: plant bamboo plants in spring; harvest in autumn; cut into strips; crush strips to make liquid pulp; filter to separate long fibres from liquid; soften fibres by adding water and amine oxide; spin to make yarn; weave to make fabric; finished clothes (a T-shirt and socks).',
      visualType: 'Process diagram',
      keyFeatures: [
        'Process diagram, "How bamboo fabric is made" — a linear, man-made process in nine numbered stages (no data/figures). Use the present simple passive and sequencing language.',
        '(1) Bamboo plants are planted in spring. (2) They are harvested in autumn (the picture shows a worker cutting them by hand with a blade).',
        '(3) The bamboo is cut into strips (a circular saw is shown). (4) The strips are crushed to make a liquid pulp.',
        '(5) The pulp is filtered to separate the long fibres from the liquid. (6) The fibres are softened by adding water and amine oxide.',
        '(7) The softened fibres are spun to make yarn. (8) The yarn is woven to make fabric. (9) The fabric is made into clothes, e.g. a T-shirt and socks (this last stage has pictures but no label).',
        'Overview: there are nine stages, beginning with growing and harvesting the bamboo and ending with finished clothing; the plant is first broken down into fibres (stages 3–6) and then turned into yarn, fabric and clothes (stages 7–9).',
      ].join('\n'),
    },
    task2: {
      prompt: 'Many aspects of the way people dress today are influenced by global fashion trends.\n\nHow has global fashion become such a strong influence on people’s lives? Do you think this is a positive or negative development?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Double Question',
    },
  },
];
