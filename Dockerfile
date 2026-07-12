#stage 1:Build React app
FROM node:20 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

#stage 2: Deploy React build to Tomcat 9 
FROM tomcat:9.0-jdk11

RUN rm -rf /usr/local/tomcat/webapps/*

# For Vite React
COPY --from=build /app/build /usr/local/tomcat/webapps/ROOT

EXPOSE 8080

CMD ["catalina.sh","run"]