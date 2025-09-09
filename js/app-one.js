function fetchData(){
    
    fetch("https://app.mahive.co/api/find-event-id/pra13592")
    .then(response => {
        // console.log(response);
        if (!response.ok){
            throw Error('ERROR');
        }
        return response.json();
    })
    .then(data => {
        // console.log(data.data);

        const html = data.map(user => {
            return `
            <div style="margin:5vw">
                <div style="padding:12px 0;">
                    <h1 style="margin: 0;"> ${user.event_name}</h1>
                    <h4 style="margin: 0; color: #650c97;">${user.venue_address}</h4>
                    <small style="color: #b19cb9;">${user.event_category}</small>
                    <hr style="color: #fff;border-color: #fff;">
                </div>
            </div>
            `
        }).join("");

        // console.log(html);

        // document
        // .querySelector("#app")
        // .insertAdjacentHTML("afterbegin", html);

        document.querySelector('#app').innerHTML = html;
    }).catch(error => {
        console.log(error);
    });

}

fetchData();