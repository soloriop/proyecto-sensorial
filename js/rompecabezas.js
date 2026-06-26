const tablero = document.getElementById("rompecabezas");

const piezas=[];

for(let y=0;y<3;y++){

    for(let x=0;x<3;x++){

        let pieza=document.createElement("div");

        pieza.className="pieza";

        pieza.draggable=true;

        pieza.dataset.correcto=y*3+x;

        pieza.style.backgroundPosition=`-${x*100}px -${y*100}px`;

        piezas.push(pieza);

    }

}

mezclar();

function mezclar(){

    tablero.innerHTML="";

    piezas.sort(()=>Math.random()-0.5);

    piezas.forEach(p=>tablero.appendChild(p));

}

let arrastrando=null;

tablero.addEventListener("dragstart",e=>{

    arrastrando=e.target;

});

tablero.addEventListener("dragover",e=>{

    e.preventDefault();

});

tablero.addEventListener("drop",e=>{

    if(e.target.className!="pieza") return;

    let temp=document.createElement("div");

    tablero.replaceChild(temp,arrastrando);

    tablero.replaceChild(arrastrando,e.target);

    tablero.replaceChild(e.target,temp);

    comprobar();

});

function comprobar(){

    let correcto=true;

    [...tablero.children].forEach((pieza,i)=>{

        if(Number(pieza.dataset.correcto)!=i){

            correcto=false;

        }

    });

    if(correcto){

        setTimeout(()=>{

            alert("🎉 ¡Completaste el rompecabezas!");

        },100);

    }

}