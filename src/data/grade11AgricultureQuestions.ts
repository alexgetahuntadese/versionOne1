
export interface AgricultureQuestion {
  id: string;
  question: string;
  options: string[];
  correct: string;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const grade11AgricultureQuestions: { [chapter: string]: AgricultureQuestion[] } = {
  'Chapter 1: Introduction to Crop Production': [
    // EASY QUESTIONS
    {
      id: 'agr11_ch1_e1',
      question: 'What is crop production?',
      options: ['The cultivation of plants for food and other uses', 'Animal breeding', 'Soil testing', 'Water management'],
      correct: 'The cultivation of plants for food and other uses',
      explanation: 'Crop production is the practice of growing plants for food, fiber, fuel, and other agricultural products.',
      difficulty: 'Easy'
    },
    {
      id: 'agr11_ch1_e2',
      question: 'Which part of agriculture focuses on growing plants?',
      options: ['Crop production', 'Animal husbandry', 'Forestry', 'Fishing'],
      correct: 'Crop production',
      explanation: 'Crop production deals specifically with cultivating plants for human use.',
      difficulty: 'Easy'
    },
    {
      id: 'agr11_ch1_e3',
      question: 'Which crop is a staple food in Ethiopia?',
      options: ['Teff', 'Coffee', 'Cotton', 'Sugarcane'],
      correct: 'Teff',
      explanation: 'Teff is widely grown and consumed as a staple food in Ethiopia.',
      difficulty: 'Easy'
    },
    {
      id: 'agr11_ch1_e4',
      question: 'Which factor is most important for seed germination?',
      options: ['Water', 'Sunlight', 'Fertilizer', 'Pesticide'],
      correct: 'Water',
      explanation: 'Water activates enzymes and initiates the germination process.',
      difficulty: 'Easy'
    },
    {
      id: 'agr11_ch1_e5',
      question: 'Which tool is commonly used to prepare soil for planting?',
      options: ['Hoe', 'Hammer', 'Saw', 'Needle'],
      correct: 'Hoe',
      explanation: 'A hoe is a basic agricultural tool used to till and prepare soil.',
      difficulty: 'Easy'
    },
    {
      id: 'agr11_ch1_e6',
      question: 'Which crop is mainly grown for fiber?',
      options: ['Cotton', 'Maize', 'Wheat', 'Rice'],
      correct: 'Cotton',
      explanation: 'Cotton is cultivated for its fiber, used in textiles.',
      difficulty: 'Easy'
    },
    {
      id: 'agr11_ch1_e7',
      question: 'Which nutrient is essential for plant growth?',
      options: ['Nitrogen', 'Carbon dioxide', 'Oxygen', 'Helium'],
      correct: 'Nitrogen',
      explanation: 'Nitrogen is a key nutrient that supports leaf and stem growth.',
      difficulty: 'Easy'
    },
    {
      id: 'agr11_ch1_e8',
      question: 'Which farming type is mainly for family consumption?',
      options: ['Subsistence farming', 'Commercial farming', 'Organic farming', 'Industrial farming'],
      correct: 'Subsistence farming',
      explanation: 'Subsistence farming produces crops primarily for the farmer’s household.',
      difficulty: 'Easy'
    },
    {
      id: 'agr11_ch1_e9',
      question: 'Which crop is known as a cash crop in Africa?',
      options: ['Coffee', 'Maize', 'Sorghum', 'Millet'],
      correct: 'Coffee',
      explanation: 'Coffee is grown for sale and export, making it a cash crop.',
      difficulty: 'Easy'
    },
    {
      id: 'agr11_ch1_e10',
      question: 'Which factor is NOT essential for crop growth?',
      options: ['Music', 'Water', 'Sunlight', 'Soil'],
      correct: 'Music',
      explanation: 'While water, sunlight, and soil are essential, music is not a growth factor.',
      difficulty: 'Easy'
    },

    // MEDIUM QUESTIONS
    {
      id: 'agr11_ch1_m1',
      question: 'Which factors are essential for successful crop production?',
      options: ['Climate, soil, water, and seeds', 'Only water and soil', 'Only climate', 'Only good seeds'],
      correct: 'Climate, soil, water, and seeds',
      explanation: 'Successful crop production requires optimal climate conditions, fertile soil, adequate water supply, and quality seeds.',
      difficulty: 'Medium'
    },
    {
      id: 'agr11_ch1_m2',
      question: 'Why is crop rotation important?',
      options: ['Maintains soil fertility', 'Increases pests', 'Reduces yield', 'Wastes resources'],
      correct: 'Maintains soil fertility',
      explanation: 'Crop rotation helps replenish nutrients and reduces pest buildup.',
      difficulty: 'Medium'
    },
    {
      id: 'agr11_ch1_m3',
      question: 'Which farming system uses minimal external inputs?',
      options: ['Organic farming', 'Commercial farming', 'Subsistence farming', 'Industrial farming'],
      correct: 'Organic farming',
      explanation: 'Organic farming relies on natural inputs and avoids synthetic chemicals.',
      difficulty: 'Medium'
    },
    {
      id: 'agr11_ch1_m4',
      question: 'Which crop is Ethiopia’s major export product?',
      options: ['Coffee', 'Teff', 'Wheat', 'Barley'],
      correct: 'Coffee',
      explanation: 'Coffee is Ethiopia’s leading export crop.',
      difficulty: 'Medium'
    },
    {
      id: 'agr11_ch1_m5',
      question: 'Which soil type is best for crop production?',
      options: ['Loamy soil', 'Sandy soil', 'Clay soil', 'Rocky soil'],
      correct: 'Loamy soil',
      explanation: 'Loamy soil has balanced texture and nutrients, ideal for crops.',
      difficulty: 'Medium'
    },
    {
      id: 'agr11_ch1_m6',
      question: 'Which practice helps conserve water in farming?',
      options: ['Mulching', 'Burning residues', 'Over-irrigation', 'Deforestation'],
      correct: 'Mulching',
      explanation: 'Mulching reduces evaporation and conserves soil moisture.',
      difficulty: 'Medium'
    },
    {
      id: 'agr11_ch1_m7',
      question: 'Which factor influences crop yield the most?',
      options: ['Climate', 'Farmer’s age', 'Music', 'Color of tools'],
      correct: 'Climate',
      explanation: 'Climate conditions directly affect crop growth and yield.',
      difficulty: 'Medium'
    },
    {
      id: 'agr11_ch1_m8',
      question: 'Which crop is grown mainly for oil production?',
      options: ['Sunflower', 'Maize', 'Wheat', 'Barley'],
      correct: 'Sunflower',
      explanation: 'Sunflower seeds are processed to produce edible oil.',
      difficulty: 'Medium'
    },
    {
      id: 'agr11_ch1_m9',
      question: 'Which farming method maximizes land use efficiency?',
      options: ['Intercropping', 'Monocropping', 'Shifting cultivation', 'Slash and burn'],
      correct: 'Intercropping',
      explanation: 'Intercropping involves growing multiple crops together to optimize land use.',
      difficulty: 'Medium'
    },
    {
      id: 'agr11_ch1_m10',
      question: 'Which factor reduces soil erosion in crop fields?',
      options: ['Terracing', 'Overgrazing', 'Deforestation', 'Excess irrigation'],
      correct: 'Terracing',
      explanation: 'Terracing prevents soil erosion by slowing water runoff.',
      difficulty: 'Medium'
    },

    // HARD QUESTIONS
    {
      id: 'agr11_ch1_h1',
      question: 'What is the difference between subsistence and commercial farming?',
      options: ['Subsistence is for family consumption, commercial is for market sale', 'No difference', 'Commercial uses more water', 'Subsistence uses modern technology'],
      correct: 'Subsistence is for family consumption, commercial is for market sale',
      explanation: 'Subsistence farming is primarily for family consumption while commercial farming focuses on producing crops for market sale and profit.',
      difficulty: 'Hard'
    },
    {
      id: 'agr11_ch1_h2',
      question: 'Explain the role of photosynthesis in crop production.',
      options: ['Converts sunlight into chemical energy', 'Absorbs water only', 'Produces soil nutrients', 'Kills pests'],
      correct: 'Converts sunlight into chemical energy',
      explanation: 'Photosynthesis enables plants to produce food by converting sunlight, water, and carbon dioxide into energy.',
      difficulty: 'Hard'
    },
    {
      id: 'agr11_ch1_h3',
      question: 'Why is soil pH important in crop production?',
      options: ['It affects nutrient availability', 'It changes rainfall', 'It controls sunlight', 'It increases pests'],
      correct: 'It affects nutrient availability',
      explanation: 'Soil pH determines how easily plants can absorb nutrients from the soil.',
      difficulty: 'Hard'
    },
    {
      id: 'agr11_ch1_h4',
      question: 'Which farming system is most vulnerable to climate change?',
      options: ['Rain-fed farming', 'Irrigated farming', 'Hydroponics', 'Greenhouse farming'],
      correct: 'Rain-fed farming',
      explanation: 'Rain-fed farming depends entirely on rainfall, making it highly vulnerable to
    }
    ]
}



export const getGrade11AgricultureQuestions = (chapter: string, difficulty: 'easy' | 'medium' | 'hard', count: number = 10): AgricultureQuestion[] => {
  const chapterQuestions = grade11AgricultureQuestions[chapter] || [];
  const difficultyMap = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
  const targetDifficulty = difficultyMap[difficulty];
  
  const filteredQuestions = chapterQuestions.filter(q => q.difficulty === targetDifficulty);
  
  // Shuffle and return requested count
  const shuffled = filteredQuestions.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};
