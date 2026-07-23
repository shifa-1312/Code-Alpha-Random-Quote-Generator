const quotes = [
  
    {
  quote: "Success is a lousy teacher. It seduces smart people into thinking they can't lose.",
  author: "Bill Gates "
},
{
  quote: "Your most unhappy customers are your greatest source of learning.",
  author: "Bill Gates "
},
{
  quote: "Patience is a key element of success.",
  author: "Bill Gates "
},
{
  quote: "Don't compare yourself with anyone in this world. If you do so, you are insulting yourself.",
  author: "Bill Gates "
},
  {
    quote: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt "
  },
  {
    quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill "
  },
  {
    quote: "The best way to predict the future is to create it.",
    author: "Peter Drucker "
  },
  {
    quote: "Life is what happens when you're busy making other plans.",
    author: "John Lennon "
  },
  {
    quote: "Education is our passport to the future.",
    author: "Malcolm X "
  },
  {
    quote: "Dream big, work hard, stay focused, and surround yourself with good people.",
    author: "Shahid Afridi "
  },
  {
    quote: "Hard work, discipline, and honesty always pay off.",
    author: "Abdul Sattar Edhi"
  },
  {
    quote: "Never give up, because great achievements take time.",
    author: "Arfa Karim "
  },

  {
    quote: "Success is not final, failure is not fatal.",
    author: "Winston Churchill"
  },
  {
    quote: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  
  {
    quote: "Stay hungry, stay foolish.",
    author: "Steve Jobs"
  },
  
];

function generateQuote() {
  const random = Math.floor(Math.random() * quotes.length);

  document.getElementById("quote").innerText = quotes[random].quote;
  document.getElementById("author").innerText = "- " + quotes[random].author;
}

generateQuote();