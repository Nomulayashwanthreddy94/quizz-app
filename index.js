let quizQuestions = [
  {
    category: "Technology",
    questions: [
      { question: "What does HTML stand for?", options: ["Hyperlinks and Text Markup Language","Hyper Text Markup Language","Home Tool Markup Language","High Tech Markup Language"], answer: "Hyper Text Markup Language" },
      { question: "Which language is known as the “Mother of all Programming Languages”?", options: ["Python","C","Java","Assembly"], answer: "C" },
      { question: "What does CSS stand for?", options: ["Colorful Style Sheets","Creative Styling System","Cascading Style Sheets","Computer Styling Sheets"], answer: "Cascading Style Sheets" },
      { question: "In Python, what symbol is used to start a comment?", options: ["//","#","/* */","--"], answer: "#" },
      { question: "Which data structure uses FIFO (First In First Out) principle?", options: ["Stack","Queue","Tree","Graph"], answer: "Queue" },
      { question: "What does ‘O(1)’ time complexity mean?", options: ["Execution time depends on input size","Execution time decreases with input size","Constant execution time","Infinite execution time"], answer: "Constant execution time" },
      { question: "Which of the following is NOT an operating system?", options: ["Windows","Linux","Oracle","MacOS"], answer: "Oracle" },
      { question: "What is the main advantage of using recursion in programming?", options: ["Saves memory","Simplifies complex problems","Always runs faster","Uses less CPU"], answer: "Simplifies complex problems" },
      { question: "Which protocol is used to send emails?", options: ["SMTP","HTTP","FTP","IMAP"], answer: "SMTP" },
      { question: "What is the space complexity of an in-order traversal of a binary tree (without recursion)?", options: ["O(n)","O(log n)","O(1)","O(n log n)"], answer: "O(log n)" }
    ]
  },
  {
    category: "GK",
    questions: [
      { question: "Who is the father of the Indian Constitution?", options: ["Mahatma Gandhi","Dr. B. R. Ambedkar","Jawaharlal Nehru","Sardar Vallabhbhai Patel"], answer: "Dr. B. R. Ambedkar" },
      { question: "What is the capital of Australia?", options: ["Sydney","Melbourne","Canberra","Perth"], answer: "Canberra" },
      { question: "Which is the smallest planet in our Solar System?", options: ["Mercury","Mars","Venus","Pluto"], answer: "Mercury" },
      { question: "Who wrote the national anthem of India?", options: ["Bankim Chandra Chatterjee","Rabindranath Tagore","Sarojini Naidu","Subhash Chandra Bose"], answer: "Rabindranath Tagore" },
      { question: "Which is the longest river in the world?", options: ["Amazon","Nile","Ganga","Yangtze"], answer: "Nile" },
      { question: "Which country is called the Land of Rising Sun?", options: ["China","Japan","Thailand","South Korea"], answer: "Japan" },
      { question: "In which year did India gain independence?", options: ["1945","1947","1950","1962"], answer: "1947" },
      { question: "Which is the national animal of India?", options: ["Elephant","Tiger","Lion","Peacock"], answer: "Tiger" },
      { question: "Which gas do humans exhale when they breathe out?", options: ["Oxygen","Carbon Dioxide","Nitrogen","Helium"], answer: "Carbon Dioxide" },
      { question: "Who was the first Prime Minister of India?", options: ["Mahatma Gandhi","Jawaharlal Nehru","Sardar Vallabhbhai Patel","Rajendra Prasad"], answer: "Jawaharlal Nehru" }
    ]
  },
  {
    category: "Maths",
    questions: [
      {question: "What is the value of π (pi) up to 2 decimal places?",options: ["3.12", "3.14", "3.15", "3.16"],answer: "3.14"},
      {question: "What is the square root of 144?",options: ["10", "11", "12", "14"],answer: "12"},
      {question: "If x + 5 = 12, what is the value of x?",options: ["5", "6", "7", "8"],answer: "7"},
      {question: "What is 15% of 200?",options: ["25", "30", "35", "40"],answer: "30"},
      {question: "Solve: 2x - 3 = 7",options: ["4", "5", "6", "7"],answer: "5"},
      {question: "What is the factorial of 5 (5!)?",options: ["60", "100", "120", "150"],answer: "120"},
      {question: "What is the value of 2³ + 3²?",options: ["13", "14", "17", "19"],answer: "17"},
      {question: "If the area of a square is 64, what is the length of one side?",options: ["6", "7", "8", "9"],answer: "8"},
      {question: "What is the sum of the angles in a triangle?",options: ["90°", "180°", "270°", "360°"],answer: "180°" },
      {question: "If a = 5 and b = 3, what is the value of a² + b²?",options: ["25", "28", "34", "35"],answer: "34"}
    ]
  },
  {
    category: "Cricket",
    questions: [
      { question: "Who won the ICC Cricket World Cup 2019?", options: ["India","England","Australia","New Zealand"], answer: "England" },
      { question: "What is the maximum number of overs in a T20 match?", options: ["20","50","10","15"], answer: "20" },
      { question: "Who is known as the 'God of Cricket'?", options: ["Virat Kohli","MS Dhoni","Sachin Tendulkar","Brian Lara"], answer: "Sachin Tendulkar" },
      { question: "Which country hosted the first Cricket World Cup?", options: ["England","India","Australia","West Indies"], answer: "England" },
      { question: "How many players are there in a cricket team?", options: ["9","10","11","12"], answer: "11" },
      { question: "Which bowler has the most Test wickets?", options: ["Shane Warne","Muttiah Muralitharan","James Anderson","Anil Kumble"], answer: "Muttiah Muralitharan" },
      { question: "What is a 'duck' in cricket?", options: ["Scoring zero","A type of delivery","Six runs","Four runs"], answer: "Scoring zero" },
      { question: "Which team won the first T20 World Cup?", options: ["India","Pakistan","Australia","England"], answer: "India" },
      { question: "Who holds the record for fastest century in ODI?", options: ["AB de Villiers","Chris Gayle","Brian Lara","Shahid Afridi"], answer: "AB de Villiers" },
      { question: "Which country won the ICC Champions Trophy 2017?", options: ["India","Pakistan","England","South Africa"], answer: "Pakistan" }
    ]
  },
  {
    category: "Riddles",
    questions: [
      { question: "What has keys but can't open locks?", options: ["Piano","Map","Keyboard","Locksmith"], answer: "Piano" },
      { question: "What comes once in a minute, twice in a moment, but never in a thousand years?", options: ["Letter M","Sun","Moon","Time"], answer: "Letter M" },
      { question: "The more you take, the more you leave behind. What am I?", options: ["Footsteps","Time","Shadow","Breath"], answer: "Footsteps" },
      { question: "I speak without a mouth and hear without ears. What am I?", options: ["Echo","Shadow","Wind","Silence"], answer: "Echo" },
      { question: "What has a head, a tail, is brown, and has no legs?", options: ["Coin","Snake","Pencil","Stick"], answer: "Coin" },
      { question: "What has to be broken before you can use it?", options: ["Egg","Glass","Nut","Brick"], answer: "Egg" },
      { question: "What can travel around the world while staying in a corner?", options: ["Stamp","Airplane","Bird","Globe"], answer: "Stamp" },
      { question: "I am always hungry and must be fed, but if you give me water I die. What am I?", options: ["Fire","Plant","Animal","Ice"], answer: "Fire" },
      { question: "I have branches, but no leaves, trunk or fruit. What am I?", options: ["Bank","Tree","River","Road"], answer: "Bank" },
      { question: "What has one eye but cannot see?", options: ["Needle","Cyclops","Storm","Pot"], answer: "Needle" }
    ]
  },
  {
  category: "Movies",
  questions: [
    { question: "Which actor is known as the ‘Prince of Tollywood’?", options: ["Mahesh Babu","Pawan Kalyan","Prabhas","Nani"], answer: "Mahesh Babu" },
    { question: "Which director is famous for his stylish family entertainers and wrote the screenplay for ‘Ala Vaikunthapurramuloo’?", options: ["Trivikram Srinivas","Sukumar","Rajamouli","Krish"], answer: "Trivikram Srinivas" },
    { question: "Who directed the epic blockbuster ‘Baahubali’ series?", options: ["Sukumar","Rajamouli","Trivikram","Koratala Siva"], answer: "Rajamouli" },
    { question: "Which director is known for intense love stories and films like ‘Arya’ and ‘Rangasthalam’?", options: ["Sukumar","Trivikram","Rajamouli","Vamsi Paidipally"], answer: "Sukumar" },
    { question: "Which actor is popularly called the ‘Power Star’ of Telugu cinema?", options: ["Pawan Kalyan","Mahesh Babu","Prabhas","Vijay Deverakonda"], answer: "Pawan Kalyan" },
    { question: "Which actor starred in ‘Baahubali’ and is also known for his pan-Indian appeal?", options: ["Prabhas","Mahesh Babu","Nani","Pawan Kalyan"], answer: "Prabhas" },
    { question: "Which actor is nicknamed the ‘Natural Star’ and starred in films like ‘Eega’ and ‘Ninnu Kori’?", options: ["Nani","Mahesh Babu","Vijay Deverakonda","Prabhas"], answer: "Nani" },
    { question: "Which actor became a sensation with films like ‘Arjun Reddy’ and ‘Geetha Govindam’?", options: ["Vijay Deverakonda","Mahesh Babu","Nani","Pawan Kalyan"], answer: "Vijay Deverakonda" },
    { question: "Which actress played the female lead in the movie ‘Jersey’?", options: ["Sai Pallavi","Rashmika Mandanna","Pooja Hegde","Tamannaah Bhatia"], answer: "Sai Pallavi" },
    { question: "Which actor played the lead role in the Telugu movie ‘Jersey’?", options: ["Mahesh Babu","Vijay Deverakonda","Nani","Pawan Kalyan"], answer: "Vijay Deverakonda" }
  ]
}

];

