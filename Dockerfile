FROM node:21

WORKDIR /app

EXPOSE 3000

#CMD ["tail", "-f", "/dev/null"]

CMD ["npm", "run", "start"]
 #test
