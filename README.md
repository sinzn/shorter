# link shorter Full stack web application

This code include all code to run that expect of env you only need to add env <br>

If you want fast than rename the datafile file > .env

`PORT=port-number 
MONGODB_URI=your-mongodb-atlas-url.com/linkshorter2 
BASE_URL=https://my-domain:port `

Docker commads to run that <br>
`docker build -t linkshorter . && docker run --rm -d -p 3000:3000 --env-file .env linkshorter`
