const request = new XMLHttpRequest();
request.open("GET", "https://beta.mahive.co/api/recent-event");
request.send();
request.onload = () =>{
    console.log(request);
    if(request.status === 200){
        console.log(JSON.parse(request.response));
    }else{
    console.log(request);
        console.log(`error ${request.status}`);
    }
}