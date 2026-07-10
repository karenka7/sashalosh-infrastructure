import * as cdk from 'aws-cdk-lib';
import { CfnOutput, RemovalPolicy } from 'aws-cdk-lib';
import * as cloudfront from 'aws-cdk-lib/aws-cloudfront';
import * as origins from 'aws-cdk-lib/aws-cloudfront-origins';
import * as s3 from 'aws-cdk-lib/aws-s3';
import { Construct } from 'constructs';
import * as acm from 'aws-cdk-lib/aws-certificatemanager';
import * as route53 from 'aws-cdk-lib/aws-route53';
import * as targets from 'aws-cdk-lib/aws-route53-targets';

export interface SashaloshInfrastructureStackProps extends cdk.StackProps {
  deploymentEnvironment: string;
}

export class SashaloshInfrastructureStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: SashaloshInfrastructureStackProps) {
    super(scope, id, props);

    const environment = props.deploymentEnvironment;

    const websiteBucket = new s3.Bucket(this, 'WebsiteBucket', {
      bucketName: `sashalosh-shop-web-${environment}-${this.account}`,
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      encryption: s3.BucketEncryption.S3_MANAGED,
      enforceSSL: true,
      versioned: true,
      removalPolicy: RemovalPolicy.RETAIN,
      autoDeleteObjects: false,
    });

    const hostedZone = route53.HostedZone.fromLookup(this, 'HostedZone', {
      domainName: 'sashalosh.shop',
    });

    const certificate = new acm.Certificate(this, 'WebsiteCertificate', {
      domainName: 'sashalosh.shop',
      validation: acm.CertificateValidation.fromDns(hostedZone),
    });

    const distribution = new cloudfront.Distribution(this, 'WebsiteDistribution', {
      certificate,
      domainNames: ['sashalosh.shop'],
      defaultRootObject: 'index.html',
      defaultBehavior: {
        origin: origins.S3BucketOrigin.withOriginAccessControl(websiteBucket),
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        allowedMethods: cloudfront.AllowedMethods.ALLOW_GET_HEAD_OPTIONS,
        cachedMethods: cloudfront.CachedMethods.CACHE_GET_HEAD_OPTIONS,
        compress: true,
      },
    });

    new route53.ARecord(this, 'RootAliasRecord', {
      zone: hostedZone,
      recordName: 'sashalosh.shop',
      target: route53.RecordTarget.fromAlias(
        new targets.CloudFrontTarget(distribution)
      ),
    });

    new CfnOutput(this, 'WebsiteBucketName', {
      value: websiteBucket.bucketName,
    });

    new CfnOutput(this, 'CloudFrontDistributionId', {
      value: distribution.distributionId,
    });

    new CfnOutput(this, 'CloudFrontDomainName', {
      value: distribution.distributionDomainName,
    });
  }
}
