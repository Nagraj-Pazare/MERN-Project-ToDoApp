import dns from 'node:dns';

// Force Node.js to resolve via Google DNS servers
dns.setServers(['8.8.8.8', '8.8.4.4']);

import { MongoClient } from 'mongodb'

const url = "<MongoDB_Atlas_Url>";
const dbName = "node-project";
export const collectionName = "todo";
const client = new MongoClient(url)

export const connection = async ()=>{

    const connect = await client.connect();
    return await connect.db(dbName)
}
