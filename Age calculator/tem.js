

const button = document.getElementById("button")


function calculateDegree(){
    const input = document.getElementById("inputen").value;
    const select = document.getElementById("select").value;
    let par = document.getElementById("para")
    if(select === 'CtoF'){
                par.textContent = `${(input * 9 / 5) + 32}℉`; 
                return;
    } else if (select === 'FtoC') {
               par.textContent = `${(input - 32) * 5 / 9}℃`; 
               return;
    } else if (select === 'NtoD') {
                par.textContent = `#${((input * 1500) / 1).toFixed(2)}` ;
               return;
    } else if (select === 'DtoN') {
                par.textContent =  `$${((input * 1) / 1500).toFixed(2)}`; ;
               return;
    };
                 
    
      
 
    //let cell = 
    //let faren = 
    //let NtoD = 
    //let DtoN =
    //return;
}