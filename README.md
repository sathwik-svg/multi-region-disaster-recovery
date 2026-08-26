# Multi-Region Disaster Recovery Platform

A production-style disaster recovery platform designed to demonstrate multi-region cloud architecture, automated failover, data protection, health monitoring, RTO/RPO measurement, and infrastructure as code.

## Architecture

Primary Region
- Application
- Database
- Object Storage
- Health Monitoring

DR Region
- Standby Application
- Disaster Recovery Database
- Replica Object Storage
- Health Monitoring

## Technologies

- Ubuntu Server
- Docker
- Docker Compose
- PostgreSQL
- MinIO
- Python
- Terraform
- Prometheus
- Grafana
- GitHub Actions

## Disaster Recovery Capabilities

- Primary/DR region architecture
- Application health checks
- Database backup and recovery
- Object storage replication
- Automated failover simulation
- Disaster recovery testing
- RTO measurement
- RPO measurement
- Infrastructure as Code

## Project Status

Phase 1 - Local Infrastructure
- [ ] Region A
- [ ] Region B
- [ ] Application deployment
- [ ] Database deployment

Phase 2 - Data Protection
- [ ] PostgreSQL backup/restore
- [ ] Object storage replication

Phase 3 - Disaster Recovery
- [ ] Health checks
- [ ] Failover controller
- [ ] Failure simulation
- [ ] RTO/RPO measurement

Phase 4 - Infrastructure as Code
- [ ] Terraform

Phase 5 - AWS Migration
- [ ] Route 53
- [ ] S3
- [ ] RDS
- [ ] Multi-region infrastructure
- [ ] AWS disaster recovery testing
