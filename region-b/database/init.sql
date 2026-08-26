CREATE TABLE IF NOT EXISTS disaster_recovery_test (
    id SERIAL PRIMARY KEY,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO disaster_recovery_test (message)
VALUES ('Region B DR database initialized');
