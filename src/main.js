import {toTitle,to_dictionaries} from "/src/support.js";

async function fetchJobs()
{
    const result = await fetch("/api/fetch_sheet", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sheetId:'1eZEEbRf6XFXrixm5e_DMDhexqj3ecjnwBJKIV57lxBU',
        range:'Jobs September 2026'
      })
    });

    let data=await result.json();
    console.log(data);

    let rows=data.rows;
    console.log(rows);

    rows.shift();
    console.log(rows);
    let week_jobs_list=await to_dictionaries(rows);

    week_jobs=await get_current_week(week_jobs_list);
    console.log(week_jobs);
    display_week_jobs();
}
async function get_current_week(week_jobs_list) 
{
    for(let i=0;i<week_jobs_list.length;i++)
    {
        let parts=week_jobs_list[i]["date"].split("/");
        week_jobs_list[i]["date_num"]=new Date(parts[2],parts[0]-1,parts[1]);
    }
    let today=new Date();
    today=today.setDate(today.getDate() - 1);
    console.log(week_jobs_list);
    const all_after_jobs_dict=week_jobs_list.filter(week_jobs=>week_jobs["date_num"]>=today);
    const most_recent_jobs_dict=all_after_jobs_dict[0];
    leadership_day=most_recent_jobs_dict["date"];

    let week_jobs=[];
    for(let job of jobs)
    {
        week_jobs.push(most_recent_jobs_dict[job]);
    }
    return week_jobs;
}
async function display_week_jobs()
{
    let results_div=document.getElementById("results");
    results_div.innerHTML="";
    
    let week_h1=document.createElement("h1");
    results_div.appendChild(week_h1);
    week_h1.innerHTML=`Cleaning Jobs for ${leadership_day}`;

    for(let i=0;i<jobs.length;i++)
    {
        let job=jobs[i];
        let next_job=toTitle(jobs[(i+1)%jobs.length]);

        let card=document.createElement("div");
        results_div.appendChild(card);
        card.classList.add("card");
        card.style.maxWidth="500px";

        let card_body=document.createElement("div");
        card.appendChild(card_body);
        card_body.classList.add("card-body");

        let card_title=document.createElement("h2");
        card_body.appendChild(card_title);
        card_title.innerHTML=toTitle(job);

        let card_description_p=document.createElement("p");
        card_body.appendChild(card_description_p);
        card_description_p.innerHTML=job_descriptions[i];

        let ul=document.createElement("ul");
        card_body.appendChild(ul);
        ul.classList.add("list-group");

        let names_index=(i+rotation)%jobs.length;
        let names=week_jobs[names_index].split(",");
        for(let name of names)
        {
            let li=document.createElement("li");
            ul.appendChild(li);
            li.classList.add("list-group-item");
            li.innerHTML=toTitle(name);
        }

        let footer_div=document.createElement("div");
        card.appendChild(footer_div);
        footer_div.classList.add("card-footer");
        footer_div.classList.add("text-body-secondary");
        footer_div.innerHTML=`Next Week: ${next_job}`;
    }
}

function rotate(change)
{
    rotation+=change;
    display_week_jobs();
}
function setup()
{
    let rotate_jobs_divs=document.getElementsByClassName("rotate_jobs_div");
    for(let rotate_jobs_div of rotate_jobs_divs)
    {
        let backward_button=document.createElement("button");
        rotate_jobs_div.appendChild(backward_button);
        backward_button.classList.add("btn","btn-primary");
        backward_button.onclick=()=>rotate(-1);
        backward_button.innerHTML="Back";

        let foward_button=document.createElement("button");
        rotate_jobs_div.appendChild(foward_button);
        foward_button.classList.add("btn","btn-primary");
        foward_button.onclick=()=>rotate(1);
        foward_button.innerHTML="Forward";
    }
}

let week_jobs=[];
let leadership_day=null;
const jobs=["Trash","Window","Bathroom","Mop"];
const job_descriptions=[
    "Rinse out the fish tank, wipe the fish tank with a wipe and then refill the fish tank.",
    "Make sure to clean both the window glass and the windowsills. Also clean the doors.",
    "",
    "Make sure to add 3 'glugs' of Pine-Sol to the mop bucket."
];

let rotation=0;
setup();
fetchJobs();