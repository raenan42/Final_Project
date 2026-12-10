 let episodes = []

document.addEventListener("DOMContentLoaded", async () => {
    try {
        const response = await fetch('./Final_Project.json');
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        episodes = await response.json();
        console.log(`Loaded ${episodes.length} items`)

        drawCharts(episodes);
        loadIslands(episodes);
    } catch (error) {
    console.error('Loading failed:', error);
    }
});
 
console.log("script is running");
 

 //Chart section//


function drawCharts(episodes) {
const width = episodes.length *300;
const height = 750;
const marginTop = 150;
const marginRight = 30;
const marginBottom = 150;
const marginLeft = 40;

const x = d3.scaleLinear()
      .domain([0, 1200])
      .range([marginLeft, width - marginRight]);

const y = d3.scaleLinear()
      .domain([6, 10])
      .range([height - marginBottom, marginTop]);

	  const line = d3.line()
      .x(d => x(d.episode_number))
      .y(d => y(d.imdb_rating));
	  
const svg = d3.create("svg")
      .attr("width", width)
      .attr("height", height)
      .attr("style", "height: intrinsic; font: 10px sans-serif;")
      .style("-webkit-tap-highlight-color", "transparent")
      .style("overflow", "visible")
      .on("pointerenter pointermove", pointermoved)
      .on("pointerleave", pointerleft)
      .on("touchstart", event => event.preventDefault());

svg.append("g")
      .attr("transform", `translate(0,${height - marginBottom})`)
      .call(d3.axisBottom(x).tickValues(d3.range(0,1181,100)));

svg.append("g")
      .attr("transform", `translate(${marginLeft},0)`)
      .call(d3.axisLeft(y).tickValues(d3.range(6,11,1)));

	   svg.append("path")
      .attr("fill", "none")
      .attr("stroke", "rgb(179, 240, 255)")
      .attr("stroke-width", 5)
      .attr("stroke-linecap", "square")
      .attr("stroke-dasharray", "0 10")
      .attr("d", line(episodes));


const endPoint = episodes[episodes.length - 1]
const endX = x(endPoint.episode_number)
const endY = y(endPoint.imdb_rating)

  svg.append("image")
  .attr("href", "https://openclipart.org/image/800px/193050")
  .attr("width", "50")
  .attr("height", "50")
  .attr("x", endX - 25)
  .attr("y", endY - 25)

const tooltip = svg.append("g");

const bisect = d3.bisector(d => d.episode_number).center;
function pointermoved(event) {
    const i = bisect(episodes, x.invert(d3.pointer(event)[0]));
	const d = episodes[i];
    tooltip.style("display", null);
    tooltip.attr("transform", `translate(${x(episodes[i].episode_number)},${y(episodes[i].imdb_rating)})`);

const path = tooltip.selectAll("path")
      .data([,])
      .join("path")
        .attr("fill", "white")
        .attr("stroke", "black");

const text = tooltip.selectAll("text")
      .data([,])
      .join("text")
      .call(text => text
        .selectAll("tspan")
        .data([`Episode: ${[episodes[i].episode_number]}`, `IMDB Rating: ${episodes[i].imdb_rating}`])
        .join("tspan")
          .attr("x", 0)
          .attr("y", (_, i) => `${i * 1.1}em`)
          .attr("font-weight", (_, i) => i ? null : "bold")
          .text(d => d));

 size(text, path);
  }

function pointerleft() {
    tooltip.style("display", "none");
  }

function size(text, path) {
    const {x, y, width: w, height: h} = text.node().getBBox();
    text.attr("transform", `translate(${-w / 2},${15 - y})`);
    path.attr("d", `M${-w / 2 - 10},5H-5l5,-5l5,5H${w / 2 + 10}v${h + 20}h-${w + 20}z`);
  }

document.getElementById("line-chart").append(svg.node())};


    //Island Section//


//function placeIsland(xPosition) {
//        if (xPosition === 1) {
//          return "left-position";
//        } else if (xPosition === 2) {
//            return "center-position";
//        } else {
//          return "right-position";
//          }
///      };


//function getIsland() {
//    const xPosition = Math.floor(Math.random() * 3)+1;
//      placeIsland(xPosition);
//      console.log(`fully ran getIsland and xPosition is ${xPosition}`);
//      return placeIsland(xPosition);
//      };

function styleIsland(islandStyle) {
       if (islandStyle === 1) {
         return "island1";
       } else if (islandStyle === 2) {
           return "island2";
       } else if (islandStyle === 3) {
          return "island3";
     } else {
         return "island4";
         }
    };


function getIslandStyle() {
 const islandStyle = Math.floor(Math.random() * 4)+1;
    styleIsland(islandStyle);
    console.log(`fully ran islandStyle and the style is ${islandStyle}`);
   return styleIsland(islandStyle);
   };



function placeIsland() {
    const xPosition = Math.random() * (750-50) + 50;
    return xPosition;
}


function loadIslands(episodes) {
        console.log("loading islands!");
    const coords = episodes.map((episode, index) =>{
        const x = placeIsland();
        const y = index*405+202.5;
        return {x: x, y: y, number: episode.episode_number, episode: episode}
    });
    const islandEpisodes = document.querySelector('#islands');
    islandEpisodes.innerHTML = '';

        const islandLine = d3.line()
      .x((episode) => episode.x)
      .y((episode) => episode.y);

    const d = islandLine(coords);

    islandEpisodes.innerHTML += `<path class="island-path" d="${d}"/>`;

    coords.forEach((ep, index)=>{
        const islandStyle = getIslandStyle()
        let tooltipX;
        if (ep.x > 400) {
            tooltipX = -380
        } else {
            tooltipX = 80
        };
        console.log(`tooltipX is ${tooltipX}`)

        islandEpisodes.innerHTML +=
        `<g class="island-number" transform="translate(${ep.x}, ${ep.y})">
            <image class="island-style" href="bg-images/${islandStyle}.svg"/>
            <text class="island-number">${ep.number}</text>
            <foreignObject class="svg-tooltip" x=${tooltipX}>
           <div class="tooltip-content">
           <p class="scroll">(scroll)</p>
           <p class="title">${ep.episode.name}</p>
           <div class="episode-rating tooltip-font">
           <p># ${ep.episode.episode_number}</p>
           <p class="episode-rated tooltip-font">${ep.episode.imdb_rating}/10</p>
           </div>
           <div class="tooltip-description tooltip-font">
           <div class="desc-box">
           <p class="tooltip-big">Description:</p>
           <p>${ep.episode.description}</p>
           </div>
           <div class="desc-box">
           <p class="tooltip-big">My Personal Commentary!:
           <p>${ep.episode.commentary}</p>
           </div>
           </div>
           </foreignObject>
            </g>`
})};


//function loadIslands(episodes) {
//        console.log("loading islands!")
 //   const islandEpisodes = document.querySelector('#island')
 //       islandEpisodes.innerHTML = ''
 //   const islandNumber = episodes.map((episode) =>{
 //         return episode.episode_number
//      });

 //   islandNumber.forEach((ep, index) => {
 //       const placed = getIsland();
 //       const styled = getIslandStyle();
 //          islandEpisodes.innerHTML +=
 //           `<div class="island-number ${placed} ${styled}">${ep}</div>`
 //   })};