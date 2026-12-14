// Cambridge IELTS 19 — Academic Writing tests (Task 1 + Task 2).
import type { IeltsWritingTest } from './cambridge-21';

export const CAMBRIDGE_19_WRITING: IeltsWritingTest[] = [
  {
    book: 19, n: 191, title: 'Test 1',
    task1: {
      prompt: 'The graph below gives information on the numbers of participants for different activities at one social centre in Melbourne, Australia for the period 2000 to 2020.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-19-test-1-task1.webp',
      imageAlt: 'Line graph, number of participants by activity 2000–2020, on a scale from 0 to 70, with points every five years for film club, martial arts, amateur dramatics, table tennis and musical performances.',
      visualType: 'Line graph',
      keyFeatures: [
        'Line graph, "Number of participants, by activity 2000-2020". Y-axis: number of participants (0-70). X-axis: 2000, 2005, 2010, 2015, 2020. Values below are read from the points (accept reasonable estimates).',
        'Film club: 64 (2000) → 62 (2005) → 60 (2010) → 64 (2015) → 66 (2020). Highest throughout and fairly stable.',
        'Martial arts: 36 (2000) → 32 (2005) → 38 (2010) → 34 (2015) → 36 (2020). Fluctuated slightly, ending where it began.',
        'Amateur dramatics: 26 (2000) → 28 (2005) → 20 (2010) → 14 (2015) → 6 (2020). Steady decline after 2005; the lowest by 2020.',
        'Table tennis: 16 (2000) → 20 (2005) → 20 (2010) → 36 (2015) → 54 (2020). Rose sharply after 2010, the biggest increase; it passed martial arts by 2015 and was second by 2020.',
        'Musical performances: 0 (2000) → 0 (2005) → 12 (2010) → 16 (2015) → 18 (2020). No participants until after 2005; it passed amateur dramatics between 2010 and 2015.',
        'Overview: the film club was the most popular activity throughout; table tennis grew the most and musical performances also increased, while amateur dramatics fell sharply and film club and martial arts stayed relatively stable.',
      ].join('\n'),
    },
    task2: {
      prompt: 'Some people think that competition at work, at school and in daily life is a good thing. Others believe that we should try to cooperate more, rather than competing against each other.\n\nDiscuss both these views and give your own opinion.\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Discussion',
    },
  },
  {
    book: 19, n: 192, title: 'Test 2',
    task1: {
      prompt: 'The plans below show a harbour in 2000 and how it looks today.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-19-test-2-task1.webp',
      imageAlt: 'Two plans of Porth Harbour with north at the top. In 2000: marina for private yachts beside the northern car park and showers and toilets, fishing boats to the south of it, one dock for passenger ferries, a lifeboat station, a disused castle and a public beach on the south coast. Today: the marina and fishing boats have swapped places, there is a second dock, new showers and toilets, cafés and shops beside the lifeboat station, and the castle is a hotel with its own road and a private beach.',
      visualType: 'Map/Plan',
      keyFeatures: [
        'Two plans of "Porth Harbour": in 2000 and today. A compass is shown (north at the top), so compass directions can be used. The main road runs north-south along the west side.',
        'Unchanged: the main road and the road leading east to the lifeboat station; the lifeboat station; the northern car park with its showers and toilets; the passenger ferries in the north; the public beach further north; the general shape of the coast.',
        'Marina and fishing boats have swapped places: in 2000 private yachts used the smaller northern basin and fishing boats the larger southern one; today fishing boats are in the north and the marina is in the larger southern basin.',
        'Docks: a second dock has been added to the west of the original one, so there is more space for passenger ferries.',
        'Facilities: new showers and toilets have been built just north of the southern car park, next to the marina. That car park is now reached directly from the main road instead of from the smaller road. Cafés and shops have been built immediately west of the lifeboat station.',
        'South-east: the disused castle is now a hotel, and a new road links it to the existing road. The public beach on the south coast has become a private beach for the hotel.',
        'Overview: the harbour has been developed considerably, with more facilities for visitors and tourists (hotel, cafés and shops, extra showers and toilets, larger marina, additional dock), while the basic layout has stayed the same.',
      ].join('\n'),
    },
    task2: {
      prompt: 'The working week should be shorter and workers should have a longer weekend.\n\nDo you agree or disagree?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Agree/Disagree',
    },
  },
  {
    book: 19, n: 193, title: 'Test 3',
    task1: {
      prompt: 'The diagram below shows how a biofuel called ethanol is produced.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-19-test-3-task1.webp',
      imageAlt: 'Cycle diagram, Biofuel production: how ethanol is made. Energy (sunlight and carbon dioxide) reaches plants and trees, which grow; harvesting by tractor; pre-processing; cellulose; processing; sugars; microbes added; ethanol; ethanol goes to a car, a lorry and a plane, each giving off carbon dioxide; a large arrow carries the carbon dioxide back round to the plants and trees.',
      visualType: 'Process diagram',
      keyFeatures: [
        'Process diagram, "Biofuel production: how ethanol is made" — a cycle combining natural and industrial stages (no data/figures; the stages are not numbered). Use the present simple passive and sequencing language.',
        'Growth: plants and trees grow using energy (labelled "sunlight + carbon dioxide"). Harvesting: the crops are harvested (a tractor is shown).',
        'Pre-processing: the harvested material goes through a machine, giving cellulose. Processing: the cellulose is processed in an industrial plant / laboratory, producing sugars.',
        'Microbes are added to the sugars, and ethanol is produced.',
        'Use: ethanol is used as fuel for cars, lorries/trucks and planes, all of which give off carbon dioxide.',
        'Return: the carbon dioxide goes back round (large arrow) towards the plants and trees, where it is used for growth, so the cycle starts again.',
        'Overview: it is a continuous cycle that starts with plant growth, passes through several processing stages to make ethanol for transport, and ends with carbon dioxide returning to be absorbed by new plants.',
      ].join('\n'),
    },
    task2: {
      prompt: 'It is important for everyone, including young people, to save money for their future.\n\nTo what extent do you agree or disagree with this statement?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Agree/Disagree',
    },
  },
  {
    book: 19, n: 194, title: 'Test 4',
    task1: {
      prompt: 'The charts below give information on the location and types of dance classes young people in a town in Australia are currently attending.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      image: '/images/ielts/writing/cambridge-19-test-4-task1.webp',
      imageAlt: 'Pie chart, location of dance classes: private studios 48%, school halls (after-school) 24%, community halls and other 18%, college-based studios 10%. Bar chart, types of dance classes by age group, number of students on a scale from 0 to 700: ballet, tap and modern, each with a bar for under 11 and a bar for 11–16.',
      visualType: 'Pie chart and bar chart',
      keyFeatures: [
        'A pie chart ("Location of dance classes") and a horizontal bar chart ("Types of dance classes (by age group)", number of students, under 11 and 11-16). The situation is current, so there is no change over time to describe.',
        'Pie chart: Private studios 48% (largest, almost half), School halls (after-school) 24%, Community halls & other 18%, College-based studios 10% (smallest).',
        'Bar chart, approximate values read from the bars (accept reasonable estimates). Ballet: under 11 about 600, 11-16 about 300. Tap: under 11 about 450, 11-16 about 420. Modern: under 11 about 300, 11-16 about 520.',
        'Useful comparisons: ballet has about twice as many under-11s as 11-16s; modern shows the opposite pattern, with far more 11-16s; tap is attended by similar numbers of both age groups. Totals are fairly close: ballet about 900, tap about 870, modern about 820.',
        'Overview: private studios are by far the most common location; ballet is the most popular type among under-11s and the least popular among 11-16s, while modern is the most popular among 11-16s and the least popular among under-11s.',
      ].join('\n'),
    },
    task2: {
      prompt: 'In many countries nowadays, consumers can go to a supermarket and buy food produced all over the world.\n\nDo you think this is a positive or negative development?\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
      questionType: 'Advantages/Disadvantages',
    },
  },
];
