FROM node:22-alpine

ENV NODE_ENV=${NODE_ENV:-DEV}

WORKDIR /app

RUN mkdir -p -m 0755 /app/server
RUN mkdir -p -m 0755 /app/client

COPY ./server /app/server
COPY ./client /app/client

RUN npm config set strict-ssl false

RUN cd /app/client && npm ci --without-ssl --insecure
RUN cd /app/server && npm ci --without-ssl --insecure
RUN cd /app/client && npm run build

EXPOSE 3001

CMD sh -c "cd $WORKDIR/app/server && node ./index.js"