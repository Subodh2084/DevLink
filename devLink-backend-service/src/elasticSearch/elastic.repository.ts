import { Client } from "@elastic/elasticsearch";
import { PostIndex } from "../constant/post.constant";
import devLogger from "../libs/logger.libs";
import { IPostElasticPayload } from "../elasticinterface/post.interface";
import { elasticClient } from "./connect";
import { IndexName } from "@elastic/elasticsearch/lib/api/types";
import { response } from "express";
import id from "zod/v4/locales/id.cjs";
const postindex = PostIndex;
async function savetoElastic(
  payload:any,
  elasticclient: Client,
  indexName:any
) {
  const saveResult = await elasticclient.index({
    index: indexName,
    document: {
      ...payload,
    },
  });
  return saveResult
}
async function returnId(
  elasticClient:Client
){
  try{
    const idarr: unknown[]=[]
    const response= await elasticClient.search({
      index:postindex,
      body:{
        query:{
              match_all: {},
     },
  
      },
    })
  
  const src= response.hits.hits;
  src.forEach((hit)=> {
    const source= hit._source
    idarr.push(source)
  })
  return idarr
  }
  catch(err){
    devLogger.error('Error while fetching the id')

  }
}

async function returnid(
  elasticClient:Client,
  title:string
){
  const respone= elasticClient.search({
    query:{
      match:{
        title:title

      }
    },
    fields:["_id"],
    _source:false,

  })
  return respone
}

async function searchfromElastic(
  _id:any,
  elasticClient:Client
){
  const getresult= await elasticClient.get({
    id:_id,
    index: postindex,
  })
  return getresult._source
}

export { savetoElastic,returnId,searchfromElastic,returnid };
