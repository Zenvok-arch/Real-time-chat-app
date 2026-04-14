import connnectDB from './src/db/connectDB.js';
import httpServer from './src/app.js'

connnectDB()
const port = 4000;


httpServer.listen(port, () => {
    console.log(` Server ready at http://localhost:${port}/graphql`)
})

