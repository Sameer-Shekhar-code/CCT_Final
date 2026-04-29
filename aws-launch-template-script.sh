#!/bin/bash

# Update system packages
yum update -y

# Install Nginx and Git
yum install -y nginx git

# Get the EC2 instance ID using IMDSv2
TOKEN=`curl -X PUT "http://169.254.169.254/latest/api/token" -H "X-aws-ec2-metadata-token-ttl-seconds: 21600"`
INSTANCE_ID=`curl -H "X-aws-ec2-metadata-token: $TOKEN" -s http://169.254.169.254/latest/meta-data/instance-id`

# Set a fallback if the ID could not be retrieved
if [ -z "$INSTANCE_ID" ]; then
    INSTANCE_ID="Local-Dev-Server"
fi

# Clone the repository
# IMPORTANT: Replace the URL below with your actual GitHub repository URL once pushed
REPO_URL="YOUR_GITHUB_REPO_URL"
git clone $REPO_URL /tmp/app

# Inject the instance ID into index.html
# This uses sed to replace the placeholder __EC2_INSTANCE_ID__ with the actual EC2 ID
sed -i "s/__EC2_INSTANCE_ID__/$INSTANCE_ID/g" /tmp/app/index.html

# Copy the frontend files to Nginx's default directory
cp -r /tmp/app/* /usr/share/nginx/html/

# Ensure proper permissions
chown -R nginx:nginx /usr/share/nginx/html/
chmod -R 755 /usr/share/nginx/html/

# Start and enable Nginx
systemctl start nginx
systemctl enable nginx
