let loginStatus=null;

document.addEventListener("DOMContentLoaded",()=>{
     let loginStatus=sessionStorage.getItem("loginStatus");
     const selectedUserType=sessionStorage.getItem("selectedUserType");
     const specificUserId=sessionStorage.getItem("specificUserId");

    if(loginStatus!==null)
    {
        let loginDiv=document.getElementsByClassName("nav-item");
        let fifthLoginDiv=loginDiv[4];

        if(selectedUserType=="member")
        {
            fetch(`http://localhost:8080/PaymentStatus/checkPaymentStatus?username=${encodeURIComponent(specificUserId)}`, {
            method: "POST"
        })
        .then(response=>response.text())
        .then(data=>{

        if(data=="subscriber")
        {
            fifthLoginDiv.innerHTML=`<a href="member.html">
            <P style="color: black;display: inline-block;   /* or block, but inline-block works for <p> in a line */
            max-width: 100px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            vertical-align: middle; " id="headertext">${specificUserId}</P>
        </a>`;
        }
        else
        {
            fifthLoginDiv.innerHTML=`<a href="plans.html">
            <P style="color: black;display: inline-block;   /* or block, but inline-block works for <p> in a line */
            max-width: 100px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            vertical-align: middle; " id="headertext">${specificUserId}</P>
        </a>`;
        }
      })
        }

        else if(selectedUserType=="admin")
        {
            fifthLoginDiv.innerHTML=`<a href="contact.html">
            <P style="color: black;display: inline-block;   /* or block, but inline-block works for <p> in a line */
            max-width: 100px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            vertical-align: middle; " id="headertext">${specificUserId}</P>
        </a>`;
        }
    }
})
