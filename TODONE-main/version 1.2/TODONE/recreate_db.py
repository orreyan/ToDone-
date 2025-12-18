from app import app, db

# This script will recreate the database with the latest schema

with app.app_context():
    # Drop all existing tables
    db.drop_all()
    print("Dropped all tables")
    
    # Create all tables with the updated schema
    db.create_all()
    print("Created all tables with updated schema")
    
    print("Database successfully recreated!") 