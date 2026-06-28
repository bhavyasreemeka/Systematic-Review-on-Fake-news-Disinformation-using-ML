import requests
import json
import sys

base_url = "http://localhost:8080/api/auth"

def test_login(email, password):
    print(f"--- Testing login for {email} ---")
    try:
        response = requests.post(
            f"{base_url}/login",
            headers={"Content-Type": "application/json"},
            json={"email": email, "password": password}
        )
        print(f"Status Code: {response.status_code}")
        print(f"Response Body: {response.text}")
        return response
    except Exception as e:
        print(f"Network/Connection Error: {e}")
        return None

def test_register(email, fullName, password):
    print(f"--- Testing registration for {email} ---")
    try:
        response = requests.post(
            f"{base_url}/register",
            headers={"Content-Type": "application/json"},
            json={"email": email, "fullName": fullName, "password": password}
        )
        print(f"Status Code: {response.status_code}")
        print(f"Response Body: {response.text}")
        return response
    except Exception as e:
        print(f"Network/Connection Error: {e}")
        return None

if __name__ == "__main__":
    print(f"Starting diagnostics against {base_url}")
    test_login("bhavya@gmail.com", "123456")
    test_register("diag_user_" + str(hash("diag") % 1000) + "@test.com", "Diag Test", "password123")