// Query selectors for new categories
let techPageLink = document.querySelector(".techPageLink");
let gkPageLink = document.querySelector(".gkPageLink");
let mathsPageLink = document.querySelector(".mathsPageLink");
let cricketPageLink = document.querySelector(".cricketPageLink");
let riddlesPageLink = document.querySelector(".riddlesPageLink");
let moviesPageLink = document.querySelector(".moviesPageLink");
let backToHomeBtn = document.querySelector(".backToHomeBtn");

// Set localStorage category and redirect
if (techPageLink) techPageLink.addEventListener("click",()=>{ localStorage.setItem("category","tech"); window.location.href="tech.html"; });
if (gkPageLink) gkPageLink.addEventListener("click",()=>{ localStorage.setItem("category","gk"); window.location.href="tech.html"; });
if (mathsPageLink) mathsPageLink.addEventListener("click",()=>{ localStorage.setItem("category","maths"); window.location.href="tech.html"; });
if (cricketPageLink) cricketPageLink.addEventListener("click",()=>{ localStorage.setItem("category","cricket"); window.location.href="tech.html"; });
if (riddlesPageLink) riddlesPageLink.addEventListener("click",()=>{ localStorage.setItem("category","riddles"); window.location.href="tech.html"; });
if (moviesPageLink) moviesPageLink.addEventListener("click",()=>{ localStorage.setItem("category","movies"); window.location.href="tech.html"; });
if (backToHomeBtn) backToHomeBtn.addEventListener("click",()=>{ window.location.href="index.html"; });

