import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { ConstructWebsitehosting } from '@constructs/construct-websitehosting';

export class ShoppingListStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const domainName = "shopping.benharr.com"

    // The code that defines your stack goes here
    new ConstructWebsitehosting(this, "ShoppingListWebsite", {
      domainName: domainName,
      rootDomainName: "benharr.com",
      scrPath: './src'
    })
  }
}
