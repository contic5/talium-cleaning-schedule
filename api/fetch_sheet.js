/// <reference types="node" />

let public_apiKey=process.env.GOOGLE_API_KEY;
public_apiKey=public_apiKey.replace("'","");

export default async function handler(req, res) 
{
    if (req.method !== "POST") 
    {
        return res.status(405).json({
        error: "Method not allowed",
        });
    }

    let sheetId=req.body.sheetId;
    console.log("sheetId: "+sheetId);
    let range=req.body.range;
    console.log("range: "+range);

    let link=`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${range}?key=${public_apiKey}`;
    let response=await fetch(link);
    let data=await response.json();
    let rows=await data.values;

    res.status(200).json({"rows":rows},);
}