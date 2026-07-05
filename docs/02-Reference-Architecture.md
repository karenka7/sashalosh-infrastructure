# Reference Architecture

## Phase 1: Static Website Hosting Foundation

```mermaid
flowchart LR
    user[Website Visitor<br/>Browser]

    subgraph edge[AWS Edge Network]
        cf[Amazon CloudFront<br/>Public CDN Endpoint]
    end

    subgraph aws[AWS Account]
        subgraph storage[Static Asset Storage]
            s3[(Amazon S3 Bucket<br/>Private Origin)]
        end

        oac[CloudFront Origin Access Control<br/>Restricts S3 Access]
    end

    user -->|HTTPS in future phase<br/>HTTP currently supported| cf
    cf -->|Signed origin request| oac
    oac -->|Read-only access| s3
    s3 -->|HTML, CSS, JS, images| cf
```

## Purpose

This architecture provides a secure foundation for hosting the Sashalosh static website on AWS.

CloudFront is the public entry point. The S3 bucket is not directly public. CloudFront accesses the bucket through an origin access control pattern.

## Phase 1 Scope

- Private S3 bucket
- CloudFront distribution
- S3 origin access restricted to CloudFront
- Static website assets served through the CDN

## Future Extensions

- ACM certificate for HTTPS
- Route 53 custom domain mapping for `sashalosh.shop`
- GitHub Actions deployment pipeline
- GitHub OIDC IAM role
- CloudFront cache invalidation
- Shopping and video capabilities
