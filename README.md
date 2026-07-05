# sashalosh-infrastructure

This repository contains the Infrastructure as Code (IaC) and supporting engineering artifacts for the sashalosh.shop website.

The infrastructure is implemented using AWS CDK and provisions the AWS resources required to securely host and deliver the website.

The project emphasizes repeatable deployments, secure-by-default infrastructure, operational clarity, and high-quality engineering documentation.

# Repository Structure

```text
sashalosh-infrastructure/
│
├── bin/                          # CDK application entry point
│
├── lib/
│   ├── stacks/                   # Deployable CDK stacks
│   ├── constructs/               # Reusable CDK constructs
│   └── config/                   # Environment configuration
│
├── docs/
│   ├── diagrams/                 # Architecture and design diagrams
│   │
│   ├── 01-Architecture.md
│   ├── 02-Reference-Architecture.md
│   ├── 03-Architecture-Decisions.md
│   ├── 04-Deployment.md
│   ├── 05-IAM-Security.md
│   ├── 06-CI-CD.md
│   ├── 07-Operations.md
│   ├── 08-Cost-Analysis.md
│   ├── 09-Documentation-Strategy.md
│   │
│   ├── adr/
│       ├── README.md
│       ├── ADR-001-Separate-Repositories.md
│       ├── ADR-002-CloudFront-Over-S3.md
│       ├── ADR-003-Private-S3-Bucket.md
│       └── ADR-004-Origin-Access-Control.md
│
├── test/                         # CDK tests
│
├── .github/
│   └── workflows/                # GitHub Actions workflows
│
├── package.json
├── cdk.json
├── tsconfig.json
└── README.md
```