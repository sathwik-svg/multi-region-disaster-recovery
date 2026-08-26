terraform {
  required_version = ">= 1.6.0"

  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

provider "docker" {}

resource "docker_network" "region_a" {
  name = "terraform-region-a"
}

resource "docker_network" "region_b" {
  name = "terraform-region-b"
}

resource "docker_volume" "region_a_db" {
  name = "terraform-region-a-db"
}

resource "docker_volume" "region_b_db" {
  name = "terraform-region-b-db"
}

output "region_a_network" {
  value = docker_network.region_a.name
}

output "region_b_network" {
  value = docker_network.region_b.name
}

output "region_a_database_volume" {
  value = docker_volume.region_a_db.name
}

output "region_b_database_volume" {
  value = docker_volume.region_b_db.name
}
