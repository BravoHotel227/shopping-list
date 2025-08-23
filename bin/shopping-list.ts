#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { ShoppingListStack } from '../lib/shopping-list-stack';

const app = new cdk.App();
new ShoppingListStack(app, 'ShoppingListStack', {
    env: { 
    account: process.env.CDK_DEFAULT_ACCOUNT, 
    region: 'us-east-1'
  },
});