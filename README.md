# Is your friend secretly a local model enthusiast? 🦙

A twelve-question personality quiz in the style of the classic “Is your partner…” quizzes: answer questions about a friend and find out how deep into local AI models they are, with a result, the clues that gave them away and tips for living with them.

Live: https://vstorm-co.github.io/local-llm-quiz/

## Run it

It is a static page: `index.html`, `style.css` and `quiz.js`, with no build step and no tracking. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Questions, scores and results live at the top of `quiz.js`. Each answer scores 0 to 3; the result is the share of the maximum score.

## Licence

MIT. Made by [Vstorm](https://vstorm.co), the team behind [AgenticOS](https://agenticos.co).
