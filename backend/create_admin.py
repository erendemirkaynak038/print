#!/usr/bin/env python3
"""Create admin user for Printland24"""

import json
import uuid
import hashlib
from datetime import datetime, timezone

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def create_admin_user():
    """Create admin user"""
    admin_user = {
        "id": str(uuid.uuid4()),
        "email": "admin@printland24.com",
        "password_hash": hash_password("admin123"),
        "full_name": "Printland24 Admin",
        "phone": "+49 123 456 789",
        "address": "Berlin, Germany",
        "is_admin": True,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    
    # Load existing users
    users = []
    try:
        with open('/app/backend/data/users.json', 'r', encoding='utf-8') as f:
            users = json.load(f)
    except:
        pass
    
    # Add admin user if not exists
    if not any(u['email'] == admin_user['email'] for u in users):
        users.append(admin_user)
        
        # Save users
        with open('/app/backend/data/users.json', 'w', encoding='utf-8') as f:
            json.dump(users, f, ensure_ascii=False, indent=2)
        
        print("✅ Admin user created!")
        print(f"Email: {admin_user['email']}")
        print("Password: admin123")
    else:
        print("ℹ️  Admin user already exists!")

if __name__ == "__main__":
    import os
    os.makedirs('/app/backend/data', exist_ok=True)
    create_admin_user()