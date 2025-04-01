from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import os

app = Flask(__name__)
CORS(app, origins=["http://localhost:5173"])

EXCEL_FILE = "../public/LoginDetails.xlsx"

# Ensure the file exists, create if necessary
def ensure_excel_file():
    if not os.path.exists(EXCEL_FILE) or os.stat(EXCEL_FILE).st_size == 0:
        df = pd.DataFrame(columns=["id", "username", "email", "name", "password"])
        df.to_excel(EXCEL_FILE, index=False)

# Load existing users from Excel
def load_users():
    ensure_excel_file()
    df = pd.read_excel(EXCEL_FILE)
    
    # Handle empty file scenario
    if df.empty:
        return []
    
    # Ensure IDs are integers
    df["id"] = pd.to_numeric(df["id"], errors="coerce").fillna(0).astype(int)
    
    return df.to_dict(orient="records")

users = load_users()

@app.route("/register", methods=["POST"])
def register():
    data = request.get_json()

    username = data.get("username", "").strip().lower()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "").strip()
    confirm_password = data.get("confirmPassword", "").strip()
    name = data.get("name", "").strip()

    if not username or not email or not password or not confirm_password or not name:
        return jsonify({"error": "All fields are required!"}), 400

    if password != confirm_password:
        return jsonify({"error": "Passwords do not match!"}), 400

    # Check for duplicate username or email (case-insensitive)
    for user in users:
        if user["username"].lower() == username:
            return jsonify({"error": "Username already exists!"}), 400
        if user["email"].lower() == email:
            return jsonify({"error": "Email already registered!"}), 400

    # Generate new ID (handles empty list and missing IDs)
    new_id = max([user["id"] for user in users], default=0) + 1

    # Add new user
    new_user = {"id": new_id, "username": username, "email": email, "name": name, "password": password}
    users.append(new_user)

    # Save data to Excel
    df = pd.DataFrame(users)
    df.to_excel(EXCEL_FILE, index=False)

    return jsonify({"message": "Registration successful!", "id": new_id}), 201

@app.route("/users", methods=["GET"])
def get_users():
    return jsonify(users)

if __name__ == "__main__":
    ensure_excel_file()
    app.run(debug=True, port=5001)  # Change to 5001

