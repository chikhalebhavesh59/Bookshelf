from flask import Flask, request, jsonify
import sqlite3
from flask_cors import CORS
import json
import os

books = []
DATA_FILE = "books.json"

def load_books():
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE, "r") as f:
        try:
            return json.load(f)
        except:
            return []

def save_books(books):
    with open(DATA_FILE, "w") as f:
        json.dump(books, f, indent=4)

app = Flask(__name__)
CORS(app)

def connect_db():
    return sqlite3.connect("database.db")

def init_db():
    conn = connect_db()
    cur = conn.cursor()
    
    cur.execute("""
    CREATE TABLE IF NOT EXISTS books(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        author TEXT,
        category TEXT,
        available INTEGER
    )
    """)

    cur.execute("""
    CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT,
        role TEXT
    )
    """)

    cur.execute("""
    CREATE TABLE IF NOT EXISTS borrows(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        book_id INTEGER,
        returned INTEGER DEFAULT 0
    )
    """)

    conn.commit()
    conn.close()

def seed_admin():
    conn = connect_db()
    cur = conn.cursor()
    cur.execute("SELECT * FROM users WHERE username='admin'")
    if not cur.fetchone():
        cur.execute(
            "INSERT INTO users (username,password,role) VALUES (?,?,?)",
            ("admin", "admin123", "admin")
        )
    conn.commit()
    conn.close()


@app.route("/books", methods=["GET"])
def get_books():
    return jsonify(load_books())

@app.route("/books", methods=["POST"])
def add_book():
    data = request.json
    book = {
        "title": data["title"],
        "author": data["author"],
        "category": data["category"],
        "borrowed_by": None
    }
    return jsonify(book), 201


@app.route("/books/<int:index>", methods=["DELETE"])
def delete_book(index):
    if index < 0 or index >= len(books):
        return jsonify({"error": "Book not found"}), 404

    books.pop(index)
    return jsonify({"message": "Book deleted"}), 200

users = [{"username": "admin", "password": "1234", "role": "admin"}]

@app.route("/register", methods=["POST"])
def register():
    data = request.json
    for u in users:
        if u["username"] == data["username"]:
            return jsonify({"message": "User already exists"}), 400

    users.append({
        "username": data["username"],
        "password": data["password"],
        "role": "user"
    })
    return jsonify({"message": "Registered successfully"}), 201


@app.route("/login", methods=["POST"])
def login():
    data = request.json

    for u in users:
        if u["username"] == data["username"] and u["password"] == data["password"]:
            return jsonify({
                "username": u["username"],
                "role": "admin" if u["username"] == "admin" else "user"
            }), 200

    return jsonify({"message": "Invalid credentials"}), 401


@app.route("/borrow/<int:index>", methods=["POST"])
def borrow_book(index):
    data = request.json
    user = data.get("user")

    if index < 0 or index >= len(books):
        return jsonify({"error": "Invalid book index"}), 400

    if books[index]["borrowed_by"] is None:
        books[index]["borrowed_by"] = user
        return jsonify({"message": "Book borrowed"})
    else:
        return jsonify({"message": "Already borrowed"}), 400


@app.route("/return/<int:index>", methods=["POST"])
def return_book(index):
    books[index]["borrowed_by"] = None
    return jsonify({"message": "Returned"}), 200


if __name__ == "__main__":
    init_db()
    seed_admin()
    app.run(debug=True)
