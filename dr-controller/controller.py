import time
import requests
from datetime import datetime

REGION_A = "http://region-a-app:5000/health"
REGION_B = "http://region-b-app:5000/health"

def check_region(name, url):
    try:
        response = requests.get(url, timeout=2)

        if response.status_code == 200:
            print(f"[{datetime.now()}] {name}: HEALTHY")
            return True

        print(f"[{datetime.now()}] {name}: UNHEALTHY")
        return False

    except requests.RequestException:
        print(f"[{datetime.now()}] {name}: DOWN")
        return False


while True:
    region_a = check_region("REGION-A", REGION_A)
    region_b = check_region("REGION-B", REGION_B)

    if region_a:
        active_region = "REGION-A"
    elif region_b:
        active_region = "REGION-B"
    else:
        active_region = "NO REGION AVAILABLE"

    print(f"ACTIVE REGION: {active_region}")
    print("-" * 50)

    time.sleep(5)
