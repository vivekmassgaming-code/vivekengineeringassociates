// Counter Animation

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

const update=()=>{

const target=+counter.innerText;

const count=+counter.getAttribute("data-count")||0;

const increment=target/100;

if(count<target){

counter.setAttribute("data-count",Math.ceil(count+increment));

counter.innerText=Math.ceil(count+increment);

setTimeout(update,20);

}else{

counter.innerText=target;

}

};

update();

});
