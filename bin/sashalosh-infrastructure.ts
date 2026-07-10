#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { SashaloshInfrastructureStack } from '../lib/stacks/sashalosh-infrastructure-stack';

const app = new cdk.App();

new SashaloshInfrastructureStack(app, 'SashaloshInfrastructureStack', {
  deploymentEnvironment: 'prod',
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: 'us-east-1',
  },
});
