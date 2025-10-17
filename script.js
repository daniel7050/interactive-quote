// Array of quote objects
const quotes = [
  {
    quote: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    quote:
      "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    author: "Winston Churchill",
  },
  {
    quote: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    quote:
      "What you get by achieving your goals is not as important as what you become by achieving your goals.",
    author: "Zig Ziglar",
  },
  {
    quote: "You miss 100% of the shots you don’t take.",
    author: "Wayne Gretzky",
  },
  {
    quote:
      "The best time to plant a tree was 20 years ago. The second best time is now.",
    author: "Chinese Proverb",
  },
  {
    quote:
      "I am not a product of my circumstances. I am a product of my decisions.",
    author: "Stephen Covey",
  },
  {
    quote: "Everything you’ve ever wanted is on the other side of fear.",
    author: "George Addair",
  },
  {
    quote:
      "Hardships often prepare ordinary people for an extraordinary destiny.",
    author: "C.S. Lewis",
  },
  {
    quote: "Don’t watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
  },
];

// DOM elements
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote");
const tweetQuoteBtn = document.getElementById("tweet-quote");

// Function to get a random quote
function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

function getRandomHexColor() {
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += Math.floor(Math.random() * 16).toString(16);
  }
  return color;
}

function displayQuote() {
  const { quote, author } = getRandomQuote();
  quoteText.textContent = quote;
  quoteAuthor.textContent = `— ${author}`;
  // Change background and text color
  const bgColor = getRandomHexColor();
  const textColor = getRandomHexColor();
  document.body.style.backgroundColor = bgColor;
  document.body.style.color = textColor;
}

newQuoteBtn.addEventListener("click", displayQuote);

tweetQuoteBtn.addEventListener("click", function () {
  const quote = quoteText.textContent;
  const author = quoteAuthor.textContent.replace("— ", "");
  const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    '"' + quote + '" ' + author
  )}`;
  window.open(tweetUrl, "_blank");
});

window.addEventListener("DOMContentLoaded", displayQuote);
