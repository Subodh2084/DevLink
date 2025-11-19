import { elasticConfiguration } from "../config/elastic.config";
import {Client} from '@elastic/elasticsearch';
import devLogger from "../libs/logger.libs";


async function  elasticConnection() {
    try{
        const elasticClient = new Client(elasticConfiguration)
        devLogger.info('Elastic Search Connected')
        return elasticClient
    
    }
    catch(err){
        devLogger.error(`Cannot connect to Elastic Search because ${err}`)
    }
}
async function elasticClient(){
    const client= await elasticConnection()
    return client as Client
}
export {
    elasticClient
}