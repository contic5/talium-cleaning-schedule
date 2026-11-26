export function toTitle(text)
{
    let first_letter=text.substring(0,1);
    first_letter=first_letter.toUpperCase();
    return first_letter+text.substring(1);
}
export async function to_dictionaries(rows)
{
    let dict_arr=[];
    let keys=[];

    for(let j=0;j<rows[0].length;j++)
    {
        keys.push(rows[0][j]);
    }
    for(let i=1;i<rows.length;i++)
    {
        let dict={};
        for(let j=0;j<rows[i].length;j++)
        {
            dict[keys[j]]=rows[i][j];
        }
        dict_arr.push(dict);
    }
    return dict_arr;
}