// Start button and quiz logic
let startBtn = document.querySelector(".start-btn");
let rules = document.querySelector(".rules-section");
let headingfield = document.querySelector(".template");
let question = document.querySelector(".question");
let options = document.querySelector(".options");
let option1 = document.querySelector(".option1t");
let option2 = document.querySelector(".option2t");
let option3 = document.querySelector(".option3t");
let option4 = document.querySelector(".option4t");
let option1block = document.querySelector(".option1");
let option2block = document.querySelector(".option2");
let option3block = document.querySelector(".option3");
let option4block = document.querySelector(".option4");
let submitBtn = document.querySelector(".nxt-btn");

let answerchoosen = "";
let choosenanswers = [];
let currentCategory = [];
let index = 0;

if (startBtn) {
  let savedCategory = localStorage.getItem("category");
  if (savedCategory === "tech") currentCategory = quizQuestions[0].questions, document.querySelector(".template h2").innerText="You have chosen Technical Field";
  else if (savedCategory === "gk") currentCategory = quizQuestions[1].questions, document.querySelector(".template h2").innerText="You have chosen General Knowledge Field";
  else if (savedCategory === "maths") currentCategory = quizQuestions[2].questions, document.querySelector(".template h2").innerText="You have chosen Maths Field";
  else if (savedCategory === "cricket") currentCategory = quizQuestions[3].questions, document.querySelector(".template h2").innerText="You have chosen Cricket Field";
  else if (savedCategory === "riddles") currentCategory = quizQuestions[4].questions, document.querySelector(".template h2").innerText="You have chosen Riddles Field";
  else if (savedCategory === "movies") currentCategory = quizQuestions[5].questions, document.querySelector(".template h2").innerText="You have chosen movies Field";

  startBtn.addEventListener("click", () => {
    rules.style.display = "none";
    startBtn.style.display = "none";
    headingfield.style.display = "none";
    options.style.display = "block";
    index = 0;
    check(index);
  });
}

function check(index) {
  question.innerText = currentCategory[index].question;
  answerchoosen = "";
  option1.innerText = currentCategory[index].options[0];
  option2.innerText = currentCategory[index].options[1];
  option3.innerText = currentCategory[index].options[2];
  option4.innerText = currentCategory[index].options[3];

  option1block.onclick = () => answerchoosen = option1.innerText;
  option2block.onclick = () => answerchoosen = option2.innerText;
  option3block.onclick = () => answerchoosen = option3.innerText;
  option4block.onclick = () => answerchoosen = option4.innerText;

  submitBtn.onclick = () => {
    if (answerchoosen) {
      choosenanswers.push(answerchoosen);
      index++;
      if (index < currentCategory.length) check(index);
      else { verify(); window.location.href="index.html"; }
    } else alert("Please select an option!");
  };
}

function verify() {
  let score = 0;
  let correctAnswers = [];
  for (let i = 0; i < currentCategory.length; i++) {
    correctAnswers.push(currentCategory[i].answer);
    if (currentCategory[i].answer === choosenanswers[i]) score++;
  }
  alert(`Your Score: ${score} / ${currentCategory.length}`);
  alert(`Answers you chose: ${choosenanswers.join(", ")} \n\nCorrect answers: ${correctAnswers.join(", ")}`);
}

