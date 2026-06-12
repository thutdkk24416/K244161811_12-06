function create_birthday_control()
        {
            birth_date = document.getElementById("birth_date")
            for (var i=1; i<=31; i++)
            {
                birth_date.innerHTML += "<option value='" + i + "'>" + i + "</option>"
            }
            birth_month = document.getElementById("birth_month")
            for (var i=1; i<=12; i++)
            {
                birth_month.innerHTML += "<option value='" + i + "'>" + i + "</option>"
            }
            birth_year = document.getElementById("birth_year")
            for (var i=1970; i<=2024; i++)
            {
                birth_year.innerHTML += "<option value='" + i + "'>" + i + "</option>"
            }
        }

function load_data(registrations, body) 
{
    for (i=0; i<registrations.length; i++)
    {
        registration=registrations[i]
        tr=create_tr(registration)
        body.appendChild(tr)
    }
}

function create_tr(registration)
{
    tr=document.createElement("tr")
    // Order columns to match table header: Name, Email, Gender, Birthday, Hobbies, Colors
    td_name=document.createElement("td")
    td_name.innerHTML=registration.name  //name
    tr.appendChild(td_name)

    td_email=document.createElement("td")
    td_email.innerHTML=registration.email  //email
    tr.appendChild(td_email)

    td_gender=document.createElement("td")
    td_gender.innerHTML=registration.gender    // chưa xử lý
    tr.appendChild(td_gender)

    td_birthday=document.createElement("td")
    td_birthday.innerHTML=registration.birthday //chưa xử lý
    tr.appendChild(td_birthday)

    td_favourite=document.createElement("td")
    td_favourite.innerHTML=registration.favourite  //favourite
    tr.appendChild(td_favourite)

    td_color=document.createElement("td")
    td_color.innerHTML=registration.color  //color
    tr.appendChild(td_color)

    return tr
}

function create()
{
    var name = document.getElementById('name').value
    var email = document.getElementById('email').value

    var gender = ''
    if (document.getElementById('man').checked) 
        gender = 'Man'
    else if (document.getElementById('woman').checked) 
        gender = 'Woman'

    var day = document.getElementById('birth_date').value 
    var month = document.getElementById('birth_month').value 
    var year = document.getElementById('birth_year').value 
    var birthday = day + '/' + month + '/' + year

    var favourite = "";
    var favs = document.getElementsByName("fav");
    for (var i = 0; i < favs.length; i++) 
    {
        if (favs[i].checked) 
        {
            favourite += favs[i].parentNode.textContent;
            favourite += ", ";
        }
    }
    favourite = favourite.slice(0, -2);

    var color =""
    var colors = document.getElementsByName("color");
    for (var i = 0; i < colors.length; i++)
    {
        if (colors[i].checked)
        {
            color += colors[i].parentNode.textContent;
            color += ", ";
        }
    }
    color = color.slice(0, -2)

    var registration = { name: name, email: email, gender: gender, birthday: birthday, favourite: favourite, color: color }

    registrations.push(registration)

    var tr = create_tr(registration);
    document.getElementById("body").appendChild(tr);
}

function clear()
{
    document.getElementByName('myform').reset();
}