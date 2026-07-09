const pgs = [
{
    name: "NEST 1",
    college: "BVEC",
    rent: "Rs.3500",
    distance: "500 m",
    contact: "9876543210", 
    image:"building1.jpg",
    page: "kalita.html",
    
},
{
    name: "Shivam PG",
    college: "BVEC",
    rent: "Rs.4000",
    distance: "700 m",
    contact: "9876543211",
    image:"building2.jpg"
},
{
    name: "Boys PG",
    college: "BVEC",
    rent: "Rs.4500",
    distance: "300 m",
    contact: "9876543212",
    image:"building3.jpg",
    page: "shivam.html"
},
{
    name: "Student PG",
    college: "BVEC",
    rent: "Rs.3800",
    distance: "800 m",
    contact: "9876543213",
    image:"building4.jpg",
    page: "#"
},
{
    name: "Comfort PG",
    college: "BVEC",
    rent: "Rs.4200",
    distance: "600 m",
    contact: "9876543214",
    image:"building5.jpg",
    page: "#"
},
{
    name: "Assam PG",
    college: "ASTU",
    rent: "Rs.3000",
    distance: "1 km",
    contact: "9876543215",
    image:"building6.jpg",
    page: "#"
}
];

function searchPG() {

    let college =
    document.getElementById("searchBox").value;

    let output = "";

    for(let i=0;i<pgs.length;i++){

      if(

    pgs[i].college
    .toLowerCase()
    .includes(college.toLowerCase())

    ||

    pgs[i].name
    .toLowerCase()
    .includes(college.toLowerCase())

     ||

    pgs[i].rent.includes(college)
    
    ||

    pgs[i].contact.includes(college)



){

           output += `
<div class="card">
    <img src="${pgs[i].image}" class="roomimg">
    <h2>${pgs[i].name}</h2>
    <p><b>⭐ Rating:</b> 4.5 / 5</p>
    <p><b>💰 Rent:</b> ${pgs[i].rent}</p>
    <p><b>📍 Distance:</b> ${pgs[i].distance}</p>
    <p><b>📞 Contact:</b> ${pgs[i].contact}</p>


    <a href="${pgs[i].page}">
        <button class="btn">🔍 View Details</button>
    </a>
</div>
`;
        }
    }
    if(output == ""){

    output = `
    <div class="card">
        <h2>❌ No PG Found</h2>
        <p>Try another college or PG name.</p>
    </div>
    `;

}

    document.getElementById("result").innerHTML =
    output;
}
function handleEnter(event){

    if(event.key === "Enter"){

        searchPG();

    }

}