// Array of quiz questions and their answers
const quizQuestions = [
  { question: "What is the capital of France?", answer: "Paris" },
  { question: "Which planet is known as the Red Planet?", answer: "Mars" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "Who is President of Russia?", answer: "Vladimir Putin" },
  { question: "Which language is used for web development?", answer: "JavaScript" }
];

// Function to run the quiz
function runQuiz() {
  let score = 0; // Initialize score

  for (let i = 0; i < quizQuestions.length; i++) {
    // Prompt the user for an answer
    const userAnswer = prompt(quizQuestions[i].question);

    // Handle Cancel/empty input safely and normalize with trim() and toLowerCase()
    const normalizedUserAnswer = userAnswer ? userAnswer.trim().toLowerCase() : "";
    const normalizedCorrectAnswer = quizQuestions[i].answer.trim().toLowerCase();

    // Check the answer and give immediate feedback
    if (normalizedUserAnswer === normalizedCorrectAnswer) {
      alert("Correct!");
      score++;
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  // Display the final score
  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}`);
}

// Start the quiz
runQuiz();