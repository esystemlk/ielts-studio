// Cambridge IELTS 17 — Academic Writing tests (Task 1 + Task 2).
import type { IeltsWritingTest } from './cambridge-21';

export const CAMBRIDGE_17_WRITING: IeltsWritingTest[] = [
  {
    book: 17, n: 171, title: 'Test 1',
    task1: {
      prompt: 'The maps below show an industrial area in the town of Norbiton, and planned future development of the site.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-17-test-1-task1.png',
      imageAlt: 'Two maps of the Norbiton industrial area with north at the top. Now: eight factories around a roundabout and along a road going east, with a main road to the south, the town to the west, and a river with farmland to the north. Planned future development: housing in place of the factories, shops south-west of the roundabout, a medical centre south-east of it, a school at the end of the eastern road, a playground north of that road, a new road going north-west, a new road going north over the river by a bridge to more housing, and a second, smaller roundabout on the main road.',
      visualType: 'Map/Plan',
      keyFeatures: [
        'Two maps: "Norbiton industrial area now" and "Planned future development". A compass is shown (north at the top), so compass directions can be used. The second map shows PLANS, so future forms are needed (will be built, is going to be replaced).',
        'Unchanged: the main road running east-west in the south, the central roundabout, the road going east from it, the river in the north and the town to the west.',
        'Now: the site is entirely industrial, with eight factories: three around the roundabout, four along the eastern road and one at the end of it. Farmland lies north of the river.',
        'Planned, buildings: all the factories will be removed. Housing will be built along the roads, including on part of the farmland north of the river. Shops will be built south-west of the central roundabout and a medical centre south-east of it. A school will stand at the eastern end of the road, and a playground will be added north of that road, between two areas of housing.',
        'Planned, roads: a second, smaller roundabout will be built where the access road meets the main road. New roads will go north-west to housing and north across the river, over a new bridge, to more housing.',
        'Overview: the area will be completely transformed from an industrial site into a residential one with its own facilities (shops, medical centre, school, playground), a larger road network and development extending north of the river.',
      ].join('\n'),
    },
    task2: {
      prompt: 'It is important for people to take risks, both in their professional lives and their personal lives.\n\nDo you think the advantages of taking risks outweigh the disadvantages?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Advantages/Disadvantages',
    },
  },
  {
    book: 17, n: 172, title: 'Test 2',
    task1: {
      prompt: 'The table and charts below give information on the police budget for 2017 and 2018 in one area of Britain. The table shows where the money came from and the charts show how it was distributed.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-17-test-2-task1.png',
      imageAlt: 'Police Budget 2017–2018 (in £m). Table of sources, 2017 then 2018: National Government 175.5m, 177.8m; Local Taxes 91.2m, 102.3m; Other sources (eg grants) 38m, 38.5m; Total 304.7m, 318.6m. Two pie charts, how the money was spent. 2017: salaries (officers and staff) 75%, technology 8%, buildings and transport 17%. 2018: salaries 69%, technology 14%, buildings and transport 17%.',
      visualType: 'Table and pie charts',
      keyFeatures: [
        'A table ("Police Budget 2017-2018 (in £m)") showing sources of money, and two pie charts ("How the money was spent"), one for 2017 and one for 2018.',
        'Table, 2017 → 2018: National Government £175.5m → £177.8m (largest source in both years); Local Taxes £91.2m → £102.3m (the biggest increase, about £11m); Other sources (eg grants) £38m → £38.5m (smallest); Total £304.7m → £318.6m (up by about £14m).',
        'Pie charts, 2017 → 2018: Salaries (officers and staff) 75% → 69% (largest in both years); Technology 8% → 14% (nearly doubled); Buildings and transport 17% → 17% (unchanged share).',
        'The table is in millions of pounds and the pie charts are percentages of the budget. A student may calculate amounts (e.g. salaries about £229m → £220m, technology about £24m → £45m), but this is not required.',
        'Overview: the total budget rose slightly, mainly because of higher local taxes, with national government remaining the main source; most of the money went on salaries in both years, but that share fell while the share for technology rose.',
      ].join('\n'),
    },
    task2: {
      prompt: 'Some children spend hours every day on their smartphones.\n\nWhy is this the case? Do you think this is a positive or a negative development?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Double Question',
    },
  },
  {
    book: 17, n: 173, title: 'Test 3',
    task1: {
      prompt: 'The chart below gives information about how families in one country spent their weekly income in 1968 and in 2018.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-17-test-3-task1.png',
      imageAlt: 'Horizontal bar chart, 1968 and 2018: average weekly spending by families, as a percentage of weekly income on a scale from 0 to 40. Two bars each for food, housing, fuel and power, clothing and footwear, household goods, personal goods, transport and leisure.',
      visualType: 'Bar chart',
      keyFeatures: [
        'Horizontal bar chart, "1968 and 2018: average weekly spending by families". X-axis: % of weekly income (0-40). Eight categories. The figures are percentages of income, not amounts of money.',
        'Increases from 1968 to 2018: Leisure 9% → 22%, Housing 10% → 19%, Transport 8% → 14%.',
        'Decreases from 1968 to 2018: Food 35% → 17%, Clothing and footwear 10% → 5%, Personal goods 8% → 4%, Fuel and power 6% → 4%.',
        'No change: Household goods 8% in both years.',
        'Highest and lowest: food was by far the largest in 1968 (35%) and fuel and power the smallest (6%). In 2018 leisure was the largest (22%), followed by housing (19%) and food (17%); fuel and power and personal goods were the smallest (4% each).',
        'Overview: the biggest changes were the fall in the share spent on food, which roughly halved, and the rise in the share spent on leisure, which more than doubled and became the largest category; housing and transport also took a larger share, while most other categories fell.',
      ].join('\n'),
    },
    task2: {
      prompt: 'Some people believe that professionals, such as doctors and engineers, should be required to work in the country where they did their training. Others believe they should be free to work in another country if they wish.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Discussion',
    },
  },
  {
    book: 17, n: 174, title: 'Test 4',
    task1: {
      prompt: 'The graph below shows the number of shops that closed and the number of new shops that opened in one country between 2011 and 2018.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-17-test-4-task1.png',
      imageAlt: 'Line graph, number of shop closures and openings 2011–2018, on a scale from 0 to 9,000, with a point for each year on a solid line for closures and a dashed line for openings.',
      visualType: 'Line graph',
      keyFeatures: [
        'Line graph, "Number of shop closures and openings 2011-2018". Y-axis: number of shops (0-9,000). X-axis: each year from 2011 to 2018. Values are approximate (accept reasonable estimates).',
        'Closures: 6,400 (2011), 5,900 (2012), 7,200 (2013, the peak), 6,500 (2014), 600 (2015, a dramatic fall to the lowest figure on the graph), 5,200 (2016), 5,000 (2017), 5,200 (2018).',
        'Openings: 8,500 (2011, the highest figure on the graph), 3,900 (2012), 5,000 (2013), 6,200 (2014), 4,000 (2015), 4,000 (2016), 4,200 (2017), 3,000 (2018, the lowest for openings).',
        'Comparison: openings were higher than closures only in 2011 and 2015; closures were higher in the other six years. The two figures were closest in 2014.',
        'Overview: both figures were lower in 2018 than in 2011, with openings falling far more. Closures exceeded openings in most years, and the most striking feature is the sharp drop in closures in 2015 followed by an equally sharp rise in 2016.',
      ].join('\n'),
    },
    task2: {
      prompt: 'Nowadays, a growing number of people with health problems are trying alternative medicines and treatments instead of visiting their usual doctor.\n\nDo you think this is a positive or a negative development?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Advantages/Disadvantages',
    },
  },
];
