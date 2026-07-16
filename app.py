from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from psycopg2.pool import SimpleConnectionPool
import os

# ============================
# Load Environment Variables
# ============================

load_dotenv()

# ============================
# Flask App
# ============================

app = Flask(__name__)
CORS(app)

# ============================
# PostgreSQL Connection Pool
# ============================

pool = None

try:
    pool = SimpleConnectionPool(
        1,
        10,
        host=os.getenv("POSTGRES_HOST"),
        port=os.getenv("POSTGRES_PORT"),
        user=os.getenv("POSTGRES_USER"),
        password=os.getenv("POSTGRES_PASSWORD"),
        dbname=os.getenv("POSTGRES_DATABASE")
    )
    print("✅ PostgreSQL Connected Successfully!")
except Exception as e:
    print(f"⚠️  PostgreSQL connection failed: {e}")
    print("The website pages will still load, but /submit and /applications will not work until the database is reachable.")

# ============================
# HTML Routes
# ============================

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/about")
def about():
    return render_template("about.html")


@app.route("/services")
def services():
    return render_template("services.html")


@app.route("/loans")
def loans():
    return render_template("loans.html")


@app.route("/contact")
def contact():
    return render_template("contact.html")


@app.route("/apply")
def apply():
    return render_template("apply.html")


@app.route("/homeloan")
def homeloan():
    return render_template("homeloan.html")
@app.route("/personalloan")
def personalloan():
    return render_template("homeloan.html")


@app.route("/businessloan")
def businessloan():
    return render_template("homeloan.html")

@app.route("/getstarted")
def getstarted():
    return render_template("getstarted.html")


# ============================
# Submit Loan Application
# ============================

@app.route("/submit", methods=["POST"])
def submit():

    if pool is None:
        return jsonify({
            "success": False,
            "message": "Database is not connected. Please check the server configuration."
        }), 503

    data = request.get_json()

    conn = pool.getconn()
    cursor = conn.cursor()

    sql = """
    INSERT INTO loan_applications(

        employee_name,
        employee_id,

        full_name,
        father_name,
        gender,
        dob,

        phone,
        email,

        aadhaar,
        pan,

        address,
        city,
        state,
        pincode,

        occupation,
        monthly_income,

        loan_type,
        loan_amount,
        loan_tenure,
        interest_rate,

        payment_mode,
        remarks

    )

    VALUES(

        %s,%s,
        %s,%s,%s,%s,
        %s,%s,
        %s,%s,
        %s,%s,%s,%s,
        %s,%s,
        %s,%s,%s,%s,
        %s,%s

    )
    """

    values = (

        data.get("employee_name"),
        data.get("employee_id"),

        data.get("full_name"),
        data.get("father_name"),
        data.get("gender"),
        data.get("dob"),

        data.get("phone"),
        data.get("email"),

        data.get("aadhaar"),
        data.get("pan"),

        data.get("address"),
        data.get("city"),
        data.get("state"),
        data.get("pincode"),

        data.get("occupation"),
        data.get("monthly_income"),

        data.get("loan_type"),
        data.get("loan_amount"),
        data.get("loan_tenure"),
        data.get("interest_rate"),

        data.get("payment_mode"),
        data.get("remarks")

    )

    try:

        cursor.execute(sql, values)

        conn.commit()

        return jsonify({
            "success": True,
            "message": "Application Submitted Successfully"
        })

    except Exception as e:

        conn.rollback()

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500

    finally:

        cursor.close()
        pool.putconn(conn)


# ============================
# Get All Applications
# ============================

@app.route("/applications", methods=["GET"])
def applications():

    if pool is None:
        return jsonify({
            "success": False,
            "message": "Database is not connected. Please check the server configuration."
        }), 503

    conn = pool.getconn()
    cursor = conn.cursor()

    try:

        cursor.execute("SELECT * FROM loan_applications ORDER BY id DESC")

        rows = cursor.fetchall()

        columns = [col[0] for col in cursor.description]

        result = []

        for row in rows:
            result.append(dict(zip(columns, row)))

        return jsonify(result)

    except Exception as e:

        return jsonify({
            "success": False,
            "message": str(e)
        }), 500

    finally:

        cursor.close()
        pool.putconn(conn)


# ============================
# Run Flask
# ============================

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)))