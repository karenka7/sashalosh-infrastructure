# Sashalosh Infrastructure Architecture

## Problem

Sashalosh needs a secure, repeatable, and extensible way to deploy a static website on AWS.

The current site is live at `sashalosh.shop`, but the first infrastructure goal is to define the hosting foundation as code.

## Current State

- Static website exists.
- Domain: `sashalosh.shop`
- Hosted on AWS.
- Currently served over HTTP.
- Website assets include HTML and images.

## Phase 1 Target Architecture

```text
User Browser
    |
    v
CloudFront Distribution
    |
    v
Private S3 Bucket