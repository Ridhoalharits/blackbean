# This file has two steps:
#   Step 1 turns our React code into plain HTML/CSS/JS files.
#   Step 2 puts those files in a small web server (nginx) that shows them in the browser.

# ---------- Step 1: build the app ----------
# Start from a computer that already has Node.js installed
FROM node:24-alpine AS build

# Work inside the /app folder
WORKDIR /app

# Copy the package list first and install the packages
COPY package*.json ./
RUN npm ci

# Copy the rest of the code (including .env.local with the Supabase keys)
COPY . .

# Build the app. The finished website ends up in the /app/dist folder
RUN npm run build

# ---------- Step 2: serve the app ----------
# Start fresh from a small computer that only has the nginx web server
FROM nginx:alpine

# Our nginx settings (so pages like /orders work when you refresh)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Take only the finished website from step 1
COPY --from=build /app/dist /usr/share/nginx/html

# The website runs on port 80 inside the container
EXPOSE 80
