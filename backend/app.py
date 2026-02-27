import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from groq import Groq

app = Flask(__name__)
CORS(app)  # allows React to call this backend

client = Groq(api_key=os.environ.get("GROQ_API_KEY"))  # set GROQ_API_KEY env variable

PROMPT = """
You are an AI Lesson Plan Generator.

Generate a complete structured 40-minute lesson plan:

Topic: {topic}
Subject: {subject}
Grade Level: {grade}
Duration: {duration}

Follow this exact format:

1. Lesson Title
2. Learning Objectives
3. Materials Required
4. Warm-up Activity (5 mins)
5. Main Teaching (15 mins)
6. Interactive Activity (10 mins)
7. Practice Exercises (5 mins)
8. Quiz (5 questions)
9. Summary
10. Homework

Make the lesson simple, clear, and engaging.
"""

@app.route("/generate", methods=["POST"])
def generate():
    try:
        data = request.json

        # Build the prompt dynamically
        prompt = PROMPT.format(
            subject=data["subject"],
            topic=data["topic"],
            grade=data["grade"],
            duration=data["duration"]
        )

        # Call Groq API
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": prompt}]
        )

        # Correct way to access content
        output = response.choices[0].message.content

        return jsonify({"output": output})

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(port=5000, debug=True)