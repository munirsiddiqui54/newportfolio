---
title: "How We Scaled Postcard 2.0 from a Single Server to Multi-AZ AWS ECS Fargate"
author: "Munir Siddiqui"
date: "2026-09-05"
readTime: "4 min read"
cover: "/blogs/images/postcard-multi-az-infrastructure.png"
excerpt: "Why we stopped scaling a single server and moved Postcard 2.0 to a multi-AZ AWS setup with ECS Fargate, ALB, RDS and immutable container deployments."
canonical: "https://medium.com/@munirsiddiqui004/how-we-scaled-postcard-2-0-from-a-single-server-to-multi-az-aws-ecs-fargate-85ac7ea828ce"
tags: ["AWS", "ECS Fargate", "Docker", "System Design", "DevOps", "PostgreSQL", "Redis"]
---

# How We Scaled Postcard 2.0 from a Single Server to Multi-AZ AWS ECS Fargate

Postcard started with a fairly simple deployment: the backend service APIs and headless CMS were running together on a single machine. While this worked initially, it made the application heavy, introduced potential security risks, and increased the time required to build and start a new instance during Auto Scaling.

For Postcard 2.0, we decided to change the architecture rather than simply add more resources to the existing setup. The problem wasn't just the size of the server; we were scaling the wrong things together.

The goal was simple: separate the backend APIs, remove the headless CMS, isolate the database, make the application horizontally scalable, and make deployments immutable.

The result was a multi-tier AWS architecture built around ECS Fargate, Application Load Balancer, Amazon RDS, ECR, and a VPC spanning two Availability Zones, which I helped implement as part of the DigiPlusIT team.

## The Postcard 2.0 Architecture

The new architecture introduces clear boundaries between compute, data, and delivery layers, with each component operating independently within a multi-AZ environment. This decoupling removes the infrastructure-level dependencies of the previous setup and provides a foundation for horizontal scaling, resilience, and controlled access.

![High level System Architecture](/blogs/images/postcard-high-level-architecture.png)
*Fig. 1: High level System Architecture*

The backend was separated into an independent service layer, decoupling application logic and APIs from the frontend and administrative interfaces. This allowed the backend to become a stateless, independently deployable and horizontally scalable component, rather than remaining tied to the lifecycle and resource requirements of the applications around it.

One of the major limitations of the previous setup was the dependency on the headless CMS. For Postcard 2.0, we decided to remove that dependency and build custom standalone admin applications instead. This gave us greater control over the admin experience while keeping the backend APIs independent and easier to scale.

This naturally led us towards a three-layer architecture: Frontend/Admin, Backend APIs, and Database.

![Decoupled Three-Layered Architecture](/blogs/images/postcard-three-layer-architecture.png)
*Fig. 2: Decoupled Three-Layered Architecture*

But separating the database from the existing CMS was not as straightforward as simply moving it to a private subnet. The existing data was tightly coupled to the CMS schema, so one of the most challenging parts was migrating that data into a new, more general-purpose schema that could be consumed through our backend.

This migration also required an abstraction layer in the backend to bridge the existing CMS data model with the new application schema.

## Building the AWS Foundation

The new architecture is built around a dedicated VPC in AWS Mumbai (ap-south-1), spanning two Availability Zones. The main idea was to keep the public entry points separate from the application and database layers.

The VPC uses two subnet tiers, public and private across both Availability Zones. Instead of introducing a separate data subnet tier, application-to-database isolation is handled through security groups.

![Postcard 2.0 Multi-AZ AWS Infrastructure](/blogs/images/postcard-multi-az-infrastructure.png)
*Fig. 3: Postcard 2.0 Multi-AZ AWS Infrastructure*

Only the ALB accepts public traffic. ECS accepts traffic only from the ALB, and PostgreSQL accepts connections only from ECS.

This gives us a clear separation between public ingress, application compute, and data, while keeping the infrastructure simple enough to operate and cost-conscious.

## Containerization & Deployment

The backend and admin applications were containerized using Docker, with the resulting images pushed to Amazon ECR as the source of truth for deployable artifacts. Our CI/CD pipeline then updates the ECS task definition to reference the new image and deploys it through the ECS service, replacing the running tasks with the new version.

This makes deployments immutable and repeatable — every deployment runs a versioned container image rather than modifying servers in place.

## What We Have Now

Postcard 2.0 is no longer dependent on scaling a single server. By separating the frontend, backend, and database, moving compute to ECS Fargate, isolating the database in private subnets, and automating container-based deployments, we now have an architecture that can scale horizontally, deploy predictably, and evolve without the infrastructure becoming a bottleneck.

We changed the application from a server-centric deployment into a platform where compute can be replaced, replicated and scaled independently.
