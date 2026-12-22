"""Context-aware AI Tutor engine for explanations, bug fixing, examples, quizzes, and projects."""
from typing import Dict, Any, List


def generate_tutor_reply(message: str, mode: str = "explain", context: Dict[str, Any] | None = None) -> Dict[str, Any]:
    ctx = context or {}
    lesson_title = ctx.get("lessonTitle", "AI Engineering")
    code = ctx.get("code", "")
    q = message.strip()
    ql = q.lower()

    if mode == "review" or ("bug" in ql or "fix" in ql or "error" in ql):
        tips: List[str] = []
        if code:
            if "print " in code and "print(" not in code:
                tips.append("Use parentheses with `print(...)` in Python 3.")
            if "==" not in code and "if " in code and "=" in code:
                tips.append("Check your `if` condition: use `==` to compare values, not `=`.")
            if "range(" in code and ":" not in code:
                tips.append("Remember to end `for ... in range(...):` with a colon `:`.")
            if "def " in code and "return" not in code:
                tips.append("Consider adding a `return` statement so your function sends back a reusable value.")
            if not tips:
                tips.append("Your code structure looks clean! Check edge cases like empty lists, zero values, and unexpected types.")
        else:
            tips.append("Paste a snippet in the Playground and click **Ask Tutor to Review** for line-by-line feedback.")

        reply = (
            f"### Code Review — {lesson_title}\n\n"
            + "\n".join(f"- {t}" for t in tips)
            + "\n\n**Next step:** Print intermediate variables inside your loop or function to verify each transformation."
        )
        return {"reply": reply, "suggestions": ["Generate a simpler example", "Quiz me on this lesson", "Suggest a mini project"]}

    if mode == "quiz" or "quiz" in ql:
        reply = (
            f"### Quick Quiz: {lesson_title}\n\n"
            "1. **Concept check:** How would you explain this topic to a 12-year-old in one sentence?\n"
            "2. **Debugging:** What happens if you feed unexpected or missing data into a pipeline?\n"
            "3. **System design:** Where does this concept fit in a real production AI application?\n\n"
            "Reply with your answers and I'll grade them and give you targeted feedback!"
        )
        return {"reply": reply, "suggestions": ["Reveal answers", "Give me a coding challenge", "Explain like I'm 12"]}

    if mode == "example" or "example" in ql:
        reply = (
            f"### Real-World Example — {lesson_title}\n\n"
            "Imagine a **food delivery app** predicting delivery time:\n\n"
            "- **Input:** distance, traffic score, restaurant prep speed, weather\n"
            "- **Core logic:** transform features → run model → calibrate uncertainty\n"
            "- **Output:** `Estimated arrival: 24–28 mins` shown live to the user\n\n"
            "```python\n"
            "trip = {'distance_km': 4.2, 'traffic': 1.35, 'prep_mins': 12}\n"
            "eta = round(trip['prep_mins'] + trip['distance_km'] * 3.1 * trip['traffic'])\n"
            "print(f'Estimated arrival: {eta} mins')\n"
            "```"
        )
        return {"reply": reply, "suggestions": ["Explain the math", "Turn this into a project", "Common mistakes"]}

    if mode == "project" or "project" in ql:
        reply = (
            f"### Portfolio Project Ideas for {lesson_title}\n\n"
            "1. **Starter:** Build a clean CLI tool with unit tests and sample CSV data.\n"
            "2. **Intermediate:** Wrap it in a FastAPI endpoint + interactive visual dashboard.\n"
            "3. **Pro:** Add evaluation metrics, logging, error fallbacks, and deploy with Docker.\n\n"
            "Check the **Projects** tab for step-by-step blueprints like **RAG App**, **Spam Detector**, and **AI Agent**!"
        )
        return {"reply": reply, "suggestions": ["How to deploy it?", "What goes on my resume?", "Quiz me"]}

    # Smart domain-specific beginner-friendly explanations
    topic_map = {
        "gradient": "**Gradient descent** is like walking downhill in thick fog: feel which way slopes downward (the gradient), take a small step (learning rate), and repeat until you reach the lowest valley (minimum loss).",
        "transformer": "**Transformers** use **self-attention** so every word can look at every other word at once — like a detective connecting clues across an entire page simultaneously instead of reading word-by-word.",
        "rag": "**RAG (Retrieval-Augmented Generation)** gives an LLM an open-book library: search your real documents first, attach the best passages as context, then let the model answer grounded in facts.",
        "agent": "**AI Agents** are LLMs with hands: they **Think → Pick a Tool → Act → Observe → Repeat** until the user's goal is actually done.",
        "embedding": "**Embeddings** turn words, images, or code into coordinates in space where similar meanings live close together (so *king - man + woman ≈ queen*).",
        "neural": "**Neural networks** are stacked tiny decision-makers. Each neuron multiplies inputs by weights, adds a bias, applies a non-linear curve, and adjusts via backpropagation.",
        "backprop": "**Backpropagation** measures how wrong a prediction was and sends blame backward through the network so every weight knows which direction to nudge.",
        "overfit": "**Overfitting** is memorizing the exact practice test instead of learning the subject — awesome score in training, poor score on new questions.",
        "python": "**Python** reads almost like English, which is why AI engineers use it to glue math, data, deep learning frameworks, and APIs together quickly.",
        "numpy": "**NumPy** stores numbers in tight, fast C-speed grids (arrays) so multiplying a million image pixels takes milliseconds instead of seconds.",
        "pandas": "**Pandas** is Excel on rocket fuel — filter, join, clean, and aggregate millions of rows with 2 lines of readable Python.",
        "git": "**Git** is a time machine for code: save checkpoints (commits), test wild ideas safely in branches, and collaborate without overwriting teammates.",
        "docker": "**Docker** packs your code + exact Python version + libraries into one portable box so it runs identically on your laptop and in the cloud.",
        "api": "**APIs** are waiters in a restaurant: your frontend places an order (HTTP request), the backend kitchen cooks it, and returns the meal (JSON response).",
    }
    for kw, ans in topic_map.items():
        if kw in ql:
            return {
                "reply": f"### Simple Answer\n\n{ans}\n\nWant to see a live animation or runnable Python example for this?",
                "suggestions": ["Show a Python example", "Give me a quiz", "How is this used in industry?"],
            }

    return {
        "reply": (
            f"### AI Tutor — {lesson_title}\n\n"
            f"Great question: **\"{q}\"**\n\n"
            "- **12-year-old version:** Break the problem into tiny Input → Rule/Model → Output steps, and test each step with one simple example first.\n"
            "- **Engineering version:** Measure quality with a clear metric, inspect failure cases, iterate on data or architecture, and ship with clean interfaces.\n\n"
            "Try asking me about **gradient descent**, **transformers**, **RAG**, **AI agents**, **embeddings**, or paste code for a bug review!"
        ),
        "suggestions": ["Explain gradient descent", "Show a Python example", "Review my code", "Suggest a project"],
    }
