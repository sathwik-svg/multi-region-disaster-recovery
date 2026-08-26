const regionA = "http://localhost:8080";
const regionB = "http://localhost:8081";
const gateway = "http://localhost:8000";

let failovers = 0;

async function checkService(url) {
    try {
        const response = await fetch(url + "/health", {
            cache: "no-store"
        });

        return response.ok;
    } catch {
        return false;
    }
}

function updateRegion(region, healthy) {

    const status = document.getElementById(
        region === "a" ? "regionAStatus" : "regionBStatus"
    );

    const health = document.getElementById(
        region === "a" ? "healthA" : "healthB"
    );

    const api = document.getElementById(
        region === "a" ? "apiA" : "apiB"
    );

    if (healthy) {

        status.textContent = "HEALTHY";
        status.className = "badge healthy";

        health.style.width = "100%";

        api.textContent = "ONLINE";

    } else {

        status.textContent = "FAILED";
        status.className = "badge failed";

        health.style.width = "0%";

        api.textContent = "OFFLINE";
    }
}

async function monitor() {

    const a = await checkService(regionA);
    const b = await checkService(regionB);

    updateRegion("a", a);
    updateRegion("b", b);

    const active = document.getElementById("activeRegion");

    const trafficA = document.getElementById("trafficA");
    const trafficB = document.getElementById("trafficB");

    if (a) {

        active.textContent = "REGION A";

        trafficA.textContent = "ACTIVE";
        trafficB.textContent = "STANDBY";

        document.getElementById("systemStatus").textContent =
            "SYSTEM OPERATIONAL";

    } else if (b) {

        active.textContent = "REGION B";

        trafficA.textContent = "FAILED";
        trafficB.textContent = "ACTIVE";

        document.getElementById("systemStatus").textContent =
            "FAILOVER ACTIVE";

        failovers++;

        document.getElementById("failovers").textContent =
            failovers;

        document.getElementById("eventTitle").textContent =
            "Automatic Failover Detected";

        document.getElementById("eventDescription").textContent =
            "Region A is unavailable. Region B is serving traffic.";

        document.getElementById("eventTime").textContent =
            new Date().toLocaleString();

    } else {

        active.textContent = "NO REGION";

        trafficA.textContent = "OFFLINE";
        trafficB.textContent = "OFFLINE";

        document.getElementById("systemStatus").textContent =
            "CRITICAL";

    }

    document.getElementById("gateway").textContent =
        "ONLINE";

    document.getElementById("replication").textContent =
        "SYNCED";
}

monitor();

setInterval(monitor, 5000);
