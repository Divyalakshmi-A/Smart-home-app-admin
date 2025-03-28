FROM node:22-alpine

ENV NODE_ENV=${NODE_ENV:-DEV}

WORKDIR /app

RUN mkdir -p -m 0755 /app/server
RUN mkdir -p -m 0755 /app/Smart-Home-Admin-Web-App

COPY ./server /app/server
COPY ./Smart-Home-Admin-Web-App /app/Smart-Home-Admin-Web-App

RUN npm config set strict-ssl false

RUN cd /app/Smart-Home-Admin-Web-App && npm ci --without-ssl --insecure
RUN cd /app/server && npm ci --without-ssl --insecure
RUN cd /app/Smart-Home-Admin-Web-App && npm run build

EXPOSE 3001

CMD sh -c "cd $WORKDIR/app/server && node ./index.js"