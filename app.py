from flask import Flask, render_template, request, jsonify
from db import cursor, db

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/add", methods=["POST"])
def add_expense():
    d = request.json
    cursor.execute(
        "INSERT INTO expenses (description, amount, type, category) VALUES (%s,%s,%s,%s)",
        (d["description"], d["amount"], d["type"], d["category"])
    )
    db.commit()
    return jsonify({"status": "ok"})

@app.route("/all")
def all_expenses():
    cursor.execute("SELECT * FROM expenses")
    return jsonify(cursor.fetchall())

@app.route("/update/<int:id>", methods=["PUT"])
def update_expense(id):
    d = request.json
    cursor.execute(
        "UPDATE expenses SET description=%s, amount=%s, category=%s WHERE id=%s",
        (d["description"], d["amount"], d["category"], id)
    )
    db.commit()
    return jsonify({"status": "updated"})

@app.route("/income-expense")
def income_expense():
    cursor.execute("SELECT type, SUM(amount) FROM expenses GROUP BY type")
    return jsonify(cursor.fetchall())

@app.route("/category")
def category():
    cursor.execute("""
        SELECT category, SUM(amount)
        FROM expenses
        WHERE type='expense'
        GROUP BY category
    """)
    return jsonify(cursor.fetchall())

app.run(debug=True)
