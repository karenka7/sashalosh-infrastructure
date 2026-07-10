# sashalosh-infrastructure

This repository contains the Infrastructure as Code (IaC) and supporting engineering artifacts for the sashalosh.shop website.

The infrastructure is implemented using AWS CDK and provisions the AWS resources required to securely host and deliver the website.

Infrastructure changes are continuously validated using GitHub Actions, with OpenID Connect (OIDC) authentication to AWS for secure, credential-free CI.

The project emphasizes repeatable infrastructure deployments, secure-by-default infrastructure, operational clarity, and high-quality engineering documentation.

# Repository Structure

```text
sashalosh-infrastructure/
│
├── .github/
│   └── workflows/                # GitHub Actions workflows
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
├── package.json                  # Project metadata, dependencies, and npm scripts
├── cdk.json                      # CDK application configuration and entry point
├── tsconfig.json                 # TypeScript compiler configuration
└── README.md
```