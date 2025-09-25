#!/usr/bin/env python3

import cgi
import json

def main():
    # Send headers
    print("Content-Type: application/json")
    print("Access-Control-Allow-Origin: *")
    print()  # Empty line required
    
    # Send simple response
    response = {
        "message": "Hello World",
        "status": "Python working",
        "test": "success"
    }
    
    print(json.dumps(response))

if __name__ == "__main__":
    main()