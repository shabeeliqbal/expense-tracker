import mysql.connector

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="AS12as12",
    database="expense_tracker",
    auth_plugin="mysql_native_password"
)

cursor = db.cursor()
