const REGION_ENDPOINTS = {
    "region-a": "http://192.168.242.128:8082/health",
    "region-b": "http://192.168.242.128:8081/health"
};

const CHECK_INTERVAL = 5000;

let previousActive = null;
let failovers = 0;

const stats = {
    "region-a": { checks: 0, success: 0 },
    "region-b": { checks: 0, success: 0 }
};

let failureStartedAt = null;

function $(id) {
    return document.getElementById(id);
}

async function checkService(region) {
    const started = performance.now();

    try {
        const response = await fetch(
            `${REGION_ENDPOINTS[region]}?t=${Date.now()}`,
            {
                method: "GET",
                cache: "no-store"
            }
        );

        const latency = performance.now() - started;

        stats[region].checks++;

        if (!response.ok) {
            return {
                healthy: false,
                latency
            };
        }

        const data = await response.json();

        stats[region].success++;

        return {
            healthy: data.status === "healthy",
            latency,
            data
        };

    } catch (error) {
        stats[region].checks++;

        return {
            healthy: false,
            latency: performance.now() - started,
            error: true
        };
    }
}

function setStatus(region, result) {
    const suffix = region === "region-a" ? "A" : "B";

    const status = $(`region${suffix}Status`);
    const api = $(`api${suffix}`);
    const latency = $(`latency${suffix}`);
    const health = $(`health${suffix}`);
    const availability = $(`availability${suffix}`);

    if (result.healthy) {

        status.textContent = "HEALTHY";
        status.className = "badge healthy";

        api.textContent = "ONLINE";
        api.className = "online";

        health.style.width = "100%";

        latency.textContent =
            `${result.latency.toFixed(0)} ms`;

    } else {

        status.textContent = "FAILED";
        status.className = "badge failed";

        api.textContent = "OFFLINE";
        api.className = "offline";

        health.style.width = "0%";

        latency.textContent = "--";
    }

    const stat = stats[region];

    if (stat.checks > 0) {
        const percent =
            (stat.success / stat.checks) * 100;

        availability.textContent =
            `${percent.toFixed(2)}%`;
    }
}

function updateRto(activeRegion) {

    if (!previousActive) {
        previousActive = activeRegion;
        return;
    }

    if (previousActive !== activeRegion) {

        failovers++;

        $("failovers").textContent = failovers;

        let rto = 0;

        if (failureStartedAt) {
            rto = performance.now() - failureStartedAt;
        }

        $("rto").textContent =
            `${Math.round(rto)} ms`;

        $("eventTitle").textContent =
            "Automatic Failover Detected";

        $("eventDescription").textContent =
            `${activeRegion} became the active traffic destination.`;

        $("eventTime").textContent =
            new Date().toLocaleString();

        failureStartedAt = null;
    }

    previousActive = activeRegion;
}

async function monitor() {

    const [regionA, regionB] =
        await Promise.all([
            checkService("region-a"),
            checkService("region-b")
        ]);

    setStatus("region-a", regionA);
    setStatus("region-b", regionB);

    const activeRegion =
        regionA.healthy
            ? "REGION A"
            : regionB.healthy
                ? "REGION B"
                : null;

    if (regionA.healthy || regionB.healthy) {

        $("activeRegion").textContent =
            activeRegion;

        $("systemStatus").textContent =
            activeRegion === "REGION A"
                ? "SYSTEM OPERATIONAL"
                : "FAILOVER ACTIVE";

        $("systemStatus").className =
            activeRegion === "REGION A"
                ? "status-good"
                : "status-warning";

        if (activeRegion === "REGION A") {
            $("trafficA").textContent = "ACTIVE";
            $("trafficB").textContent =
                regionB.healthy ? "STANDBY" : "OFFLINE";
        } else {
            $("trafficA").textContent =
                regionA.healthy ? "STANDBY" : "OFFLINE";
            $("trafficB").textContent = "ACTIVE";
        }

        updateRto(activeRegion);

        $("replication").textContent =
            regionA.healthy && regionB.healthy
                ? "SYNCED"
                : "DEGRADED";

        $("gateway").textContent = "ONLINE";

    } else {

        if (!failureStartedAt) {
            failureStartedAt = performance.now();
        }

        $("activeRegion").textContent =
            "NO REGION";

        $("trafficA").textContent =
            "OFFLINE";

        $("trafficB").textContent =
            "OFFLINE";

        $("systemStatus").textContent =
            "CRITICAL";

        $("systemStatus").className =
            "status-critical";

        $("replication").textContent =
            "UNAVAILABLE";

        $("gateway").textContent =
            "ONLINE";
    }

    const now = new Date();

    $("lastCheck").textContent =
        now.toLocaleTimeString();

    $("probeTime").textContent =
        `${now.toLocaleTimeString()}`;

    const latencies = [];

    if (regionA.healthy)
        latencies.push(regionA.latency);

    if (regionB.healthy)
        latencies.push(regionB.latency);

    if (latencies.length) {

        const average =
            latencies.reduce((a, b) => a + b, 0)
            / latencies.length;

        $("networkLatency").textContent =
            `${average.toFixed(0)} ms`;
    }
}

monitor();

setInterval(monitor, CHECK_INTERVAL);
