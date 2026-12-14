// Cambridge IELTS 16 — Academic Writing tests (Task 1 + Task 2).
import type { IeltsWritingTest } from './cambridge-21';

export const CAMBRIDGE_16_WRITING: IeltsWritingTest[] = [
  {
    book: 16, n: 161, title: 'Test 1',
    task1: {
      prompt: 'The charts below show the changes in ownership of electrical appliances and amount of time spent doing housework in households in one country between 1920 and 2019.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-16-test-1-task1.png',
      imageAlt: 'Two line graphs with points at 1920, 1940, 1960, 1980, 2000 and 2019. First, percentage of households with electrical appliances, from 0 to 100, for washing machine, refrigerator and vacuum cleaner. Second, number of hours of housework per week, per household, from 0 to 60. A note says housework means washing clothes, preparing meals and cleaning.',
      visualType: 'Two line graphs',
      keyFeatures: [
        'Two line graphs for 1920, 1940, 1960, 1980, 2000 and 2019: "Percentage of households with electrical appliances" and "Number of hours of housework per week, per household" (housework = washing clothes, preparing meals, cleaning). Values are approximate (accept reasonable estimates).',
        'Washing machine: 40% (1920), 60% (1940), 70% (1960), 65% (1980), 70% (2000), 75% (2019). The highest in 1920 but the lowest from 1980 onwards; the only one with a fall.',
        'Refrigerator: 2-3% (1920), 55% (1940), 90% (1960), 100% (1980, 2000 and 2019). The fastest growth.',
        'Vacuum cleaner: 30% (1920), 50% (1940), 70% (1960), 90% (1980), 100% (2000 and 2019). Steady growth.',
        'Hours of housework per week: 50 (1920), 35 (1940), 20 (1960), 15 (1980), 15 (2000), about 12 (2019). The sharpest fall was between 1920 and 1960.',
        'Overview: ownership of all three appliances rose over the period, with refrigerators and vacuum cleaners reaching every household, while the time spent on housework fell to about a quarter of its 1920 level. The student may note that the two trends happened together, but the charts do not prove that one caused the other.',
      ].join('\n'),
    },
    task2: {
      prompt: 'In some countries, more and more people are becoming interested in finding out about the history of the house or building they live in.\n\nWhat are the reasons for this?\n\nHow can people research this?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Double Question',
    },
  },
  {
    book: 16, n: 162, title: 'Test 2',
    task1: {
      prompt: 'The diagram below shows the manufacturing process for making sugar from sugar cane.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-16-test-2-task1.png',
      imageAlt: 'Process diagram, How sugar is produced from sugar cane, in seven numbered stages: 1 growing sugar canes (12–18 months); 2 harvesting, by machine or by hand; 3 crushing the sugar canes to give juice; 4 purifying juice through a limestone filter; 5 evaporator with heat (juice becomes syrup); 6 centrifuge (separates sugar crystals from syrup); 7 drying and cooling the sugar.',
      visualType: 'Process diagram',
      keyFeatures: [
        'Process diagram, "How sugar is produced from sugar cane" — a linear process in seven numbered stages (the only figure is the growing time). Use the present simple passive and sequencing language.',
        '(1) Sugar canes are grown for 12-18 months. (2) They are harvested in one of two ways: by machine (tractor/harvester) or by hand.',
        '(3) The canes are crushed in a machine to produce juice. (4) The juice is purified by passing through a limestone filter.',
        '(5) The juice is heated in an evaporator and becomes syrup. (6) A centrifuge separates the sugar crystals from the syrup.',
        '(7) The sugar is dried and cooled, giving the final product.',
        'Overview: there are seven stages, beginning with growing and harvesting the cane (agricultural) and continuing with a series of industrial steps that turn the cane into juice, then syrup, then sugar crystals.',
      ].join('\n'),
    },
    task2: {
      prompt: 'In their advertising, businesses nowadays usually emphasise that their products are new in some way.\n\nWhy is this? Do you think it is a positive or negative development?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Double Question',
    },
  },
  {
    book: 16, n: 163, title: 'Test 3',
    task1: {
      prompt: 'The plans below show the site of an airport now and how it will look after redevelopment next year.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-16-test-3-task1.png',
      imageAlt: 'Two plans of Southwest Airport. Now: departures on the left with check-in and a café, then security and passport control; arrivals on the right with passport control and customs; eight gates in a single block reached by a walkway. After development: departures with bag drop, check-in and a café, then security, passport control and shops; arrivals with passport control, customs, a café, an ATM and car hire; eighteen gates in a Y-shaped building with a sky train.',
      visualType: 'Map/Plan',
      keyFeatures: [
        'Two plans of "Southwest Airport": now and after development (next year). The second plan shows the FUTURE, so future forms are needed (will be added, is going to be replaced). No compass is shown.',
        'Unchanged: departures on the left and arrivals on the right; security and passport control for departures; passport control and customs for arrivals.',
        'Gates: the number will increase from 8 to 18. The single block of gates will be extended into a Y shape with two new wings.',
        'Transport to the gates: the walkway will be replaced by a sky train.',
        'Departures: check-in will move from the left side to the right side, a bag drop will be added on the left, and the café will move to the bottom left near the entrance. Shops will be added after security and passport control.',
        'Arrivals: there are no facilities in the hall now; a café, an ATM and a car hire area will be added on the right side.',
        'Entrances: both departures and arrivals will have two sets of doors instead of one.',
        'Overview: the airport will be considerably larger, with more than twice as many gates, and passengers will have better facilities and quicker transport to the gates, while the basic arrangement of departures and arrivals will stay the same.',
      ].join('\n'),
    },
    task2: {
      prompt: 'Many manufactured food and drink products contain high levels of sugar, which causes many health problems. Sugary products should be made more expensive to encourage people to consume less sugar.\n\nDo you agree or disagree?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Agree/Disagree',
    },
  },
  {
    book: 16, n: 164, title: 'Test 4',
    task1: {
      prompt: 'The diagram below shows the process for recycling plastic bottles.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-16-test-4-task1.png',
      imageAlt: 'Cycle diagram, How plastic bottles are recycled, in nine numbered stages: 1 a person puts bottles in a recycling bin; 2 a recycling lorry empties the bin; 3 recycling centre, sorting; 4 compressing into blocks; 5 crushing, then washing; 6 producing plastic pellets; 7 heating pellets to form raw material; 8 raw material; 9 producing end products (a bottle, containers, a T-shirt, pencils and a bag). An arrow leads from stage 9 back to stage 1.',
      visualType: 'Process diagram',
      keyFeatures: [
        'Process diagram, "How plastic bottles are recycled" — a man-made, cyclical process in nine numbered stages (no data/figures). Use the present simple passive and sequencing language.',
        '(1) Used bottles are put into a recycling bin (picture only, no label). (2) They are collected by a recycling lorry/truck (picture only, no label).',
        '(3) At a recycling centre the bottles are sorted by hand on a conveyor belt; suitable ones are separated from unsuitable ones (tick and cross). (4) They are compressed into blocks.',
        '(5) The blocks are crushed into small pieces, which are then washed. (6) The pieces go into a machine that produces plastic pellets.',
        '(7) The pellets are heated to form raw material. (8) The raw material is ready for use (shown stacked on a pallet).',
        '(9) End products are made, e.g. bottles, containers, T-shirts, pencils and bags. An arrow leads back to stage 1, so the products can be recycled again.',
        'Overview: it is a continuous cycle of nine stages, from the disposal and collection of used bottles, through sorting and industrial processing, to the manufacture of a variety of new products.',
      ].join('\n'),
    },
    task2: {
      prompt: 'In the future all cars, buses and trucks will be driverless. The only people travelling inside these vehicles will be passengers.\n\nDo you think the advantages of driverless vehicles outweigh the disadvantages?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Advantages/Disadvantages',
    },
  },
];
