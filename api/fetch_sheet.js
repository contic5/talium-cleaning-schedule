/// <reference types="node" />

let public_apiKey=process.env.GOOGLE_API_KEY;
public_apiKey=public_apiKey.replace("'","");

let sheetId =process.env.sheetId;
sheetId=sheetId.replace("'","");

const range = 'Jobs September 2026';

console.log("API Key:"+public_apiKey);
console.log("Sheet ID:"+sheetId);

export default async function handler(req, res) 
{
    if (req.method !== "GET") 
    {
        return res.status(405).json({
        error: "Method not allowed",
        });
    }

    let link=`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${range}?key=${public_apiKey}`;
    console.log(link);
    let response=await fetch(link);
    let data=await response.json();
    let rows=await data.values;
    console.log(data);

    res.status(200).json({"rows":rows},);
}